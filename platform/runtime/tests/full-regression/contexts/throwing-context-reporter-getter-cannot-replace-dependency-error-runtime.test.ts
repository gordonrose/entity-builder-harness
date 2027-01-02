import { throws } from "node:assert/strict";
import { createPlatformRuntimeContextDeps } from "../../../src/index";

const cause = new Error("private-context-canary@example.invalid");

throws(() => createPlatformRuntimeContextDeps({ get logger(): never { throw cause; }, get onDiagnostic(): never { throw new Error("Observer getter"); } }), (error) => error === cause);
