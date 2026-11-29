import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer, request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { createBrowserPerformanceRecorder } from "@kanbien/platform-frontend-browser/observability";
import { createFrontendPerformanceCollector } from "@kanbien/platform-observability";
import { createFrontendPerformanceHttpHandler } from "@kanbien/platform-observability/frontend-performance-node";

const timestamp = "2026-11-28T12:00:00.000Z";
const source = { schema: "kanbien.frontend-performance-source/v1", appId: "fixture-app",
  sourceId: "a".repeat(64), measurementVersion: "v1", mode: "development" };
const context = { ...source, schema: "kanbien.frontend-performance-context/v1", id: "context",
  environmentId: "local", scenarioId: "save", settingsHash: "b".repeat(64), navigation: "in-app" };
const operation = { name: "save.feedback", category: "action", precision: "event-to-next-paint" };
const batch = { schema: "kanbien.frontend-performance-batch/v1", documentId: "document", batchSequence: 0,
  contexts: [context], droppedCount: 0, vitals: [], timings: [{ id: "document:0", documentId: "document",
    operation: "save.feedback", category: "action", precision: "event-to-next-paint", outcome: "complete",
    durationMs: 150, sequence: 0, observedAt: timestamp, contextId: "context" }] };
const canary = "private-source-token@example.invalid";

