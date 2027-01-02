import { defineDiagnostic } from "@kanbien/core/diagnostics";

// Nothing creates these reports any more: browser performance code was removed.
// Published definitions must stay readable and unchanged (ADR 0043), so they
// remain in the package's diagnostic catalogue.
const subjects = ["operations", "requirements", "context", "source", "timing", "vital", "batch", "report", "comparison", "duration"] as const;
const fields = ["root", "keys", "identity", "app", "version", "mode", "timestamp", "count", "duration", "category", "precision", "outcome", "operation", "metric", "unit", "context", "collection", "reference", "summary", "loss", "qualification"] as const;
const conditions = ["object-required", "exact-fields-required", "data-fields-required", "array-required", "dense-array-required", "invalid-format", "out-of-range", "unsupported", "duplicate-identity", "reference-missing", "definition-mismatch", "inconsistent-fields"] as const;

const frontendPerformanceInputRejectedDefinition = defineDiagnostic({
  code: "platform-contracts.frontend-performance.input-rejected", version: 1,
  classification: {
    failureKind: "validation", failureSource: "platform", severity: "error",
    recovery: "manual_investigation", retryable: false, userCorrectable: false, action: "none",
  },
  detail: { type: "object", properties: {
    subject: { type: "enum", values: subjects },
    field: { type: "enum", values: fields },
    condition: { type: "enum", values: conditions },
    effect: { type: "enum", values: ["rejected"] },
  } },
} as const);
const frontendPerformanceInspectionFailedDefinition = defineDiagnostic({
  code: "platform-contracts.frontend-performance.inspection-failed", version: 1,
  classification: {
    failureKind: "unknown", failureSource: "unknown", severity: "error",
    recovery: "manual_investigation", retryable: false, userCorrectable: false, action: "none",
  },
  detail: { type: "object", properties: {
    subject: { type: "enum", values: subjects },
    phase: { type: "enum", values: ["snapshot-inspection"] },
    effect: { type: "enum", values: ["value-not-produced"] },
  } },
} as const);
const unavailablePhases = ["setup", "clock", "context-selection", "delivery", "lifecycle"] as const;
const unavailableConditions = ["dependency-failed", "not-active", "capacity-exhausted"] as const;
const frontendPerformanceUnavailableDefinition = defineDiagnostic({
  code: "platform-contracts.frontend-performance.unavailable", version: 1,
  classification: {
    failureKind: "unknown", failureSource: "unknown", severity: "error",
    recovery: "manual_investigation", retryable: false, userCorrectable: false, action: "none",
  },
  detail: { type: "object", properties: {
    subject: { type: "enum", values: subjects },
    phase: { type: "enum", values: unavailablePhases },
    condition: { type: "enum", values: unavailableConditions },
    effect: { type: "enum", values: ["value-not-produced"] },
  } },
} as const);

export const retiredPlatformContractDiagnosticDefinitions = Object.freeze([
  frontendPerformanceInputRejectedDefinition, frontendPerformanceInspectionFailedDefinition, frontendPerformanceUnavailableDefinition,
]);
