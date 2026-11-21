<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.accessibility-baseline-v1
version: 2
status: active
created_on: "2026-11-07"
updated_on: "2026-11-20"
layer: 03.product
domain: design-accessibility
disciplines: [frontend, architecture, agentic]
kind: implementation-plan
purpose: Track the first enforced accessibility baseline on the product-configured brochure and remaining review.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.accessibility-v1
  path: .agentic/03.product/design/standards/accessibility.v1.md
-->
# Accessibility baseline v1

## Catalogue spacing reviewer handoff — 2026-11-20

Status: **prepared, not performed or signed off**. The user requested this
handoff. Automated geometry, keyboard and axe evidence does not complete the
human/assistive-technology checks below. Do not mark WCAG2.2 AA accepted merely
because a build or scan passes.

### Review setup and scope

Use the recorded October31 design worktree and local catalogue preview
http://localhost:5189/. Review /surfaces?section=spacing, card, menu, divider,
resize, panel and modal; also /controls, /typography, /colour and /showcase.
The layout lab is /?layout=primitives. Surface section links select the actual
shared consumers, not screenshot-only replicas. Select Design one and Design
two separately, then Default/Dark/Desert where supported. Export and retain the
named ZIP used for review so later edits cannot silently change the reviewed
configuration. Record the session/branch, preset name, date and build evidence.

Changed responsibility: shared role-bound padding/gaps and catalogue layout
spacing. Saved numeric overrides remain intentional, as do page-treatment
geometry, region/shell dimensions, fixed resize hit targets and modal gutters.
Role-reference admission alone does not approve every possible large-spacing
combination. Exercise the chosen responsive assignments and intended extremes.

### Required evaluator evidence

Record OS/version, browser/version, screen reader/version, input device, actual
zoom, viewport, design/theme/direction, steps, observed result and pass/fail.
Keep failures with reproduction steps; unknown/unavailable is pending, not pass.
Attach non-sensitive screenshots or recordings and name any corrective change.

| Review | Procedure | Acceptance |
| --- | --- | --- |
| Actual browser zoom | Use the browser's own200% and400% zoom settings, not CSS font scaling or pinch emulation. Open/close settings and both overlay sizes; change spacing and resize the window. | Text/options/actions remain available; focus is not obscured; no unnecessary horizontal page scrolling. |
| Keyboard and visible focus | Tab/Shift+Tab through navigation, role source controls, disclosures, Save/Reset, resize actions and native overlays. In Controls leave click rings off and navigate by keyboard. | Focus remains visible and in meaningful DOM order; no trap outside an open modal; Escape closes one active layer and returns focus appropriately. |
| Screen reader | Navigate landmarks/headings; read labels, source selections, inherited versus explicit spacing, saved-status messages and expanded state. Open/close colour popovers inside modal/panel; inspect narrow and RTL layouts. | Names/roles/states are accurate, hidden controls are not exposed, modal background is unavailable and focus restoration is announced coherently. |
| OS high contrast | Enable a real OS high-contrast/forced-colour theme; inspect borders, links, keyboard focus, scroll and resize controls and native cursor fallbacks. | Essential cues stay identifiable; authored palette effects do not override system accessibility preferences. |
| Reading and touch usability | Review content rhythm, narrow reflow, line wrapping, drag alternatives and close/save targets with intended spacing extremes. | Content/functionality remain reachable; decorative separation is not the only essential cue. |

Existing unresolved evidence must accompany evaluation: prior popover
aria-valid-attr-value review nodes, clipped/partially-obscured contrast scan
nodes, native scrollbar/cursor/OS artwork and gradient/pattern/backdrop contrast.
Bring each flagged item into view and evaluate the actual state; do not discard
findings because another viewport scanned cleanly. Design one's intentionally
retained primary-button preset contrast issue remains separately tracked; this
spacing work does not authorize recolouring that preset.

Sign-off fields: evaluator; exact configuration/evidence; completed checks;
remaining failures; corrective changes; re-test date; acceptance decision.
All human/AT/real-zoom/OS entries remain pending until an evaluator supplies
actual outcomes. Current automated results are recorded in the catalogue
foundations/controls implementation plan, not represented as this sign-off.

## Earlier brochure baseline scope

The following records the earlier brochure slice, not new authority for the
catalogue-spacing follow-up.

User authorizes this implementation, local dependency installation and focused
browser checks. Continue in the recorded October31 design worktree. Preserve
the uncommitted article follow-up and the existing committed architecture.
No commit, deployment, colour/theme implementation, catalogue reassessment or
complete font/profile matrix is authorized by this slice.

## Inventory and boundaries

- Harness: accessibility standard, two owning workflows and design README entry.
- App: native skip link/focus destination, measured sticky-header clearance,
  visible focus and narrow/short viewport shell behaviour. Article structure,
  selected registry and content remain intact.
- Shared package: inspect/fix only an actual shared defect exposed by proof;
  do not create an AccessibilityProvider, duplicate component set or token mode.
- Test tooling: exact root development pin for @axe-core/playwright; unchanged
  existing build/browser commands, extended test typechecking and selector identity.
  No app production dependency or browser request to a third-party scanner.

## Pre-edit predicate / diagnostic review

