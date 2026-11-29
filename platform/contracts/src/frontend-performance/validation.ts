import {
  invalidPerformanceRecord, uninspectablePerformanceRecord,
  type PerformanceCondition, type PerformanceField, type PerformanceResult, type PerformanceSubject,
} from "./diagnostics";
import {
  frontendPerformanceBudgets, frontendPerformanceLimits as limits,
  type DurationClass, type FrontendPerformanceBatch, type FrontendPerformanceSource,
  type FrontendTiming, type FrontendVital, type PerformanceContext, type PerformanceOperationDefinition,
} from "./measurements";
import type {
  ComparisonScope, FrontendPerformanceComparison, FrontendPerformanceReport,
  PerformanceDocument, PerformanceOperationComparison, PerformanceSampleSummary,
  ReceivedTiming, ReceivedVital, RequiredPerformanceOperation,
} from "./reports";

const categories = ["page", "action", "remote"] as const;
const precisions = ["event-to-next-paint", "app-ready-estimate", "app-completion"] as const;
const outcomes = ["complete", "failed", "cancelled", "unsupported"] as const;
const modes = ["development", "built-preview"] as const;
const navigations = ["first-visit", "repeat-visit", "in-app"] as const;
const statuses = ["within-target", "above-target", "above-maximum", "not-budgeted", "unavailable"] as const;
const comparisonReasons = ["policy-unqualified", "missing-before", "missing-after", "conditions-mismatch", "definition-mismatch", "mixed-source", "dropped-observations", "rejected-batches", "noncomplete-observations", "overlapping-observations"] as const;
const scopeFields = ["appId", "measurementVersion", "mode", "environmentId", "scenarioId", "settingsHash", "navigation"] as const;

/** Schema-directed inspection never invokes a supplied getter, iterator or toJSON. */
class Snapshot {
  private readonly seen = new Set<object>();
  readonly rejection = Object.freeze({});
  issue: { readonly field: PerformanceField; readonly condition: PerformanceCondition } | undefined;

