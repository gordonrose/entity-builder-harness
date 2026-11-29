import assert from "node:assert/strict";
import test from "node:test";
import { createBrowserPerformanceRecorder } from "../index.ts";
import { validateFrontendPerformanceBatch } from "@kanbien/platform-contracts/frontend-performance";

const operations = [
  { name: "page.ready", category: "page", precision: "app-ready-estimate" },
  { name: "action.ready", category: "action", precision: "app-ready-estimate" },
  { name: "action.paint", category: "action", precision: "event-to-next-paint" },
  { name: "remote.save", category: "remote", precision: "app-completion" },
];
function context(id = "context-1", patch = {}) {
  return { schema: "kanbien.frontend-performance-context/v1", id, appId: "sample-app",
    sourceId: "a".repeat(64), measurementVersion: "v1", mode: "development",
    environmentId: "local", scenarioId: "example", settingsHash: "b".repeat(64),
    navigation: "first-visit", ...patch };
}
const value = result => { assert.equal(result.ok, true, JSON.stringify(result)); return result.value; };
const drain = async () => { for (let index = 0; index < 12; index += 1) await Promise.resolve(); };
let documentNumber = 0;
function browser({ eventTiming = false, paint = false } = {}) {
  let time = 100;
  let next = 0;
  const timers = new Map();
  const frames = new Map();
  const documentListeners = new Map();
  const windowListeners = new Map();
  const observers = [];
  const add = (registry, name, listener) => { const listeners = registry.get(name) ?? new Set(); listeners.add(listener); registry.set(name, listeners); };
  const remove = (registry, name, listener) => registry.get(name)?.delete(listener);
  class Observer {
    static supportedEntryTypes = [...(eventTiming ? ["event"] : []), ...(paint ? ["paint"] : [])];
    constructor(callback) { this.callback = callback; this.types = []; this.records = []; this.disconnected = false; observers.push(this); }
    observe(options) { this.types.push(options.type); }
    disconnect() { this.disconnected = true; }
    takeRecords() { return this.records.splice(0); }
    emit(entries) { this.callback({ getEntries: () => entries }); }
  }
  const performance = { timeOrigin: Date.UTC(2026, 0, 1), now: () => time, getEntriesByType: () => [] };
  const view = {
    performance, crypto: { randomUUID: () => `00000000-0000-4000-8000-${String(++documentNumber).padStart(12, "0")}` },
    PerformanceObserver: Observer,
    setTimeout(callback, delay = 0) { const id = ++next; timers.set(id, { callback, at: time + delay }); return id; },
    clearTimeout: id => timers.delete(id),
    requestAnimationFrame(callback) { const id = ++next; frames.set(id, callback); return id; },
    cancelAnimationFrame: id => frames.delete(id),
    addEventListener: (name, listener) => add(windowListeners, name, listener),
    removeEventListener: (name, listener) => remove(windowListeners, name, listener),
  };
  const document = { nodeType: 9, defaultView: view, visibilityState: "visible", readyState: "complete", prerendering: false,
    addEventListener: (name, listener) => add(documentListeners, name, listener),
    removeEventListener: (name, listener) => remove(documentListeners, name, listener) };
  view.document = document;
  for (const [name, item] of Object.entries({ document, window: view, performance, PerformanceObserver: Observer,
    addEventListener: view.addEventListener, removeEventListener: view.removeEventListener,
    requestAnimationFrame: view.requestAnimationFrame, cancelAnimationFrame: view.cancelAnimationFrame,
    setTimeout: view.setTimeout, clearTimeout: view.clearTimeout })) Object.defineProperty(globalThis, name, { value: item, configurable: true, writable: true });
  return { document, view, observers, timers, frames, documentListeners,
    clock: () => time,
    setTime: timestamp => { time = timestamp; },
    async advance(milliseconds) {
      time += milliseconds;
      const due = [...timers.entries()].filter(([, timer]) => timer.at <= time);
      for (const [id, timer] of due) { if (timers.delete(id)) timer.callback(); }
      await drain();
    },
    async frame(milliseconds = 16) { time += milliseconds; const callbacks = [...frames.values()]; frames.clear(); for (const callback of callbacks) callback(time); await drain(); },
    visibility(state) { document.visibilityState = state; for (const listener of documentListeners.get("visibilitychange") ?? []) listener(); },
  };
}
function setup(config = {}) {
  const environment = browser(config);
  const batches = [];
  const options = { document: environment.document, operations,
    send: config.send ?? (async batch => { batches.push(batch); }),
    selectVitalContext: config.selectVitalContext ?? (() => ({ contextId: "context-1", eligibleForComparison: false })),
    clock: environment.clock };
  const recorder = value(createBrowserPerformanceRecorder(options));
  value(recorder.registerContext(context()));
  return { ...environment, batches, options, recorder };
}
function action(recorder, operation = "remote.save", startedAt = 100, contextId = "context-1") {
  return value(recorder.start(operation, { startedAt, contextId }));
}