function collector(now = () => Date.parse(timestamp)) {
  const result = createFrontendPerformanceCollector({ operations: [operation], requiredOperations: [], now });
  assert.equal(result.ok, true);
  return result.value;
}
async function fixture(run) {
  let handler;
  const server = createServer((incoming, outgoing) => {
    if (!handler(incoming, outgoing)) { outgoing.statusCode = 404; outgoing.end("fixture fallback"); }
  });
  await new Promise((resolve, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", resolve); });
  const origin = `http://127.0.0.1:${server.address().port}`;
  const instance = collector();
  const select = (overrides = {}) => {
    handler = createFrontendPerformanceHttpHandler({ collector: instance, allowedOrigins: [origin], getSource: () => source, ...overrides });
  };
  select();
  try { await run({ origin, instance, select }); }
  finally {
    await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
  }
}
function call(origin, path, { method = "GET", headers = {}, body, chunks } = {}) {
  return new Promise((resolve, reject) => {
    const outgoing = request(`${origin}${path}`, { method, headers }, incoming => {
      const buffers = [];
      incoming.on("data", chunk => buffers.push(chunk));
      incoming.on("end", () => resolve({ status: incoming.statusCode, headers: incoming.headers,
        text: Buffer.concat(buffers).toString("utf8") }));
    });
    outgoing.on("error", reject);
    if (chunks !== undefined) for (const chunk of chunks) outgoing.write(chunk);
    outgoing.end(body);
  });
}
function submission(origin, overrides = {}) {
  return { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify(batch), ...overrides };
}

test("real HTTP submission, report, source and exact fall-through", { timeout: 5000 }, async () => {
  await fixture(async ({ origin, instance }) => {
    const empty = await call(origin, "/__performance/report");
    assert.equal(empty.status, 200);
    assert.equal(JSON.parse(empty.text).qualification, "provisional");
    assert.deepEqual(JSON.parse(empty.text).timings, []);
    for (const path of ["/unrelated", "/__performance/report?forward=http://elsewhere", "/__performance/report/"]) {
      const fallback = await call(origin, path);
      assert.equal(fallback.status, 404);
      assert.equal(fallback.text, "fixture fallback");
    }
    const metadata = await call(origin, "/__performance/context");
    assert.equal(metadata.status, 200);
    assert.deepEqual(JSON.parse(metadata.text), source);
    assert.equal(metadata.headers["cache-control"], "no-store");
    assert.equal(metadata.headers["access-control-allow-origin"], undefined);
    const accepted = await call(origin, "/__performance/observations", submission(origin));
    assert.equal(accepted.status, 200);
    assert.deepEqual(JSON.parse(accepted.text), { accepted: 1, replaced: 0, duplicates: 0, evicted: 0 });
    const duplicate = await call(origin, "/__performance/observations", submission(origin));
    assert.equal(JSON.parse(duplicate.text).duplicates, 1);
    const report = await call(origin, "/__performance/report");
    assert.equal(report.status, 200);
    const saved = JSON.parse(report.text);
    assert.equal(saved.timings.length, 1);
    assert.equal(saved.timings[0].receivedAt, timestamp);
    assert.equal(saved.summaries[0].medianMs, 150);
    assert.equal(saved.summaries[0].budgetStatus, "within-target");
    instance.clear();
    assert.equal(JSON.parse((await call(origin, "/__performance/report")).text).timings.length, 0);
    assert.equal(saved.timings.length, 1, "the previously saved response survives a restart");
    assert.equal((await call(origin, "/__performance/observations", submission(origin))).status, 200);
  });
});

test("loopback host and same-origin access precede body parsing", { timeout: 5000 }, async () => {
  for (const socket of [{ localAddress: "127.0.0.1", remoteAddress: "203.0.113.1" },
    { localAddress: "203.0.113.1", remoteAddress: "127.0.0.1" }]) {
    let sourceCalls = 0;
    const handler = createFrontendPerformanceHttpHandler({ collector: null, allowedOrigins: ["http://127.0.0.1:5194"],
      getSource() { sourceCalls += 1; return source; } });
    const response = { statusCode: 0, setHeader() {}, end() {} };
    assert.equal(handler({ url: "/__performance/context", method: "GET", headers: { host: "127.0.0.1:5194" }, socket, resume() {} }, response), true);
    assert.equal(response.statusCode, 403);
    assert.equal(sourceCalls, 0, "spoofed loopback headers cannot authorize a nonlocal socket");
  }
  await fixture(async ({ origin, instance }) => {
    for (const headers of [
      { Host: "attacker.invalid", Origin: origin },
      { Origin: "http://attacker.invalid" },
      { Origin: "null" },
      { Origin: origin, "Sec-Fetch-Site": "cross-site" },
      { Host: "127.0.0.1:1", Origin: "http://127.0.0.1:1", "X-Forwarded-Host": new URL(origin).host },
    ]) {
      const denied = await call(origin, "/__performance/report", { headers });
      assert.equal(denied.status, 403);
      assert.deepEqual(JSON.parse(denied.text), { error: "Performance access is forbidden." });
    }
    assert.equal((await call(origin, "/__performance/observations", submission(origin, {
      headers: { "Content-Type": "application/json" }, body: canary,
    }))).status, 403);
    assert.equal(instance.report().value.rejectedBatchCount, 0);
    for (const path of ["/__performance/context", "/__performance/report", "/__performance/observations"]) {
      const rejected = await call(origin, path, { method: "OPTIONS", headers: { Origin: origin } });
      assert.equal(rejected.status, 405);
      assert.equal(rejected.headers.allow, path.endsWith("observations") ? "POST" : "GET");
      assert.equal(rejected.headers["access-control-allow-origin"], undefined);
    }
  });
});

test("invalid JSON, schema, content type and streaming byte limits are bounded", { timeout: 5000 }, async () => {
  await fixture(async ({ origin, instance }) => {
    for (const body of ["{", canary, "null", JSON.stringify({ ...batch, extra: canary })]) {
      const response = await call(origin, "/__performance/observations", submission(origin, { body }));
      assert.equal(response.status, 400);
      assert.equal(response.text.includes(canary), false);
    }
    for (const headers of [
      { Origin: origin, "Content-Type": "text/plain" },
      { Origin: origin, "Content-Type": "application/json", "Content-Encoding": "gzip" },
    ]) assert.equal((await call(origin, "/__performance/observations", submission(origin, { headers }))).status, 415);
    const oversized = await call(origin, "/__performance/observations", submission(origin, {
      body: " ".repeat(65537), headers: { Origin: origin, "Content-Type": "application/json", "Content-Length": "65537" },
    }));
    assert.equal(oversized.status, 413);
    const streamed = await call(origin, "/__performance/observations", submission(origin, {
      body: undefined, chunks: [" ".repeat(32768), " ".repeat(32768), "x"],
    }));
    assert.equal(streamed.status, 413);
    assert.equal(instance.report().value.timings.length, 0);
    const accepted = await call(origin, "/__performance/observations", submission(origin));
    assert.equal(accepted.status, 200, "a rejected request does not break the server");
  });
});

test("metadata-only startup and unavailable dependencies expose fixed failures", { timeout: 5000 }, async () => {
  await fixture(async ({ origin, select }) => {
    select({ collector: null });
    assert.equal((await call(origin, "/__performance/context")).status, 200);
    assert.equal((await call(origin, "/__performance/report")).status, 503);
    assert.equal((await call(origin, "/__performance/observations", submission(origin))).status, 503);
    for (const getSource of [() => null, () => ({ ...source, sourceId: canary }), () => { throw Error(canary); }]) {
      select({ getSource });
      const unavailable = await call(origin, "/__performance/context");
      assert.equal(unavailable.status, 503);
      assert.equal(unavailable.text.includes(canary), false);
    }
    select({ collector: collector(() => { throw Error(canary); }) });
    assert.equal((await call(origin, "/__performance/report")).status, 503);
    assert.equal((await call(origin, "/__performance/observations", submission(origin))).status, 503);
    select({ collector: { clear() {}, report() { throw Error(canary); }, accept() { throw Error(canary); } } });
    for (const response of [await call(origin, "/__performance/report"),
      await call(origin, "/__performance/observations", submission(origin))]) {
      assert.equal(response.status, 503);
      assert.equal(response.text.includes(canary), false);
    }
  });
});

test("host configuration rejects missing/hostile fields without invoking getters", { timeout: 5000 }, async () => {
  await fixture(async ({ origin, select }) => {
    let calls = 0;
    const origins = Object.defineProperty([origin], "0", { enumerable: true, get() { calls += 1; throw Error(canary); } });
    for (const overrides of [
      { allowedOrigins: [] }, { allowedOrigins: [origin, "https://example.invalid"] }, { allowedOrigins: origins },
      { collector: undefined }, { collector: {} }, { getSource: undefined },
    ]) {
      select(overrides);
      const response = await call(origin, "/__performance/context");
      assert.equal(response.status, 503);
      assert.equal(response.text.includes(canary), false);
    }
    assert.equal(calls, 0);
    const configuredOrigins = [origin];
    select({ allowedOrigins: configuredOrigins });
    configuredOrigins.length = 0;
    assert.equal((await call(origin, "/__performance/context")).status, 200, "the accepted origin snapshot is used");
  });
});

test("recorder delivery survives receiver replacement through saved command comparisons", { timeout: 30000 }, async t => {
  const temporary = await mkdtemp(join(tmpdir(), "frontend-performance-handoff-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  const root = fileURLToPath(new URL("../../../../", import.meta.url));
  const command = join(root, "scripts/03.product/frontend/performance/script.sh");
  const run = args => promisify(execFile)("bash", [command, ...args], {
    cwd: root, timeout: 10000, maxBuffer: 1024 * 1024,
  });
  const ready = { name: "action.ready", category: "action", precision: "app-ready-estimate" };
  const makeCollector = () => {
    const result = createFrontendPerformanceCollector({ operations: [ready], requiredOperations: [],
      now: () => Date.parse(timestamp) + 5000 });
    assert.equal(result.ok, true);
    return result.value;
  };
  async function recordSample(origin, contextId, durationMs) {
    const metadata = await call(origin, "/__performance/context");
    assert.equal(metadata.status, 200);
    const fullContext = { ...context, ...JSON.parse(metadata.text),
      schema: "kanbien.frontend-performance-context/v1", id: contextId };
    let now = 100;
    const document = { nodeType: 9, visibilityState: "visible", readyState: "complete", prerendering: false,
      addEventListener() {}, removeEventListener() {} };
    document.defaultView = { document, crypto: { randomUUID },
      performance: { timeOrigin: Date.parse(timestamp), now: () => now }, setTimeout: () => 1, clearTimeout() {} };
    const originalDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
    Object.defineProperty(globalThis, "document", { configurable: true, value: document });
    let recorder;
    const deliveries = [];
    try {
      const created = createBrowserPerformanceRecorder({ document, operations: [ready], clock: () => now,
        selectVitalContext: () => undefined,
        send: async outgoing => {
          const response = await call(origin, "/__performance/observations", submission(origin, { body: JSON.stringify(outgoing) }));
          deliveries.push({ batch: outgoing, response });
          if (response.status !== 200) throw Error("Fixture delivery was rejected.");
        } });
      assert.equal(created.ok, true);
      recorder = created.value;
      assert.equal(recorder.registerContext(fullContext).ok, true);
      const started = recorder.start(ready.name, { startedAt: now, contextId });
      assert.equal(started.ok, true);
      now += durationMs;
      started.value.complete({ completedAt: now });
      await recorder.flush();
      // Delivery errors are isolated by the recorder; inspect the actual response outside its callback.
      assert.equal(deliveries.length, 1);
      assert.equal(deliveries[0].batch.timings[0].durationMs, durationMs);
      return deliveries[0];
    } finally {
      recorder?.dispose();
      if (originalDocument) Object.defineProperty(globalThis, "document", originalDocument);
      else delete globalThis.document;
    }
  }
  const beforePath = join(temporary, "before.json");
  const afterPath = join(temporary, "after.json");
  let before;
  let after;
  let originalSaved;
  await fixture(async ({ origin, select }) => {
    select({ collector: makeCollector() });
    const first = await recordSample(origin, "before-context", 1200);
    assert.equal(first.response.status, 200);
    assert.deepEqual(JSON.parse(first.response.text), { accepted: 1, replaced: 0, duplicates: 0, evicted: 0 });
    before = JSON.parse((await run(["capture", "--origin", origin, "--out", beforePath, "--json"])).stdout);
    originalSaved = await readFile(beforePath, "utf8");
    assert.deepEqual(JSON.parse(originalSaved), before);
    assert.deepEqual(before.timings[0].observation, first.batch.timings[0]);
    assert.equal(before.timings[0].receivedAt, "2026-11-28T12:00:05.000Z");
    assert.equal(before.summaries[0].budgetStatus, "above-maximum");

    select({ collector: makeCollector(), getSource: () => ({ ...source, sourceId: "c".repeat(64) }) });
    assert.deepEqual(JSON.parse((await call(origin, "/__performance/report")).text).timings, []);
    assert.equal(await readFile(beforePath, "utf8"), originalSaved, "receiver replacement cannot change saved evidence");
    const second = await recordSample(origin, "after-context", 150);
    assert.equal(second.response.status, 200);
    after = JSON.parse((await run(["capture", "--origin", origin, "--out", afterPath, "--json"])).stdout);
    assert.deepEqual(after.timings[0].observation, second.batch.timings[0]);
    assert.notEqual(before.reportId, after.reportId);
    assert.notEqual(before.documents[0].documentId, after.documents[0].documentId);
    assert.deepEqual(before.summaries[0].sourceIds, [source.sourceId]);
    assert.deepEqual(after.summaries[0].sourceIds, ["c".repeat(64)]);
    assert.equal(after.summaries[0].budgetStatus, "within-target");

    select({ collector: null });
    assert.equal((await recordSample(origin, "unavailable-context", 50)).response.status, 503);
    const unavailablePath = join(temporary, "unavailable.json");
    await assert.rejects(run(["capture", "--origin", origin, "--out", unavailablePath]), error => error.code === 2);
    await assert.rejects(readFile(unavailablePath), { code: "ENOENT" });
  });
  // The receiver is now stopped: comparison reads only the two durable captures.
  const compared = JSON.parse((await run(["compare", "--before", beforePath, "--after", afterPath, "--json"])).stdout);
  assert.equal(compared.beforeReportId, before.reportId);
  assert.equal(compared.afterReportId, after.reportId);
  assert.equal(compared.qualification, "provisional");
  assert.equal(compared.operations.length, 1);
  const delta = compared.operations[0];
  assert.equal(delta.before.completeCount, 1);
  assert.equal(delta.after.completeCount, 1);
  assert.equal(delta.medianDeltaMs, -1050);
  assert.equal(delta.maximumDeltaMs, -1050);
  assert.equal(delta.medianDeltaPercent, -87.5);
  assert.equal(delta.before.p95Ms, null);
  assert.equal(delta.after.p95Ms, null);
  assert.equal(delta.impact, "inconclusive");
  assert.deepEqual(delta.reasons, ["policy-unqualified"]);
  assert.equal(await readFile(beforePath, "utf8"), originalSaved);
  assert.deepEqual(JSON.parse(await readFile(afterPath, "utf8")), after);
});
