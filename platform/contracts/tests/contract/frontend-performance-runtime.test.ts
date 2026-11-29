import { deepEqual, equal, notEqual, ok } from "node:assert/strict";
import { diagnosticProcessingDefinition, parseDiagnosticRecord, validDiagnosticDefinition } from "@kanbien/core/diagnostics";
import * as performance from "../../src/frontend-performance/index";
import { platformContractDiagnosticCatalog } from "../../src/registration-diagnostics";
import type {
  ComparisonScope, FrontendPerformanceBatch, FrontendPerformanceComparison, FrontendPerformanceReport,
  FrontendPerformanceSource, FrontendTiming, FrontendVital, PerformanceContext,
  PerformanceOperationDefinition, PerformanceResult, PerformanceSampleSummary,
} from "../../src/frontend-performance/index";

const {
  classifyFrontendDuration, frontendPerformanceBudgets, frontendPerformanceLimits,
  frontendPerformanceDiagnosticCatalog, frontendPerformanceInputRejectedDefinition,
  frontendPerformanceInspectionFailedDefinition, frontendPerformanceUnavailableDefinition,
  unavailablePerformanceRecord, validateFrontendOperations,
  validateFrontendPerformanceBatch, validateFrontendPerformanceComparison, validateFrontendPerformanceReport,
  validateFrontendPerformanceSource, validateFrontendTiming, validateFrontendVital,
  validatePerformanceContext, validateRequiredPerformanceOperations,
} = performance;
const canary = "private-canary-token@example.invalid";
const timestamp = "2026-11-28T12:00:00.000Z";
const sourceId = "a".repeat(64);
const settingsHash = "b".repeat(64);
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;
function operations(): PerformanceOperationDefinition[] {
  return [
    { name: "save.feedback", category: "action", precision: "event-to-next-paint" },
    { name: "page.ready", category: "page", precision: "app-ready-estimate" },
    { name: "save.remote", category: "remote", precision: "app-completion" },
  ];
}
function source(): FrontendPerformanceSource {
  return { schema: "kanbien.frontend-performance-source/v1", appId: "design-authoring", sourceId, measurementVersion: "v1", mode: "development" };
}
function context(): PerformanceContext {
  return { ...source(), schema: "kanbien.frontend-performance-context/v1", id: "context", environmentId: "local", scenarioId: "save", settingsHash, navigation: "first-visit" };
}
function scope(): ComparisonScope {
  return { appId: "design-authoring", measurementVersion: "v1", mode: "development", environmentId: "local", scenarioId: "save", settingsHash, navigation: "first-visit" };
}
function timing(sequence = 0, durationMs = 150): FrontendTiming {
  return { id: `document:${sequence}`, documentId: "document", operation: "save.feedback", category: "action", outcome: "complete", durationMs, precision: "event-to-next-paint", sequence, observedAt: timestamp, contextId: "context" };
}
function vital(sequence = 1): FrontendVital {
  return { documentId: "document", metricId: "lcp", name: "LCP", value: 1000, unit: "ms", sequence, observedAt: timestamp, contextId: "context", eligibleForComparison: true };
}
function batch(): FrontendPerformanceBatch {
  return { schema: "kanbien.frontend-performance-batch/v1", documentId: "document", batchSequence: 0, contexts: [context()], timings: [timing()], vitals: [vital()], droppedCount: 0 };
}
function summary(): PerformanceSampleSummary {
  return { scope: scope(), operation: "save.feedback", sourceIds: [sourceId], completeCount: 3, failedCount: 0, cancelledCount: 0, unsupportedCount: 0, medianMs: 200, maximumMs: 300, p95Ms: null, aboveTargetCount: 1, aboveMaximumCount: 0, budgetStatus: "above-target" };
}
function report(): FrontendPerformanceReport {
  return {
    schema: "kanbien.frontend-performance-report/v1", reportId: "report", capturedAt: timestamp, qualification: "provisional",
    operations: operations(), requiredOperations: [{ scope: scope(), operation: "save.feedback" }],
    documents: [{ documentId: "document", droppedCount: 0 }], contexts: [context()],
    timings: [100, 200, 300].map((duration, sequence) => ({ receivedAt: timestamp, observation: timing(sequence, duration) })),
    vitals: [], summaries: [summary()], collectorDroppedCount: 0, rejectedBatchCount: 0, droppedCount: 0,
  };
}
function missingSummary(operation = "save.feedback"): PerformanceSampleSummary {
  return { ...summary(), operation, sourceIds: [], completeCount: 0, medianMs: null, maximumMs: null, aboveTargetCount: null, aboveMaximumCount: null, budgetStatus: "unavailable" };
}
function comparison(): FrontendPerformanceComparison {
  return { schema: "kanbien.frontend-performance-comparison/v1", beforeReportId: "before", afterReportId: "after", qualification: "provisional", operations: [{
    scope: scope(), operation: "save.feedback", before: summary(),
    after: { ...summary(), sourceIds: ["c".repeat(64)], medianMs: 160, maximumMs: 240 },
    medianDeltaMs: -40, medianDeltaPercent: -20, maximumDeltaMs: -60, impact: "inconclusive", reasons: ["policy-unqualified"],
  }] };
}
function accepted<T>(result: PerformanceResult<T>, label: string): T {
  equal(result.ok, true, label);
  if (!result.ok) throw new Error(label);
  return result.value;
}
function rejected(result: PerformanceResult<unknown>, subject: string, label: string, expected?: { field: string; condition: string }): void {
  equal(result.ok, false, label);
  if (result.ok) throw new Error(label);
  equal(result.error.code, "FRONTEND_PERFORMANCE_INVALID", label);
  equal(result.error.defaultMessage, "Performance record is invalid.", label);
  const record = result.error.diagnosticRecord;
  equal(record.code, "platform-contracts.frontend-performance.input-rejected", label);
  equal(record.definitionVersion, 1, label);
  equal(parseDiagnosticRecord(frontendPerformanceInputRejectedDefinition, record).ok, true, label);
  const detail = record.detail as { subject: string; field: string; condition: string; effect: string };
  equal(detail.subject, subject, label);
  equal(detail.effect, "rejected", label);
  if (expected) deepEqual(detail, { subject, ...expected, effect: "rejected" }, label);
  deepEqual(Object.keys(result.error).sort(), ["code", "defaultMessage", "diagnosticRecord"], label);
  equal(JSON.stringify(result.error).includes(canary), false, label);
}
function inspectedFailure(result: PerformanceResult<unknown>, subject: string): void {
  equal(result.ok, false);
  if (result.ok) throw new Error("Expected inspection failure");
  equal(result.error.code, "FRONTEND_PERFORMANCE_INSPECTION_FAILED");
  equal(result.error.defaultMessage, "Performance record could not be inspected.");
  deepEqual(result.error.diagnosticRecord, { schema: "core/diagnostic-record/v1", code: "platform-contracts.frontend-performance.inspection-failed", definitionVersion: 1, detail: { subject, phase: "snapshot-inspection", effect: "value-not-produced" } });
  equal(parseDiagnosticRecord(frontendPerformanceInspectionFailedDefinition, result.error.diagnosticRecord).ok, true);
  equal(JSON.stringify(result.error).includes(canary), false);
}

