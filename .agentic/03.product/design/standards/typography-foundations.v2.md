<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.typography-v2
version: 2
status: active
created_on: "2026-11-04"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define configurable font profiles and complete role-level typography without renderer forks.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Typography foundations v2

The [marketing extension](marketing-typography.v1.md) owns current typography
subset4: Banner remains, identity/signature Brand is retired. The fourteen-role
v2 shape below is retained context; native semantics and field constraints apply
to all fifteen current roles. Product-supplied logos/wordmarks are not text roles.

## Scope and compatibility

This version extends the native semantics, marker cycles, layout independence
and review limits documented in [v1](typography-foundations.v1.md). Public React
props, design IDs and layout v1 stay unchanged. Registry schema v2 retains its
shape but now explicitly selects typography subset version 2 for both local
designs. Reject typography v1 rather than silently defaulting its missing fields.
Keep v1 documentation and historical proof; migrate the unpublished data together.

## Font profiles

01.tokens/01.foundation/font-families.json is a bounded, versioned catalogue,
not a stylesheet or a font loader. Each stable ID selects an ordered stack of
exactly typed named-family or generic-family entries. A final generic fallback
is mandatory. Preserve the existing system-sans, system-serif and system-mono
stacks. Include standalone profiles for the seven requested CSS generic families.

The code-owned font-families schema owns safe name syntax, profile identity,
closed generic keywords, bounds, duplicate rejection and CSS serialization.
Named families are always quoted; generic keywords are emitted unquoted.
Reject CSS expressions/declarations, control characters, URLs, unsupported keys
and unregistered profile references. No environment-dependent font availability
check, downloads, external asset hosting or arbitrary runtime loading is implied.
Explicit self-hosted loading is now governed separately by
[font catalogue v2](font-catalogue.v2.md); it does not turn stack entries into URLs.

## Complete roles

Every existing role requires family, size, weight, style, tracking, kerning,
line height and following space. Shared body/heading/code family roles remain
available as defaults, referenced by individual roles. Complete semantic defaults
and per-design overrides resolve independently with the existing same-type alias
and depth rules. New settings are not arbitrary React style props.

- Families select validated catalogue IDs, not raw CSS stacks.
- Weights accept finite numbers from 1 through 1000, including fractional values.
  Absolute normal/bold aliases normalize to 400/700. Relative weights and CSS-wide
  reset/inheritance keywords are not design token choices.
- Styles are normal, italic or oblique; custom oblique angles are deferred.
- Tracking is a signed em length from -0.05em through 0.2em.
- Kerning is auto, normal or none. Defaults use auto to retain ordinary browser
  selection; tracking and kerning remain separate fields.
- Existing size, leading, spacing, text-transform and layout bounds remain fixed.

Emit every role's settings in every design scope. The shared CSS recipe applies
them to native text and uses the paragraph role for list text. Explicit style and
tracking prevent accidental inheritance from a containing quote or another role.
The existing designs preserve family/size/weight choices, quote styling and
eyebrow tracking/case. New fields receive explicit compatibility defaults.

## Tooling, proof and limits

The generator validates all sources before writes and emits deterministic CSS,
names, role/catalogue TypeScript and documentation. Browser consumers use public
generated exports, never source JSON or schema/resolver modules. A generated font
catalogue supports inspection without creating a second handwritten option list.

Prove profile shape/syntax/bounds/reference rejection, named-versus-generic
serialization, numeric and keyword weights, all role fields, version migration,
aliases, safe failures and failure-before-write. Prove new configured values
reach actual CSS, nested/adjacent scopes remain isolated, design switching retains
DOM/content and existing grid/native/list/RTL/overflow tests still pass. Include
fallback samples and computed role settings in the typography preview; inspector
styles are not product APIs. Font availability and supported physical faces remain
unproved even when requested CSS is valid. No accessibility certification, approved
visual baseline, colour contract or tenant preference persistence is implied.

Use the [tracker](../plans/implementation/font-foundations-v2.md) and existing
[implementation workflow](../workflows/implement-design-system.md).

CSS reference reviewed 2026-11-04: [CSS Fonts Level 4](https://www.w3.org/TR/css-fonts-4/)
defines family selection, absolute weights and kerning. This contract deliberately
supports a bounded subset; validation does not promise installed-font availability.
