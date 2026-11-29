import { deepEqual, equal, notEqual, ok } from "node:assert/strict";
import type {
  ComparisonScope, FrontendPerformanceBatch, FrontendPerformanceReport, FrontendTiming, FrontendVital,
  PerformanceContext, PerformanceOperationDefinition, PerformanceResult,
} from "@kanbien/platform-contracts/frontend-performance";
import {
  compareFrontendPerformance, createFrontendPerformanceCollector, validateSavedFrontendPerformanceReport,
  type FrontendPerformanceCollectorOptions,
} from "../../src/index";

const timestamp = "2026-11-28T12:00:00.000Z";
const epoch = Date.parse(timestamp);
const canary = "private-source-token@example.invalid";
const definitions: readonly PerformanceOperationDefinition[] = [
  { name: "save.feedback", category: "action", precision: "event-to-next-paint" },
  { name: "page.ready", category: "page", precision: "app-ready-estimate" },
  { name: "save.remote", category: "remote", precision: "app-completion" },
];
function context(id = "context", overrides: Partial<PerformanceContext> = {}): PerformanceContext {
  return { schema: "kanbien.frontend-performance-context/v1", id, appId: "fixture-app", sourceId: "a".repeat(64),
    measurementVersion: "v1", mode: "development", environmentId: "local", scenarioId: "save",
    settingsHash: "b".repeat(64), navigation: "in-app", ...overrides };
}
function scope(value = context()): ComparisonScope {
  const { appId, measurementVersion, mode, environmentId, scenarioId, settingsHash, navigation } = value;
  return { appId, measurementVersion, mode, environmentId, scenarioId, settingsHash, navigation };
}
function timing(sequence = 0, durationMs = 150, documentId = "document", overrides: Partial<FrontendTiming> = {}): FrontendTiming {
  return { id: `${documentId}:${sequence}`, documentId, operation: "save.feedback", category: "action",
    outcome: "complete", durationMs, precision: "event-to-next-paint", sequence, observedAt: timestamp,
    contextId: "context", ...overrides };
}
function vital(sequence = 0, overrides: Partial<FrontendVital> = {}): FrontendVital {
  return { documentId: "document", metricId: "metric", name: "LCP", value: 1000, unit: "ms", sequence,
    observedAt: timestamp, contextId: "context", eligibleForComparison: true, ...overrides };
}
function batch(batchSequence = 0, timings: readonly FrontendTiming[] = [timing()],
  overrides: Partial<FrontendPerformanceBatch> = {}): FrontendPerformanceBatch {
  return { schema: "kanbien.frontend-performance-batch/v1", documentId: "document", batchSequence,
    contexts: timings.length === 0 ? [] : [context()], timings, vitals: [], droppedCount: 0, ...overrides };
}
function options(overrides: Partial<FrontendPerformanceCollectorOptions> = {}): FrontendPerformanceCollectorOptions {
  return { operations: definitions, requiredOperations: [{ scope: scope(), operation: "save.feedback" }], now: () => epoch, ...overrides };
}
function accepted<T>(result: PerformanceResult<T>): T {
  if (!result.ok) throw new Error(`Unexpected failure: ${JSON.stringify(result.error)}`);
  return result.value;
}
function rejected(result: PerformanceResult<unknown>, subject: string, field: string, condition: string): void {
  equal(result.ok, false);
  if (result.ok) throw new Error("Expected rejection");
  equal(result.error.code, "FRONTEND_PERFORMANCE_INVALID");
  equal(result.error.defaultMessage, "Performance record is invalid.");
  equal(result.error.diagnosticRecord.code, "platform-contracts.frontend-performance.input-rejected");
  equal(result.error.diagnosticRecord.definitionVersion, 1);
  deepEqual(result.error.diagnosticRecord.detail, { subject, field, condition, effect: "rejected" });
  equal(JSON.stringify(result.error).includes(canary), false);
}
function unavailable(result: PerformanceResult<unknown>, subject: string, phase: string): void {
  equal(result.ok, false);
  if (result.ok) throw new Error("Expected unavailable");
  equal(result.error.code, "FRONTEND_PERFORMANCE_UNAVAILABLE");
  equal(result.error.diagnosticRecord.code, "platform-contracts.frontend-performance.unavailable");
  deepEqual(result.error.diagnosticRecord.detail, { subject, phase, condition: "dependency-failed", effect: "value-not-produced" });
  equal(JSON.stringify(result.error).includes(canary), false);
}
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