// The existing runtime preparation must make the actual public subpath usable.
const publicEntry = require("@kanbien/platform-contracts/frontend-performance") as typeof performance;
deepEqual(Object.keys(publicEntry).sort(), Object.keys(performance).sort());
for (const name of Object.keys(performance) as (keyof typeof performance)[]) equal(publicEntry[name], performance[name], `public export ${name}`);
const publicCatalog = require("@kanbien/platform-contracts/frontend-performance/diagnostics.v1.json") as { schema: string; catalog: unknown };
equal(publicCatalog.schema, "core/diagnostic-catalog-export/v1");
deepEqual(publicCatalog.catalog, frontendPerformanceDiagnosticCatalog);
deepEqual(frontendPerformanceDiagnosticCatalog.definitions, [frontendPerformanceInputRejectedDefinition, frontendPerformanceInspectionFailedDefinition, frontendPerformanceUnavailableDefinition]);
equal(frontendPerformanceDiagnosticCatalog.owner, "platform-contracts");
for (const definition of frontendPerformanceDiagnosticCatalog.definitions) {
  equal(validDiagnosticDefinition(definition), true);
  equal(platformContractDiagnosticCatalog.definitions.filter(item => item.code === definition.code && item.version === definition.version).length, 1);
  deepEqual(platformContractDiagnosticCatalog.definitions.find(item => item.code === definition.code), definition);
  equal(definition.version, 1);
  equal(definition.classification.severity, "error");
  equal(definition.classification.recovery, "manual_investigation");
  equal(definition.classification.retryable, false);
  equal(definition.classification.userCorrectable, false);
  equal(definition.classification.action, "none");
}
equal(frontendPerformanceInputRejectedDefinition.classification.failureKind, "validation");
equal(frontendPerformanceInputRejectedDefinition.classification.failureSource, "platform");
equal(frontendPerformanceInspectionFailedDefinition.classification.failureKind, "unknown");
equal(frontendPerformanceInspectionFailedDefinition.classification.failureSource, "unknown");

