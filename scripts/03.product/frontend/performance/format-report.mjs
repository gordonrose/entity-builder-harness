// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.frontend.performance.format
//   version: 1
//   status: active
//   created_on: "2026-11-28"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: frontend.performance
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Render already validated provisional reports for terminal readers.
//   portability: {class: source-only, targets: []}
//   effects: [read-only]
//   used_by:
//   - id: product.frontend.performance.command
//     path: scripts/03.product/frontend/performance/report.mjs
//   - id: product.plan.frontend-performance
//     path: commitLogs/2026/oct/31/2026-10-31-10-17-design-system-layout-plan/plans/frontend-performance/README.md
const number = value => value === null ? "unavailable" : String(value);
function summary(row) {
  if (!row) return "No operation evidence.";
  return row.operation + ": sources=" + row.sourceIds.join(", ")
    + "; completed=" + row.completeCount + "; failed=" + row.failedCount
    + "; cancelled=" + row.cancelledCount + "; unsupported=" + row.unsupportedCount
    + "; median=" + number(row.medianMs) + "ms; worst=" + number(row.maximumMs)
    + "ms; p95=unqualified; above target=" + number(row.aboveTargetCount)
    + "; above maximum=" + number(row.aboveMaximumCount) + "; " + row.budgetStatus;
}

export function formatReport(report) {
  const lines = ["Provisional evidence — not a performance acceptance result."];
  if (report.schema === "kanbien.frontend-performance-report/v1") {
    lines.push("Report " + report.reportId + " at " + report.capturedAt);
    lines.push("Lost: " + report.droppedCount + "; rejected batches: " + report.rejectedBatchCount);
    if(!report.requiredOperations.length)lines.push('Coverage requirements are not configured; this report cannot establish complete scenario coverage.');
    for (const row of report.summaries) {
      lines.push(JSON.stringify(row.scope), summary(row));
    }
    if (report.summaries.length === 0) lines.push("No operation evidence.");
  } else {
    lines.push("Comparing " + report.beforeReportId + " → " + report.afterReportId);
    for (const row of report.operations) {
      lines.push(JSON.stringify(row.scope));
      lines.push("Before: " + summary(row.before), "After: " + summary(row.after));
      lines.push(row.operation + ": median change=" + number(row.medianDeltaMs)
        + "ms (" + number(row.medianDeltaPercent) + "%); worst change="
        + number(row.maximumDeltaMs) + "ms; inconclusive: " + row.reasons.join(", "));
    }
    if (report.operations.length === 0) lines.push("No operation evidence to compare.");
  }
  return lines.join("\n");
}