test("captures immutable instructions, rejects accessors and invalid definitions before browser setup", () => {
  const env = browser();
  let reads = 0;
  const accessor = { document: env.document, operations, send: async () => {}, get selectVitalContext() { reads += 1; throw Error("private-canary"); } };
  const rejected = createBrowserPerformanceRecorder(accessor);
  assert.equal(rejected.ok, false); assert.equal(reads, 0);
  assert.equal(rejected.error.diagnosticRecord.detail.condition, "data-fields-required");
  assert.equal(JSON.stringify(rejected).includes("private-canary"), false);
  const bad = createBrowserPerformanceRecorder({ document: env.document, send: async () => {}, selectVitalContext: () => undefined,
    operations: [{ name: "bad", category: "remote", precision: "event-to-next-paint" }] });
  assert.equal(bad.ok, false); assert.equal(env.documentListeners.size, 0);
});

test("shared document leases avoid duplicate setup; conflicting callers reject; final disposal/remount preserve identity", async () => {
  const env = setup({ paint: true });
  const observerCount = env.observers.length;
  const second = value(createBrowserPerformanceRecorder(env.options));
  assert.equal(env.observers.length, observerCount);
  assert.equal(env.documentListeners.get("visibilitychange").size, 1);
  assert.equal(createBrowserPerformanceRecorder({ ...env.options, send: async () => {} }).ok, false);
  env.recorder.dispose();
  assert.equal(env.documentListeners.get("visibilitychange").size, 1);
  assert.equal(env.recorder.start("remote.save", { startedAt: 100, contextId: "context-1" }).error.code, "FRONTEND_PERFORMANCE_UNAVAILABLE");
  action(second).complete(); await second.flush();
  const firstBatch = env.batches[0];
  second.dispose(); assert.equal(env.documentListeners.get("visibilitychange").size, 0);
  const reopened = value(createBrowserPerformanceRecorder(env.options)); value(reopened.registerContext(context()));
  assert.equal(env.observers.length, observerCount);
  action(reopened).complete(); await env.advance(1000); await reopened.flush();
  assert.equal(env.batches[1].documentId, firstBatch.documentId);
  assert.ok(env.batches[1].batchSequence > firstBatch.batchSequence);
  assert.ok(env.batches[1].timings[0].sequence > firstBatch.timings[0].sequence);
  reopened.dispose();
});

test("overlapping handles retain context and sequence by settlement; failures/cancellations stay null", async () => {
  const env = setup(); value(env.recorder.registerContext(context("context-2", { settingsHash: "c".repeat(64) })));
  const first = action(env.recorder); const second = action(env.recorder, "remote.save", 100, "context-2");
  env.setTime(140); second.complete(); env.setTime(175); first.complete(); first.fail();
  action(env.recorder).fail(); action(env.recorder).cancel();
  await env.recorder.flush();
  const observations = env.batches[0].timings;
  assert.deepEqual(observations.map(item => [item.contextId, item.outcome, item.durationMs, item.sequence]), [
    ["context-2", "complete", 40, 0], ["context-1", "complete", 75, 1],
    ["context-1", "failed", null, 2], ["context-1", "cancelled", null, 3],
  ]);
  assert.equal(observations[0].observedAt, "2026-01-01T00:00:00.140Z");
  assert.ok(value(validateFrontendPerformanceBatch(env.batches[0], operations)));
  env.recorder.dispose();
});

