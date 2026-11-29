<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.capability-authoring-v1
version: 6
status: active
created_on: "2026-11-21"
updated_on: "2026-11-27"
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

Approved follow-on entries include the implemented layout.height-limits
foundation, alongside the surface entries. Its shared token contract is exposed
through region-sizing, used by HeightRegion and selected independently by panel
and side menu. This does not declare other layout/form families migrated or add
protocol tools; existing empty-family and panel-only descriptions are historical
pilot scope, not the current implemented-entry census.

- `packages/design-system/capabilities` owns browser-safe descriptions and
  admission through the existing runtime validators. Runtime must not import
  authoring metadata, apps, products, Node tooling or browser storage.
- `packages/design-catalogue` owns catalogue defaults, recipes, combinations and
  editor guidance, displayed through the shared design-system renderers.
- An app-owned feature owns authoring operations, target access, drafts, saved
  revisions, review and persistence, following the
  [feature boundary](../../feature/standards/feature-boundary.md). The frontend
  and future protocol adapters consume that feature's public contract. The app
  also owns inspection controls and sample content; shared package runtimes
  must not import that app or its feature state.
- Product-selected definitions remain under `products/<id>/design`.
- The panel contract guide is
  [capabilities/README.md](../../../../packages/design-system/capabilities/README.md).
  That guide explains the machine-readable contract, its fields and examples.

## Mandatory ownership of component values

Every component appearance, sizing and presentation-behaviour value must resolve
from its own governed settings or inherited shared settings. Defaults, bounds,
fallbacks and fixed requirements belong at those settings' contract/token owners,
not inside renderers, runtime helpers or component CSS. No exceptions.

This applies to all components, not only the panel pilot. It includes minimum and
maximum sizes, responsive thresholds, spacing, colours, borders, radii, shadows,
backdrops, typography, focus presentation, scrolling and dismissal presentation.
Zero, none, boolean choices, CSS variable fallbacks and numeric clamps are values
too. A local constant, another runtime helper or a CSS custom-property declaration
does not establish a governed owner. Components may compose settings through
calculations; the calculation must not introduce undeclared design decisions.

Shared mechanics consume the calling component's resolved settings. Sharing a
positioning engine does not authorise inheriting another component's minimum
width or appearance. Allowed widths must remain meaningful in every supported
presentation; hidden constraints must not silently override admitted settings.
Required accessibility behaviour remains mandatory under its shared contract;
declaring value ownership does not make that behaviour optional.

Before implementation, name the settings owner and inheritance source for each
affected value in the existing task record. At completion, trace the settings
through resolution into the actual renderer and its consumer. Declared settings
that the renderer ignores, competing literals and unowned fallbacks are failures.

Extend and use the existing `scripts/03.product/design/ownership/` guard, rather
than adding per-component enforcement scripts. It must inspect shared runtime
TS/TSX and CSS, including inline styles, aliases/imported constants, fallbacks,
clamps and responsive conditions. Report source location and the missing owner;
do not use suppression comments, value/path allowlists or legacy baselines to
accept violations. Existing violations remain failures and unfinished migration
work; no new rule grants permission to refactor unrelated components.

Static detection is bounded: it does not prove arbitrary computed helpers,
dynamic property access or the complete settings-to-renderer connection. The
mandatory ownership/consumer review covers those cases; a passing guard alone
is not compliance. Check execution still follows explicit user authority; when
execution is deferred, report enforcement as implemented but unverified, never
as a passing or proven gate.

## Governed components in the authoring UI

The authoring app must use governed design-system components for its own UI,
including navigation, settings editors and inspection controls, not only the
examples it displays.

- New controls must use an existing supported, suitable component from
  `packages/design-system`, through its public API and with the selected design
  system's settings. Do not create a parallel app-specific widget or override
  the shared component's appearance with app CSS.
- When a shared component becomes available, adopting it includes identifying
  and replacing corresponding temporary controls in the authoring app. Showing
  it as an example alone does not complete adoption. Replace the supported
  equivalents in that component's adoption scope; this does not require a
  wholesale rewrite of unrelated UI.
<!-- deterministic-check: allow reason="deciding whether an existing governed component supports a requested interaction requires human design and scope review; ownership checks enforce the detectable implementation boundaries" -->
- If no suitable shared component exists, identify the missing behaviour and
  discuss extending the design system before creating an app-specific
  substitute. Any explicitly approved temporary implementation must have a
  bounded scope and replacement condition recorded in the existing task plan.
- App code owns the arrangement, content, editing state and connections to
  authoring operations. The design-system package owns reusable controls and
  their governed appearance and interaction behaviour.

Ordinary HTML for content, structure and semantics remains appropriate. This
is not permission to recreate a control whose governed equivalent exists.
Historical temporary custom-UI allowances do not grant blanket permission for
new authoring controls or justify retaining substitutes after their supported
shared equivalents become available.

### Catalogue navigation and settings placement

The catalogue menu chooses the foundation, surface or component to inspect.
It is navigation, not a settings form. Component/foundation settings and
editable inspection controls must appear in a separate governed side panel,
not below menu links or inside menu sections. Selecting an item or using its
Edit action opens the corresponding properties panel beside the preview.

Use the shared side-panel component or a governed application-shell properties
panel; do not recreate its sizing, scrolling, dismissal or responsive behaviour
in app CSS. Keep editing controls reachable independently of specimen overlays
and mobile previews. On narrow screens use the shared panel presentation rather
than moving the settings back under navigation.

The design-system selector and global Save/Publish actions remain in the top
navigation. Moving an editor must retain its selected-system working changes,
validation feedback and existing Save/Publish connection; panel open/selection
state is app-owned, not another saved design setting.

Apply this placement to new editors. When changing an existing catalogue page's
editor layout, move its under-menu settings into the properties panel and remove
the superseded inline placement. Existing under-menu editors are migration work,
not an approved pattern for subsequent changes. Historical implementation notes
describing a combined navigation/settings sidebar do not override this rule.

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

Reuse Core validation results and message descriptors for readable field-level
issues, with the predicates and explanations at their rule owner. Feature-specific
schemas/errors belong in its contract; transports and editors consume these
results without maintaining parallel panel rules. Public messages and internal
diagnostic records retain their existing separate meanings and safety rules.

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
