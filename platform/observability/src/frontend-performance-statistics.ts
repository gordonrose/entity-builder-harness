import {
  frontendPerformanceBudgets,
  type ComparisonScope, type FrontendPerformanceReport, type PerformanceSampleSummary,
} from "@kanbien/platform-contracts/frontend-performance";

/** A comparison excludes source identity deliberately: versions may differ. */
export function performanceScope(value: ComparisonScope): ComparisonScope {
  const { appId, measurementVersion, mode, environmentId, scenarioId, settingsHash, navigation } = value;
  return { appId, measurementVersion, mode, environmentId, scenarioId, settingsHash, navigation };
}

export function performanceGroupKey(scope: ComparisonScope, operation: string): string {
  return JSON.stringify([scope.appId, scope.measurementVersion, scope.mode, scope.environmentId,
    scope.scenarioId, scope.settingsHash, scope.navigation, operation]);
}

export function emptyPerformanceSummary(scope: ComparisonScope, operation: string): PerformanceSampleSummary {
  return { scope: performanceScope(scope), operation, sourceIds: [], completeCount: 0,
    failedCount: 0, cancelledCount: 0, unsupportedCount: 0, medianMs: null, maximumMs: null,
    p95Ms: null, aboveTargetCount: null, aboveMaximumCount: null, budgetStatus: "unavailable" };
}

type SummaryInput = Pick<FrontendPerformanceReport,
  "operations" | "requiredOperations" | "contexts" | "timings" | "droppedCount" | "rejectedBatchCount">;

/** The single statistics implementation, used for live and saved observations. */
export function summarizeFrontendPerformance(report: SummaryInput): readonly PerformanceSampleSummary[] {
  const groups = new Map<string, {
    scope: ComparisonScope; operation: string; sources: Set<string>; durations: number[];
    failed: number; cancelled: number; unsupported: number;
  }>();
  const groupFor = (scope: ComparisonScope, operation: string) => {
    const key = performanceGroupKey(scope, operation);
    let group = groups.get(key);
    if (group === undefined) {
      group = { scope: performanceScope(scope), operation, sources: new Set(), durations: [],
        failed: 0, cancelled: 0, unsupported: 0 };
      groups.set(key, group);
    }
    return group;
  };
  for (const requirement of report.requiredOperations) groupFor(requirement.scope, requirement.operation);
  const contexts = new Map(report.contexts.map(context => [context.id, context]));
  for (const { observation } of report.timings) {
    const context = contexts.get(observation.contextId)!;
    const group = groupFor(context, observation.operation);
    group.sources.add(context.sourceId);
    if (observation.outcome === "complete") group.durations.push(observation.durationMs!);
    else group[observation.outcome] += 1;
  }
  const definitions = new Map(report.operations.map(operation => [operation.name, operation]));
  return [...groups.entries()].sort(([left], [right]) => left.localeCompare(right)).map(([, group]) => {
    const { durations, failed, cancelled, unsupported } = group;
    if (durations.length + failed + cancelled + unsupported === 0) {
      return emptyPerformanceSummary(group.scope, group.operation);
    }
    durations.sort((left, right) => left - right);
    const middle = Math.floor(durations.length / 2);
    const lower = durations[middle - 1];
    const upper = durations[middle];
    const medianMs = upper === undefined ? null
      : durations.length % 2 === 1 ? upper : lower! + (upper - lower!) / 2;
    const maximumMs = durations.at(-1) ?? null;
    const category = definitions.get(group.operation)!.category;
    const budget = category === "remote" ? null : frontendPerformanceBudgets[category];
    const aboveTargetCount = budget === null ? null : durations.filter(value => value > budget.targetMs).length;
    const aboveMaximumCount = budget === null ? null : durations.filter(value => value > budget.maximumMs).length;
    const incomplete = maximumMs === null || failed + cancelled + unsupported > 0
      || report.droppedCount > 0 || report.rejectedBatchCount > 0;
    const budgetStatus = budget === null ? "not-budgeted"
      : aboveMaximumCount! > 0 ? "above-maximum" : incomplete ? "unavailable"
        : maximumMs! > budget.targetMs ? "above-target" : "within-target";
    return { scope: group.scope, operation: group.operation, sourceIds: [...group.sources].sort(),
      completeCount: durations.length, failedCount: failed, cancelledCount: cancelled,
      unsupportedCount: unsupported, medianMs, maximumMs, p95Ms: null,
      aboveTargetCount, aboveMaximumCount, budgetStatus };
  });
}