  reject(field: PerformanceField, condition: PerformanceCondition): never {
    this.issue = { field, condition };
    throw this.rejection;
  }
  check(condition: unknown, field: PerformanceField, reason: PerformanceCondition): asserts condition {
    if (!condition) this.reject(field, reason);
  }
  private container(raw: unknown, field: PerformanceField): object {
    this.check(typeof raw === "object" && raw !== null, field, "object-required");
    this.check(!this.seen.has(raw), "collection", "duplicate-identity");
    this.seen.add(raw);
    return raw;
  }
  object<K extends string>(raw: unknown, keys: readonly K[]): Record<K, unknown> {
    const object = this.container(raw, "root");
    const prototype = Object.getPrototypeOf(object);
    this.check(prototype === Object.prototype || prototype === null, "root", "object-required");
    const ownKeys = Reflect.ownKeys(object);
    this.check(ownKeys.length === keys.length && ownKeys.every(key => typeof key === "string" && keys.includes(key as K)), "keys", "exact-fields-required");
    const value = Object.create(null) as Record<K, unknown>;
    // Read only the bounded, declared keys, once each, in declaration order.
    for (const key of keys) {
      const descriptor = Object.getOwnPropertyDescriptor(object, key);
      this.check(descriptor !== undefined && descriptor.enumerable && "value" in descriptor, "keys", "data-fields-required");
      value[key] = descriptor.value;
    }
    return value;
  }
  array<T>(raw: unknown, maximum: number, read: (value: unknown) => T): readonly T[] {
    this.check(Array.isArray(raw), "collection", "array-required");
    const object = this.container(raw, "collection");
    this.check(Object.getPrototypeOf(object) === Array.prototype, "collection", "array-required");
    const descriptor = Object.getOwnPropertyDescriptor(object, "length");
    this.check(descriptor !== undefined && "value" in descriptor, "collection", "data-fields-required");
    const length = this.count(descriptor.value, "collection", maximum);
    const keys = Reflect.ownKeys(object);
    this.check(keys.length === length + 1, "collection", "dense-array-required");
    const result: T[] = [];
    for (let index = 0; index < length; index += 1) {
      const member = Object.getOwnPropertyDescriptor(object, String(index));
      this.check(member !== undefined, "collection", "dense-array-required");
      this.check(member.enumerable && "value" in member, "collection", "data-fields-required");
      result.push(read(member.value));
    }
    return Object.freeze(result);
  }
  choice<const T extends readonly string[]>(raw: unknown, allowed: T, field: PerformanceField): T[number] {
    this.check(typeof raw === "string" && allowed.includes(raw), field, "unsupported");
    return raw as T[number];
  }
  literal<const T extends string>(raw: unknown, value: T, field: PerformanceField = "version"): T {
    this.check(raw === value, field, "unsupported");
    return value;
  }
  string(raw: unknown, pattern: RegExp, maximum: number, field: PerformanceField): string {
    this.check(typeof raw === "string" && raw.length > 0 && raw.length <= maximum && pattern.test(raw), field, "invalid-format");
    return raw;
  }
  id(raw: unknown, field: PerformanceField = "identity", maximum = 128): string {
    return this.string(raw, /^[A-Za-z0-9][A-Za-z0-9._:-]*$/, maximum, field);
  }
  app(raw: unknown): string {
    // Same frontend app-id convention as frontend-app.ts; no registration dependency.
    return this.string(raw, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/, 64, "app");
  }
  operation(raw: unknown): string {
    return this.string(raw, /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/, 128, "operation");
  }
  hash(raw: unknown): string { return this.string(raw, /^[a-f0-9]{64}$/, 64, "identity"); }
  count(raw: unknown, field: PerformanceField = "count", maximum = Number.MAX_SAFE_INTEGER): number {
    this.check(typeof raw === "number" && Number.isSafeInteger(raw) && raw >= 0 && !Object.is(raw, -0) && raw <= maximum, field, "out-of-range");
    return raw;
  }
  number(raw: unknown, field: PerformanceField = "duration"): number {
    this.check(typeof raw === "number" && Number.isFinite(raw) && raw >= 0 && raw <= Number.MAX_SAFE_INTEGER, field, "out-of-range");
    return raw;
  }
  timestamp(raw: unknown): string {
    const value = this.string(raw, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/, 24, "timestamp");
    const milliseconds = Date.parse(value);
    this.check(Number.isFinite(milliseconds) && new Date(milliseconds).toISOString() === value, "timestamp", "invalid-format");
    return value;
  }
  null(raw: unknown, field: PerformanceField): null {
    this.check(raw === null, field, "inconsistent-fields");
    return null;
  }
  unique<T>(values: readonly T[], key: (value: T) => string, field: PerformanceField = "identity"): void {
    const found = new Set<string>();
    for (const value of values) {
      const identity = key(value);
      this.check(!found.has(identity), field, "duplicate-identity");
      found.add(identity);
    }
  }
  sum(values: readonly number[], field: PerformanceField): number {
    let total = 0;
    for (const value of values) total = this.count(total + value, field);
    return total;
  }
}

function checked<T>(subject: PerformanceSubject, read: (snapshot: Snapshot) => T): PerformanceResult<T> {
  const snapshot = new Snapshot();
  try { return Object.freeze({ ok: true, value: read(snapshot) }); }
  catch (cause) {
    const error = cause === snapshot.rejection && snapshot.issue !== undefined
      ? invalidPerformanceRecord(subject, snapshot.issue.field, snapshot.issue.condition)
      : uninspectablePerformanceRecord(subject);
    return Object.freeze({ ok: false, error });
  }
}

