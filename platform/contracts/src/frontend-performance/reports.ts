import type { DurationClass, FrontendTiming, FrontendVital, PerformanceContext, PerformanceOperationDefinition } from "./measurements";

export type ComparisonScope = Pick<PerformanceContext,
  "appId" | "measurementVersion" | "mode" | "environmentId" |
  "scenarioId" | "settingsHash" | "navigation">;
export interface RequiredPerformanceOperation {
  readonly scope: ComparisonScope;
  readonly operation: string;
}
export interface PerformanceDocument {
  readonly documentId: string;
  readonly droppedCount: number;
}
export interface ReceivedTiming {
  readonly receivedAt: string;
  readonly observation: FrontendTiming;
}
export interface ReceivedVital {
  readonly receivedAt: string;
  readonly observation: FrontendVital;
}
export interface PerformanceSampleSummary {
  readonly scope: ComparisonScope;
  readonly operation: string;
  readonly sourceIds: readonly string[];
  readonly completeCount: number;
  readonly failedCount: number;
  readonly cancelledCount: number;
  readonly unsupportedCount: number;
  readonly medianMs: number | null;
  readonly maximumMs: number | null;
  readonly p95Ms: null;
  readonly aboveTargetCount: number | null;
  readonly aboveMaximumCount: number | null;
  readonly budgetStatus: DurationClass | "not-budgeted" | "unavailable";
}
export interface FrontendPerformanceReport {
  readonly schema: "kanbien.frontend-performance-report/v1";
  readonly reportId: string;
  readonly capturedAt: string;
  readonly qualification: "provisional";
  readonly operations: readonly PerformanceOperationDefinition[];
  readonly requiredOperations: readonly RequiredPerformanceOperation[];
  readonly documents: readonly PerformanceDocument[];
  readonly contexts: readonly PerformanceContext[];
  readonly timings: readonly ReceivedTiming[];
  readonly vitals: readonly ReceivedVital[];
  readonly summaries: readonly PerformanceSampleSummary[];
  readonly collectorDroppedCount: number;
  readonly rejectedBatchCount: number;
  /** Recorder document totals plus collector loss. */
  readonly droppedCount: number;
}
export type ComparisonReason =
  | "policy-unqualified" | "missing-before" | "missing-after"
  | "conditions-mismatch" | "definition-mismatch" | "mixed-source"
  | "dropped-observations" | "rejected-batches" | "noncomplete-observations"
  | "overlapping-observations";
export interface PerformanceOperationComparison {
  readonly scope: ComparisonScope;
  readonly operation: string;
  readonly before: PerformanceSampleSummary;
  readonly after: PerformanceSampleSummary;
  readonly medianDeltaMs: number | null;
  readonly medianDeltaPercent: number | null;
  readonly maximumDeltaMs: number | null;
  readonly impact: "inconclusive";
  readonly reasons: readonly ComparisonReason[];
}
export interface FrontendPerformanceComparison {
  readonly schema: "kanbien.frontend-performance-comparison/v1";
  readonly beforeReportId: string;
  readonly afterReportId: string;
  readonly qualification: "provisional";
  readonly operations: readonly PerformanceOperationComparison[];
}
export interface FrontendPerformanceReceipt {
  readonly accepted: number;
  readonly replaced: number;
  readonly duplicates: number;
  readonly evicted: number;
}
