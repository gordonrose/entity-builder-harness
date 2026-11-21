<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.template.colour-pairing
version: 1
status: active
created_on: "2026-11-08"
updated_on: "2026-11-08"
layer: 03.product
domain: design-colour
disciplines: [frontend, architecture]
kind: template
purpose: Make authored colour treatments explicit and repeatable without claiming objective personality fit.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.colour-foundations-v1
  path: .agentic/03.product/design/standards/colour-foundations.v1.md
-->
# Colour pairing authoring

For v4 retain those three hue families and author twelve explicit compositions,
one request anchor for each default primary. Choose a parent by closest accepted
hue first; define approved tone/companion/surface/ramp values within its direction.
Keep primary hue within5degrees of a parent anchor. Record the specific material,
surface and tonal intention, references and limits for each composition. Avoid
claiming that a request colour is itself the resolved primary. Custom inputs use
the same nearest-within-family rule; grey keeps the base fallback.

Every direction also supplies a Near-white pairing. Its source policy names
strategy `near-white` and exactly three `surfaces` values: page#FAFAFA,
section#F4F4F4, raised#FFFFFF. The compiler applies these to the selected family's
reading surfaces/neutral, not its hero or accepted anchors. Shared validation
requires post-HEX L>=.96/C<=.01. Retain the six original relationships unchanged;
Near-white is a seventh pairing, not a new theme. Raw/Default candidates stay white;
its explicit Dark counterpart uses the same family's near-black treatment. All19
directions supply three Dark treatments and all seven pairings support both themes.
See the colour standard for the closed strategy transition and Dark bounds.

Run the colour compiler's diversity check before accepting data:1596 unique
applied role maps, and minimum.04 maximum OKLab distance across the eight declared
applied colours between preset results within each direction/treatment. A new
name, ID or one-channel HEX tweak is not a new palette. Fix an insufficient
composition at its source; never lower the gate to accommodate it. This threshold
does not establish emotional fit. Follow the standard's explicit version boundary.

For v3 first author three accepted families per registered direction: stable IDs,
primary anchors, nearby secondary and distant accent anchors, neutral chroma/hue,
reading and banner surfaces, chroma limits and default grey family. Record source
IDs/URLs/review dates, the actual visual cues and what is an authored adaptation.
The six treatments operate inside these families; inverse uses resolved primary.
Compare against the opposite direction with the same requested seed and content.
Do not infer successful art direction solely from passing contrast or hue-distance
checks. Retain original requests and disclose the selected family/resolved HEX.

## Historical seed-led guidance

For each existing direction record ID, context, intent and limitations. For each
of its six version2 recipes record stable ID/version, name, distinct application and
generation policy, rationale and watchFor. Identify historical/category/place
references as chosen examples rather than universal evidence. Explain how the
same primary seed differs from the other five alternatives. Retain the three
legacy version1 recipes unchanged. Record accent hierarchy/usage, tonal chroma
scaling and explicit-secondary handling. Inverse means the exact primary page
background with adaptive validated roles, not an unimplemented theme. Reading/interface
constraints stay fixed; decorative changes must not alter state meanings.

Use the shared closed policy schema; add no undocumented parameter. Run the
scoped colour check, compare all twelve seeds and retain meaningful pair/preview
evidence. Keep creative proposed status separate from automated contrast results.