function readOperations(s: Snapshot, raw: unknown): readonly PerformanceOperationDefinition[] {
  const values = s.array(raw, limits.operations, entry => {
    const value = s.object(entry, ["name", "category", "precision"]);
    const name = s.operation(value.name);
    const category = s.choice(value.category, categories, "category");
    const precision = s.choice(value.precision, precisions, "precision");
    s.check(category === "page" ? precision === "app-ready-estimate"
      : category === "remote" ? precision === "app-completion"
        : precision === "event-to-next-paint" || precision === "app-ready-estimate", "precision", "definition-mismatch");
    return Object.freeze({ name, category, precision });
  });
  s.check(values.length > 0, "collection", "out-of-range");
  s.unique(values, value => value.name, "operation");
  return values;
}

function readSource(s: Snapshot, raw: unknown): FrontendPerformanceSource {
  const value = s.object(raw, ["schema", "appId", "sourceId", "measurementVersion", "mode"]);
  return Object.freeze({
    schema: s.literal(value.schema, "kanbien.frontend-performance-source/v1"),
    appId: s.app(value.appId), sourceId: s.hash(value.sourceId),
    measurementVersion: s.id(value.measurementVersion, "version"),
    mode: s.choice(value.mode, modes, "mode"),
  });
}

function readContext(s: Snapshot, raw: unknown): PerformanceContext {
  const value = s.object(raw, ["schema", "id", "appId", "sourceId", "measurementVersion", "mode", "environmentId", "scenarioId", "settingsHash", "navigation"]);
  return Object.freeze({
    schema: s.literal(value.schema, "kanbien.frontend-performance-context/v1"),
    id: s.id(value.id), appId: s.app(value.appId), sourceId: s.hash(value.sourceId),
    measurementVersion: s.id(value.measurementVersion, "version"),
    mode: s.choice(value.mode, modes, "mode"),
    environmentId: s.id(value.environmentId, "context"), scenarioId: s.id(value.scenarioId, "context"),
    settingsHash: s.hash(value.settingsHash), navigation: s.choice(value.navigation, navigations, "context"),
  });
}

function readScope(s: Snapshot, raw: unknown): ComparisonScope {
  const value = s.object(raw, scopeFields);
  return Object.freeze({
    appId: s.app(value.appId), measurementVersion: s.id(value.measurementVersion, "version"),
    mode: s.choice(value.mode, modes, "mode"),
    environmentId: s.id(value.environmentId, "context"), scenarioId: s.id(value.scenarioId, "context"),
    settingsHash: s.hash(value.settingsHash), navigation: s.choice(value.navigation, navigations, "context"),
  });
}

function definition(s: Snapshot, name: string, operations: readonly PerformanceOperationDefinition[]): PerformanceOperationDefinition {
  const found = operations.find(value => value.name === name);
  s.check(found !== undefined, "operation", "reference-missing");
  return found;
}

function readTiming(s: Snapshot, raw: unknown, operations: readonly PerformanceOperationDefinition[]): FrontendTiming {
  const value = s.object(raw, ["id", "documentId", "operation", "category", "outcome", "durationMs", "precision", "sequence", "observedAt", "contextId"]);
  const id = s.id(value.id);
  const documentId = s.id(value.documentId, "identity", 64);
  const operation = s.operation(value.operation);
  const declared = definition(s, operation, operations);
  const category = s.choice(value.category, categories, "category");
  s.check(category === declared.category, "category", "definition-mismatch");
  const outcome = s.choice(value.outcome, outcomes, "outcome");
  const durationMs = outcome === "complete" ? s.number(value.durationMs) : s.null(value.durationMs, "duration");
  const precision = s.choice(value.precision, precisions, "precision");
  s.check(precision === declared.precision, "precision", "definition-mismatch");
  const sequence = s.count(value.sequence);
  s.check(id === `${documentId}:${sequence}`, "identity", "inconsistent-fields");
  const observedAt = s.timestamp(value.observedAt);
  const contextId = s.id(value.contextId, "context");
  return Object.freeze({ id, documentId, operation, category, outcome, durationMs, precision, sequence, observedAt, contextId });
}

