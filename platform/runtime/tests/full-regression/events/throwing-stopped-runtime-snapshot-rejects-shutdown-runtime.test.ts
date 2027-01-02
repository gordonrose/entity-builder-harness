import { deepEqual, equal, rejects } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
function detail(record: DiagnosticRecord | undefined, expected: Record<string, unknown>): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, expected);
  equal(JSON.stringify(record).includes(secret), false);
}

async function main(): Promise<void> {
  // Both the first shutdown from created and repeated shutdown from stopped reject.
  for (const alreadyStopped of [false, true]) {
    const emitted: DiagnosticRecord[] = [];
    const controller = createPlatformRuntimeLifecycle({ apps: [], onDiagnostic(record) { emitted.push(record); } });
    if (alreadyStopped) await controller.shutdown();
    const iterator = Object.getOwnPropertyDescriptor(Array.prototype, Symbol.iterator)!;
    let target: object | undefined;
    Object.defineProperty(Array.prototype, Symbol.iterator, { configurable: true, get(this: object) { target = this; return iterator.value; } });
    try { controller.events(); } finally { Object.defineProperty(Array.prototype, Symbol.iterator, iterator); }
    if (target === undefined) throw new Error("Missing event array");
    Object.defineProperty(target, Symbol.iterator, { configurable: true, value() { throw cause; } });
    try {
      await rejects(controller.shutdown(), (error) => error === cause);
      equal(controller.state(), "stopped");
    } finally { Reflect.deleteProperty(target, Symbol.iterator); }
    detail(emitted[0], { operation: "shutdown", phase: "events-projection", subject: "runtime", boundary: "projection", effect: "boundary-outcome-unknown" });
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
