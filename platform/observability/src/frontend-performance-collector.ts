import {
  frontendPerformanceLimits as limits, invalidPerformanceRecord, uninspectablePerformanceRecord,
  unavailablePerformanceRecord, validateFrontendOperations, validateRequiredPerformanceOperations,
  validateFrontendPerformanceBatch, validateFrontendPerformanceReport,
  type FrontendPerformanceBatch, type FrontendPerformanceReceipt, type FrontendPerformanceReport,
  type FrontendTiming, type FrontendVital, type PerformanceContext, type PerformanceOperationDefinition,
  type PerformanceResult, type ReceivedTiming, type ReceivedVital, type RequiredPerformanceOperation,
} from "@kanbien/platform-contracts/frontend-performance";
import { performanceGroupKey, summarizeFrontendPerformance } from "./frontend-performance-statistics";

export interface FrontendPerformanceCollector {
  accept(raw: unknown): PerformanceResult<FrontendPerformanceReceipt>;
  report(): PerformanceResult<FrontendPerformanceReport>;
  clear(): void;
}

export interface FrontendPerformanceCollectorOptions {
  readonly operations: readonly PerformanceOperationDefinition[];
  readonly requiredOperations: readonly RequiredPerformanceOperation[];
  readonly now: () => number;
  readonly maximumObservations?: number;
  readonly maximumContexts?: number;
  readonly maximumDocuments?: number;
  readonly liveAgeMs?: number;
}

interface DocumentHistory {
  readonly latest: FrontendPerformanceBatch;
  readonly payload: string;
  readonly highWater: number;
  readonly droppedCount: number;
}
type Observation = { readonly kind: "timing"; readonly receipt: ReceivedTiming }
  | { readonly kind: "vital"; readonly receipt: ReceivedVital };
type Subject = Parameters<typeof invalidPerformanceRecord>[0];
type Field = Parameters<typeof invalidPerformanceRecord>[1];
type Condition = Parameters<typeof invalidPerformanceRecord>[2];

function invalid(subject: Subject, field: Field, condition: Condition): PerformanceResult<never> {
  return { ok: false, error: invalidPerformanceRecord(subject, field, condition) };
}
function identity(value: FrontendTiming | FrontendVital): string {
  return "id" in value ? `timing:${value.id}` : JSON.stringify(["vital", value.documentId, value.metricId]);
}
function same(left: unknown, right: unknown): boolean {
  // Only Contracts-owned plain snapshots reach this function.
  return JSON.stringify(left) === JSON.stringify(right);
}

export function createFrontendPerformanceCollector(options: FrontendPerformanceCollectorOptions): PerformanceResult<FrontendPerformanceCollector> {
  try {
    if (options === null || typeof options !== "object"
      || ![Object.prototype, null].includes(Object.getPrototypeOf(options))) {
      return invalid("operations", "root", "object-required");
    }
    const allowed = ["operations", "requiredOperations", "now", "maximumObservations", "maximumContexts", "maximumDocuments", "liveAgeMs"];
    const values: Record<string, unknown> = Object.create(null);
    for (const key of Reflect.ownKeys(options)) {
      if (typeof key !== "string" || !allowed.includes(key)) return invalid("operations", "keys", "exact-fields-required");
      const descriptor = Object.getOwnPropertyDescriptor(options, key);
      if (descriptor === undefined || !descriptor.enumerable || !("value" in descriptor)) {
        return invalid("operations", "keys", "data-fields-required");
      }
      values[key] = descriptor.value;
    }
    const operations = validateFrontendOperations(values.operations);
    if (!operations.ok) return operations;
    const requirements = validateRequiredPerformanceOperations(values.requiredOperations, operations.value);
    if (!requirements.ok) return requirements;
    if (typeof values.now !== "function") return invalid("operations", "timestamp", "invalid-format");
    const bounds = [
      ["maximumObservations", limits.retainedObservations], ["maximumContexts", limits.contexts],
      ["maximumDocuments", limits.documents], ["liveAgeMs", Number.MAX_SAFE_INTEGER],
    ] as const;
    for (const [key, ceiling] of bounds) {
      const value = values[key];
      if (value !== undefined && (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1 || value > ceiling)) {
        return invalid("operations", key === "liveAgeMs" ? "timestamp" : "collection", "out-of-range");
      }
    }
    const selected = {
      operations: operations.value, requiredOperations: requirements.value, now: values.now as () => number,
      maximumObservations: values.maximumObservations as number | undefined ?? limits.retainedObservations,
      maximumContexts: values.maximumContexts as number | undefined ?? limits.contexts,
      maximumDocuments: values.maximumDocuments as number | undefined ?? limits.documents,
      liveAgeMs: values.liveAgeMs as number | undefined ?? 15 * 60 * 1000,
    };
    let instanceId: string;
    try { instanceId = globalThis.crypto.randomUUID(); }
    catch { return { ok: false, error: unavailablePerformanceRecord("operations", "setup", "dependency-failed") }; }
    return { ok: true, value: collector(selected, instanceId) };
  } catch {
    return { ok: false, error: uninspectablePerformanceRecord("operations") };
  }
}