function readVital(s: Snapshot, raw: unknown): FrontendVital {
  const value = s.object(raw, ["documentId", "metricId", "name", "value", "unit", "sequence", "observedAt", "contextId", "eligibleForComparison"]);
  const documentId = s.id(value.documentId, "identity", 64);
  const metricId = s.id(value.metricId, "metric");
  const name = s.choice(value.name, ["INP", "LCP", "FCP", "TTFB", "CLS"], "metric");
  const measurement = s.number(value.value);
  const unit = s.choice(value.unit, ["ms", "score"], "unit");
  s.check(unit === (name === "CLS" ? "score" : "ms"), "unit", "inconsistent-fields");
  const sequence = s.count(value.sequence);
  const observedAt = s.timestamp(value.observedAt);
  const contextId = s.id(value.contextId, "context");
  s.check(typeof value.eligibleForComparison === "boolean", "qualification", "invalid-format");
  return Object.freeze({ documentId, metricId, name, value: measurement, unit, sequence, observedAt, contextId, eligibleForComparison: value.eligibleForComparison });
}

// JSON is used only for fresh, checked primitive tuples, never supplied containers.
function groupKey(scope: ComparisonScope, operation: string): string {
  return JSON.stringify([...scopeFields.map(field => scope[field]), operation]);
}

function readRequirements(s: Snapshot, raw: unknown, operations: readonly PerformanceOperationDefinition[]): readonly RequiredPerformanceOperation[] {
  const values = s.array(raw, limits.requirements, entry => {
    const value = s.object(entry, ["scope", "operation"]);
    const scope = readScope(s, value.scope);
    const operation = s.operation(value.operation);
    definition(s, operation, operations);
    return Object.freeze({ scope, operation });
  });
  s.unique(values, value => groupKey(value.scope, value.operation), "operation");
  return values;
}

function checkObservations(s: Snapshot, contexts: readonly PerformanceContext[], timings: readonly FrontendTiming[], vitals: readonly FrontendVital[], documents: ReadonlySet<string>): Set<string> {
  s.unique(contexts, value => value.id, "context");
  s.unique(timings, value => value.id);
  s.unique(vitals, value => JSON.stringify([value.documentId, value.metricId]), "metric");
  const contextIds = new Set(contexts.map(value => value.id));
  const usedContexts = new Set<string>();
  const sequences = new Set<string>();
  for (const value of [...timings, ...vitals]) {
    s.check(documents.has(value.documentId), "reference", "reference-missing");
    s.check(contextIds.has(value.contextId), "context", "reference-missing");
    const sequence = JSON.stringify([value.documentId, value.sequence]);
    s.check(!sequences.has(sequence), "count", "duplicate-identity");
    sequences.add(sequence);
    usedContexts.add(value.contextId);
  }
  return usedContexts;
}

function readBatch(s: Snapshot, raw: unknown, operations: readonly PerformanceOperationDefinition[]): FrontendPerformanceBatch {
  const value = s.object(raw, ["schema", "documentId", "batchSequence", "contexts", "timings", "vitals", "droppedCount"]);
  const schema = s.literal(value.schema, "kanbien.frontend-performance-batch/v1");
  const documentId = s.id(value.documentId, "identity", 64);
  const batchSequence = s.count(value.batchSequence);
  const contexts = s.array(value.contexts, limits.batchContexts, entry => readContext(s, entry));
  const timings = s.array(value.timings, limits.batchObservations, entry => readTiming(s, entry, operations));
  const vitals = s.array(value.vitals, limits.batchObservations - timings.length, entry => readVital(s, entry));
  const droppedCount = s.count(value.droppedCount, "loss");
  const usedContexts = checkObservations(s, contexts, timings, vitals, new Set([documentId]));
  s.check(usedContexts.size === contexts.length, "context", "inconsistent-fields");
  return Object.freeze({ schema, documentId, batchSequence, contexts, timings, vitals, droppedCount });
}