for (const [subject, phase, condition] of [
  ["report", "clock", "dependency-failed"],
  ["timing", "lifecycle", "not-active"],
  ["batch", "delivery", "capacity-exhausted"],
] as const) {
  const error = unavailablePerformanceRecord(subject, phase, condition);
  equal(error.code, "FRONTEND_PERFORMANCE_UNAVAILABLE");
  equal(error.defaultMessage, "Performance evidence is unavailable.");
  deepEqual(error.diagnosticRecord, {
    schema: "core/diagnostic-record/v1", code: "platform-contracts.frontend-performance.unavailable",
    definitionVersion: 1, detail: { subject, phase, condition, effect: "value-not-produced" },
  });
  equal(parseDiagnosticRecord(frontendPerformanceUnavailableDefinition, error.diagnosticRecord).ok, true);
  equal(JSON.stringify(error).includes(canary), false);
  equal(Object.isFrozen(error), true);
}

deepEqual(frontendPerformanceBudgets, { action: { targetMs: 200, maximumMs: 400 }, page: { targetMs: 1000, maximumMs: 2000 } });
deepEqual(frontendPerformanceLimits, { operations: 64, requirements: 256, contexts: 128, documents: 64, retainedObservations: 10000, batchObservations: 32, batchContexts: 32, batchBytes: 65536, savedReportBytes: 16777216, summaryGroups: 256, comparisonRows: 512 });
ok(Object.isFrozen(frontendPerformanceBudgets) && Object.isFrozen(frontendPerformanceBudgets.action) && Object.isFrozen(frontendPerformanceLimits));
for (const [category, target, maximum] of [["action", 200, 400], ["page", 1000, 2000]] as const) {
  for (const [ms, expected] of [[0, "within-target"], [target - 1, "within-target"], [target, "within-target"], [target + 1, "above-target"], [maximum, "above-target"], [maximum + 1, "above-maximum"]] as const) {
    equal(accepted(classifyFrontendDuration(ms, category), `${category} ${ms}`), expected);
  }
}
for (const value of [undefined, null, "200", -1, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1]) rejected(classifyFrontendDuration(value, "action"), "duration", "invalid duration", { field: "duration", condition: "out-of-range" });
for (const category of ["remote", "unknown", null, canary]) rejected(classifyFrontendDuration(150, category), "duration", "only UI categories have budgets", { field: "category", condition: "unsupported" });

accepted(validateFrontendOperations(operations()), "three fixed categories");
accepted(validateFrontendOperations([{ name: "save.estimate", category: "action", precision: "app-ready-estimate" }]), "declared action estimate");
accepted(validateFrontendOperations(Array.from({ length: 64 }, (_, i) => ({ name: `action.a${i}`, category: "action", precision: "event-to-next-paint" }))), "64 operations");
for (const raw of [[], Array.from({ length: 65 }, (_, i) => ({ name: `action.a${i}`, category: "action", precision: "event-to-next-paint" })), [operations()[0], clone(operations()[0])], [{ name: "Save", category: "action", precision: "event-to-next-paint" }], [{ name: "save..feedback", category: "action", precision: "event-to-next-paint" }], [{ name: "save", category: "page", precision: "event-to-next-paint" }], [{ name: "save", category: "remote", precision: "app-ready-estimate" }]]) rejected(validateFrontendOperations(raw), "operations", "operation declaration rejection");
for (const appId of ["app.name", "app-", "app--name", "App", "a".repeat(65), canary]) {
  rejected(validateFrontendPerformanceSource({ ...source(), appId }), "source", "frontend app-id convention", { field: "app", condition: "invalid-format" });
  rejected(validatePerformanceContext({ ...context(), appId }), "context", "context app-id convention", { field: "app", condition: "invalid-format" });
}
for (const raw of [{ ...source(), schema: "kanbien.frontend-performance-source/v2" }, { ...source(), sourceId: "A".repeat(64) }, { ...source(), sourceId: "a".repeat(63) }, { ...source(), mode: "production" }, { ...source(), measurementVersion: "../private" }, { ...source(), measurementVersion: "a".repeat(129) }]) rejected(validateFrontendPerformanceSource(raw), "source", "invalid source metadata");
accepted(validateFrontendPerformanceSource({ ...source(), appId: "a".repeat(64), measurementVersion: "A".repeat(128), mode: "built-preview" }), "source boundary lengths");
for (const raw of [{ ...context(), id: "" }, { ...context(), environmentId: "https://private" }, { ...context(), scenarioId: canary }, { ...context(), settingsHash: "b".repeat(63) }, { ...context(), navigation: "reload" }]) rejected(validatePerformanceContext(raw), "context", "invalid comparison context");
accepted(validatePerformanceContext(Object.assign(Object.create(null), context())), "null prototype context");