// Configuration is checked before the clock is invoked, and accepted snapshots
// cannot subsequently change when a caller mutates its configuration.
let clockCalls = 0;
for (const [field, ceiling] of [["maximumObservations", 10000], ["maximumContexts", 128], ["maximumDocuments", 64]] as const) {
  for (const value of [0, -1, 1.5, Infinity, ceiling + 1, "2", null]) {
    rejected(createFrontendPerformanceCollector(options({ [field]: value, now: () => { clockCalls += 1; return epoch; } } as never)),
      "operations", "collection", "out-of-range");
  }
}
equal(clockCalls, 0);
rejected(createFrontendPerformanceCollector(options({ liveAgeMs: 0 })), "operations", "timestamp", "out-of-range");
rejected(createFrontendPerformanceCollector(options({ now: null as never })), "operations", "timestamp", "invalid-format");
rejected(createFrontendPerformanceCollector(options({ operations: [] })), "operations", "collection", "out-of-range");
rejected(createFrontendPerformanceCollector(options({ requiredOperations: [{ scope: scope(), operation: "unknown" }] })),
  "requirements", "operation", "reference-missing");
let getterCalls = 0;
const hostile = Object.defineProperty(options(), "now", { enumerable: true, get() { getterCalls += 1; throw Error(canary); } });
rejected(createFrontendPerformanceCollector(hostile), "operations", "keys", "data-fields-required");
equal(getterCalls, 0);
const proxy = new Proxy({}, { ownKeys() { throw Error(canary); } });
const inspection = createFrontendPerformanceCollector(proxy as never);
equal(inspection.ok, false);
if (!inspection.ok) equal(inspection.error.code, "FRONTEND_PERFORMANCE_INSPECTION_FAILED");
const originalCrypto = Object.getOwnPropertyDescriptor(globalThis, "crypto");
try {
  Object.defineProperty(globalThis, "crypto", { configurable: true,
    value: { randomUUID() { throw Error(canary); } } });
  unavailable(createFrontendPerformanceCollector(options()), "operations", "setup");
} finally {
  if (originalCrypto) Object.defineProperty(globalThis, "crypto", originalCrypto);
  else Reflect.deleteProperty(globalThis, "crypto");
}
const mutable = clone(definitions) as PerformanceOperationDefinition[];
const frozenSetup = accepted(createFrontendPerformanceCollector(options({ operations: mutable })));
mutable.splice(0);
accepted(frozenSetup.accept(batch()));
equal(accepted(frozenSetup.report()).operations.length, 3);

// Trusted requirements produce explicit missing coverage before any batch.
const initial = accepted(createFrontendPerformanceCollector(options()));
const empty = accepted(initial.report());
equal(empty.summaries[0]!.budgetStatus, "unavailable");
deepEqual(empty.summaries[0]!.sourceIds, []);
equal(empty.summaries[0]!.medianMs, null);
equal(empty.qualification, "provisional");
equal(accepted(createFrontendPerformanceCollector(options({ requiredOperations: [] }))).report().ok, true);
notEqual(empty.reportId, accepted(initial.report()).reportId);
notEqual(empty.reportId, accepted(accepted(createFrontendPerformanceCollector(options())).report()).reportId);

// Atomic validation, exact latest replay and stale high-water handling.
const recorder = accepted(createFrontendPerformanceCollector(options({ maximumObservations: 2 })));
const first = batch(0, [timing(0, 200), timing(1, 400)], { droppedCount: 2 });
deepEqual(accepted(recorder.accept(first)), { accepted: 2, replaced: 0, duplicates: 0, evicted: 0 });
deepEqual(accepted(recorder.accept(clone(first))), { accepted: 0, replaced: 0, duplicates: 2, evicted: 0 });
rejected(recorder.accept(batch(0, [timing(0, 201)])), "batch", "identity", "inconsistent-fields");
equal(accepted(recorder.report()).timings[0]!.observation.durationMs, 200);
const second = batch(1, [timing(2, 401)], { droppedCount: 2 });
equal(accepted(recorder.accept(second)).evicted, 1);
const saved = accepted(recorder.report());
equal(saved.droppedCount, 3);
equal(saved.rejectedBatchCount, 1);
deepEqual(saved.timings.map(value => value.observation.sequence), [1, 2]);
equal(saved.summaries[0]!.aboveMaximumCount, 1);
equal(saved.summaries[0]!.budgetStatus, "above-maximum");
accepted(recorder.accept(batch(2, [timing(0, 999)], { droppedCount: 1 })));
equal(accepted(recorder.report()).droppedCount, 3, "cumulative loss cannot decrease or be repeatedly summed");
deepEqual(accepted(recorder.report()).timings.map(value => value.observation.sequence), [1, 2], "evicted sequence is never reinserted");
accepted(recorder.accept(first));
equal(accepted(recorder.report()).timings.length, 2, "older batches are ignored");
rejected(recorder.accept(batch(3, [timing(3), timing(2, 999)])), "batch", "identity", "inconsistent-fields");
deepEqual(accepted(recorder.report()).timings.map(value => value.observation.sequence), [1, 2], "no partial acceptance before a collision");
accepted(recorder.accept(batch(3, [timing(3), timing(2, 401)])));
equal(accepted(recorder.report()).timings.length, 2, "a rejected batch did not advance latest sequence");