function collector(options: Required<FrontendPerformanceCollectorOptions>, instanceId: string): FrontendPerformanceCollector {
  let contexts = new Map<string, PerformanceContext>();
  let documents = new Map<string, DocumentHistory>();
  let observations = new Map<string, Observation>();
  let collectorDroppedCount = 0;
  let rejectedBatchCount = 0;
  let counterExhausted = false;
  let lastClock: number | undefined;
  let reportSequence = 0;

  function clock(subject: "batch" | "report"): PerformanceResult<{ milliseconds: number; iso: string }> {
    let milliseconds: number;
    try { milliseconds = options.now(); }
    catch { return { ok: false, error: unavailablePerformanceRecord(subject, "clock", "dependency-failed") }; }
    if (!Number.isSafeInteger(milliseconds) || milliseconds < -62167219200000 || milliseconds > 253402300799999) {
      return invalid(subject, "timestamp", "out-of-range");
    }
    if (lastClock !== undefined && milliseconds < lastClock) return invalid(subject, "timestamp", "inconsistent-fields");
    return { ok: true, value: { milliseconds, iso: new Date(milliseconds).toISOString() } };
  }
  function reject(failure: PerformanceResult<never>): PerformanceResult<FrontendPerformanceReceipt> {
    if (rejectedBatchCount === Number.MAX_SAFE_INTEGER) counterExhausted = true;
    else rejectedBatchCount += 1;
    return failure;
  }
  function expired(now: number): Map<string, Observation> {
    return new Map([...observations].filter(([, value]) => now - Date.parse(value.receipt.receivedAt) <= options.liveAgeMs));
  }
  function totalLoss(history: ReadonlyMap<string, DocumentHistory>, collectorLoss: number): number {
    let total = collectorLoss;
    for (const document of history.values()) total += document.droppedCount;
    return total;
  }
  function receipt(accepted: number, replaced: number, duplicates: number, evicted = 0): PerformanceResult<FrontendPerformanceReceipt> {
    return { ok: true, value: Object.freeze({ accepted, replaced, duplicates, evicted }) };
  }

  function accept(raw: unknown): PerformanceResult<FrontendPerformanceReceipt> {
    const checked = validateFrontendPerformanceBatch(raw, options.operations);
    if (!checked.ok) return reject(checked);
    const batch = checked.value;
    const count = batch.timings.length + batch.vitals.length;
    const previous = documents.get(batch.documentId);
    const payload = JSON.stringify(batch);
    if (previous !== undefined && batch.batchSequence <= previous.latest.batchSequence) {
      if (batch.batchSequence === previous.latest.batchSequence && payload !== previous.payload) {
        return reject(invalid("batch", "identity", "inconsistent-fields"));
      }
      return receipt(0, 0, count);
    }
    if (counterExhausted) return reject(invalid("batch", "loss", "out-of-range"));
    const candidateContexts = new Map(contexts);
    for (const context of batch.contexts) {
      const existing = contexts.get(context.id);
      if (existing !== undefined && !same(existing, context)) return reject(invalid("batch", "context", "inconsistent-fields"));
      candidateContexts.set(context.id, context);
    }
    if (candidateContexts.size > options.maximumContexts
      || previous === undefined && documents.size === options.maximumDocuments) {
      return reject(invalid("batch", "collection", "out-of-range"));
    }
    const time = clock("batch");
    if (!time.ok) return reject(time);
    const candidate = expired(time.value.milliseconds);
    let removed = observations.size - candidate.size;
    const retainedSequences = new Map<string, Observation>();
    for (const item of observations.values()) {
      retainedSequences.set(`${item.receipt.observation.documentId}:${item.receipt.observation.sequence}`, item);
    }
    const incoming: Observation[] = [
      ...batch.timings.map(observation => ({ kind: "timing" as const, receipt: { receivedAt: time.value.iso, observation } })),
      ...batch.vitals.map(observation => ({ kind: "vital" as const, receipt: { receivedAt: time.value.iso, observation } })),
    ].sort((left, right) => left.receipt.observation.sequence - right.receipt.observation.sequence);
    let accepted = 0;
    let replaced = 0;
    let duplicates = 0;
    let highWater = previous?.highWater ?? -1;
    for (const item of incoming) {
      const value = item.receipt.observation;
      const existingSequence = retainedSequences.get(`${value.documentId}:${value.sequence}`);
      if (existingSequence !== undefined) {
        if (existingSequence.kind !== item.kind || !same(existingSequence.receipt.observation, value)) {
          return reject(invalid("batch", "identity", "inconsistent-fields"));
        }
        duplicates += 1;
        continue;
      }
      if (value.sequence <= (previous?.highWater ?? -1)) { duplicates += 1; continue; }
      const key = identity(value);
      const existing = observations.get(key);
      if (item.kind === "vital" && existing?.kind === "vital") {
        const old = existing.receipt.observation;
        const next = item.receipt.observation;
        if (old.name !== next.name || old.unit !== next.unit) return reject(invalid("batch", "metric", "inconsistent-fields"));
        if (next.eligibleForComparison && (!old.eligibleForComparison || old.contextId !== next.contextId)) {
          return reject(invalid("batch", "qualification", "inconsistent-fields"));
        }
        if (candidate.has(key)) replaced += 1;
        else accepted += 1;
      } else accepted += 1;
      candidate.delete(key);
      candidate.set(key, item);
      highWater = Math.max(highWater, value.sequence);
    }
    const evicted = Math.max(0, candidate.size - options.maximumObservations);
    for (let index = 0; index < evicted; index += 1) candidate.delete(candidate.keys().next().value!);
    removed += evicted;
    const candidateDocuments = new Map(documents);
    candidateDocuments.set(batch.documentId, { latest: batch, payload, highWater,
      droppedCount: Math.max(previous?.droppedCount ?? 0, batch.droppedCount) });
    const loss = collectorDroppedCount + removed;
    if (!Number.isSafeInteger(totalLoss(candidateDocuments, loss))) return reject(invalid("batch", "loss", "out-of-range"));
    const groups = new Set(options.requiredOperations.map(value => performanceGroupKey(value.scope, value.operation)));
    for (const item of candidate.values()) if (item.kind === "timing") {
      const value = item.receipt.observation;
      groups.add(performanceGroupKey(candidateContexts.get(value.contextId)!, value.operation));
    }
    if (groups.size > limits.summaryGroups) return reject(invalid("batch", "summary", "out-of-range"));
    contexts = candidateContexts;
    documents = candidateDocuments;
    observations = candidate;
    collectorDroppedCount = loss;
    lastClock = time.value.milliseconds;
    return receipt(accepted, replaced, duplicates, evicted);
  }

  function report(): PerformanceResult<FrontendPerformanceReport> {
    const time = clock("report");
    if (!time.ok) return time;
    if (counterExhausted || reportSequence === Number.MAX_SAFE_INTEGER) return invalid("report", "count", "out-of-range");
    const candidate = expired(time.value.milliseconds);
    const loss = collectorDroppedCount + observations.size - candidate.size;
    const droppedCount = totalLoss(documents, loss);
    if (!Number.isSafeInteger(droppedCount)) return invalid("report", "loss", "out-of-range");
    const timings: ReceivedTiming[] = [];
    const vitals: ReceivedVital[] = [];
    for (const item of candidate.values()) {
      if (item.kind === "timing") timings.push(item.receipt);
      else vitals.push(item.receipt);
    }
    const value = { schema: "kanbien.frontend-performance-report/v1" as const,
      reportId: `${instanceId}:${reportSequence}`, capturedAt: time.value.iso, qualification: "provisional" as const,
      operations: options.operations, requiredOperations: options.requiredOperations,
      documents: [...documents].map(([documentId, history]) => ({ documentId, droppedCount: history.droppedCount })),
      contexts: [...contexts.values()], timings, vitals, collectorDroppedCount: loss, rejectedBatchCount, droppedCount };
    const checked = validateFrontendPerformanceReport({ ...value, summaries: summarizeFrontendPerformance(value) });
    if (!checked.ok) return checked;
    observations = candidate;
    collectorDroppedCount = loss;
    lastClock = time.value.milliseconds;
    reportSequence += 1;
    return checked;
  }

  return Object.freeze({ accept, report, clear() {
    contexts.clear(); documents.clear(); observations.clear();
    collectorDroppedCount = 0; rejectedBatchCount = 0; counterExhausted = false; lastClock = undefined;
    // Report identities remain distinct across clear(), even at the same time.
  } });
}
