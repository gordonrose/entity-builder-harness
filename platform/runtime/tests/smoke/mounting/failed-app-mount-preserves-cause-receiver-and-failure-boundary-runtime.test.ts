import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

const secret = "private-mount-canary@example.invalid";
const cause = new Error(secret);
const checkedId = platformAppId("fixture"); if (!checkedId.ok) throw new Error("Fixture invalid");
const id = checkedId.value;
function detail(record: DiagnosticRecord | undefined, phase: string, boundary: string, effect: string, ordinal?: number): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation: "mount", phase, subject: phase === "registry-construction" || phase === "registry-validation" || phase === "mount-projection" ? "runtime" : "app", boundary, effect, ...(ordinal === undefined ? {} : { ordinal }) });
  equal(JSON.stringify(record).includes(secret), false);
}
async function main(): Promise<void> {
  {
    const emitted: DiagnosticRecord[] = [];
    let receiver: unknown, idReads = 0, depsReads = 0;
    const app: PlatformApp = { get id() { idReads++; return id; }, name: secret, mount() { receiver = this; throw cause; } };
    const result = await mountPlatformRuntimeApps({ apps: [app], get deps() { depsReads++; return createPlatformTestMountDeps(); }, onDiagnostic(r) { emitted.push(r); } });
    equal(result.ok, false); if (result.ok) throw new Error("Expected failure");
    equal(result.error.code, "PLATFORM_RUNTIME_APP_MOUNT_FAILED"); equal(result.error.defaultMessage, "Platform app failed during runtime mount.");
    equal(result.error.cause, cause); deepEqual(result.error.details, { appId: id }); equal(receiver, app); equal(idReads, 4); equal(depsReads, 1);
    detail(result.error.diagnosticRecord, "app-mount", "invocation", "step-completion-unobserved", 0); equal(emitted.length, 1);
  }
  {
    const emitted: DiagnosticRecord[] = [];
    const result = await mountPlatformRuntimeApps({ apps: [{ id, name: secret, mount: () => Promise.reject(cause) }], deps: createPlatformTestMountDeps(), onDiagnostic(r) { emitted.push(r); } });
    equal(result.ok, false); if (result.ok) throw new Error("Expected failure");
    equal(result.error.cause, cause);
    detail(emitted[0], "app-mount", "completion", "step-completion-unobserved", 0);
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
