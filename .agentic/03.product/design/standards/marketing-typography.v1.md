<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.marketing-typography-v1
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Extend typography with coordinated marketing roles and pinned static font support.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Marketing typography v1

## Current boundary: identity-role retirement (2026-11-06)

The approved unpublished migration removes the identity/signature `brand` text
role. Banner remains the expressive on-screen marketing role; identity assets
and wordmarks belong to product/brand work outside this package. The spectra,
direction IDs and legacy profile selection APIs remain visual-direction inputs,
not logo generation. Existing `brand-profiles` paths/names retain that historical
meaning; this change does not rename or remove artifact paths.

This section supersedes identity-role requirements in the earlier extension
below and the linked version-specific standards. Migrate typography subset4,
preset3, expanded profile4, recipe4, art-direction axes/references4 (brief4),
calibration5, curation2 and personality3 together; reject old shapes rather than
silently ignore their identity fields. Keep all fifteen remaining semantic roles,
four assessment/pairing roles (banner/heading/reading/interface), eighteen endpoint
judgments, all fonts, existing selection IDs and remaining role settings.
Legacy source profile v1 contains only heading/body and stays unchanged.

Before source changes, preserve an exact content-bound snapshot of source JSON
and resolved/compiled baselines in the existing font-personality history folder.
Archive the removed role decisions, specimens and identity choices; do not erase
prior reports, captures, approvals or historical logs. The migration may project
out only identity fields/roles and update explicit envelope/basis versions.
Existing endpoint scores, remaining role observations, native asset identities,
evidence and review dates must remain identical. This is scope reduction, not
new assessment: it does not justify increased confidence or new visual approval.
Rebind the source basis to the projected brief/specimen only after preservation
checks establish unchanged axis/context and surviving copy/role evidence. Actual
evidence files remain hash-verified. Any semantic/context/asset change instead
uses the ordinary stale/reassessment rule; this is not a general rehash bypass.

Remove the active role from types, schema keys, defaults/overrides, presets,
recipes, generated CSS/docs, provider identity attributes, candidate admission,
inspectors, comparison protocols and preview/specimen controls. Keep strict
failure-before-write and native capability checks. Do not accept the retired
role as an alias of Banner. Tests compare every remaining resolved variable,
pairing choice and assessment against the archive, reject retired inputs, and
exercise real consumer rendering/loading, keyboard and responsive behavior.

The workbench uses Previous/Next arrow buttons on the existing specimen label/
font-metrics line. No dropdown, Details block or helper text adds a specimen row.
The closed cycle contains Starting pairing plus eligible different-family
alternatives and wraps in both directions; no matches disables both arrows.
Direction75/100 filtering, neutral registered choices, local-only state and group
H1–H6 inheritance remain. There are no per-H2..H6 controls. Optional restricted
Banner admission and current face conditions live in the existing collapsed
sidebar Direction & rationale, not inline controls. Turning it off restores a
restricted Banner experiment. Other roles cannot inherit that admission.
Use the existing generator and focused package/consumer checks; do not recapture
unchanged240-family evidence or claim old screenshots prove the revised page.

The following sections document the preceding extension and its rationale.

This is the additive marketing extension to
[typography foundations](typography-foundations.v2.md),
[brand profiles](brand-profiles.v2.md) and
[bundled fonts](font-catalogue.v2.md). Where their earlier version-specific
shapes differ, the explicit migrations below own this unpublished extension.
The existing native semantics, layout, safe generation and licence obligations
remain in force.

## Roles and compatibility

Typography subset v3 adds brand (identity/signature text) and banner (short
marketing headlines). Both require the same complete eight role fields as
existing typography. Sizes stay within 0.75..6rem; a narrow container caps
marketing sizes without changing heading rank. Brand is a Text variant; banner
is a Heading variant with explicit native level. No automated logo/trademark
approval or new arbitrary style props. Marketing recipes disable synthetic faces,
retain zero tracking for connected scripts, permit wrapping and never clip
ornamental glyphs to hide overflow.

Migrate both unpublished registry typography versions together; reject older
versions instead of silently filling fields. Preserve the fourteen previous
roles and unprofiled registered design values. Preset envelope v2 keeps the seven
heading sizes and adds explicit brand/banner sizes. New roles reset at every
design boundary just like the existing ones.

## Static and variable sources

Catalogue v3 explicitly discriminates a bundled source as variable or static.
Variable packages remain @fontsource-variable/<font-id>; static packages are
@fontsource/<font-id>. Exact package versions, Latin-only WOFF2, reviewed
copyright, complete original OFL notices and SHA-256 integrity remain mandatory.
No other package prefix, URLs, dependency repair or generation-time download.

Static faces declare their actual numeric weight and style, a confined
<font-id>-latin-<weight>-<style>.woff2 file and matching <weight>[-italic].css.
Variable faces retain their existing confined wght filename/CSS convention.
Validate installed metadata, CSS family/style/weight/source, all requested
weight-style combinations and file bytes. Never treat a static 400 face as
support for 700. Keep absent/empty/invalid/read/parse/integrity/unsupported
outcomes distinct and failure-before-write. Capability requests are role-local:
display choices do not need to support the entire heading weight set.

The authorized 240-family extension bounds the catalogue, fallback stacks,
curation entries and assessments at 256 each. Its 240 bundled families plus
three device defaults require 243 catalogue records; seven additional generic
stacks bring the stack count to 250. These are finite entry limits, not a change
to face, weight/style or text bounds. The preceding 120-family slice used a
128-entry catalogue and a 160-stack bound; that earlier capacity is superseded.
Fallback stacks are not counted as additional bundled families. Additions use
original OFL files, not relabelled duplicate families or synthetic styles.

## Profile recipes and generation

Recipe/profile envelope v3 retains all 625 five-position voices and adds
authored character/relationship cells with three quiet and three expressive
brand/banner choices. Each recommended set coordinates four roles and has a
bounded explanation. Weight is explicitly authored for each marketing face and
validated against its catalogue capability. Interpretation remains a proposal,
not a universal inference from brand personality.

Keep existing selected profile/pairing/preset tuple shapes and IDs. Label legacy
choices; map their marketing roles to their existing heading font with its actual
weight, preserving local-only choices. Keep the existing factored CSS/metadata
budgets by adding independent brand/banner scopes, not complete per-tuple maps.
Prove every approved combination equals direct resolution.

## Consumer proof and limits

The preview uses public exports, shows the four roles together, explains their
uses and observes all requested normal/italic static/variable faces. Retain no
eager catalogue-wide downloads; sample cards mount only when requested.
Verify all eighty families load from matching same-origin WOFF2 bytes, actual
marketing family/weight/style, nested resets, switching, long content, narrow
RTL/enlarged layouts, keyboard controls and real production asset/notice URLs.
Test static-only failure, unavailable/empty APIs and selection races as well as
source tampering. Capture varied candidates for human review without calling them
accepted baselines. No multilingual, legal or accessibility certification.

Source review: [Fontsource static installation](https://fontsource.org/docs/getting-started/install),
[variable faces](https://fontsource.org/docs/getting-started/variable),
[Google Fonts source records](https://github.com/google/fonts/tree/main/ofl)
and [OFL use guidance](https://openfontlicense.org/how-to-use-ofl-fonts/),
reviewed 2026-11-04. The pinned installed notices, not a broad website claim,
determine which sources enter this slice. Track work in the
[implementation plan](../plans/implementation/marketing-typography-v1.md).
