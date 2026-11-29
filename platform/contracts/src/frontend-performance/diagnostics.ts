import {
  captureDiagnosticRecord, createDiagnosticRecord, defineDiagnostic,
  requireDiagnosticRecord, type DiagnosticRecord,
} from "@kanbien/core/diagnostics";
import type { Result } from "@kanbien/core/shared";

export interface FrontendPerformanceError {
  readonly code: "FRONTEND_PERFORMANCE_INVALID" | "FRONTEND_PERFORMANCE_INSPECTION_FAILED" | "FRONTEND_PERFORMANCE_UNAVAILABLE";
  readonly defaultMessage: string;
  readonly diagnosticRecord: DiagnosticRecord;
}
export type PerformanceResult<T> = Result<T, FrontendPerformanceError>;

// Fixed v1 selections: adding meanings requires a new definition version.
const subjects = ["operations", "requirements", "context", "source", "timing", "vital", "batch", "report", "comparison", "duration"] as const;
const fields = ["root", "keys", "identity", "app", "version", "mode", "timestamp", "count", "duration", "category", "precision", "outcome", "operation", "metric", "unit", "context", "collection", "reference", "summary", "loss", "qualification"] as const;
const conditions = ["object-required", "exact-fields-required", "data-fields-required", "array-required", "dense-array-required", "invalid-format", "out-of-range", "unsupported", "duplicate-identity", "reference-missing", "definition-mismatch", "inconsistent-fields"] as const;
export type PerformanceSubject = typeof subjects[number];
export type PerformanceField = typeof fields[number];
export type PerformanceCondition = typeof conditions[number];

export const frontendPerformanceInputRejectedDefinition = defineDiagnostic({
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
export const frontendPerformanceInspectionFailedDefinition = defineDiagnostic({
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
export type PerformanceUnavailablePhase = typeof unavailablePhases[number];
export type PerformanceUnavailableCondition = typeof unavailableConditions[number];
export const frontendPerformanceUnavailableDefinition = defineDiagnostic({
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
export const frontendPerformanceDiagnosticCatalog = Object.freeze({
  owner: "platform-contracts",
  definitions: Object.freeze([frontendPerformanceInputRejectedDefinition, frontendPerformanceInspectionFailedDefinition, frontendPerformanceUnavailableDefinition]),
});

/** Never accepts a caller value or native exception as diagnostic detail. */
export function invalidPerformanceRecord(subject: PerformanceSubject, field: PerformanceField, condition: PerformanceCondition): FrontendPerformanceError {
  const diagnosticRecord = requireDiagnosticRecord(frontendPerformanceDiagnosticCatalog.definitions, captureDiagnosticRecord(() => {
    const result = createDiagnosticRecord(frontendPerformanceInputRejectedDefinition, { subject, field, condition, effect: "rejected" });
    return result.ok ? result.value : undefined;
  }));
  return Object.freeze({ code: "FRONTEND_PERFORMANCE_INVALID", defaultMessage: "Performance record is invalid.", diagnosticRecord });
}
export function uninspectablePerformanceRecord(subject: PerformanceSubject): FrontendPerformanceError {
  const diagnosticRecord = requireDiagnosticRecord(frontendPerformanceDiagnosticCatalog.definitions, captureDiagnosticRecord(() => {
    const result = createDiagnosticRecord(frontendPerformanceInspectionFailedDefinition, { subject, phase: "snapshot-inspection", effect: "value-not-produced" });
    return result.ok ? result.value : undefined;
  }));
  return Object.freeze({ code: "FRONTEND_PERFORMANCE_INSPECTION_FAILED", defaultMessage: "Performance record could not be inspected.", diagnosticRecord });
}

/** Reports the failed operation without guessing why its dependency failed. */
export function unavailablePerformanceRecord(subject: PerformanceSubject, phase: PerformanceUnavailablePhase, condition: PerformanceUnavailableCondition): FrontendPerformanceError {
  const diagnosticRecord = requireDiagnosticRecord(frontendPerformanceDiagnosticCatalog.definitions, captureDiagnosticRecord(() => {
    const result = createDiagnosticRecord(frontendPerformanceUnavailableDefinition, { subject, phase, condition, effect: "value-not-produced" });
    return result.ok ? result.value : undefined;
  }));
  return Object.freeze({ code: "FRONTEND_PERFORMANCE_UNAVAILABLE", defaultMessage: "Performance evidence is unavailable.", diagnosticRecord });
}