No operational validation, server diagnostics, catalogue values or public shared
APIs change. UI branches remain design selection and sidebar visibility. Header
measurement requires mounted refs, computes a finite local DOM height and owns
observer cleanup; it does not parse untrusted settings or make external calls.
Native fragment navigation owns skip-link activation and the main focus target.
Browser tests assert focus/content retention and header clearance after resizing.
Scanner violations/incomplete results are test evidence, not runtime diagnostics.
The already documented chat-only exception for local design/frontend validation
remains bounded; absent newer diagnostic machinery is not imported or waived
permanently. Core/platform/deployment files remain untouched.

## Milestones

- [x] A1: standard, workflow references, scope/criteria and documentation map.
- [x] A2: pinned test adapter and actual declared selector tool dependencies.
- [x] A3: keyboard skip route, shell focus/clearance and retained configuration.
- [x] A4: whole-page scans, negative scanner fixture, keyboard, 200% synthetic text,
  320px reflow and spacing overrides across both registered designs/states.
- [x] A5: source/README review, scoped preparation, focused proof and result inventory.

## Planned acceptance evidence

Use tests/accessibility.spec.ts beside the existing three brochure cases. Whole-
page scans cover both designs at wide/narrow widths, settings open and closed,
without rule/region exclusions. Record engine details, violations and incomplete
results as attachments. The isolated intentionally unnamed-button fixture proves
the scanner is actually active; its expected violation is not a production result.
Keyboard cases exercise Tab/Shift+Tab/Enter/Space, native design selection,
skip destination, no focus loss, hidden controls absent from the tab route and
focused elements clear of the sticky header. Reading cases compare retained
content, line bounds/flow and clipping, not just document scroll width. Use
viewport reflow as a zoom-equivalent geometry check, not a claim of actual zoom.

Run the existing brochure owner plus the small ownership guard. Preparation and
mandatory boundary gates remain with their existing owners. A failure is retained;
repair its actual owner and rerun affected proof without suppressing findings.
Use installed locked browsers and the existing documented process-local WSL
library path. No unrelated suites or provider checks are required for the UI.

## Manual review still required

These are explicit pending requirements, not successful automated evidence:

1. In a real browser, use keyboard only to enter/leave settings and skip to the
   article; check visible focus while scrolling and changing design.
2. At actual 200% and 400% browser zoom, check all content, selected option text,
   controls and focus remain available without overlap or unnecessary sideways
   scrolling. Synthetic text overrides are supplementary evidence only.
3. With a screen reader, verify page/article/main landmarks, heading navigation,
   control names/expanded state, collapsed settings removal and the fragment
   focus transition. Record OS/browser/assistive technology and actual outcomes.
4. In a real forced-colour/high-contrast environment, review focus/link visibility
   and control identification. Browser emulation is not an OS-level review.
5. Review reading usability and any scanner needs-review results with qualified
   accessibility input; resolve applicable gaps before asserting AA conformance.

## Implementation and automated results — 2026-11-07

Implementation and the automated baseline are complete; the five manual review
items above remain pending. No full WCAG conformance, screen-reader approval or
cross-browser coverage is claimed. Shared rendering/token/catalogue sources did
not need changes for the exercised checks. Reflow/non-loss proof is not approval
of reading comfort or title density under extreme user spacing settings.

- App source/test typecheck and the production product build pass. The existing
  brochure wrapper ran all twelve cases successfully (35.3s): nine new
  accessibility cases and three unchanged interaction/native-font cases.
- Source review found that JSON body attachments did not persist under the list
  reporter. The test helper now writes each report through TestInfo.outputPath
  before attaching it. The final typecheck and only the nine accessibility cases
  were rerun successfully (36.2s); no unchanged app build or font matrix was rerun.
- The eight persisted page-state reports cover both designs at1440/320px with
  settings open/closed. axe-core4.14.0 reports zero violations and zero incomplete
  findings in all eight. The isolated negative fixture reports exactly the
  expected button-name violation. Its JSON is labelled intentional-negative-fixture;
  it is not a production failure or an allowed violation baseline.
- Actual keyboard assertions pass for both designs, including the native skip
  fragment/main focus, hidden-settings tab route, retained selection and focus
  clearance after scrolling. Synthetic200% text,320px reflow/user spacing and
  short-viewport checks pass. Forced-colour emulation preserves visible focus.
- The existing ownership guard and five negative fixtures pass. Metadata inventory
  passes1743 artifacts; preparation reports no structural/process/command gaps.
  All81 relative links in the changed guides/standards/workflows resolve.
- Source/reader review confirms exact ownership and proof limits. The README skill
  kept the guide tied to actual props, native navigation and test/report behaviour.
  The first preparation rejected an unsupported metadata discipline; only the two
  new headers were corrected to the existing frontend/architecture vocabulary.
- Installation added only @axe-core/playwright4.14.0 and axe-core4.14.0. Existing
  lock entries retain their values apart from npm's workspace-name normalization.
  Both are development-only; the product still bundles its four selected families
  and seven original font faces, not scanner code or catalogue assessments.

Logs live under .cache/design-products-2026-11-07/: accessibility-brochure-check.log,
accessibility-typecheck-final.log, accessibility-browser-final.log,
accessibility-ownership.log and accessibility-metadata-all.log. Scan JSON and
reading screenshots are in the ignored apps/design-system-brochure/test-results/
directories; normal later Playwright runs may replace those outputs.
The live review URL is http://localhost:5186/. Changes are uncommitted; the
earlier architecture checkpoints remain intact. No provider/deployment action.
