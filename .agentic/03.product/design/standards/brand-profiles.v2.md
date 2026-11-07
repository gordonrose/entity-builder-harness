<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.brand-profiles-v2
version: 2
status: active
created_on: "2026-11-04"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define five-position brand spectra, authored recipe expansion and bounded generated typography scopes.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Brand typography profiles v2

The [marketing extension](marketing-typography.v1.md) extends the recipe/profile
envelopes to v4 with coordinated banner/heading/body sets; identity typography is
retired. Historical profile names now mean visual-direction configuration. Five positions,
625 identities, closed selection tuples and legacy choices remain unchanged.

Supersedes the binary-only behavior in [v1](brand-profiles.v1.md). Each axis has
five discrete choices: left extreme, left leaning, neutral, right leaning,
right extreme. Exactly 625 unique combinations are required. No continuous
interpolation or automatic personality inference is implied.

## Authored configuration

The source registry names sixteen retained legacy extreme records and one
confined recipe file. Code validates their exact versions/shapes before use.
Recipe data owns complete character/relationship heading tables (quiet/display
plus a distinct table for the emotional extreme), an explicit reading-order
preference and optional cell-level tracking for script companions,
motivation/relationship reading-font tables, axis intent, per-font creative
explanations and expression/relationship metrics. Every table cell is explicit;
missing cells never fall back silently. Expansion creates every profile with a
bounded description and at least three distinct two-family recommended bundled pairings,
each explaining heading and reading intent. Reuse is deliberate, not 625 unrelated
art directions or thousands of hand-maintained copies.

Retain the original sixteen IDs and approved selections as labelled legacy
alternatives. Recommended defaults intentionally change to stronger proposed
voices. New combinations use stable positional IDs; neutral is a distinct voice.
Keep unprofiled registered designs and their original typography unchanged.
Profile selection still accepts exactly profile, pairing and preset.

## Generation and runtime

Build-time resolution owns all values and capability checking. Emit closed
approved selections and factored CSS for complete shared typography resets,
profile metrics, pairing families and scale sizes. Scope selectors are generated
selection metadata, not arbitrary runtime styles. Prove equivalence with direct
resolution for every approved tuple, with no missing/reset or nested scope leak.
Do not duplicate complete token maps for every tuple in browser CSS or docs.
No raw recipe/profile sources or build resolvers enter the browser.

The preview offers five keyboard-operable stops on each slider, meaningful
position labels, exact dropdown synchronization, profile search, visible intent
and pairing rationale. Slider changes restore the matched profile's recommended
pairing and scale. Original design removes the override. Search never prevents
selection through sliders or conceals the currently selected option.

## Assets and proof

Extend the reviewed catalogue through the existing [font contract](font-catalogue.v2.md).
Exact pins, installed capabilities, original OFL notices and hashes remain
mandatory. Display fonts can make headings expressive, not make paragraphs
unreadable. Emotional and leaning-emotional voices require supplied italic body
faces. Neutral choices are authored too, not an absence of configuration.

Prove all source rejection boundaries, exact 625 coverage, three recommendations
per profile, old selection compatibility, resolved font requests, deterministic
outputs, generated size budgets and public type restrictions. Browser proof must
exercise all profile defaults and recommended pairs in bounded batches, five
stops per axis, descriptions/search, actual computed roles/loaded font families,
same DOM/layout, nested reset, both designs, narrow RTL/enlarged containment and
actual production asset/licence URLs. Capture candidates; user approval is separate.
No runtime network service, persistence, colour or accessibility certification.
The current chat diagnostic exception remains explicit. Track progress in the
[implementation plan](../plans/implementation/brand-spectra-five-step-v2.md).
