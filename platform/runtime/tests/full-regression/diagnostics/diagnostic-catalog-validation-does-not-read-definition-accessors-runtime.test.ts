import { equal } from "node:assert/strict";
import { defineDiagnostic } from "@kanbien/core/diagnostics";
import { validatePlatformDiagnosticCatalog } from "@kanbien/platform-contracts";

const definition = defineDiagnostic({ code: "fixture.invalid", version: 1,
  classification: { failureKind: "validation", failureSource: "app", severity: "warning", recovery: "user_correctable" },
  detail: { type: "object", properties: { reason: { type: "enum", values: ["invalid"] } } },
} as const);
let accessed = false;
const definitions = Object.defineProperty([definition], "0", { get() { accessed = true; throw new Error("synthetic-sensitive-canary"); } });
equal(validatePlatformDiagnosticCatalog({ owner: "fixture", definitions }).ok, false);
equal(accessed, false, "catalog validation cannot evaluate definition accessors");
