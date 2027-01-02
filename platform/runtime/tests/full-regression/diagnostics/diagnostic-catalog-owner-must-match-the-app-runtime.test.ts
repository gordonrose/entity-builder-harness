import { equal } from "node:assert/strict";
import { defineDiagnostic } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { platformAppId } from "@kanbien/platform-contracts";

const definition = defineDiagnostic({ code: "fixture.invalid", version: 1,
  classification: { failureKind: "validation", failureSource: "app", severity: "warning", recovery: "user_correctable" },
  detail: { type: "object", properties: { reason: { type: "enum", values: ["invalid"] } } },
} as const);
const catalog = { owner: "fixture", definitions: [definition] };
const app = platformAppId("other");
if (!app.ok) throw new Error("fixture-invalid");
equal(createPlatformRuntimeRegistry().forApp(app.value).registerDiagnosticCatalog(catalog).ok, false);