function readSummary(s: Snapshot, raw: unknown): PerformanceSampleSummary {
  const value = s.object(raw, ["scope", "operation", "sourceIds", "completeCount", "failedCount", "cancelledCount", "unsupportedCount", "medianMs", "maximumMs", "p95Ms", "aboveTargetCount", "aboveMaximumCount", "budgetStatus"]);
  const scope = readScope(s, value.scope);
  const operation = s.operation(value.operation);
  const sourceIds = s.array(value.sourceIds, limits.contexts, entry => s.hash(entry));
  for (let index = 1; index < sourceIds.length; index += 1) {
    s.check(sourceIds[index - 1]! < sourceIds[index]!, "summary", "inconsistent-fields");
  }
  const completeCount = s.count(value.completeCount, "count", limits.retainedObservations);
  const failedCount = s.count(value.failedCount, "count", limits.retainedObservations);
  const cancelledCount = s.count(value.cancelledCount, "count", limits.retainedObservations);
  const unsupportedCount = s.count(value.unsupportedCount, "count", limits.retainedObservations);
  const total = s.sum([completeCount, failedCount, cancelledCount, unsupportedCount], "count");
  s.check(total <= limits.retainedObservations, "count", "out-of-range");
  s.check(total === 0 ? sourceIds.length === 0 : sourceIds.length > 0 && sourceIds.length <= total, "summary", "inconsistent-fields");
  const medianMs = completeCount === 0 ? s.null(value.medianMs, "summary") : s.number(value.medianMs, "summary");
  const maximumMs = completeCount === 0 ? s.null(value.maximumMs, "summary") : s.number(value.maximumMs, "summary");
  s.check(medianMs === null || maximumMs !== null && medianMs <= maximumMs, "summary", "inconsistent-fields");
  const p95Ms = s.null(value.p95Ms, "qualification");
  const aboveTargetCount = value.aboveTargetCount === null ? null : s.count(value.aboveTargetCount, "summary", completeCount);
  const aboveMaximumCount = value.aboveMaximumCount === null ? null : s.count(value.aboveMaximumCount, "summary", completeCount);
  s.check((aboveTargetCount === null) === (aboveMaximumCount === null), "summary", "inconsistent-fields");
  s.check(aboveMaximumCount === null || aboveTargetCount !== null && aboveMaximumCount <= aboveTargetCount, "summary", "inconsistent-fields");
  const budgetStatus = s.choice(value.budgetStatus, statuses, "summary");
  if (total === 0) {
    s.check(aboveTargetCount === null && aboveMaximumCount === null && budgetStatus === "unavailable", "summary", "inconsistent-fields");
  } else if (aboveTargetCount === null) {
    s.check(budgetStatus === "not-budgeted", "summary", "inconsistent-fields");
  } else {
    s.check(budgetStatus !== "not-budgeted", "summary", "inconsistent-fields");
    if (completeCount === 0) s.check(budgetStatus === "unavailable", "summary", "inconsistent-fields");
  }
  return Object.freeze({ scope, operation, sourceIds, completeCount, failedCount, cancelledCount, unsupportedCount,
    medianMs, maximumMs, p95Ms, aboveTargetCount, aboveMaximumCount, budgetStatus });
}

interface GroupCounts {
  readonly sources: Set<string>;
  complete: number;
  failed: number;
  cancelled: number;
  unsupported: number;
}

