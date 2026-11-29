import {
  invalidPerformanceRecord, validateFrontendPerformanceComparison, validateFrontendPerformanceReport,
  type ComparisonReason, type FrontendPerformanceComparison, type FrontendPerformanceReport,
  type PerformanceOperationComparison, type PerformanceResult, type PerformanceSampleSummary,
} from "@kanbien/platform-contracts/frontend-performance";
import {
  emptyPerformanceSummary, performanceGroupKey, performanceScope, summarizeFrontendPerformance,
} from "./frontend-performance-statistics";

/** A valid JSON shape is insufficient: saved statistics must match the samples. */
export function validateSavedFrontendPerformanceReport(raw: unknown): PerformanceResult<FrontendPerformanceReport> {
  const checked = validateFrontendPerformanceReport(raw);
  if (!checked.ok) return checked;
  const expected = new Map(summarizeFrontendPerformance(checked.value)
    .map(summary => [performanceGroupKey(summary.scope, summary.operation), summary]));
  for (const summary of checked.value.summaries) {
    if (JSON.stringify(summary) !== JSON.stringify(expected.get(performanceGroupKey(summary.scope, summary.operation)))) {
      return { ok: false, error: invalidPerformanceRecord("report", "summary", "inconsistent-fields") };
    }
  }
  return checked;
}

function sampleCount(summary: PerformanceSampleSummary): number {
  return summary.completeCount + summary.failedCount + summary.cancelledCount + summary.unsupportedCount;
}
function noncomplete(summary: PerformanceSampleSummary): boolean {
  return summary.failedCount + summary.cancelledCount + summary.unsupportedCount > 0;
}

export function compareFrontendPerformance(before: FrontendPerformanceReport, after: FrontendPerformanceReport): PerformanceResult<FrontendPerformanceComparison> {
  const checkedBefore = validateSavedFrontendPerformanceReport(before);
  if (!checkedBefore.ok) return checkedBefore;
  const checkedAfter = validateSavedFrontendPerformanceReport(after);
  if (!checkedAfter.ok) return checkedAfter;
  // All calculations consume these independent immutable snapshots.
  before = checkedBefore.value;
  after = checkedAfter.value;
  const groups = (report: FrontendPerformanceReport) => new Map(report.summaries
    .map(summary => [performanceGroupKey(summary.scope, summary.operation), summary]));
  const beforeGroups = groups(before);
  const afterGroups = groups(after);
  const beforeDefinitions = new Map(before.operations.map(operation => [operation.name, operation]));
  const afterDefinitions = new Map(after.operations.map(operation => [operation.name, operation]));
  const beforeDocuments = new Set(before.documents.map(document => document.documentId));
  const overlap = after.documents.some(document => beforeDocuments.has(document.documentId));
  const operations: PerformanceOperationComparison[] = [];
  const keys = [...new Set([...beforeGroups.keys(), ...afterGroups.keys()])].sort();
  for (const key of keys) {
    const exemplar = (beforeGroups.get(key) ?? afterGroups.get(key))!;
    const left = beforeGroups.get(key) ?? emptyPerformanceSummary(exemplar.scope, exemplar.operation);
    const right = afterGroups.get(key) ?? emptyPerformanceSummary(exemplar.scope, exemplar.operation);
    const reasons: ComparisonReason[] = ["policy-unqualified"];
    const missingBefore = sampleCount(left) === 0;
    const missingAfter = sampleCount(right) === 0;
    if (missingBefore) reasons.push("missing-before");
    if (missingAfter) reasons.push("missing-after");
    const otherConditions = (report: FrontendPerformanceReport) => report.summaries.some(summary =>
      summary.operation === exemplar.operation && summary.scope.appId === exemplar.scope.appId
      && performanceGroupKey(summary.scope, summary.operation) !== key);
    if (missingBefore && otherConditions(before) || missingAfter && otherConditions(after)) reasons.push("conditions-mismatch");
    const beforeDefinition = beforeDefinitions.get(exemplar.operation);
    const afterDefinition = afterDefinitions.get(exemplar.operation);
    if (beforeDefinition !== undefined && afterDefinition !== undefined
      && (beforeDefinition.category !== afterDefinition.category || beforeDefinition.precision !== afterDefinition.precision)) {
      reasons.push("definition-mismatch");
    }
    if (left.sourceIds.length > 1 || right.sourceIds.length > 1) reasons.push("mixed-source");
    if (before.droppedCount > 0 || after.droppedCount > 0) reasons.push("dropped-observations");
    if (before.rejectedBatchCount > 0 || after.rejectedBatchCount > 0) reasons.push("rejected-batches");
    if (noncomplete(left) || noncomplete(right)) reasons.push("noncomplete-observations");
    if (overlap) reasons.push("overlapping-observations");
    const comparable = reasons.length === 1 && left.medianMs !== null && right.medianMs !== null;
    const medianDeltaMs = comparable ? right.medianMs! - left.medianMs! : null;
    const maximumDeltaMs = comparable ? right.maximumMs! - left.maximumMs! : null;
    const percentage = medianDeltaMs !== null && left.medianMs !== 0 ? 100 * medianDeltaMs / left.medianMs! : NaN;
    operations.push({ scope: performanceScope(exemplar.scope), operation: exemplar.operation, before: left, after: right,
      medianDeltaMs, medianDeltaPercent: Number.isFinite(percentage) ? percentage : null, maximumDeltaMs,
      impact: "inconclusive", reasons });
  }
  return validateFrontendPerformanceComparison({ schema: "kanbien.frontend-performance-comparison/v1",
    beforeReportId: before.reportId, afterReportId: after.reportId, qualification: "provisional", operations });
}
