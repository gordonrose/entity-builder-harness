# Component capabilities — panel pilot

An editor needs to know that a panel can sit at logical start or end, but cannot
turn off modal focus management. This folder describes those existing controls
and boundaries without creating a second renderer or validation system.

Use the public `@kanbien/design-system/capabilities` entry point. It is a separate
browser-safe, React-free import; production components do not need to load it.
The [capability standard](../../../.agentic/03.product/design/standards/capability-authoring.v1.md)
owns requirements. The [implementation tracker](../../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md)
records the incremental rollout.

## Files and public names

| File | Responsibility |
| --- | --- |
| [index.ts](index.ts) | Re-exports the public contract types and panel entry; defines `capabilitiesByFamily`, the current family index. |
| [contract.ts](contract.ts) | Defines `capabilityFamilies`, `CapabilityFamily`, `CapabilitySetting` and `CapabilityContract<Policy>`. Its internal `freezeCapability` helper detaches/freezes descriptions without freezing owner arrays. |
| [surfaces-and-spaces/panel.ts](surfaces-and-spaces/panel.ts) | Implements `panelCapability` and `validatePanelSettings`; delegates admission to the existing [surface validator](../contracts/src/design/surfaces.ts). |

`capabilityFamilies` is the ordered family list: layout, surfaces-and-spaces,
form-controls. `CapabilityFamily` is its compile-time choice type.
`capabilitiesByFamily` currently has one panel entry under surfaces-and-spaces;
empty layout/form-controls lists mean **not migrated**, not unsupported runtime
components. No planned capabilities masquerade as implemented entries.

## Reading the panel description

`panelCapability` is serialisable discovery data, not a callable editor or an
independent validator. Its field families are:

- `schema`, `id`, `version`, `family`, `status`: description format, stable
  component identity, contract version and pilot adoption. Version is not a
  saved-design revision or a claim of completed authoring integration.
- `implementation`, `policyOwner`, `defaults`: existing renderer, validator owner
  and current default policy values. The defaults are a detached snapshot for
  discovery, not a new preset or something to copy into a saved variant.
- `settings`: purpose, required/optional status, admitted choices or integer
  bounds/units, and variant-override eligibility for each policy field. A group
  describes nested settings; optional omission is different from explicit null
  or undefined. `CapabilitySetting` describes those three shapes.
- `constraints`: cross-field rules enforced by owner admission, such as
  fullscreen mobile requiring viewport height.
- `invariants`: fixed implementation behaviours, not editable settings. They
  include attached geometry, logical layout and accessible modal lifecycle.
- `applicationInputs`: content, open state, callbacks and references supplied by
  the application, not saved design attributes. `className` remains an existing
  API input, not permission for a future builder to generate arbitrary CSS.
- `compatibilityInputs`: legacy `shadow` is accepted only by existing migration
  admission and discarded. It is not offered as an editable/variant field.

`CapabilityContract<Policy>` requires a description for every key of a policy
type. It does not prove browser behaviour. The panel's TypeScript mapping and
focused runtime tests check descriptions against actual owner admission.

## One complete policy through admission

This illustrative consumer reads the descriptor and asks the existing validator
to admit a complete panel policy:

```ts
import {panelCapability, validatePanelSettings}
  from '@kanbien/design-system/capabilities';

const panel = validatePanelSettings({
  ...panelCapability.defaults,
  side: 'start',
  mobile: {mode: 'side-overlay', height: 'viewport', widthPercent: 80},
});
```

`validatePanelSettings` supplies that value as `panel` to `validateSurfaces` with
the existing base surface policy, then returns only the admitted panel. It
returns detached frozen values, with `side: 'start'` and the mobile width 80
preserved. Existing `SurfacesScope`/`SidePanel` can consume that policy without a
new rendering path. Nothing is saved, rendered or published by this call.

Changing the mobile mode to `fullscreen-overlay` while retaining widthPercent
fails: that width is side-overlay-only. Fullscreen height `content`, unknown
settings such as `focusTrap: false`, literal HEX instead of a palette role,
invalid bounds and missing required fields also fail through the fixed
`LayoutInputError` code `surfaces.policy`. Do not expose raw rejected inputs in
diagnostics. Admission preserves the existing legacy-shadow normalisation.

## What remains separate

The catalogue panel editor still uses its current draft/Save/session path. No
named-variant record, override resolver, authoring engine, revision-conflict
handler, network service or MCP adapter is implemented here. `variantOverride`
records eligibility for that future boundary; it does not apply overrides or
grant access. Application inputs and invariants cannot be added as policy keys.

Contrast remains owned by the existing shared surface/colour resolvers. This
admission function validates shape and policy relationships, not every contrast
relationship, decorated background or complete WCAG compliance. Runtime reports
and manual review still matter. Saved schemas/defaults and Design One are not
rewritten by adding discovery data.

## Focused proof

[Panel capability tests](../tests/panel-capability.test.tsx) exercise family
discovery, required/optional fields, choices, bounds, rejected application and
invariant inputs, mobile presentation, legacy admission and the existing Design
One panel. [Type fixtures](../tests/panel-capability-types.test.ts) protect closed
families/policy fields and immutable public descriptions. The existing package
boundary test checks the emitted public import closure; the ownership guard
scans this directory too. The surface check runs the new runtime tests alongside
existing panel/surface contracts. No new browser behaviour was introduced.