/** Counts/group membership are structural; FP-03 owns all sample statistics. */
function checkReportSummaries(s: Snapshot, report: FrontendPerformanceReport): void {
  const contexts = new Map(report.contexts.map(value => [value.id, value]));
  const groups = new Map<string, GroupCounts>();
  const ensureGroup = (key: string): GroupCounts => {
    let group = groups.get(key);
    if (group === undefined) {
      s.check(groups.size < limits.summaryGroups, "summary", "out-of-range");
      group = { sources: new Set<string>(), complete: 0, failed: 0, cancelled: 0, unsupported: 0 };
      groups.set(key, group);
    }
    return group;
  };
  for (const requirement of report.requiredOperations) ensureGroup(groupKey(requirement.scope, requirement.operation));
  for (const { observation } of report.timings) {
    const context = contexts.get(observation.contextId)!;
    const group = ensureGroup(groupKey(context, observation.operation));
    group.sources.add(context.sourceId);
    group[observation.outcome] += 1;
  }
  s.unique(report.summaries, value => groupKey(value.scope, value.operation), "summary");
  s.check(report.summaries.length === groups.size, "summary", "inconsistent-fields");
  for (const summary of report.summaries) {
    const group = groups.get(groupKey(summary.scope, summary.operation));
    s.check(group !== undefined, "summary", "reference-missing");
    const sources = [...group.sources].sort();
    s.check(summary.sourceIds.length === sources.length && summary.sourceIds.every((source, index) => source === sources[index]), "summary", "inconsistent-fields");
    s.check(summary.completeCount === group.complete && summary.failedCount === group.failed
      && summary.cancelledCount === group.cancelled && summary.unsupportedCount === group.unsupported, "summary", "inconsistent-fields");
    const declared = definition(s, summary.operation, report.operations);
    const total = group.complete + group.failed + group.cancelled + group.unsupported;
    if (total === 0) continue; // The summary reader already enforces the missing shape.
    if (declared.category === "remote") {
      s.check(summary.aboveTargetCount === null && summary.aboveMaximumCount === null && summary.budgetStatus === "not-budgeted", "summary", "inconsistent-fields");
    } else {
      s.check(summary.aboveTargetCount !== null && summary.aboveMaximumCount !== null, "summary", "inconsistent-fields");
      const unavailable = group.complete === 0 || group.failed + group.cancelled + group.unsupported > 0
        || report.droppedCount > 0 || report.rejectedBatchCount > 0;
      // A stored breach can establish failure even when evidence is incomplete.
      // Its numeric truth is checked against raw durations by the collector.
      if (summary.aboveMaximumCount > 0) s.check(summary.budgetStatus === "above-maximum", "summary", "inconsistent-fields");
      else if (unavailable) s.check(summary.budgetStatus === "unavailable", "summary", "inconsistent-fields");
      else s.check(summary.budgetStatus === "within-target" || summary.budgetStatus === "above-target", "summary", "inconsistent-fields");
    }
  }
}

function readDocument(s: Snapshot, raw: unknown): PerformanceDocument {
  const value = s.object(raw, ["documentId", "droppedCount"]);
  return Object.freeze({ documentId: s.id(value.documentId, "identity", 64), droppedCount: s.count(value.droppedCount, "loss") });
}

