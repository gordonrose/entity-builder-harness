<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.capability-authoring-v1
version: 1
status: active
created_on: "2026-11-21"
updated_on: "2026-11-21"
layer: 03.product
domain: design-capability-authoring
disciplines: [frontend, architecture, agentic]
kind: standard
purpose: Govern discoverable component capabilities and bounded named variants, beginning with the existing side panel.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Capability authoring v1 — panel pilot

## Scope and ownership

This is the first bounded capability contract, not a website generator or a
completed authoring service. A capability describes the settings of an existing
building block; a named variant would retain its component identity and only
permitted overrides. No replacement component, arbitrary CSS, new interaction
implementation or application data may be smuggled in as a variant.

Group capabilities as the catalogue is organised: `layout`,
`surfaces-and-spaces`, `form-controls`. These are navigation/ownership groups,
not new layers of tokens or permission to move existing implementations.

- `packages/design-system/capabilities` owns browser-safe descriptions and
  admission through the existing runtime validators. Runtime must not import
  authoring metadata, apps, products, Node tooling or browser storage.
- `packages/design-catalogue` owns future authoring operations and richer editor
  guidance; the catalogue app owns inspection controls and sample content.
- Product-selected definitions remain under `products/<id>/design`.
- The panel contract guide is
  [capabilities/README.md](../../../../packages/design-system/capabilities/README.md).
  That guide explains the machine-readable contract, its fields and examples.

## Required contract

For new configurable building blocks and changes to the migrated panel family:

1. Declare a stable capability ID, schema/contract version, family, existing
   implementation, policy owner, defaults and migration/adoption status.
2. Describe every editable policy field, its purpose, required/optional status,
   allowed values/units, conditional constraints and variant-override eligibility.
   Reuse owner constants and validators; do not maintain independent ranges.
3. Separate design defaults, variant-overridable settings, application-owned
   inputs and non-editable invariants. Omitted overrides inherit; they do not
   copy the current defaults into a future variant record.
4. Validate the whole resolved policy using its current owner. Picker membership
   and TypeScript types are not substitutes for runtime admission. A descriptor
   is not an authoring API and does not itself wire an editor or enable variants.
5. Identify compatibility-only inputs separately. The existing panel `shadow`
   input is validated then discarded by surfaces admission, not an editable or
   variant-overridable field. Do not change existing saved-schema meanings.
6. Prove metadata/validator agreement, invalid and unknown inputs, conditional
   bounds, immutable/detached results and preserved defaults/saved settings.
   Check fixed behaviours against the existing renderer and its tests.

Supported presentation choices (for example squeeze or modal overlay) are
explicit shared policy, not arbitrary business-behaviour forks. The chosen mode
owns its required focus, keyboard, dismissal and scroll semantics. Design labels
and variants cannot change form submission, permissions, routes or business
actions, or disable required accessibility behaviour. Use logical start/end,
existing breakpoints and responsive policies, not a second RTL/mobile engine.

## Pilot boundaries and subsequent slices

The first slice exposes only the existing side-panel capability and a family
index. It does not persist named variants, route catalogue changes through a
new engine, reject old presets, or claim every family is migrated. Families
without entries remain visibly not migrated. New configurable blocks need an
entry and focused proof; do not fabricate entries for planned components.

Follow-on authoring must use one UI-independent operation boundary for edits,
whole-policy validation and explicit Save/Reset. Keep contract versions separate
from saved-design revisions. Preserve failed drafts/prior saves and unrelated
settings; reject stale revisions and partial commits. These operations are
requirements for that later implementation, not capabilities of this pilot.

Reuse the existing component contrast resolvers after theme resolution.
Subsequent authoring results must distinguish invalid/known failing required
relationships from automatically adjusted passing values and unknown contexts
needing review. All supported themes and actual adjacent surfaces matter;
decorated/unknown receivers and pending manual accessibility review cannot be
reported as an automated pass. This slice adds no contrast acceptance gate.

## Verification and rollout

Use the existing surface contract check and package types/boundaries. Register
the capability sources/tests in the check selector and include the directory in
the ownership guard. Negative fixtures must show unknown settings and attempted
invariant overrides are rejected. Tests on descriptors cannot certify WCAG,
real screen-reader use, high contrast, responsive rendering or focus lifecycle.

Keep the current implementation tracker as the adoption record. After the panel
pilot, challenge the description with an existing form control before migrating
more families. Authoring integration, variant persistence/resolution, network
storage, MCP, publishing and deployment remain separate approved slices.
