<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.brand-profiles-v1
version: 1
status: superseded
created_on: "2026-11-04"
updated_on: "2026-11-04"
superseded_on: "2026-11-04"
superseded_by:
  - id: product.design.standard.brand-profiles-v2
    path: ".agentic/03.product/design/standards/brand-profiles.v2.md"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define curated binary brand typography profiles and precompiled inspection choices.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Brand typography profiles v1

> Superseded by [product.design.standard.brand-profiles-v2](brand-profiles.v2.md).


Historical binary-only contract. Current implementation is governed by
[five-position v2](brand-profiles.v2.md); retained proof below is not a claim
that current controls still have two positions.

## Contract and ownership

Four independent binary axes (traditional/disruptive, rational/emotional,
minimalist/maximalist, authoritative/accessible) identify exactly 16 curated
profiles. There is no interpolation, scoring, font inference or middle position.
These are authored creative proposals, not universal personality claims.

Keep source profiles in 01.tokens/05.brand-profiles, registered once per
combination. Each profile owns its default and allowed typography presets,
approved named font pairings, heading weight, tracking and body leading.
Foundation presets own title and six heading sizes; the catalogue owns font
capabilities and references existing fallback stacks. Code owns validation.
Unchanged support metrics inherit existing semantic tokens rather than new
hardcoded visual values in the resolver. Validate actual resolved role requests
against catalogue capabilities before emitting either variants or adopted designs.
Profiles do not change grid, component semantics, colours or application behaviour.

## Resolution, compatibility and preview

All profile/pairing/preset combinations are validated and precompiled into
complete typography-only CSS scopes. Browser consumers use generated summaries
and variant IDs, not source JSON or build resolvers. DesignProvider accepts an
optional closed typography selection. Omission retains existing design typography.
A selected profile replaces all typography variables, leaving layout unchanged.
Nested design boundaries reset complete typography; a child does not accidentally
inherit an outer brand. Changing selection retains the existing content/DOM.

Existing registered designs remain unprofiled until explicitly adopted.
An optional confined brand subset points to <design-id>/brand.json. Its chosen
profile, pairing and preset supplies defaults before design typography overrides.
Validate the final resolved token map against the chosen recipe: only heading
weights in its approved set, body leading within 0.05 of default (1.55..1.75),
and heading tracking either default or zero may differ. Other fields must match.
Aliases cannot bypass this comparison. Preserve the v2 registry envelope; brand
is an additive optional subset version 1, not an implicit file-existence default.

Preview selects a profile or changes labelled native range inputs (0/1, step 1).
Both routes update the same state and reset pairing/preset to the new profile's
defaults. Only approved pairings/presets are offered. An explicit original-design
option removes the typography override. Announce the resulting profile politely.
No files, tenant preferences or browser storage are written by controls.

## Proof and limits

Prove coverage/duplicates, bounded exact shapes, unknown references, unsafe input,
capability checks, constrained overrides including aliases, deterministic outputs,
and rejection before generator writes. Prove all 16 profiles in Chromium, keyboard
sliders, bidirectional control synchronization, actual computed fonts/metrics,
same DOM, nested/adjacent isolation, both layouts, narrow/RTL/enlarged containment,
and original-design restoration. Capture review images without implying approval.
The current session diagnostic exception remains in force; retain fixed closed
errors and canary tests, not an unsupported claim of record adoption.

Use the [implementation tracker](../plans/implementation/brand-typography-profiles-v1.md).
