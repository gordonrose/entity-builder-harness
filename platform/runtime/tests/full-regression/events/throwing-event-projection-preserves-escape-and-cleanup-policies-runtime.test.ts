import { deepEqual, equal, rejects, throws } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError, type PlatformRuntimeLifecycleController } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
function failed(result: { readonly ok: boolean; readonly error?: PlatformRuntimeError }): PlatformRuntimeError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
function detail(record: DiagnosticRecord | undefined, expected: Record<string, unknown>): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, expected);
  equal(JSON.stringify(record).includes(secret), false);
}

async function main(): Promise<void> {
  let error: PlatformRuntimeError;
  // Snapshot failures keep the original sync events()/async shutdown escape policy.
  async function projectionFailure(mode: "events" | "created" | "stopped" | "cleanup"): Promise<void> {
    const emitted: DiagnosticRecord[] = [];
    const c: PlatformRuntimeLifecycleController = createPlatformRuntimeLifecycle({ apps: [], onDiagnostic(r) { emitted.push(r); } });
    if (mode === "stopped") await c.shutdown();
    if (mode === "cleanup") await c.start();
    const iterator = Object.getOwnPropertyDescriptor(Array.prototype, Symbol.iterator)!;
    let target: object | undefined;
    Object.defineProperty(Array.prototype, Symbol.iterator, { configurable: true, get(this: object) { target = this; return iterator.value; } });
    try { c.events(); } finally { Object.defineProperty(Array.prototype, Symbol.iterator, iterator); }
    if (target === undefined) throw new Error("Missing event array");
    Object.defineProperty(target, Symbol.iterator, { configurable: true, value() { throw cause; } });
    try {
      if (mode === "events") throws(() => c.events(), (e) => e === cause);
      else if (mode === "cleanup") { error = failed(await c.shutdown()); equal(error.cause, cause); equal(c.state(), "failed"); }
      else { await rejects(c.shutdown(), (e) => e === cause); equal(c.state(), "stopped"); }
    } finally { Reflect.deleteProperty(target, Symbol.iterator); }
    detail(emitted[0], { operation: mode === "events" ? "events" : "shutdown", phase: "events-projection", subject: "runtime", boundary: "projection",
      effect: mode === "cleanup" ? "cleanup-completed-result-not-returned" : "boundary-outcome-unknown" });
  }
  for (const mode of ["events", "created", "stopped", "cleanup"] as const) await projectionFailure(mode);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
