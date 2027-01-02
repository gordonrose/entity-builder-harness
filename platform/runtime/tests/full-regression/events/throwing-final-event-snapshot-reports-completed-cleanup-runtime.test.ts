import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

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
  const emitted: DiagnosticRecord[] = [];
  let cleanupCalls = 0;
  const controller = createPlatformRuntimeLifecycle({
    apps: [],
    resources: [{ name: "primary", close() { cleanupCalls++; } }],
    onDiagnostic(record) { emitted.push(record); },
  });
  await controller.start();
  const iterator = Object.getOwnPropertyDescriptor(Array.prototype, Symbol.iterator)!;
  let target: object | undefined;
  Object.defineProperty(Array.prototype, Symbol.iterator, { configurable: true, get(this: object) { target = this; return iterator.value; } });
  try { controller.events(); } finally { Object.defineProperty(Array.prototype, Symbol.iterator, iterator); }
  if (target === undefined) throw new Error("Missing event array");
  Object.defineProperty(target, Symbol.iterator, { configurable: true, value() { throw cause; } });
  let error: PlatformRuntimeError;
  try { error = failed(await controller.shutdown()); }
  finally { Reflect.deleteProperty(target, Symbol.iterator); }
  equal(error.cause, cause);
  equal(controller.state(), "failed");
  equal(cleanupCalls, 1);
  detail(emitted[0], { operation: "shutdown", phase: "events-projection", subject: "runtime", boundary: "projection", effect: "cleanup-completed-result-not-returned" });
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