for (const outcome of ["failed", "cancelled", "unsupported"] as const) {
  const checked = accepted(validateFrontendTiming({ ...timing(), outcome, durationMs: null }, operations()), `explicit ${outcome}`);
  equal(checked.outcome, outcome); equal(checked.durationMs, null);
  rejected(validateFrontendTiming({ ...timing(), outcome }, operations()), "timing", "noncomplete timing cannot claim duration", { field: "duration", condition: "inconsistent-fields" });
}
for (const raw of [{ ...timing(), durationMs: null }, { ...timing(), id: "document:00" }, { ...timing(), sequence: -0 }, { ...timing(), sequence: 0.5 }, { ...timing(), sequence: Number.MAX_SAFE_INTEGER + 1 }, { ...timing(), documentId: "d".repeat(65) }, { ...timing(), operation: "unknown" }, { ...timing(), category: "remote", precision: "app-completion" }, { ...timing(), precision: "app-ready-estimate" }, { ...timing(), observedAt: "2026-02-29T00:00:00.000Z" }, { ...timing(), observedAt: "2026-11-28T12:00:00Z" }, { ...timing(), observedAt: "2026-11-28T12:00:00.000+00:00" }]) rejected(validateFrontendTiming(raw, operations()), "timing", "timing rejects inconsistent identity/definition/time");
accepted(validateFrontendTiming({ ...timing(Number.MAX_SAFE_INTEGER), observedAt: "2024-02-29T00:00:00.000Z" }, operations()), "safe sequence and leap day");
const feedback = accepted(validateFrontendTiming(timing(0, 150), operations()), "prompt feedback");
const remote = accepted(validateFrontendTiming({ ...timing(1, 900), operation: "save.remote", category: "remote", precision: "app-completion" }, operations()), "separate 900ms remote completion");
equal(feedback.category, "action"); equal(remote.category, "remote"); equal(remote.durationMs, 900);
accepted(validateFrontendTiming({ ...remote, outcome: "failed", durationMs: null }, operations()), "remote failure is retained independently");
for (const name of ["INP", "LCP", "FCP", "TTFB", "CLS"] as const) accepted(validateFrontendVital({ ...vital(), name, unit: name === "CLS" ? "score" : "ms" }), `valid ${name} unit`);
for (const raw of [{ ...vital(), name: "FID" }, { ...vital(), unit: "score" }, { ...vital(), name: "CLS", unit: "ms" }, { ...vital(), value: -1 }, { ...vital(), value: Infinity }, { ...vital(), metricId: canary }, { ...vital(), eligibleForComparison: 1 }, { ...vital(), observedAt: "invalid" }]) rejected(validateFrontendVital(raw), "vital", "invalid vital");

accepted(validateFrontendPerformanceBatch(batch(), operations()), "self-contained timing/vital batch");
accepted(validateFrontendPerformanceBatch({ ...batch(), contexts: [], timings: [], vitals: [], droppedCount: 3 }, operations()), "empty loss-only batch");
accepted(validateFrontendPerformanceBatch({ ...batch(), timings: Array.from({ length: 32 }, (_, i) => timing(i)), vitals: [] }, operations()), "32 observations");
for (const raw of [
  { ...batch(), timings: Array.from({ length: 33 }, (_, i) => timing(i)), vitals: [] },
  { ...batch(), contexts: [] }, { ...batch(), contexts: [context(), { ...context(), id: "unused" }] },
  { ...batch(), contexts: [context(), { ...context(), sourceId: "c".repeat(64) }] },
  { ...batch(), timings: [timing(), timing()] }, { ...batch(), vitals: [vital(), { ...vital(2) }] },
  { ...batch(), vitals: [vital(0)] }, { ...batch(), documentId: "other" },
  { ...batch(), timings: [{ ...timing(), contextId: "absent" }] }, { ...batch(), droppedCount: -0 },
]) rejected(validateFrontendPerformanceBatch(raw, operations()), "batch", "batch references/identities/capacity");
const requirements = [{ scope: scope(), operation: "save.feedback" }];
accepted(validateRequiredPerformanceOperations(requirements, operations()), "known required operation");
accepted(validateRequiredPerformanceOperations([], operations()), "exploratory empty requirements");
for (const raw of [[...requirements, clone(requirements[0])], [{ scope: scope(), operation: "unknown" }], [{ scope: { ...scope(), settingsHash: canary }, operation: "save.feedback" }], Array.from({ length: 257 }, () => null)]) rejected(validateRequiredPerformanceOperations(raw, operations()), "requirements", "invalid requirements");
// Definitions cross a runtime trust boundary despite their TypeScript annotation.
for (const invoke of [
  (definitions: readonly PerformanceOperationDefinition[]) => validateFrontendTiming(timing(), definitions),
  (definitions: readonly PerformanceOperationDefinition[]) => validateFrontendPerformanceBatch(batch(), definitions),
  (definitions: readonly PerformanceOperationDefinition[]) => validateRequiredPerformanceOperations([], definitions),
]) {
  equal(invoke([]).ok, false, "supplied operation definitions must be validated");
  equal(invoke([{ name: "save.feedback", category: "action", precision: "app-completion" }]).ok, false, "incompatible declared precision must reject before observations");
}