// Context/document histories survive eviction and expiry, and reset together.
let now = epoch;
const bounded = accepted(createFrontendPerformanceCollector(options({ maximumContexts: 1, maximumDocuments: 1,
  maximumObservations: 1, liveAgeMs: 10, now: () => now })));
accepted(bounded.accept(batch()));
now += 11;
const expired = accepted(bounded.report());
equal(expired.timings.length, 0);
equal(expired.collectorDroppedCount, 1);
equal(expired.contexts.length, 1);
equal(expired.documents.length, 1);
rejected(bounded.accept(batch(1, [timing(1)], { contexts: [context("context", { sourceId: "c".repeat(64) })] })),
  "batch", "context", "inconsistent-fields");
rejected(bounded.accept(batch(1, [timing(1, 100, "document", { contextId: "another" })], { contexts: [context("another")] })),
  "batch", "collection", "out-of-range");
rejected(bounded.accept(batch(1, [timing(1, 100, "another")], { documentId: "another" })), "batch", "collection", "out-of-range");
bounded.clear();
accepted(bounded.accept(batch()));
const restarted = accepted(bounded.report());
equal(restarted.timings.length, 1);
equal(restarted.droppedCount, 0);
equal(restarted.rejectedBatchCount, 0);
equal(saved.timings.length, 2, "clearing live state does not mutate saved snapshots");
accepted(validateSavedFrontendPerformanceReport(saved));

// Higher vital sequences replace one metric; stale values cannot inflate samples.
const vitals = accepted(createFrontendPerformanceCollector(options()));
accepted(vitals.accept(batch(0, [], { contexts: [context()], vitals: [vital()] })));
deepEqual(accepted(vitals.accept(batch(1, [], { contexts: [context()], vitals: [vital(1, { value: 1200 })] }))),
  { accepted: 0, replaced: 1, duplicates: 0, evicted: 0 });
accepted(vitals.accept(batch(2, [], { contexts: [context()], vitals: [vital(0, { value: 999 })] })));
equal(accepted(vitals.report()).vitals[0]!.observation.value, 1200);
equal(accepted(vitals.report()).vitals.length, 1);
rejected(vitals.accept(batch(3, [timing(1)])), "batch", "identity", "inconsistent-fields");
rejected(vitals.accept(batch(3, [], { contexts: [context()], vitals: [vital(2, { name: "INP" })] })),
  "batch", "metric", "inconsistent-fields");
rejected(vitals.accept(batch(3, [], { contexts: [context("changed")], vitals: [vital(2, { contextId: "changed" })] })),
  "batch", "qualification", "inconsistent-fields");
accepted(vitals.accept(batch(3, [], { contexts: [context("changed")],
  vitals: [vital(2, { contextId: "changed", eligibleForComparison: false })] })));
equal(accepted(vitals.report()).vitals[0]!.observation.eligibleForComparison, false);

// Receipt age, not the browser timestamp, governs freshness. Clock failures do
// not become malformed input; reversal cannot produce a passing live snapshot.
now = epoch;
const freshness = accepted(createFrontendPerformanceCollector(options({ now: () => now, liveAgeMs: 10 })));
accepted(freshness.accept(batch(0, [timing(0, 100, "document", { observedAt: "2000-01-01T00:00:00.000Z" })])));
now += 10;
equal(accepted(freshness.report()).timings.length, 1);
now -= 1;
rejected(freshness.report(), "report", "timestamp", "inconsistent-fields");
now = epoch + 11;
equal(accepted(freshness.report()).summaries[0]!.budgetStatus, "unavailable");
const failedClock = accepted(createFrontendPerformanceCollector(options({ now() { throw Error(canary); } })));
unavailable(failedClock.report(), "report", "clock");
unavailable(failedClock.accept(batch()), "batch", "clock");
for (const value of [NaN, Infinity, -62167219200001, 1.5, 253402300800000]) {
  rejected(accepted(createFrontendPerformanceCollector(options({ now: () => value }))).report(), "report", "timestamp", "out-of-range");
}
equal(accepted(accepted(createFrontendPerformanceCollector(options({ now: () => -1 }))).report()).capturedAt,
  "1969-12-31T23:59:59.999Z", "the collector preserves the Contracts four-digit-year timestamp range");

