import { equal } from "node:assert/strict";
import { defineDiagnostic } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeRegistry } from "../../../src/index";

const definition = defineDiagnostic({ code: "fixture.invalid", version: 1,
  classification: { failureKind: "validation", failureSource: "app", severity: "warning", recovery: "user_correctable" },
  detail: { type: "object", properties: { reason: { type: "enum", values: ["invalid"] } } },
} as const);
const catalog = { owner: "fixture", definitions: [definition] };
const registry = createPlatformRuntimeRegistry();
equal(registry.registerDiagnosticCatalog(catalog).ok, true);
equal(registry.registerDiagnosticCatalog(catalog).ok, false);
equal(registry.diagnosticCatalogs().length, 1);
