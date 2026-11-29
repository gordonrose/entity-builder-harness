import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from "web-vitals";
import {
  frontendPerformanceLimits as limits, invalidPerformanceRecord, uninspectablePerformanceRecord,
  unavailablePerformanceRecord, validateFrontendOperations, validatePerformanceContext,
  validateFrontendTiming, validateFrontendVital,
  type FrontendPerformanceBatch, type FrontendPerformanceError, type FrontendVital,
  type PerformanceContext, type PerformanceOperationDefinition, type PerformanceResult,
} from "@kanbien/platform-contracts/frontend-performance";
import { createDelivery, recorderCapacity, type DocumentCounters } from "./delivery";
import { createBrowserTiming } from "./timing";

export interface PerformanceOperation {
  complete(observed?: { completedAt: number }): void;
  fail(): void;
  cancel(): void;
}
export interface VitalMeasurement { readonly name: FrontendVital["name"]; readonly id: string; readonly value: number }
export interface VitalContextSelection { readonly contextId: string; readonly eligibleForComparison: boolean }
export interface BrowserPerformanceRecorder {
  registerContext(context: PerformanceContext): PerformanceResult<PerformanceContext>;
  start(operation: string, options: { startedAt: number; contextId: string }): PerformanceResult<PerformanceOperation>;
  recordVital(metric: VitalMeasurement, contextId: string, eligibleForComparison: boolean): PerformanceResult<void>;
  flush(): Promise<void>;
  dispose(): void;
}
export interface BrowserPerformanceRecorderOptions {
  readonly document: Document;
  readonly operations: readonly PerformanceOperationDefinition[];
  readonly send: (batch: FrontendPerformanceBatch) => Promise<void>;
  /** Return undefined when this metric has no known context. Mixed-settings aggregates are ineligible. */
  readonly selectVitalContext: (metric: VitalMeasurement) => VitalContextSelection | undefined;
  readonly clock?: () => number;
}
type Subject = Parameters<typeof invalidPerformanceRecord>[0];
const success = <T>(value: T): PerformanceResult<T> => Object.freeze({ ok: true, value });
const failure = (error: FrontendPerformanceError): PerformanceResult<never> => Object.freeze({ ok: false, error });
const inactive = (subject: Subject) => failure(unavailablePerformanceRecord(subject, "lifecycle", "not-active"));

/** Read exactly the declared data properties; never call supplied accessors. */
function snapshot(raw: unknown, required: readonly string[], optional: readonly string[], subject: Subject): PerformanceResult<Record<string, unknown>> {
  try {
    if (typeof raw !== "object" || raw === null || ![Object.prototype, null].includes(Object.getPrototypeOf(raw)))
      return failure(invalidPerformanceRecord(subject, "root", "object-required"));
    const keys = Reflect.ownKeys(raw);
    if (keys.some(key => typeof key !== "string" || !required.includes(key) && !optional.includes(key))
      || required.some(key => !keys.includes(key))) return failure(invalidPerformanceRecord(subject, "keys", "exact-fields-required"));
    const checked: Record<string, unknown> = Object.create(null);
    for (const key of [...required, ...optional]) {
      if (!keys.includes(key)) continue;
      const descriptor = Object.getOwnPropertyDescriptor(raw, key);
      if (!descriptor?.enumerable || !("value" in descriptor)) return failure(invalidPerformanceRecord(subject, "keys", "data-fields-required"));
      checked[key] = descriptor.value;
    }
    return success(Object.freeze(checked));
  } catch { return failure(uninspectablePerformanceRecord(subject)); }
}

interface Session {
  readonly options: BrowserPerformanceRecorderOptions;
  readonly lease: () => BrowserPerformanceRecorder;
  readonly vital: (metric: Metric) => void;
}
interface DocumentRegistration extends DocumentCounters {
  readonly version: 1;
  vitalsInstalled: boolean;
  active: Session | undefined;
}
// The Document owns registration so module reloads do not duplicate subscriptions.
const registrationKey = Symbol.for("kanbien.frontend-performance.document.v1");

