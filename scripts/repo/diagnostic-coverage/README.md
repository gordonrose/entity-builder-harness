<!-- agentic-artifact:
schema: agentic-artifact/v3
id: repo.diagnostics.readme
version: 4
status: active
created_on: "2026-10-27"
updated_on: "2026-11-15"
layer: 06.shared
domain: diagnostics
disciplines: [architecture, security, sre, agentic]
kind: documentation
purpose: Explain diagnostic contract generation.
portability: {class: source-only, targets: []}
used_by:
- id: repo.diagnostics.export-catalogs
  path: scripts/repo/diagnostic-coverage/export-catalogs.mjs
-->
# Diagnostic catalogue exports

Core, platform and app packages define their error reports in TypeScript.
`export-catalogs.mjs` turns those definitions into the `diagnostics.v1.json`
files the packages publish. After changing a definition, run from the
repository root:

```bash
node scripts/repo/workspace-build/script.mjs --project-roots --project scripts/repo/diagnostic-coverage/tsconfig.json --unowned-root-prefix infra/04.deploy/03.product/entrypoints/ --generated-json-assets --payload
NODE_PATH="$PWD/node_modules" node scripts/repo/diagnostic-coverage/export-catalogs.mjs --compiled-root .cache/diagnostic-catalog-export
```

Add `--check` to the second command to report out-of-date files without writing
them. Do not edit a published definition: add a new version, which
`compatibility.mjs` enforces.

`runtime_contract.py` reads the exported files for the Python deploy scripts.