function readReport(s: Snapshot, raw: unknown): FrontendPerformanceReport {
  const value = s.object(raw, ["schema", "reportId", "capturedAt", "qualification", "operations", "requiredOperations", "documents", "contexts", "timings", "vitals", "summaries", "collectorDroppedCount", "rejectedBatchCount", "droppedCount"]);
  const schema = s.literal(value.schema, "kanbien.frontend-performance-report/v1");
  const reportId = s.id(value.reportId);
  const capturedAt = s.timestamp(value.capturedAt);
  const qualification = s.literal(value.qualification, "provisional", "qualification");
  const operations = readOperations(s, value.operations);
  const requiredOperations = readRequirements(s, value.requiredOperations, operations);
  const documents = s.array(value.documents, limits.documents, entry => readDocument(s, entry));
  const contexts = s.array(value.contexts, limits.contexts, entry => readContext(s, entry));
  const timings: readonly ReceivedTiming[] = s.array(value.timings, limits.retainedObservations, entry => {
    const receipt = s.object(entry, ["receivedAt", "observation"]);
    const receivedAt = s.timestamp(receipt.receivedAt);
    s.check(receivedAt <= capturedAt, "timestamp", "inconsistent-fields");
    return Object.freeze({ receivedAt, observation: readTiming(s, receipt.observation, operations) });
  });
  const vitals: readonly ReceivedVital[] = s.array(value.vitals, limits.retainedObservations - timings.length, entry => {
    const receipt = s.object(entry, ["receivedAt", "observation"]);
    const receivedAt = s.timestamp(receipt.receivedAt);
    s.check(receivedAt <= capturedAt, "timestamp", "inconsistent-fields");
    return Object.freeze({ receivedAt, observation: readVital(s, receipt.observation) });
  });
  const summaries = s.array(value.summaries, limits.summaryGroups, entry => readSummary(s, entry));
  const collectorDroppedCount = s.count(value.collectorDroppedCount, "loss");
  const rejectedBatchCount = s.count(value.rejectedBatchCount, "loss");
  const droppedCount = s.count(value.droppedCount, "loss");
  s.unique(documents, document => document.documentId);
  checkObservations(s, contexts, timings.map(receipt => receipt.observation), vitals.map(receipt => receipt.observation), new Set(documents.map(document => document.documentId)));
  s.check(droppedCount === s.sum([collectorDroppedCount, ...documents.map(document => document.droppedCount)], "loss"), "loss", "inconsistent-fields");
  const report = Object.freeze({ schema, reportId, capturedAt, qualification, operations, requiredOperations, documents, contexts, timings, vitals, summaries, collectorDroppedCount, rejectedBatchCount, droppedCount });
  checkReportSummaries(s, report);
  return report;
}

function readDelta(s: Snapshot, raw: unknown, percent = false): number | null {
  if (raw === null) return null;
  s.check(typeof raw === "number" && Number.isFinite(raw) && (percent || Math.abs(raw) <= Number.MAX_SAFE_INTEGER), "summary", "out-of-range");
  return raw;
}

function readComparisonRow(s: Snapshot, raw: unknown): PerformanceOperationComparison {
  const value = s.object(raw, ["scope", "operation", "before", "after", "medianDeltaMs", "medianDeltaPercent", "maximumDeltaMs", "impact", "reasons"]);
  const scope = readScope(s, value.scope);
  const operation = s.operation(value.operation);
  const before = readSummary(s, value.before);
  const after = readSummary(s, value.after);
  const key = groupKey(scope, operation);
  s.check(groupKey(before.scope, before.operation) === key && groupKey(after.scope, after.operation) === key, "reference", "inconsistent-fields");
  const medianDeltaMs = readDelta(s, value.medianDeltaMs);
  const medianDeltaPercent = readDelta(s, value.medianDeltaPercent, true);
  const maximumDeltaMs = readDelta(s, value.maximumDeltaMs);
  const impact = s.literal(value.impact, "inconclusive", "qualification");
  const reasons = s.array(value.reasons, comparisonReasons.length, entry => s.choice(entry, comparisonReasons, "qualification"));
  s.unique(reasons, reason => reason, "qualification");
  s.check(reasons.includes("policy-unqualified"), "qualification", "inconsistent-fields");
  const beforeMissing = before.completeCount + before.failedCount + before.cancelledCount + before.unsupportedCount === 0;
  const afterMissing = after.completeCount + after.failedCount + after.cancelledCount + after.unsupportedCount === 0;
  s.check(reasons.includes("missing-before") === beforeMissing && reasons.includes("missing-after") === afterMissing, "summary", "inconsistent-fields");
  const mixed = before.sourceIds.length > 1 || after.sourceIds.length > 1;
  s.check(!mixed || reasons.includes("mixed-source"), "summary", "inconsistent-fields");
  const noncomplete = before.failedCount + before.cancelledCount + before.unsupportedCount
    + after.failedCount + after.cancelledCount + after.unsupportedCount > 0;
  s.check(!noncomplete || reasons.includes("noncomplete-observations"), "summary", "inconsistent-fields");
  const blocked = before.completeCount === 0 || after.completeCount === 0 || mixed || noncomplete
    || reasons.some(reason => reason !== "policy-unqualified");
  if (blocked) s.check(medianDeltaMs === null && medianDeltaPercent === null && maximumDeltaMs === null, "summary", "inconsistent-fields");
  if (before.medianMs === 0 || medianDeltaMs === null) s.check(medianDeltaPercent === null, "summary", "inconsistent-fields");
  return Object.freeze({ scope, operation, before, after, medianDeltaMs, medianDeltaPercent, maximumDeltaMs, impact, reasons });
}

