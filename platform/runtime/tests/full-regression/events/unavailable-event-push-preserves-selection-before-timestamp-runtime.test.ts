import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
const id = platformAppId("fixture"); if (!id.ok) throw new Error("Fixture invalid");
const app = (lifecycle: PlatformApp["lifecycle"] = {}): PlatformApp => ({ id: id.value, name: secret, mount() {}, lifecycle });
function failed(result: { readonly ok: boolean; readonly error?: PlatformRuntimeError }): PlatformRuntimeError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
function detail(record: DiagnosticRecord | undefined, expected: Record<string, unknown>): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, expected);
  equal(JSON.stringify(record).includes(secret), false);
}
const base = { operation: "start", phase: "app.beforeStart", subject: "app", boundary: "invocation", effect: "step-completion-unobserved", ordinal: 0 };

async function main(): Promise<void> {
  let error: PlatformRuntimeError;
  let controller: ReturnType<typeof createPlatformRuntimeLifecycle>;
  let clockCalls = 0;
  // Resolving events.push still precedes timestamp evaluation, even for non-callable push.
  for (const throwingGetter of [false, true]) {
    controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() {} })], clock: { now() { clockCalls++; return new Date("2026-01-01T00:00:00Z"); } } });
    const push = Object.getOwnPropertyDescriptor(Array.prototype, "push")!;
    let target: unknown, accesses = 0; clockCalls = 0;
    Object.defineProperty(Array.prototype, "push", { configurable: true, get(this: unknown) {
      if (target === undefined) target = this;
      if (this === target) { accesses++; if (throwingGetter) throw cause; return 42; }
      return push.value;
    } });
    try { error = failed(await controller.start()); }
    finally { Object.defineProperty(Array.prototype, "push", push); }
    equal(accesses, 1); equal(clockCalls, throwingGetter ? 0 : 1);
    equal(throwingGetter ? error.cause : (error.cause as Error).message, throwingGetter ? cause : "events.push is not a function");
    detail(error.diagnosticRecord, { ...base, boundary: throwingGetter ? "event-selection" : "event-append", effect: throwingGetter ? "step-completed-event-unrecorded" : "step-completed-event-outcome-unknown" });
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