const checkedReport = accepted(validateFrontendPerformanceReport(report()), "three complete samples and structural summary");
equal(checkedReport.summaries[0]?.medianMs, 200); equal(checkedReport.summaries[0]?.maximumMs, 300);
equal(checkedReport.summaries[0]?.aboveTargetCount, 1); equal(checkedReport.summaries[0]?.p95Ms, null);
accepted(validateFrontendPerformanceReport({ ...report(), vitals: [{ receivedAt: timestamp, observation: vital(3) }] }), "report includes a separately sequenced vital");
accepted(validateFrontendPerformanceReport({ ...report(), timings: [
  ...report().timings,
  ...(["failed", "cancelled", "unsupported"] as const).map((outcome, i) => ({ receivedAt: timestamp, observation: { ...timing(i + 3), outcome, durationMs: null } })),
], summaries: [{ ...summary(), failedCount: 1, cancelledCount: 1, unsupportedCount: 1, budgetStatus: "unavailable" }] }), "all noncomplete outcomes remain counted and unavailable");
const missing = { ...report(), contexts: [], documents: [], timings: [], summaries: [missingSummary()] };
equal(accepted(validateFrontendPerformanceReport(missing), "missing required group remains visible").summaries[0]?.budgetStatus, "unavailable");
rejected(validateFrontendPerformanceReport({ ...missing, summaries: [] }), "report", "required coverage cannot disappear");
const empty = { ...missing, requiredOperations: [], summaries: [] };
accepted(validateFrontendPerformanceReport(empty), "empty exploratory report");
accepted(validateFrontendPerformanceReport({ ...empty, documents: Array.from({ length: 64 }, (_, i) => ({ documentId: `document-${i}`, droppedCount: 0 })) }), "64 retained document histories");
const remoteReport = { ...report(), requiredOperations: [{ scope: scope(), operation: "save.remote" }], timings: [{ receivedAt: timestamp, observation: remote }], summaries: [{ ...summary(), operation: "save.remote", completeCount: 1, medianMs: 900, maximumMs: 900, aboveTargetCount: null, aboveMaximumCount: null, budgetStatus: "not-budgeted" }] };
accepted(validateFrontendPerformanceReport(remoteReport), "remote summary has no UI budget");
accepted(validateFrontendPerformanceReport({ ...empty, requiredOperations: [{ scope: scope(), operation: "save.remote" }], summaries: [missingSummary("save.remote")] }), "missing remote summary remains unavailable");
for (const raw of [
  { ...report(), schema: "kanbien.frontend-performance-report/v0" }, { ...report(), qualification: "qualified" },
  { ...report(), operations: [] }, { ...report(), contexts: [] }, { ...report(), documents: [] },
  { ...report(), contexts: [context(), { ...context(), sourceId: "c".repeat(64) }] },
  { ...report(), documents: [{ documentId: "document", droppedCount: 0 }, { documentId: "document", droppedCount: 1 }] },
  { ...report(), timings: [...report().timings, { receivedAt: timestamp, observation: timing() }] },
  { ...report(), timings: [{ receivedAt: "2026-11-28T12:00:00.001Z", observation: timing() }] },
  { ...report(), vitals: [{ receivedAt: timestamp, observation: vital(0) }] },
  { ...report(), summaries: [summary(), summary()] }, { ...report(), summaries: [{ ...summary(), completeCount: 2 }] },
  { ...report(), summaries: [{ ...summary(), sourceIds: ["c".repeat(64)] }] },
  { ...report(), summaries: [{ ...summary(), medianMs: null }] }, { ...report(), summaries: [{ ...summary(), p95Ms: 300 }] },
  { ...report(), summaries: [{ ...summary(), aboveTargetCount: 4 }] },
  { ...report(), documents: [{ documentId: "document", droppedCount: 3 }], droppedCount: 0 },
  { ...empty, documents: [{ documentId: "one", droppedCount: Number.MAX_SAFE_INTEGER }, { documentId: "two", droppedCount: 1 }], droppedCount: Number.MAX_SAFE_INTEGER },
]) rejected(validateFrontendPerformanceReport(raw), "report", "report consistency/version/loss");
accepted(validateFrontendPerformanceReport({ ...empty, documents: [{ documentId: "document", droppedCount: 5 }], collectorDroppedCount: 2, droppedCount: 7 }), "loss total is document loss plus collector loss");
// A structurally plausible forged median is deliberately left to FP-03's one
// recomputation implementation; Contracts does not duplicate that algorithm.
accepted(validateFrontendPerformanceReport({ ...report(), summaries: [{ ...summary(), medianMs: 190 }] }), "structural validation is not statistics verification");