test("app readiness waits for two frames; a stored endpoint avoids metadata delay and additional frames", async () => {
  const env = setup(); const handle = action(env.recorder, "action.ready");
  handle.complete(); await env.recorder.flush(); assert.equal(env.batches.length, 0);
  await env.frame(); await env.recorder.flush(); assert.equal(env.batches.length, 0);
  await env.frame(); await env.recorder.flush(); assert.equal(env.batches[0].timings[0].durationMs, 32);
  env.setTime(2000); action(env.recorder, "page.ready", 0).complete({ completedAt: 85 });
  assert.equal(env.frames.size, 0); await env.recorder.flush();
  assert.equal(env.batches[1].timings[0].durationMs, 85);
  env.recorder.dispose();
});

test("Event Timing needs an unambiguous observed entry and never silently changes precision", async () => {
  const env = setup({ eventTiming: true });
  const observer = env.observers.find(item => item.types.includes("event"));
  observer.emit([{ entryType: "event", startTime: 100.5, duration: 24 }]);
  action(env.recorder, "action.paint").complete(); await env.frame(); await env.frame();
  await env.recorder.flush(); assert.equal(env.batches[0].timings[0].durationMs, 24);
  env.setTime(2000);
  observer.emit([{ entryType: "event", startTime: 2000, duration: 40 }, { entryType: "event", startTime: 2000.5, duration: 48 }]);
  action(env.recorder, "action.paint", 2000).complete(); await env.frame(); await env.frame(); await env.recorder.flush();
  assert.equal(env.batches[1].timings[0].outcome, "unsupported"); assert.equal(env.batches[1].timings[0].durationMs, null);
  assert.equal(env.batches[1].timings[0].precision, "event-to-next-paint"); env.recorder.dispose();
});

test("unsupported drawing/event mechanisms and hidden pages produce unsupported/null", async () => {
  const env = setup(); action(env.recorder, "action.paint").complete();
  env.document.visibilityState = "hidden"; action(env.recorder, "action.ready").complete();
  await env.recorder.flush();
  assert.deepEqual(env.batches[0].timings.map(item => [item.outcome, item.durationMs]), [["unsupported", null], ["unsupported", null]]);
  env.recorder.dispose();
});

test("context snapshots are immutable; collisions, unknown references and exhausted identities reject", () => {
  const env = setup(); const mutable = context("new-context"); const registered = value(env.recorder.registerContext(mutable));
  mutable.scenarioId = "changed";
  assert.equal(registered.scenarioId, "example"); assert.equal(Object.isFrozen(registered), true);
  assert.equal(value(env.recorder.registerContext(context("new-context"))), registered);
  assert.equal(env.recorder.registerContext(mutable).error.diagnosticRecord.detail.condition, "duplicate-identity");
  assert.equal(env.recorder.start("remote.save", { startedAt: 100, contextId: "missing" }).error.diagnosticRecord.detail.condition, "reference-missing");
  assert.equal(env.recorder.start("unknown", { startedAt: 100, contextId: "context-1" }).ok, false);
  for (let index = 2; index < 128; index += 1) value(env.recorder.registerContext(context(`context-${index}`)));
  assert.equal(env.recorder.registerContext(context("overflow")).error.diagnosticRecord.detail.condition, "capacity-exhausted");
  env.recorder.dispose();
});

test("vitals replace queued identity, retain explicit contexts, units and comparison eligibility", async () => {
  const env = setup();
  value(env.recorder.recordVital({ name: "CLS", id: "cls-1", value: 0.2 }, "context-1", false));
  value(env.recorder.recordVital({ name: "CLS", id: "cls-1", value: 0.3 }, "context-1", false));
  value(env.recorder.recordVital({ name: "LCP", id: "lcp-1", value: 300 }, "context-1", true));
  await env.recorder.flush();
  assert.deepEqual(env.batches[0].vitals.map(item => [item.metricId, item.value, item.unit, item.sequence, item.eligibleForComparison]), [["cls-1", 0.3, "score", 1, false], ["lcp-1", 300, "ms", 2, true]]);
  assert.equal(env.batches[0].droppedCount, 0); assert.equal(env.batches[0].timings.length, 0);
  assert.equal(env.recorder.recordVital({ name: "LCP", id: "bad", value: NaN }, "context-1", true).ok, false);
  env.recorder.dispose();
});