// Numeric statistics preserve exact budgets, independent remote completion and
// every failure count, rather than treating a small median as a budget pass.
function captured(durations: readonly number[], documentId: string, extra: Partial<FrontendPerformanceCollectorOptions> = {},
  ctx = context()): FrontendPerformanceReport {
  const instance = accepted(createFrontendPerformanceCollector(options(extra)));
  accepted(instance.accept(batch(0, durations.map((duration, sequence) => timing(sequence, duration, documentId, { contextId: ctx.id })),
    { documentId, contexts: [ctx] })));
  return accepted(instance.report());
}
const stats = captured([0, 200, 400, 401], "stats").summaries[0]!;
equal(stats.medianMs, 300);
equal(stats.maximumMs, 401);
equal(stats.aboveTargetCount, 2);
equal(stats.aboveMaximumCount, 1);
equal(stats.budgetStatus, "above-maximum");
const remote = accepted(createFrontendPerformanceCollector(options()));
accepted(remote.accept(batch(0, [timing(0, 150), timing(1, 900, "document", {
  operation: "save.remote", category: "remote", precision: "app-completion" })])));
const remoteReport = accepted(remote.report());
equal(remoteReport.summaries.find(value => value.operation === "save.feedback")!.budgetStatus, "within-target");
equal(remoteReport.summaries.find(value => value.operation === "save.remote")!.budgetStatus, "not-budgeted");
equal(remoteReport.summaries.find(value => value.operation === "save.remote")!.aboveMaximumCount, null);
const failureCounts = accepted(createFrontendPerformanceCollector(options()));
accepted(failureCounts.accept(batch(0, [timing(), ...(["failed", "cancelled", "unsupported"] as const)
  .map((outcome, index) => timing(index + 1, 0, "document", { outcome, durationMs: null }))])));
const failureSummary = accepted(failureCounts.report()).summaries[0]!;
deepEqual([failureSummary.failedCount, failureSummary.cancelledCount, failureSummary.unsupportedCount], [1, 1, 1]);
equal(failureSummary.budgetStatus, "unavailable");