accepted(validateFrontendPerformanceComparison(comparison()), "provisional -20 percent comparison");
const comparisonRow = comparison().operations[0]!;
accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [{ ...comparisonRow, before: { ...summary(), medianMs: 0, maximumMs: 0, aboveTargetCount: 0, budgetStatus: "within-target" }, medianDeltaMs: 160, medianDeltaPercent: null }] }), "zero baseline has no percentage claim");
accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [{ ...comparisonRow, before: missingSummary(), medianDeltaMs: null, medianDeltaPercent: null, maximumDeltaMs: null, reasons: ["policy-unqualified", "missing-before"] }] }), "missing side stays inconclusive");
accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [{ ...comparisonRow,
  before: { ...summary(), medianMs: 600, maximumMs: 900, aboveTargetCount: 3, aboveMaximumCount: 3, budgetStatus: "above-maximum" },
  after: { ...summary(), medianMs: 500, maximumMs: 800, aboveTargetCount: 3, aboveMaximumCount: 3, budgetStatus: "above-maximum" },
  medianDeltaMs: -100, medianDeltaPercent: -100 / 6, maximumDeltaMs: -100,
}] }), "a numerical speedup can remain above the absolute maximum");
accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [{ ...comparisonRow,
  before: { ...summary(), medianMs: 100, maximumMs: 150, aboveTargetCount: 0, budgetStatus: "within-target" },
  after: { ...summary(), medianMs: 150, maximumMs: 190, aboveTargetCount: 0, budgetStatus: "within-target" },
  medianDeltaMs: 50, medianDeltaPercent: 50, maximumDeltaMs: 40,
}] }), "a numerical slowdown can remain within the target");
for (const reason of ["conditions-mismatch", "definition-mismatch", "dropped-observations", "rejected-batches", "overlapping-observations"] as const) {
  const row = { ...comparisonRow, reasons: ["policy-unqualified", reason] };
  rejected(validateFrontendPerformanceComparison({ ...comparison(), operations: [row] }), "comparison", `${reason} prevents numerical comparison`);
  accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [{ ...row, medianDeltaMs: null, medianDeltaPercent: null, maximumDeltaMs: null }] }), `${reason} remains explicit`);
}
const mixedRow = { ...comparisonRow, before: { ...summary(), sourceIds: [sourceId, "c".repeat(64)] } };
rejected(validateFrontendPerformanceComparison({ ...comparison(), operations: [mixedRow] }), "comparison", "mixed sources require an explicit reason and null deltas");
accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [{ ...mixedRow, reasons: ["policy-unqualified", "mixed-source"], medianDeltaMs: null, medianDeltaPercent: null, maximumDeltaMs: null }] }), "mixed sources remain inconclusive");
function countedComparisonRow(count: number, scenarioId: string) {
  return { ...clone(comparisonRow), scope: { ...scope(), scenarioId },
    before: { ...summary(), scope: { ...scope(), scenarioId }, completeCount: count },
    after: { ...summary(), scope: { ...scope(), scenarioId }, completeCount: count },
  };
}
accepted(validateFrontendPerformanceComparison({ ...comparison(), operations: [countedComparisonRow(5000, "one"), countedComparisonRow(5000, "two")] }), "each comparison side permits 10000 total observations");
rejected(validateFrontendPerformanceComparison({ ...comparison(), operations: [countedComparisonRow(5000, "one"), countedComparisonRow(5001, "two")] }), "comparison", "separately valid rows cannot exceed a report's total observation ceiling");
rejected(validateFrontendPerformanceComparison({ ...comparison(), operations: Array.from({ length: 257 }, (_, i) => countedComparisonRow(1, `scenario-${i}`)) }), "comparison", "one comparison side cannot claim more than 256 populated report groups");
for (const raw of [
  { ...comparison(), schema: "kanbien.frontend-performance-comparison/v2" }, { ...comparison(), qualification: "qualified" },
  { ...comparison(), operations: [comparisonRow, clone(comparisonRow)] },
  ...[
    { impact: "improved" }, { reasons: [] }, { reasons: ["policy-unqualified", "policy-unqualified"] },
    { reasons: ["policy-unqualified", canary] }, { medianDeltaPercent: Infinity },
    { before: { ...summary(), operation: "different" } }, { after: { ...summary(), scope: { ...scope(), scenarioId: "different" } } },
    { after: { ...summary(), p95Ms: 100 } },
  ].map(change => ({ ...comparison(), operations: [{ ...comparisonRow, ...change }] })),
]) rejected(validateFrontendPerformanceComparison(raw), "comparison", "comparison shape and honest qualification");

