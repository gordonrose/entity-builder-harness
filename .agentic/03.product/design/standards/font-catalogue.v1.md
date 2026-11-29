<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.font-catalogue-v1
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define local font catalogue metadata and approved typography pairing capabilities.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Font catalogue v1

Historical local-only contract. The current implementation explicitly selects
[catalogue v2](font-catalogue.v2.md); v1 data is not silently accepted as v2.

A catalogue entry references an existing font-family ID. Do not duplicate fallback
stacks. Entries declare a bounded display label, curated characteristics, delivery,
weight requests and styles permitted by this system. Local entries explicitly mark
physical availability unknown; declared request support is not installed-face proof.

This slice registers system-serif, system-sans and system-mono only, with local
delivery, no URLs, assets, licensing claims or downloads. Other existing generic
stacks remain usable by unprofiled typography, not automatically by brand profiles.
Adding bundled/hosted fonts requires a separately governed loading/asset/licence
extension; metadata cannot silently initiate a network request.

Profiles approve pairings by explicit catalogue IDs, not tag similarity. Validate
heading weight/style and all body/support/code requests against the referenced
catalogue entry, including quote italics and eyebrow bold. Reject unknown IDs,
duplicates, empty capabilities, nonfinite/out-of-range weights, unsupported styles
and extra fields. Use the existing font-families validator for stack safety.
The profile standard owns choice precedence, not the catalogue.