function readComparison(s: Snapshot, raw: unknown): FrontendPerformanceComparison {
  const value = s.object(raw, ["schema", "beforeReportId", "afterReportId", "qualification", "operations"]);
  const schema = s.literal(value.schema, "kanbien.frontend-performance-comparison/v1");
  const beforeReportId = s.id(value.beforeReportId);
  const afterReportId = s.id(value.afterReportId);
  const qualification = s.literal(value.qualification, "provisional", "qualification");
  const operations = s.array(value.operations, limits.comparisonRows, entry => readComparisonRow(s, entry));
  s.unique(operations, row => groupKey(row.scope, row.operation), "operation");
  // Each side still represents one bounded report, even when the union is larger.
  for (const side of ["before", "after"] as const) {
    let observations = 0;
    let populatedGroups = 0;
    for (const row of operations) {
      const summary = row[side];
      const count = summary.completeCount + summary.failedCount + summary.cancelledCount + summary.unsupportedCount;
      observations = s.count(observations + count, "count", limits.retainedObservations);
      if (count > 0) populatedGroups += 1;
    }
    s.check(populatedGroups <= limits.summaryGroups, "summary", "out-of-range");
  }
  return Object.freeze({ schema, beforeReportId, afterReportId, qualification, operations });
}

export function validateFrontendOperations(raw: unknown): PerformanceResult<readonly PerformanceOperationDefinition[]> {
  return checked("operations", s => readOperations(s, raw));
}
export function validatePerformanceContext(raw: unknown): PerformanceResult<PerformanceContext> {
  return checked("context", s => readContext(s, raw));
}
export function validateFrontendPerformanceSource(raw: unknown): PerformanceResult<FrontendPerformanceSource> {
  return checked("source", s => readSource(s, raw));
}
export function validateFrontendTiming(raw: unknown, operations: readonly PerformanceOperationDefinition[]): PerformanceResult<FrontendTiming> {
  return checked("timing", s => readTiming(s, raw, readOperations(s, operations)));
}
export function validateFrontendVital(raw: unknown): PerformanceResult<FrontendVital> {
  return checked("vital", s => readVital(s, raw));
}
export function validateFrontendPerformanceBatch(raw: unknown, operations: readonly PerformanceOperationDefinition[]): PerformanceResult<FrontendPerformanceBatch> {
  return checked("batch", s => readBatch(s, raw, readOperations(s, operations)));
}
export function validateRequiredPerformanceOperations(raw: unknown, operations: readonly PerformanceOperationDefinition[]): PerformanceResult<readonly RequiredPerformanceOperation[]> {
  return checked("requirements", s => readRequirements(s, raw, readOperations(s, operations)));
}
export function validateFrontendPerformanceReport(raw: unknown): PerformanceResult<FrontendPerformanceReport> {
  return checked("report", s => readReport(s, raw));
}
export function validateFrontendPerformanceComparison(raw: unknown): PerformanceResult<FrontendPerformanceComparison> {
  return checked("comparison", s => readComparison(s, raw));
}

function classify(ms: number, category: "page" | "action"): DurationClass {
  const budget = frontendPerformanceBudgets[category];
  return ms <= budget.targetMs ? "within-target" : ms <= budget.maximumMs ? "above-target" : "above-maximum";
}
export function classifyFrontendDuration(ms: unknown, category: unknown): PerformanceResult<DurationClass> {
  return checked("duration", s => classify(s.number(ms), s.choice(category, ["page", "action"], "category")));
}
