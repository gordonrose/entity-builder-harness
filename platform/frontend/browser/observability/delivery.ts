import {
  frontendPerformanceLimits as limits, validateFrontendPerformanceBatch,
  type FrontendPerformanceBatch, type FrontendTiming, type FrontendVital,
  type PerformanceContext, type PerformanceOperationDefinition,
} from "@kanbien/platform-contracts/frontend-performance";

export const recorderCapacity = 256;
export interface DocumentCounters {
  readonly documentId: string;
  observationSequence: number;
  batchSequence: number;
  droppedCount: number;
  exhausted: boolean;
  sending: boolean;
  lastSend: number;
}
type Observation = FrontendTiming | FrontendVital;
export interface Delivery {
  enqueue(observation: Observation): void;
  lost(count?: number): void;
  flush(force?: boolean): Promise<void>;
  dispose(): void;
}

/** Delivery retains only validated observations and never retries a failed batch. */
export function createDelivery(options: {
  counters: DocumentCounters;
  contexts: ReadonlyMap<string, PerformanceContext>;
  operations: readonly PerformanceOperationDefinition[];
  send: (batch: FrontendPerformanceBatch) => Promise<void>;
  now: () => number | undefined;
  schedule: (callback: () => void, milliseconds: number) => number;
  cancel: (timer: number) => void;
}): Delivery {
  const { counters, contexts, operations, send, now, schedule, cancel } = options;
  const queue: Observation[] = [];
  let timer: number | undefined;
  let pending: Promise<void> | undefined;
  let pendingCount = 0;
  let disposed = false;
  let reportedLoss = 0;

  function lost(count = 1): void {
    if (count > Number.MAX_SAFE_INTEGER - counters.droppedCount) {
      counters.exhausted = true;
      return;
    }
    counters.droppedCount += count;
  }
  function scheduleNext(): void {
    if (disposed || pending || timer !== undefined || queue.length === 0) return;
    const timestamp = now();
    if (timestamp === undefined) { lost(queue.length); queue.length = 0; return; }
    try {
      timer = schedule(() => {
        timer = undefined;
        try { void flush(); } catch { lost(queue.length); queue.length = 0; }
      }, Math.max(0, 1000 - (timestamp - counters.lastSend)));
    } catch { lost(queue.length); queue.length = 0; }
  }
  function snapshot(observations: readonly Observation[]): FrontendPerformanceBatch | undefined {
    const referenced = [...new Set(observations.map(value => value.contextId))];
    const checked = validateFrontendPerformanceBatch({
      schema: "kanbien.frontend-performance-batch/v1", documentId: counters.documentId,
      batchSequence: counters.batchSequence, droppedCount: counters.droppedCount,
      contexts: referenced.map(id => contexts.get(id)),
      timings: observations.filter((value): value is FrontendTiming => "operation" in value),
      vitals: observations.filter((value): value is FrontendVital => "metricId" in value),
    }, operations);
    return checked.ok && new TextEncoder().encode(JSON.stringify(checked.value)).byteLength <= limits.batchBytes
      ? checked.value : undefined;
  }
  function flush(force = false): Promise<void> {
    if (disposed) return Promise.resolve();
    if (pending) return pending;
    if (queue.length === 0 && reportedLoss === counters.droppedCount) return Promise.resolve();
    const timestamp = now();
    if (timestamp === undefined || counters.exhausted) {
      lost(queue.length); queue.length = 0; return Promise.resolve();
    }
    if (!force && timestamp - counters.lastSend < 1000) { scheduleNext(); return Promise.resolve(); }
    if (timer !== undefined) { try { cancel(timer); } catch { /* Flush still owns the queued batch. */ } timer = undefined; }
    if (counters.batchSequence === Number.MAX_SAFE_INTEGER) {
      counters.exhausted = true; lost(queue.length); queue.length = 0; return Promise.resolve();
    }
    const selected: Observation[] = [];
    let batch = snapshot(selected);
    while (queue.length > 0 && selected.length < limits.batchObservations) {
      const next = queue[0]!;
      const candidate = snapshot([...selected, next]);
      if (!candidate) {
        if (selected.length > 0) break;
        queue.shift(); lost(); batch = snapshot(selected); continue;
      }
      queue.shift(); selected.push(next); batch = candidate;
    }
    if (!batch) { lost(selected.length); scheduleNext(); return Promise.resolve(); }
    counters.batchSequence += 1;
    pendingCount = selected.length;
    counters.lastSend = timestamp;
    counters.sending = true;
    const outgoing = batch;
    pending = Promise.resolve().then(() => send(outgoing)).then(
      () => { reportedLoss = outgoing.droppedCount; },
      () => { lost(selected.length); },
    ).then(() => { pending = undefined; pendingCount = 0; counters.sending = false; scheduleNext(); });
    return pending;
  }
  return {
    lost, flush,
    enqueue(observation) {
      if (disposed || counters.exhausted) { lost(); return; }
      if ("metricId" in observation) {
        const previous = queue.findIndex(value => "metricId" in value && value.metricId === observation.metricId);
        if (previous >= 0) queue.splice(previous, 1);
      }
      if (queue.length + pendingCount >= recorderCapacity) { lost(); return; }
      queue.push(observation);
      scheduleNext();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (timer !== undefined) { try { cancel(timer); } catch { /* Delivery is already disabled. */ } }
      timer = undefined;
      lost(queue.length); queue.length = 0;
    },
  };
}
