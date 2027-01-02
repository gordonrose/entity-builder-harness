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
const snapshot = registry.diagnosticCatalogs();
(snapshot[0] as { owner: string }).owner = "modified";
equal(registry.diagnosticCatalogs()[0]?.owner, "fixture", "returned catalog snapshots cannot mutate registration");