// The public admission ceilings are checked before traversing overlarge arrays.
let oversizedReads = 0;
const oversized = (length: number): unknown[] => Object.defineProperty(Array(length), "0", { enumerable: true, get() { oversizedReads++; throw new Error(canary); } });
rejected(validateFrontendOperations(oversized(65)), "operations", "operation capacity before member access");
rejected(validateRequiredPerformanceOperations(oversized(257), operations()), "requirements", "requirement capacity before member access");
for (const [field, length] of [["contexts", 129], ["documents", 65], ["timings", 10001], ["summaries", 257]] as const) rejected(validateFrontendPerformanceReport({ ...report(), [field]: oversized(length) }), "report", `${field} admission ceiling`);
rejected(validateFrontendPerformanceComparison({ ...comparison(), operations: oversized(513) }), "comparison", "comparison capacity before member access");
equal(oversizedReads, 0);

// Each public validator snapshots exactly once without property access hooks,
// coercion, iterators or toJSON. A validated value is an independent frozen tree.
const mutableBatch = clone(batch());
const frozenBatch = accepted(validateFrontendPerformanceBatch(mutableBatch, operations()), "frozen snapshot");
notEqual(frozenBatch, mutableBatch); notEqual(frozenBatch.contexts[0], mutableBatch.contexts[0]);
for (const value of [frozenBatch, frozenBatch.contexts, frozenBatch.contexts[0], frozenBatch.timings, frozenBatch.timings[0], frozenBatch.vitals[0]]) ok(Object.isFrozen(value));
(mutableBatch.timings[0] as { durationMs: number }).durationMs = 999;
equal(frozenBatch.timings[0]?.durationMs, 150);
let getterCalls = 0;
rejected(classifyFrontendDuration({ [Symbol.toPrimitive]() { getterCalls++; throw new Error(canary); } }, "action"), "duration", "duration never coerces caller values");
const accessor = Object.defineProperty({ ...source() }, "appId", { enumerable: true, get() { getterCalls++; throw new Error(canary); } });
rejected(validateFrontendPerformanceSource(accessor), "source", "accessor is not data", { field: "keys", condition: "data-fields-required" });
const accessorArray = Object.defineProperty([operations()[0]], "0", { enumerable: true, get() { getterCalls++; throw new Error(canary); } });
rejected(validateFrontendOperations(accessorArray), "operations", "array accessors never execute");
equal(getterCalls, 0);
for (const raw of [Object.assign(source(), { extra: canary }), Object.assign(source(), { [Symbol("private")]: canary }), Object.defineProperty(source(), "appId", { enumerable: false, value: "design-authoring" }), Object.setPrototypeOf(source(), { inherited: true }), Object.assign(source(), { toJSON() { getterCalls++; throw new Error(canary); } })]) rejected(validateFrontendPerformanceSource(raw), "source", "exact enumerable plain data");
for (const raw of [Array(1), Object.assign(operations(), { extra: canary }), Object.setPrototypeOf(operations(), null)]) rejected(validateFrontendOperations(raw), "operations", "ordinary dense arrays only");
const repeatedContext = context();
rejected(validateFrontendPerformanceBatch({ ...batch(), contexts: [repeatedContext, repeatedContext] }, operations()), "batch", "shared containers reject");
const sharedScope = scope();
rejected(validateFrontendPerformanceReport({ ...report(), requiredOperations: [{ scope: sharedScope, operation: "save.feedback" }], summaries: [{ ...summary(), scope: sharedScope }] }), "report", "otherwise valid groups cannot share input containers");
const cyclic: Record<string, unknown> = { ...source() }; cyclic["sourceId"] = cyclic;
rejected(validateFrontendPerformanceSource(cyclic), "source", "cycles reject");
equal(getterCalls, 0);
let propertyGets = 0, descriptorReads = 0;
const descriptorSource = new Proxy(source(), {
  get() { propertyGets++; throw new Error(canary); },
  getOwnPropertyDescriptor(target, key) { descriptorReads++; return Reflect.getOwnPropertyDescriptor(target, key); },
});
deepEqual(accepted(validateFrontendPerformanceSource(descriptorSource), "snapshot ignores get/toJSON traps"), source());
equal(propertyGets, 0); equal(descriptorReads, Object.keys(source()).length, "each descriptor inspected once");
deepEqual(accepted(validateFrontendOperations(new Proxy(operations(), { get() { propertyGets++; throw new Error(canary); } })), "array snapshot ignores property and iterator traps"), operations());
equal(propertyGets, 0);
const rawValidators: readonly [string, (raw: unknown) => PerformanceResult<unknown>, unknown][] = [
  ["operations", validateFrontendOperations, operations()], ["context", validatePerformanceContext, context()],
  ["source", validateFrontendPerformanceSource, source()], ["timing", raw => validateFrontendTiming(raw, operations()), timing()],
  ["vital", validateFrontendVital, vital()], ["batch", raw => validateFrontendPerformanceBatch(raw, operations()), batch()],
  ["requirements", raw => validateRequiredPerformanceOperations(raw, operations()), requirements],
  ["report", validateFrontendPerformanceReport, report()], ["comparison", validateFrontendPerformanceComparison, comparison()],
];
for (const [subject, validate, fixture] of rawValidators) {
  accepted(validate(fixture), `${subject} accepted public input`);
  rejected(validate(null), subject, `${subject} missing input`);
  const target = Array.isArray(fixture) ? [] : {};
  let trapCalls = 0;
  inspectedFailure(validate(new Proxy(target, { getPrototypeOf() { trapCalls++; throw new Error(canary); } })), subject);
  equal(trapCalls, 1, `${subject} reflection is not retried`);
}
inspectedFailure(validateFrontendPerformanceSource(new Proxy(source(), { ownKeys() { throw new Error(canary); } })), "source");
inspectedFailure(validateFrontendPerformanceSource(new Proxy(source(), { getOwnPropertyDescriptor() { throw new Error(canary); } })), "source");
// First failing declared field is stable; raw property insertion order is not.
rejected(validateFrontendPerformanceSource({ mode: canary, schema: source().schema, appId: canary, sourceId: canary, measurementVersion: "v1" }), "source", "first declared invalid field", { field: "app", condition: "invalid-format" });

