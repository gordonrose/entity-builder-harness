import { deepEqual, equal, throws } from "node:assert/strict";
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
  // Construction remains synchronous and stops before subsequent dependency reads.
  for (const phase of ["resources-snapshot", "telemetry-snapshot", "apps-snapshot", "clock-selection"] as const) {
    const emitted: DiagnosticRecord[] = []; let reads = "";
    const input = { get resources() { reads += "r"; if (phase === "resources-snapshot") throw cause; return []; },
      get telemetry() { reads += "t"; if (phase === "telemetry-snapshot") throw cause; return []; },
      get apps() { reads += "a"; if (phase === "apps-snapshot") throw cause; return []; },
      get clock(): never { reads += "c"; throw cause; }, onDiagnostic(r: DiagnosticRecord) { emitted.push(r); } };
    throws(() => createPlatformRuntimeLifecycle(input), (e) => e === cause);
    equal(reads, phase === "resources-snapshot" ? "r" : phase === "telemetry-snapshot" ? "rt" : phase === "apps-snapshot" ? "rta" : "rtac");
    detail(emitted[0], { operation: "construct-lifecycle", phase, subject: "runtime", boundary: "selection", effect: "boundary-outcome-unknown" });
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
