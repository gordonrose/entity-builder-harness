<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.accessibility-v1
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: design-accessibility
disciplines: [frontend, architecture, agentic]
kind: standard
purpose: Define accessibility ownership, proportionate evidence and honest conformance limits for design-system slices.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
- id: product.design.workflow.product-design-composition
  path: .agentic/03.product/design/workflows/implement-product-designs.md
-->
# Accessibility v1

WCAG 2.2 Level AA is the accessibility target for supported product experiences.
Accessibility is a requirement of every slice, not an optional mode, overlay,
font-personality rating or a claim obtained by passing an automated scanner.
This standard specializes existing design rules; it does not certify a product.

## Responsibility and applicable requirements

- Shared foundations/components own scalable text, native semantics, supported
  keyboard behaviour, accessible-name requirements and predictable focus. Layout
  must accommodate content growth and user styles without hiding lost content.
- Products own the accessibility of selected configurations. Future colour/theme
  contracts must validate supported foreground/background and focus combinations;
  another theme cannot waive accessibility requirements.
- Apps own meaningful content/heading order, page language/title, landmarks,
  navigation bypass, labels, image alternatives and complete interaction flows.
  Temporary app-local brochure chrome has the same accessibility responsibilities.
- Catalogue role eligibility informs selection but does not prove reading
  accessibility. Expressive display fonts are not automatically suitable for
  paragraphs or interface controls. Preserve browser/user customisation.

For the current article and shell, preserve one meaningful page h1, native
labelled controls, a keyboard route that bypasses settings, visible focus,
focus/content retention on design changes, and focus not obscured by app chrome.
Do not add positive tabindex ordering, remove focus indication, conceal overflow
to disguise failures, or disable forced-colour adjustment to preserve branding.

Text must remain usable when enlarged to 200%. Vertical-reading content must
reflow at 320 CSS pixels without lost content/functionality or unnecessary
two-dimensional scrolling. Test user overrides together: line height 1.5,
paragraph spacing 2em, letter spacing .12em and word spacing .16em. These are
override-tolerance checks, not mandatory authored typography defaults.

Future controls also need applicable target-size, errors/instructions, state
announcements and focus-restoration requirements. Future motion/media need
applicable reduced-motion, flashing, captions and alternatives review. Record
which criteria apply to the changed surface rather than building unrelated UI.

## Evidence and completion

Use the existing design implementation workflow and scoped verification owner.
For each slice record affected surfaces/criteria, actual test references,
supported designs/states, outcomes and unverified requirements in its plan.
New app/component tests belong with their owner; no separate audit framework.

The brochure's existing production browser command discovers accessibility.spec.ts.
It scans the whole page, including temporary chrome, and separately exercises
keyboard navigation, text growth, spacing, reflow and configuration retention.
Its axe-core adapter is a pinned development dependency, declared in the existing
selector check's runtime identity. No network scanner or runtime overlay is added.
The engine must flag an intentionally unnamed control in an isolated negative
fixture. Do not exclude page regions, disable rules, or baseline violations away.

Zero reported violations is required for the selected automated rules/states;
retain raw results and engine/rule context in ignored test attachments. Record
incomplete/needs-review results explicitly, never as passes or zero issues.
Use non-sensitive fixtures: scanner reports can contain DOM text/attributes.
Keep those reports out of Git and do not collect or publish customer/private
content as accessibility evidence by default.
Other designs, browsers, actual browser zoom, real forced-colour environments,
screen-reader behaviour and human usability remain unverified until reviewed.
Synthetic text overrides, viewport reflow and emulation do not prove those checks.

Before claiming conformance, obtain and record applicable human/assistive-
technology evaluation. This is a review responsibility, not a requirement that
the product owner personally be an accessibility expert. An implemented baseline
with pending manual review must be described as such; it is not an AA certificate.
Keep manual procedures and actual review status in the owning implementation plan.

## References

Reviewed 2026-11-07: [WCAG 2.2](https://www.w3.org/TR/WCAG22/),
[reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html),
[text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html),
[focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
and [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing).