test("queued/inflight observations are bounded; sends serialize, throttle and repeat complete contexts", async () => {
  let release;
  const sent = [];
  const env = setup({ send: batch => { sent.push(batch); return new Promise(resolve => { release = resolve; }); } });
  for (let index = 0; index < 257; index += 1) action(env.recorder).complete();
  const firstFlush = env.recorder.flush(); await drain(); assert.equal(sent.length, 1);
  assert.equal(sent[0].timings.length, 32); assert.equal(sent[0].droppedCount, 1);
  await env.advance(1000); void env.recorder.flush(); await drain(); assert.equal(sent.length, 1);
  release(); await firstFlush; await env.advance(0); assert.equal(sent.length, 2);
  assert.equal(sent[1].timings[0].sequence, 32); assert.deepEqual(sent[1].contexts, sent[0].contexts);
  assert.ok(value(validateFrontendPerformanceBatch(sent[1], operations)));
  env.recorder.dispose(); release(); await drain();
});

test("receiver rejection drops once without retry and later batches communicate cumulative loss", async () => {
  const sent = [];
  const env = setup({ send: async batch => { sent.push(batch); if (sent.length === 1) throw Error("private-network-canary"); } });
  action(env.recorder).complete(); await assert.doesNotReject(env.recorder.flush());
  await env.advance(5000); assert.equal(sent.length, 1);
  action(env.recorder).complete(); await env.recorder.flush(); assert.equal(sent.length, 2);
  assert.equal(sent[1].droppedCount, 1); assert.equal(sent[1].timings.length, 1);
  assert.equal(JSON.stringify(sent).includes("private-network-canary"), false);
  env.recorder.dispose();
});

test("invalid late endpoints, open-operation bounds, clock failure and cleanup cannot throw through the app", async () => {
  const env = setup();
  action(env.recorder).complete({ completedAt: 101 });
  for (let index = 0; index < 256; index += 1) action(env.recorder);
  assert.equal(env.recorder.start("remote.save", { startedAt: 100, contextId: "context-1" }).error.diagnosticRecord.detail.condition, "capacity-exhausted");
  await env.recorder.flush(); assert.equal(env.batches[0].droppedCount, 1);
  env.setTime(NaN);
  assert.equal(env.recorder.start("remote.save", { startedAt: 100, contextId: "context-1" }).error.diagnosticRecord.detail.phase, "clock");
  assert.doesNotThrow(() => env.recorder.dispose()); assert.doesNotThrow(() => env.recorder.dispose());
  assert.equal(env.documentListeners.get("visibilitychange").size, 0); assert.equal(env.frames.size, 0);
});

test("maximal validated batches obey encoded transport bytes and context/observation caps", async () => {
  const env = setup();
  for (let index = 0; index < 32; index += 1) {
    const id = `context-${index}`.padEnd(128, "x");
    value(env.recorder.registerContext(context(id, { measurementVersion: "v".repeat(128), environmentId: "e".repeat(128), scenarioId: "s".repeat(128), appId: "a".repeat(64) })));
    action(env.recorder, "remote.save", 100, id).complete();
  }
  await env.recorder.flush();
  assert.equal(env.batches[0].contexts.length, 32); assert.equal(env.batches[0].timings.length, 32);
  assert.ok(Buffer.byteLength(JSON.stringify(env.batches[0]), "utf8") <= 65536);
  env.recorder.dispose();
});

