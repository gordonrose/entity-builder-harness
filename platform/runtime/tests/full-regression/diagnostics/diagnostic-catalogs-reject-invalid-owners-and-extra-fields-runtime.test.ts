import { equal } from "node:assert/strict";
import { defineDiagnostic } from "@kanbien/core/diagnostics";
import { validatePlatformDiagnosticCatalog } from "@kanbien/platform-contracts";

const definition = defineDiagnostic({ code: "fixture.invalid", version: 1,
  classification: { failureKind: "validation", failureSource: "app", severity: "warning", recovery: "user_correctable" },
  detail: { type: "object", properties: { reason: { type: "enum", values: ["invalid"] } } },
} as const);
const catalog = { owner: "fixture", definitions: [definition] };
equal(validatePlatformDiagnosticCatalog({ ...catalog, owner: 1 } as never).ok, false);
equal(validatePlatformDiagnosticCatalog({ ...catalog, raw: "synthetic-sensitive-canary" } as never).ok, false);
