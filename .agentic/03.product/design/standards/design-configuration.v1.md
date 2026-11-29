<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.configuration-v1
version: 2
status: active
created_on: "2026-11-02"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: standard
purpose: Define registered design configurations and shared subset resolution without component forks.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Design configuration v1

The [product-owned design standard](product-owned-designs.v1.md) supersedes the
earlier package-global registry and ownership described below. Generic contracts
remain shared; products supply selected configurations and compiled registries.
Catalogue design-one/design-two remain unapproved authoring fixtures, not defaults
for production consumers. Registry migration is tracked in
[product-design-catalogue](../plans/migration/product-design-catalogue.md).

A design is a named selection of values for shared design-system contracts.
Design one and design two can give the same 24-track layout different gutters,
gaps and content widths. Their component APIs, structure and composition meaning
remain shared. See the existing
[design-label rules](../../../../docs/03.product/rules/design-system/concerns/design-label-theming.yml).

## Subsets and registry

Supported subsets are layout version 1 and
[typography version 4](marketing-typography.v1.md). Registry v2 explicitly
selects those subset versions; both unpublished entries migrate together.
Colour and future modes are not implemented by declaring a design ID. A registry
entry names its stable ID, supported subset version and owned configuration
sources; it also defines one explicit default. Generated IDs give the provider
a typed selection.

An optional brand subset v1 may explicitly select <design-id>/brand.json, as
defined by the [brand profile standard](brand-profiles.v2.md). Omission preserves
the existing path; referenced missing/invalid selections fail. Profile defaults
precede constrained design overrides, validated after alias resolution.

Use shared foundation values and semantic layout roles. Private builder tokens
may map those roles into component construction where that mapping is useful.
Do not create a second token vocabulary or an empty family for future subsets.

## Resolution and validation

The build reads source files and validates their shapes, combines shared
semantic defaults with explicit per-design overrides, then resolves aliases and
validates the complete result. Resolve every design independently. Use one shared
base plus per-design overrides in v1; multi-parent design inheritance is deferred.
Validate private builder mappings against the same effective gutter/maxima bounds;
they cannot bypass the semantic layout contract through alternate aliases/literals.

Schemas own supported fields, types, units, bounds and alias syntax. Reject
unknown IDs/subset versions/keys, malformed lengths, missing required roles,
unknown references, alias cycles and invalid resolved relationships. Distinguish
source-read/parse failure from invalid contents and missing values in the
required diagnostic inventory. Arbitrary rejected values and raw exceptions
must not be printed as diagnostic detail.

The initial required semantic roles are page gutter, grid row gap, grid column
gap, reading content maximum and wide content maximum. Token entries carry a
dimension type and a literal length or a named-token alias. Unknown role names
and unsafe object keys are rejected. The schema implementation must document
the chosen serialization alongside these roles, including defaulted versus
required registry fields; it cannot silently broaden the accepted CSS language.

Generated CSS defines every required layout variable within each selected scope,
including defaults, so a nested or adjacent design cannot fill a missing value
accidentally. Generated types/names and documentation data come from the same
resolved source. Outputs are deterministic and checked for staleness; developers
edit sources rather than independently editing generated values.

The token schema's field explanations and package README must explain the source
shapes, precedence and both valid/invalid examples. Keep the implementation
bounded to the layout contract rather than build a universal configuration engine.

## Runtime scope

A typed `DesignProvider` establishes one design boundary, represented by a data
attribute and the generated CSS. Consumers import a public stylesheet once and
select the initial design before rendering the specimen. Individual components
consume stable CSS variables and do not resolve raw token JSON or branch on
particular design IDs. The provider rejects unsupported unchecked IDs rather
than pretending their styles exist.

Design switching updates the scope without replacing the component family or
its content. Adjacent and nested design scopes must both work. Design identity
is separate from any future mode such as light/dark; the first slice has no
colour-mode switching or persisted tenant setting.

## Ownership, proof and extension

Product design governance owns contract/selection rules. The package owns token
schemas, resolver, generated artifacts and provider. The preview owns selection
controls and inspection state. Product applications own their content and,
later, their approved preference persistence; no backend or platform dependency
is introduced by this slice.

Add a design by supplying a registry entry and its subset configuration, then
running the existing generator and relevant configuration/browser checks.
No new renderer or component copy is part of that operation. Add a new subset
only with its explicit code-owned contract, consumers and checks.

Proof must cover source/parse/validation distinctions, default and override
precedence, alias rejection, complete variable sets, deterministic outputs,
unsupported selection and actual runtime measurements. Semantic switching,
scope isolation and preservation of content require consumer/browser tests.
Follow the shared diagnostic workflow for executable failure boundaries.
The [tracker](../plans/implementation/layout-foundations-v1.md) records current
availability and this chat's explicitly approved diagnostic exception.