// Saved report validation rejects forged numeric summaries even when shape,
// counts and references are otherwise correct. Baseline age never expires here.
const before = captured([100, 200, 300], "before");
const after = captured([80, 160, 240], "after", { now: () => epoch + 30 * 60 * 1000 }, context("context", { sourceId: "c".repeat(64) }));
for (const [key, value] of [["medianMs", 199], ["maximumMs", 299], ["aboveTargetCount", 0]] as const) {
  const forged = { ...before, summaries: before.summaries.map(summary => ({ ...summary, [key]: value })) };
  rejected(validateSavedFrontendPerformanceReport(forged), "report", "summary", "inconsistent-fields");
}
const improvement = accepted(compareFrontendPerformance(before, after));
equal(improvement.beforeReportId, before.reportId);
equal(improvement.afterReportId, after.reportId);
deepEqual(improvement.operations[0]!.reasons, ["policy-unqualified"]);
equal(improvement.operations[0]!.medianDeltaMs, -40);
equal(improvement.operations[0]!.medianDeltaPercent, -20);
equal(improvement.operations[0]!.maximumDeltaMs, -60);
equal(improvement.operations[0]!.impact, "inconclusive");
equal(improvement.operations[0]!.after.p95Ms, null);
equal(accepted(compareFrontendPerformance(after, before)).operations[0]!.medianDeltaMs, 40);
equal(accepted(compareFrontendPerformance(before, captured([100, 200, 300], "unchanged"))).operations[0]!.medianDeltaMs, 0);
const zero = accepted(compareFrontendPerformance(captured([0], "zero"), captured([10], "ten"))).operations[0]!;
equal(zero.medianDeltaMs, 10);
equal(zero.medianDeltaPercent, null);
const overflow = accepted(compareFrontendPerformance(captured([Number.MIN_VALUE], "tiny"), captured([Number.MAX_SAFE_INTEGER], "huge"))).operations[0]!;
equal(overflow.medianDeltaMs, Number.MAX_SAFE_INTEGER);
equal(overflow.medianDeltaPercent, null);
const overlap = accepted(compareFrontendPerformance(before, before)).operations[0]!;
ok(overlap.reasons.includes("overlapping-observations"));
equal(overlap.medianDeltaMs, null);
const differentContext = context("other", { scenarioId: "different" });
const different = captured([50], "different", { requiredOperations: [{ scope: scope(differentContext), operation: "save.feedback" }] }, differentContext);
const unmatched = accepted(compareFrontendPerformance(before, different)).operations;
equal(unmatched.length, 2);
for (const row of unmatched) {
  ok(row.reasons.includes("conditions-mismatch"));
  equal(row.medianDeltaMs, null);
  const absent = row.reasons.includes("missing-before") ? row.before : row.after;
  deepEqual(absent.sourceIds, []);
  equal(absent.completeCount, 0);
  equal(absent.budgetStatus, "unavailable");
  equal(absent.aboveMaximumCount, null);
}
const mixed = accepted(createFrontendPerformanceCollector(options()));
accepted(mixed.accept(batch()));
accepted(mixed.accept(batch(1, [timing(1, 100, "document", { contextId: "new" })], { contexts: [context("new", { sourceId: "c".repeat(64) })] })));
ok(accepted(compareFrontendPerformance(before, accepted(mixed.report()))).operations[0]!.reasons.includes("mixed-source"));
const incomplete = accepted(compareFrontendPerformance(before, accepted(failureCounts.report()))).operations[0]!;
ok(incomplete.reasons.includes("noncomplete-observations"));
equal(incomplete.medianDeltaMs, null);
const lost = accepted(compareFrontendPerformance(before, saved)).operations[0]!;
ok(lost.reasons.includes("dropped-observations"));
ok(lost.reasons.includes("rejected-batches"));
equal(lost.medianDeltaMs, null);

const changedDefinition = accepted(createFrontendPerformanceCollector(options({ operations: [
  { name: "save.feedback", category: "action", precision: "app-ready-estimate" },
] })));
accepted(changedDefinition.accept(batch(0, [timing(0, 100, "precision", { precision: "app-ready-estimate" })], { documentId: "precision" })));
const incompatible = accepted(compareFrontendPerformance(before, accepted(changedDefinition.report()))).operations[0]!;
ok(incompatible.reasons.includes("definition-mismatch"));
equal(incompatible.medianDeltaMs, null);

const fullGroups = accepted(createFrontendPerformanceCollector(options({ requiredOperations: Array.from({ length: 256 }, (_, index) => ({
  operation: "save.feedback", scope: scope(context("context", { scenarioId: `scenario-${index}` })),
})) })));
equal(accepted(fullGroups.report()).summaries.length, 256);
rejected(fullGroups.accept(batch()), "batch", "summary", "out-of-range");
const unchangedGroups = accepted(fullGroups.report());
equal(unchangedGroups.documents.length, 0);
equal(unchangedGroups.contexts.length, 0);
equal(unchangedGroups.timings.length, 0);

const pages = accepted(createFrontendPerformanceCollector(options({ requiredOperations: [] })));
accepted(pages.accept(batch(0, [1000, 2000, 2001].map((duration, sequence) => timing(sequence, duration, "document", {
  operation: "page.ready", category: "page", precision: "app-ready-estimate",
})))));
const pageSummary = accepted(pages.report()).summaries[0]!;
equal(pageSummary.aboveTargetCount, 2);
equal(pageSummary.aboveMaximumCount, 1);
equal(pageSummary.budgetStatus, "above-maximum");

// Aggregate loss overflow rejects the entire new document, while the existing
// maximum loss remains representable and immutable.
const overflowLoss = accepted(createFrontendPerformanceCollector(options()));
accepted(overflowLoss.accept(batch(0, [], { droppedCount: Number.MAX_SAFE_INTEGER })));
rejected(overflowLoss.accept(batch(0, [], { documentId: "other", droppedCount: 1 })), "batch", "loss", "out-of-range");
equal(accepted(overflowLoss.report()).documents.length, 1);
equal(accepted(overflowLoss.report()).droppedCount, Number.MAX_SAFE_INTEGER);

console.log("Frontend performance: bounded atomic collection, replay/loss, freshness, summaries and provisional comparison passed.");
