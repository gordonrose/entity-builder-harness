<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.adr.factored-brand-typography
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: adr
purpose: Record authored recipe expansion and factored prebuilt typography for five-position brand spectra.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.brand-profiles-v2
  path: .agentic/03.product/design/standards/brand-profiles.v2.md
-->

# ADR 0033: Factor brand typography at build time

## Status

Accepted for the user-authorized five-position implementation; creative visual
acceptance remains independent.

## Context

Five choices on four spectra create 625 profiles. Three recommended pairs each
plus scales and old selections yield thousands of legal choices. Hand-authoring
625 source files and repeating complete token maps per choice make management,
review and browser size worse without providing more intentional art direction.

## Decision

Author bounded complete heading and reading-font tables, axis/font intent and
metrics as data. Build all profile records explicitly and validate their coverage,
references, capabilities and recommendations. Retain named extreme IDs and old
selections while deliberately updating the recommended voices.

Factor prebuilt CSS into a complete typography reset plus profile metrics,
heading families, body families and scale sizes. The public provider's selection
object stays exactly profile/pairing/preset. It only emits generated validated
scope identifiers; raw recipe JSON and build resolvers stay out of the browser.

Generated browser metadata shares description, pairing and metric records.
Runtime assembly of readable summaries and option lists does not choose fonts
or resolve token graphs. Closed generated types and runtime membership checks
still reject cross-profile or unknown selections.

## Consequences and proof

Source tables and their expansion are a new explicit ownership boundary.
Changing a cell intentionally affects multiple profiles; documentation and
source review must show that impact rather than pretend each voice is independent.

Every permitted tuple is compared against direct token resolution. Complete
resets, scope protection, nesting and original-design restoration must survive.
All profiles and three recommendations receive actual browser proof, with
bounded batches rather than raised timeouts. Emitted CSS and metadata have size
budgets. User visual review decides whether the creative proposals represent
their intended extremes; tests cannot certify that judgment.

Continuous interpolation, inference from arbitrary natural language, custom
font axes, colours, preference storage and deployment remain outside this change.
The implementation is governed by the
[five-position contract](../../../.agentic/03.product/design/standards/brand-profiles.v2.md).
