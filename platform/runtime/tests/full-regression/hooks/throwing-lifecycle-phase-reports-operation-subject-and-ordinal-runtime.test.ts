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

async function main(): Promise<void> {
  let error: PlatformRuntimeError;
  let controller: ReturnType<typeof createPlatformRuntimeLifecycle>;
  const phases = ["app.beforeStart", "resource.start", "app.afterStart", "app.beforeStop", "resource.drain", "resource.close", "telemetry.flush", "app.afterStop"] as const;
  for (const phase of phases) {
    const call = (at: string) => () => { if (phase === at) throw cause; };
    controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart: call("app.beforeStart"), afterStart: call("app.afterStart"), beforeStop: call("app.beforeStop"), afterStop: call("app.afterStop") })],
      resources: [{ name: secret, start: call("resource.start"), drain: call("resource.drain"), close: call("resource.close") }], telemetry: [{ name: secret, flush: call("telemetry.flush") }] });
    const start = await controller.start();
    error = failed(phase === "app.beforeStart" || phase === "resource.start" || phase === "app.afterStart" ? start : await controller.shutdown());
    detail(error.diagnosticRecord, { operation: phase === "app.beforeStart" || phase === "resource.start" || phase === "app.afterStart" ? "start" : "shutdown", phase,
      subject: phase.startsWith("app.") ? "app" : phase.startsWith("resource.") ? "resource" : "telemetry", boundary: "invocation", effect: "step-completion-unobserved", ordinal: 0 });
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
