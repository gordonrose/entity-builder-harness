/** User-visible response budgets; remote completion has no implied deadline. */
export const frontendPerformanceBudgets = Object.freeze({
  action: Object.freeze({ targetMs: 200, maximumMs: 400 }),
  page: Object.freeze({ targetMs: 1000, maximumMs: 2000 }),
} as const);

/** Admission bounds, not measured performance or sample-sufficiency claims. */
export const frontendPerformanceLimits = Object.freeze({
  operations: 64, requirements: 256, contexts: 128, documents: 64,
  retainedObservations: 10000, batchObservations: 32, batchContexts: 32,
  batchBytes: 65536, savedReportBytes: 16777216,
  summaryGroups: 256, comparisonRows: 512,
} as const);

export type TimingCategory = "page" | "action" | "remote";
export type TimingOutcome = "complete" | "failed" | "cancelled" | "unsupported";
export type TimingPrecision = "event-to-next-paint" | "app-ready-estimate" | "app-completion";
export type DurationClass = "within-target" | "above-target" | "above-maximum";

export interface PerformanceOperationDefinition {
  readonly name: string;
  readonly category: TimingCategory;
  readonly precision: TimingPrecision;
}
export interface FrontendPerformanceSource {
  readonly schema: "kanbien.frontend-performance-source/v1";
  readonly appId: string;
  readonly sourceId: string;
  readonly measurementVersion: string;
  readonly mode: "development" | "built-preview";
}
export interface PerformanceContext {
  readonly schema: "kanbien.frontend-performance-context/v1";
  readonly id: string;
  readonly appId: string;
  readonly sourceId: string;
  readonly measurementVersion: string;
  readonly mode: FrontendPerformanceSource["mode"];
  readonly environmentId: string;
  readonly scenarioId: string;
  readonly settingsHash: string;
  readonly navigation: "first-visit" | "repeat-visit" | "in-app";
}
export interface FrontendTiming {
  readonly id: string;
  readonly documentId: string;
  readonly operation: string;
  readonly category: TimingCategory;
  readonly outcome: TimingOutcome;
  readonly durationMs: number | null;
  readonly precision: TimingPrecision;
  readonly sequence: number;
  readonly observedAt: string;
  readonly contextId: string;
}
export interface FrontendVital {
  readonly documentId: string;
  readonly metricId: string;
  readonly name: "INP" | "LCP" | "FCP" | "TTFB" | "CLS";
  readonly value: number;
  readonly unit: "ms" | "score";
  readonly sequence: number;
  readonly observedAt: string;
  readonly contextId: string;
  readonly eligibleForComparison: boolean;
}
export interface FrontendPerformanceBatch {
  readonly schema: "kanbien.frontend-performance-batch/v1";
  readonly documentId: string;
  readonly batchSequence: number;
  readonly contexts: readonly PerformanceContext[];
  readonly timings: readonly FrontendTiming[];
  readonly vitals: readonly FrontendVital[];
  /** Cumulative recorder loss for this document, not loss per batch. */
  readonly droppedCount: number;
}