export function createBrowserPerformanceRecorder(raw: BrowserPerformanceRecorderOptions): PerformanceResult<BrowserPerformanceRecorder> {
  const inspected = snapshot(raw, ["document", "operations", "send", "selectVitalContext"], ["clock"], "source");
  if (!inspected.ok) return inspected;
  const input = inspected.value;
  const definitions = validateFrontendOperations(input.operations);
  if (!definitions.ok) return definitions;
  if (typeof input.send !== "function" || typeof input.selectVitalContext !== "function"
    || "clock" in input && typeof input.clock !== "function") return failure(invalidPerformanceRecord("source", "root", "unsupported"));
  const document = input.document as Document;
  const options = Object.freeze({ document, operations: definitions.value,
    send: input.send, selectVitalContext: input.selectVitalContext,
    ...("clock" in input ? { clock: input.clock } : {}),
  }) as BrowserPerformanceRecorderOptions;
  try {
    if (!document || document.nodeType !== 9 || document !== globalThis.document || document.defaultView?.document !== document)
      return failure(invalidPerformanceRecord("source", "root", "unsupported"));
    const own = Object.getOwnPropertyDescriptor(document, registrationKey);
    let registration: DocumentRegistration;
    if (own) {
      if (!("value" in own) || own.value?.version !== 1) return failure(invalidPerformanceRecord("source", "identity", "inconsistent-fields"));
      registration = own.value as DocumentRegistration;
    } else {
      registration = { version: 1, documentId: `fp-${document.defaultView.crypto.randomUUID()}`,
        observationSequence: 0, batchSequence: 0, droppedCount: 0, exhausted: false,
        sending: false, lastSend: -Infinity,
        vitalsInstalled: false, active: undefined };
      Object.defineProperty(document, registrationKey, { value: registration });
    }
    if (registration.exhausted) return failure(unavailablePerformanceRecord("source", "lifecycle", "capacity-exhausted"));
    if (registration.active) {
      const current = registration.active.options;
      if (current.send !== options.send || current.clock !== options.clock || current.selectVitalContext !== options.selectVitalContext
        || JSON.stringify(current.operations) !== JSON.stringify(options.operations))
        return failure(invalidPerformanceRecord("source", "identity", "inconsistent-fields"));
      return success(registration.active.lease());
    }
    if (registration.sending) return inactive("source");
    const session = createSession(options, registration);
    registration.active = session;
    if (!registration.vitalsInstalled) {
      registration.vitalsInstalled = true;
      const report = (metric: Metric) => registration.active?.vital(metric);
      // 6.2.3 returns void, with document-lifetime listeners and observers. Delivery is gated on dispose.
      for (const subscribe of [onCLS, onFCP, onINP, onLCP, onTTFB]) {
        try { subscribe(report, { reportAllChanges: true }); } catch { /* Missing browser evidence stays absent. */ }
      }
    }
    return success(session.lease());
  } catch { return failure(unavailablePerformanceRecord("source", "setup", "dependency-failed")); }
}