test("automatic web-vitals selects explicit context from sanitized metrics and gates delivery after disposal", async () => {
  const selected = [];
  const env = setup({ paint: true, selectVitalContext: metric => {
    selected.push(metric); return { contextId: "context-1", eligibleForComparison: false };
  } });
  const paints = env.observers.filter(observer => observer.types.includes("paint"));
  for (const observer of paints) observer.emit([{ entryType: "paint", name: "first-contentful-paint", startTime: 120, duration: 0 }]);
  await drain(); await env.recorder.flush();
  assert.equal(selected.length, 1);
  assert.deepEqual(Object.keys(selected[0]), ["name", "id", "value"]);
  assert.equal(env.batches[0].vitals[0].name, "FCP");
  assert.equal(env.batches[0].vitals[0].eligibleForComparison, false);
  env.recorder.dispose();
  for (const observer of paints) observer.emit([{ entryType: "paint", name: "first-contentful-paint", startTime: 180, duration: 0 }]);
  await drain(); assert.equal(selected.length, 1);
});

test("throwing context selectors are isolated, count loss and never expose raw exception text", async () => {
  const env = setup({ paint: true, selectVitalContext: () => { throw Error("selector-private-canary"); } });
  for (const observer of env.observers.filter(item => item.types.includes("paint"))) {
    observer.emit([{ entryType: "paint", name: "first-contentful-paint", startTime: 120, duration: 0 }]);
  }
  await drain(); await env.recorder.flush();
  assert.equal(env.batches[0].droppedCount, 1); assert.equal(env.batches[0].vitals.length, 0);
  assert.equal(JSON.stringify(env.batches).includes("selector-private-canary"), false); env.recorder.dispose();
});

test("disposed in-flight sender cannot overlap a remounted recorder, and exhaustion never wraps", async () => {
  let release;
  const env = setup({ send: () => new Promise(resolve => { release = resolve; }) });
  action(env.recorder).complete(); const pending = env.recorder.flush(); await drain(); env.recorder.dispose();
  assert.equal(createBrowserPerformanceRecorder(env.options).error.diagnosticRecord.detail.condition, "not-active");
  release(); await pending;
  const reopened = value(createBrowserPerformanceRecorder(env.options)); value(reopened.registerContext(context()));
  const registration = env.document[Symbol.for("kanbien.frontend-performance.document.v1")];
  registration.observationSequence = Number.MAX_SAFE_INTEGER;
  action(reopened).complete();
  assert.equal(registration.observationSequence, Number.MAX_SAFE_INTEGER);
  assert.equal(reopened.start("remote.save", { startedAt: 100, contextId: "context-1" }).error.diagnosticRecord.detail.condition, "capacity-exhausted");
  reopened.dispose();
});

test("a drawing timeout settles unsupported and revoked input inspection stays a distinct failure", async () => {
  const env = setup(); action(env.recorder, "action.ready").complete(); await env.advance(1000); await env.recorder.flush();
  assert.equal(env.batches[0].timings[0].outcome, "unsupported"); assert.equal(env.frames.size, 0);
  const revoked = Proxy.revocable({}, {}); revoked.revoke();
  assert.equal(env.recorder.start("remote.save", revoked.proxy).error.code, "FRONTEND_PERFORMANCE_INSPECTION_FAILED");
  env.recorder.dispose();
});

test("module reload shares the document registration and uses captured constructor callbacks", async () => {
  const env = setup();
  const reloaded = await import("../frontend-performance.ts?reload-proof");
  const second = value(reloaded.createBrowserPerformanceRecorder(env.options));
  assert.equal(env.documentListeners.get("visibilitychange").size, 1);
  env.options.send = () => { throw Error("changed-callback-must-not-run"); };
  env.options.selectVitalContext = () => { throw Error("changed-selector-must-not-run"); };
  action(second).complete(); await second.flush(); assert.equal(env.batches.length, 1);
  second.dispose(); env.recorder.dispose();
});

test("drawing cleanup and second-frame scheduling failures cannot escape callbacks", async () => {
  const env = setup();
  action(env.recorder, "action.ready").complete();
  env.view.requestAnimationFrame = () => { throw Error("unavailable-frame"); };
  env.view.cancelAnimationFrame = () => { throw Error("unavailable-cleanup"); };
  await assert.doesNotReject(env.frame()); await env.recorder.flush();
  assert.equal(env.batches[0].timings[0].outcome, "unsupported");
  assert.doesNotThrow(() => env.recorder.dispose());
});