// Inject only diagnostic construction through the existing CJS runtime fixture.
// The actual validator still rejects once and preserves its original error code.
const records = require("../../../../packages/core/src/diagnostics/record") as { createDiagnosticRecord: (...args: unknown[]) => unknown };
const originalCreate = records.createDiagnosticRecord;
diagnosticProcessingDefinition(); // Warm Core's fixed fallback before injection.
for (const mode of ["throws", "missing", "malformed"] as const) {
  let builds = 0;
  records.createDiagnosticRecord = (...args: unknown[]) => {
    builds++;
    if (mode === "throws") throw new Error(canary);
    if (mode === "missing") return { ok: true, value: undefined };
    const definition = args[0] as { code: string; version: number };
    return { ok: true, value: { schema: "core/diagnostic-record/v1", code: definition.code, definitionVersion: definition.version, detail: { private: canary } } };
  };
  try {
    for (const inspection of [false, true]) {
      let inspections = 0;
      const raw = new Proxy({ ...source(), appId: canary }, { getPrototypeOf(target) { inspections++; if (inspection) throw new Error(canary); return Reflect.getPrototypeOf(target); } });
      const beforeBuilds = builds;
      const result = validateFrontendPerformanceSource(raw);
      equal(result.ok, false);
      if (result.ok) throw new Error("Expected preserved rejection");
      equal(result.error.code, inspection ? "FRONTEND_PERFORMANCE_INSPECTION_FAILED" : "FRONTEND_PERFORMANCE_INVALID");
      equal(result.error.defaultMessage, inspection ? "Performance record could not be inspected." : "Performance record is invalid.");
      deepEqual(result.error.diagnosticRecord, { schema: "core/diagnostic-record/v1", code: "core.diagnostics.processing-failed", definitionVersion: 1, detail: { reason: mode === "throws" ? "construction-threw" : mode === "missing" ? "construction-rejected" : "evidence-rejected" } });
      equal(JSON.stringify(result.error).includes(canary), false);
      equal(builds - beforeBuilds, 1, "diagnostic builder is not replayed");
      equal(inspections, 1, "original input inspection is not replayed");
    }
  } finally { records.createDiagnosticRecord = originalCreate; }
}