function createSession(options: BrowserPerformanceRecorderOptions, counters: DocumentRegistration): Session {
  const { document, operations, send, selectVitalContext } = options;
  const view = document.defaultView!;
  const contexts = new Map<string, PerformanceContext>();
  const open = new Set<() => void>();
  const definitions = new Map(operations.map(value => [value.name, value]));
  let leases = 0;
  let disposed = false;
  let previousTime = -Infinity;
  const clock = options.clock ?? (() => view.performance.now());
  function now(): number | undefined {
    try {
      const value = clock();
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER || value < previousTime) return undefined;
      previousTime = value; return value;
    } catch { return undefined; }
  }
  const delivery = createDelivery({ counters, contexts, operations, send, now,
    schedule: (callback, delay) => view.setTimeout(callback, delay), cancel: timer => view.clearTimeout(timer) });
  const timing = createBrowserTiming(document, now);
  function identity(): PerformanceResult<{ sequence: number; observedAt: string }> {
    if (counters.exhausted || counters.observationSequence === Number.MAX_SAFE_INTEGER) {
      counters.exhausted = true;
      return failure(unavailablePerformanceRecord("timing", "lifecycle", "capacity-exhausted"));
    }
    const timestamp = now();
    if (timestamp === undefined) return failure(unavailablePerformanceRecord("timing", "clock", "dependency-failed"));
    try {
      const observedAt = new Date(view.performance.timeOrigin + timestamp).toISOString();
      return success({ sequence: counters.observationSequence++, observedAt });
    } catch { return failure(unavailablePerformanceRecord("timing", "clock", "dependency-failed")); }
  }
  function recordVital(metric: VitalMeasurement, contextId: string, eligibleForComparison: boolean): PerformanceResult<void> {
    const inspected = snapshot(metric, ["name", "id", "value"], [], "vital");
    if (!inspected.ok) return inspected;
    if (!contexts.has(contextId)) return failure(invalidPerformanceRecord("vital", "context", "reference-missing"));
    const observed = identity();
    if (!observed.ok) return observed;
    const value = inspected.value;
    const checked = validateFrontendVital({ documentId: counters.documentId, metricId: value.id,
      name: value.name, value: value.value, unit: value.name === "CLS" ? "score" : "ms",
      ...observed.value, contextId, eligibleForComparison });
    if (!checked.ok) return checked;
    delivery.enqueue(checked.value); return success(undefined);
  }
  function start(operation: string, rawStart: { startedAt: number; contextId: string }): PerformanceResult<PerformanceOperation> {
    if (counters.exhausted) return failure(unavailablePerformanceRecord("timing", "lifecycle", "capacity-exhausted"));
    const definition = definitions.get(operation);
    if (!definition) return failure(invalidPerformanceRecord("timing", "operation", "reference-missing"));
    const inspected = snapshot(rawStart, ["startedAt", "contextId"], [], "timing");
    if (!inspected.ok) return inspected;
    const { startedAt, contextId } = inspected.value;
    if (typeof contextId !== "string" || !contexts.has(contextId)) return failure(invalidPerformanceRecord("timing", "context", "reference-missing"));
    const timestamp = now();
    if (timestamp === undefined) return failure(unavailablePerformanceRecord("timing", "clock", "dependency-failed"));
    if (typeof startedAt !== "number" || !Number.isFinite(startedAt) || startedAt < 0 || startedAt > timestamp)
      return failure(invalidPerformanceRecord("timing", "timestamp", "out-of-range"));
    if (open.size >= recorderCapacity) return failure(unavailablePerformanceRecord("timing", "lifecycle", "capacity-exhausted"));
    let requested = false;
    let settled = false;
    let cancelWait = () => {};
    function abandon(): void {
      if (settled) return;
      settled = true; cancelWait(); open.delete(abandon); delivery.lost();
    }
    function settle(outcome: "complete" | "failed" | "cancelled" | "unsupported", durationMs: number | null): void {
      if (settled || disposed) return;
      settled = true; open.delete(abandon);
      const observed = identity();
      if (!observed.ok) { delivery.lost(); return; }
      const checked = validateFrontendTiming({ id: `${counters.documentId}:${observed.value.sequence}`,
        documentId: counters.documentId, operation: definition!.name, category: definition!.category,
        precision: definition!.precision, outcome, durationMs, ...observed.value, contextId }, operations);
      if (checked.ok) delivery.enqueue(checked.value); else delivery.lost();
    }
    open.add(abandon);
    return success(Object.freeze({
      complete(observed?: { completedAt: number }) {
        if (requested || settled || disposed) return;
        requested = true;
        try {
          let endpoint: number | undefined;
          if (observed !== undefined) {
            const inspectedEnd = snapshot(observed, ["completedAt"], [], "timing");
            const current = now();
            if (!inspectedEnd.ok || current === undefined) { abandon(); return; }
            const value = inspectedEnd.value.completedAt;
            if (typeof value !== "number" || !Number.isFinite(value) || value < startedAt || value > current) { abandon(); return; }
            endpoint = value;
          }
          cancelWait = timing.complete(definition!.precision, startedAt, endpoint,
            duration => settle(duration === null ? "unsupported" : "complete", duration));
        } catch { abandon(); }
      },
      fail() { if (!requested) { requested = true; settle("failed", null); } },
      cancel() { if (!requested) { requested = true; settle("cancelled", null); } },
    }));
  }
  const onVisibility = () => { try { void delivery.flush(true).catch(() => {}); } catch { /* Optional delivery cannot escape a browser event. */ } };
  try { document.addEventListener("visibilitychange", onVisibility); }
  catch (cause) { timing.dispose(); delivery.dispose(); throw cause; }
  function stop(): void {
    disposed = true;
    counters.active = undefined;
    for (const abandon of open) { try { abandon(); } catch { delivery.lost(); } }
    open.clear(); timing.dispose(); delivery.dispose(); contexts.clear();
    try { document.removeEventListener("visibilitychange", onVisibility); } catch { /* Recording is already disabled. */ }
  }
  return {
    options,
    vital(metric) {
      if (disposed) return;
      try {
        const measurement = Object.freeze({ name: metric.name, id: metric.id, value: metric.value });
        const selected = selectVitalContext(measurement);
        if (selected === undefined) { delivery.lost(); return; }
        const inspected = snapshot(selected, ["contextId", "eligibleForComparison"], [], "vital");
        if (!inspected.ok) { delivery.lost(); return; }
        const { contextId, eligibleForComparison } = inspected.value;
        if (typeof contextId !== "string" || typeof eligibleForComparison !== "boolean") { delivery.lost(); return; }
        const result = recordVital(measurement, contextId, eligibleForComparison);
        if (!result.ok) delivery.lost();
      } catch { delivery.lost(); }
    },
    lease() {
      leases += 1;
      let released = false;
      return Object.freeze({
        registerContext(rawContext: PerformanceContext) {
          if (released || disposed) return inactive("context");
          const checked = validatePerformanceContext(rawContext);
          if (!checked.ok) return checked;
          const previous = contexts.get(checked.value.id);
          if (previous) return JSON.stringify(previous) === JSON.stringify(checked.value) ? success(previous)
            : failure(invalidPerformanceRecord("context", "identity", "duplicate-identity"));
          if (contexts.size >= limits.contexts) return failure(unavailablePerformanceRecord("context", "lifecycle", "capacity-exhausted"));
          contexts.set(checked.value.id, checked.value); return checked;
        },
        start: (operation: string, options: { startedAt: number; contextId: string }) => released || disposed ? inactive("timing") : start(operation, options),
        recordVital: (metric: VitalMeasurement, contextId: string, eligible: boolean) => released || disposed ? inactive("vital") : recordVital(metric, contextId, eligible),
        async flush() { if (!released && !disposed) { try { await delivery.flush(); } catch { /* The user's operation remains independent. */ } } },
        dispose() { if (!released) { released = true; if (--leases === 0) stop(); } },
      });
    },
  };
}
