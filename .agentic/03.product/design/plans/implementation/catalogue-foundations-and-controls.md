<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.catalogue-foundations-controls
version: 5
status: active
created_on: "2026-11-18"
updated_on: "2026-11-27"
layer: 03.product
domain: design-catalogue-foundations
disciplines: [frontend, architecture]
kind: plan
purpose: Track shared layout, surface and control authoring without app-local design implementations.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Catalogue foundations and controls

## Required ownership migration during main refresh (2026-11-27)

User approved the bounded migration required to satisfy the existing ownership
gate before applying the rehearsed main merge. Start with generated layout CSS:
the layout/spacing/field contracts retain values and inheritance, a pure contract
owns fixed generation requirements, and the existing ownership check verifies
exact generated output rather than misclassifying it as hand-authored CSS.
Then reconcile remaining component values with their actual existing owners;
do not suppress findings, add legacy success baselines, alter saved/published
data or claim the migration complete before required consumer proof passes.
The session record holds the increment inventory, evidence and unresolved work.

## Approved execution — persisted panel and published consumer (2026-11-22)

User approved implementation of the modular browser-independent contracts under
packages/design-system/contracts, one authoring app preserving the current
frontend, real local PostgreSQL revisions/publication, a shared Platform design
selection/loading/application module, and an entity-smoke read-only consumer.
This approval supersedes planning-only statements and the proposed fresh editor
below. Font extraction and catalogue/recipe redistribution are excluded.

Consumer inventory: panel policy/validator/descriptor and their shared vocabulary;
existing surfaces validation and renderer; restored frontend source/tests and
catalogue product bootstrap; new app feature/mount/repository/migration; public
published-design reader; Platform server/browser entries; entity-smoke frontend
registration and product composition; dependency/build/check declarations.
Move the frontend without discarding its uncommitted edits; keep server/browser
workspaces separate. Product/Platform composition uses public app exports only.

Identity is a bounded design ID plus an explicit catalogue-default or app-design
target. Authored overrides retain omission/inheritance against a versioned panel
baseline; publication is an immutable versioned snapshot, separate from saving.
Conditional saves and revision insertion share one database transaction. No
delete/archive/purge operations are added; existing entity lifecycle is unchanged.
App identity/permissions use existing Platform auth contracts; the local proof
uses a declared test principal, not a production authentication bypass.

Diagnostic predicate inventory: shared panel attributes (missing/wrong type,
unknown field/value, numeric bounds and mobile cross-field constraints); invalid
authoring envelopes, unauthorized targets, absent records, stale revisions,
validation failure before write, storage failure/uncertain result, rollback;
published read missing/wrong identity/version/schema/capability; browser load
failure and publication/draft isolation. Use existing Core messages/validation
and safe diagnostic construction; omit submitted values and provider exceptions.
Preserve original adapter failures internally without retries; expose only safe
feature errors. Tests must reject each material counterexample at its consumer.

Proof is local only: isolated PostgreSQL fixture/migration, server mount,
real browser authoring and entity-smoke consumption, persistence after restart,
version pinning, stale saves and rollback. Existing package/target/live promotion
remains separately governed. Source review and focused preparation precede final
proof; record elapsed work and budget overruns rather than weakening checks.

The catalogue editing UI and its browser bootstrap were restored at the user’s request on 2026-11-22. The brochure remains removed. Preserve the restored UI while implementing the app-owned authoring feature; do not build a second competing catalogue frontend. See the [recovery record](../migration/retire-brochure-and-preview-apps.md).

## Outcome and ownership

One catalogue authors named configurations of shared components. Products select
validated designs; apps consume the same public rendering APIs. Switching design
changes supported appearance/interaction treatments, not business rules, control
semantics, application data or accessibility guarantees.

| Owner | Responsibility |
| --- | --- |
| packages/design-system | Closed contracts, pure resolution, generated CSS, providers, accessible primitives/components. |
| packages/design-catalogue | Catalogue defaults, starting recipes, allowed combinations and editor guidance; display through shared renderers. |
| products/design-system-catalogue | Catalogue bootstrap and its selected design templates. |
| apps/design-system-authoring/frontend | Restored catalogue editing/preview frontend; future authoring feature integration follows the reviewed app boundary. |
| products/kanbien-platform/design | Selected product inputs and compiled outputs. |
| Product consumers | Continue to use shared rendering and selected product designs; the former brochure consumer is retired. |
| .agentic/03.product/design | Standards, workflow routing and this execution record. |

Session Save is per product/design/preset within a browser tab; ZIP transports
validated settings. Neither operation automatically publishes to other apps or
rewrites repository product sources. Product publication remains explicit.

That paragraph describes the existing browser save path. The panel feature below
now uses durable PostgreSQL saves; the local implementation record below supersedes its earlier planning-only status.

## Capability contract — side-panel pilot (2026-11-21)

User approved the first rulebook slice after the architecture walkthrough:
family-grouped discovery (layout, surfaces-and-spaces, form-controls), harness
instructions and proof against the existing panel. Scope is descriptor/owner
admission, not named-variant application, a new editor path or an authoring
service. Preserve current rendering, presets, saved schemas and storage.

Inventory: new capability standard and guide; workflow/rule-pack/theming rule
references; public capabilities entry/tsconfig; panel enum/range owner constants;
descriptor and family index; runtime/type/package-boundary fixtures; existing
surface-check and ownership-guard/selector integration. Defaults are described,
not rewritten. Compatibility-only shadow admission stays distinct from editable
fields. Capability version is not a saved-design revision. The current frontend
surfaces.policy diagnostic exception recorded in this session still applies;
the diagnostic workflow is absent in this worktree, not silently certified.
No Core/backend predicates, dependencies, browser interactions or new error codes.

Pre-change baseline: four existing side-panel contracts passed, evidence
/tmp/panel-capability-baseline.log. Follow-on slices remain: shared authoring
operations and revisions, catalogue routing, contrast-result acceptance, variant
storage/resolution and challenging the contract with a form control. Family
entries other than the panel remain explicitly not migrated. No new manual
accessibility acceptance is claimed by static/contract tests.

Delivered the serialisable immutable panel description and React-free public
capabilities entry, with complete-policy admission delegated to validateSurfaces.
Descriptions reuse owner enums/ranges and distinguish application inputs,
invariants and legacy shadow normalisation. New contract fields cover each
SidePanelPolicy key; no variant resolver, editor mutation path or saved-schema
change was introduced. The source-backed guide explains every public name and
the example was executed through the emitted public import.

Verification: shared build/public typecheck pass;70focused surface/settings
tests (including8new capability cases),8package-boundary checks and14ownership
fixtures pass. Nine guide/standard local links, scoped whitespace, rule taxonomy
(7layers), affected metadata and deterministic/governed-command checks pass.
Preparation initially rejected a directory argument without applying changes;
the corrected explicit-file preparation passed and recorded its input plan.
The repository-wide metadata scan fails only on the pre-existing headerless
docs/03.product/design/retired-colour-tools/README.md, left untouched. This is
not a clean repository-wide metadata result. No dormant RAG maintenance was
triggered. No new browser/AT proof: renderer/CSS/lifecycle remain unchanged.
Evidence /tmp/panel-capability-{build,baseline,initial-tests,preparation,
preparation-corrected,final-surfaces,final-types,final-boundaries,final-ownership,
metadata,taxonomy}.log. README skill guided actual API/ownership explanations.

## Panel authoring feature — plan for review (2026-11-22)

The agreed next outcome is one app-owned authoring feature, proved first with
the existing panel. The frontend and future MCP/A2UI adapters use its public
operations. The panel's existing allowed settings and fixed behaviours remain
the source of truth; this slice exposes and applies them.

This entry authorizes planning only. Implementation resumes after review.
The design-system branch now points to `a32b3c69`, containing the prepared
PostgreSQL/main refresh. The user explicitly overrode the remaining merge
verification; promotion does not establish those unrun results.

### Ownership and proposed location

| Owner | Responsibility |
| --- | --- |
| `packages/design-system` | Shared tokens, foundations, components, renderers, capability descriptions, policy validators and appearance/contrast resolution. |
| `packages/design-catalogue` | Definitions of catalogue defaults, recipes, combinations and editor guidance, rendered through the design system. |
| App-owned `design-authoring` feature | Authoring requests, target identity and access, drafts, review, saved configurations, revisions and repository mapping. |
| Authoring frontend | Controls, selection, focus and live preview through the existing shared renderer. |
| HTTP and future protocol adapters | Translate requests/results to the same feature operations. |
| Core and Platform persistence | Existing validation/message primitives, concurrency, lineage, transactions and provider-neutral persistence facilities. |
| Product/runtime composition | Selects the baseline design, mounts the app and supplies persistence/security dependencies. |

Proposed fresh owner for review: `apps/design-system-authoring/features/design-authoring/`,
following the existing [feature boundary](../../../feature/standards/feature-boundary.md).
Its `contract/` owns public requests/results, schemas, errors and diagnostics;
`domain/services/` owns use cases; `persistence/` owns repository contracts and
mapping; `transport/` owns request adaptation; `index.ts` owns public feature
exports. The app owns its migration stream and server mount.

The catalogue preview and browser manifest are restored. Before authoring-feature implementation,
confirm separate server/browser package boundaries for the new authoring app without importing browser bootstrap, React rendering or the broad
catalogue barrel into the server. Product composition consumes public app
exports. Feature internals receive baseline and infrastructure dependencies;
they do not import a concrete product or AWS adapter. If an existing package or
mount contract prevents this arrangement, resolve that specific boundary in
review before creating a second app or modifying platform contracts.

### Public operations and panel request flow

The following HTTP routes are proposals, not existing endpoints. The feature
contract is independent of HTTP so later adapters can use the same use cases.

| Operation | Proposed HTTP surface | Result |
| --- | --- | --- |
| Discover | `GET /authoring/capabilities/surface.side-panel` | Existing capability descriptor, defaults, setting choices/bounds, constraints and fixed behaviours. |
| Load | `GET /authoring/configurations/{id}` | Saved target, baseline reference, capability version, settings and saved revision. |
| Create | `POST /authoring/configurations` | New configuration for an explicit catalogue-default or app-design target. |
| Edit/validate/review | `POST /authoring/configurations/{id}/validate` | Complete validated candidate or field issues, plus applicable contrast/review findings; no saved write. |
| Save | `PUT /authoring/configurations/{id}` | Accepted next revision or a validation, permission, conflict or storage failure. |
| Reset draft | Reload through Load | Explicitly replace the caller's draft with the latest saved configuration; no database write. |

Load and discovery supply the editor with current settings and permitted choices.
Edits create a draft; the existing panel renders its admitted policy. Validation
uses `validatePanelSettings` and its existing owner, with the same checks repeated
on the server before Save. Requests cannot set fixed accessibility behaviour,
introduce arbitrary CSS or turn application inputs into design settings.
The app still supplies title, children and open state to the rendered panel.

Save identifies the configuration, expected saved revision, capability version
and proposed settings. Catalogue-default targets and app-specific targets must
be distinguishable and checked against the caller's actual authority. A target
field supplied by a client does not grant permission. A new app configuration
must not accidentally edit catalogue defaults or another app's configuration.

### Validation and messages: reuse the existing repository contracts

Use [Core validation](../../../../../packages/core/src/validation/index.ts),
existing message descriptors and the feature boundary standard. Rule-owning code
defines stable codes, declared field paths and readable default messages, with
translation keys/parameters where appropriate. Feature-specific errors and safe
diagnostic definitions live in its `contract/`; UI and adapters consume them.

The panel currently throws the general `surfaces.policy` error. Extend its owning
validation path to explain the actual rejected field and reason while preserving
current admission/legacy behaviour. For example: `mobile.widthPercent` must be
an integer from 50 to 100 and applies only to `side-overlay`; fullscreen requires
viewport height. Do not copy these predicates into a parallel feature validator.
Public validation messages stay distinct from internal operational diagnostics;
neither echoes rejected values or raw exceptions. Existing Core shapes replace
the earlier illustrative ad-hoc API error objects.

### Saved state, review and concurrency

Persist authoring configurations and actual revision history in PostgreSQL using
the existing Core/Platform contracts. Browser state holds the live draft and
inspection state. The saved record identifies the configuration, target,
capability ID/version, baseline reference, authored settings and saved revision.
Record change/actor information through the existing lineage facilities.

Before freezing the request and database schemas, explicitly settle how authored
overrides and inherited defaults are represented: omission must retain its
declared inheritance meaning. A fully resolved preview policy must not silently
become a named variant containing copies of all defaults. Named-variant
application remains separate until its storage/resolution contract is agreed.

An atomic conditional save must reject an outdated expected revision and commit
the configuration and revision history together. Keep the caller's failed draft
and prior save. Reuse concurrency/transaction facilities rather than introducing
a second revision framework; a read followed by an unconditional write does not
provide this guarantee. The smoke feature's repository demonstrates wiring, not
the required authoring concurrency behaviour.

Contrast review reuses shared resolvers for the actual baseline, supported themes
and adjacent surfaces. Distinguish invalid/failing, adjusted/pass and needs-review
results. Bind any retained review/approval to the exact candidate and context;
editing that candidate invalidates the corresponding review. Save and publication
remain distinct; this slice creates no automatic product-source write or deploy.

### Implementation sequence and acceptance

1. Review the owning app/mount, public request/results, target access policy,
   baseline/inheritance representation and revision record together.
2. Preserve the restored catalogue UI, including its existing browser-session
   helper needed to run the saved source. It is not PostgreSQL persistence.
   Build durable authoring use cases in the app feature; replace that session
   integration through the same operations rather than creating a second editor.
3. Add field explanations at the shared panel validator, then the app feature's
   contract/use cases and PostgreSQL repository through public persistence ports.
4. Add the app mount/product composition and connect the restored panel editor using
   those same operations, with live draft, explicit Save and Reset.
5. Prove frontend and direct callers produce the same admitted policy/issues;
   invalid and forbidden settings, unauthorized targets, stale concurrent saves,
   database rollback, draft preservation and PostgreSQL reload are covered.
   Then challenge the pattern with one existing form control before wider rollout.

Future runtime work follows the existing feature workflow and diagnostic coverage
workflow, including public package boundaries, migration/mount composition and
focused panel/browser tests. Reuse existing check owners; name each tested risk
and budget verification before executing. Sketch composition, actual MCP/A2UI/
AG-UI adapters and publication follow later approved slices.

Documentation review scope: this plan and the capability standard's conflicting
catalogue-operation ownership. Reuse existing files and controls; add no scripts,
runtime dependencies or verification framework. Check scoped metadata, local
links and whitespace within a five-minute documentation-check budget. Existing
runtime experiments and their incomplete verification are outside that evidence.

## Planned sketch-preview layout — prerequisite to agent-facing UI (2026-11-22)

The next design-system foundation after the side-panel authoring path is a
deliberately sketch-like preview layer. It lets a person or a future agent quickly
arrange proposed UI as boxes before selecting final published components. The
visual treatment must remain recognisably provisional (for example, a Balsamiq-
like sketch), so it cannot be mistaken for a released product screen.

Each preview box has a stable identity plus user-authored title, description,
prompt and instructions. It has bounded move/resize inputs and participates in
an explicit layout allocation: resizing one box may reallocate neighbouring boxes
only through declared layout rules. The implementation must not mutate ancestor
presentation through discovered DOM nodes or let arbitrary pixels, CSS or agent
output bypass the shared layout owners. Before code, define the closed placement,
minimum/maximum-size, collision/reflow, nesting and responsive behaviour; the
existing 24-track and logical-layout contracts are the first candidates for that
allocation, not an automatic decision.

The preview is a draft-composition contract, not a renderer for final UI and not
a publishing path. It may record a proposed component capability and its requested
settings, but unknown components/settings reject and no accepted sketch may write
product design sources, named variants or application data directly. Acceptance
must resolve each box through the same capability discovery, whole-policy
validation, contrast/review reporting, revision/conflict handling and explicit
Save/Reset operations required by the panel authoring follow-on. Only that
accepted, governed result may become a final preview or a publish candidate.

### Delivery order and ownership

1. Main-refresh candidate promoted to `a32b3c69` under the user's explicit
   verification override; see the panel feature entry above for proof limits.
2. Review and then complete the app-owned panel authoring feature above and make
   the catalogue frontend use it. This remains the first proof that human and
   agent requests meet the same policy boundary.
3. Define and build the shared sketch-preview primitives, draft model and
   deterministic layout resolution. `packages/design-system` owns the bounded
   layout/interaction primitives; `packages/design-catalogue` owns recipes and
   authoring guidance; the app-owned feature owns draft editing and acceptance;
   the preview frontend owns its specimen and inspection chrome.
4. Prove one end-to-end path: create a sketch box, edit its bounded content and
   allocation, move/resize it through pointer and keyboard-accessible controls,
   observe declared reflow at responsive/RTL sizes, accept it into a known
   component capability, then Save/Reset/reload without losing revision history.
5. Establish agent-collaboration states (review by default; explicitly scoped
   live collaboration; ready, conflict, pause, cancel, recovery and audit
   semantics) around that proven draft/acceptance boundary.
6. Only then test an A2UI adapter that produces/consumes the closed sketch and
   capability contracts, followed by AG-UI for conversation, state and
   interaction transport. Neither protocol becomes a second source of component
   rules or permission to publish. MCP exposure remains a later, separately
   authorized interface.

### Required proof and limits

Prove closed box/content schemas; rejected unknown or invariant overrides;
deterministic move/resize/reflow; pointer-free keyboard alternatives for dragging;
focus, selection and scroll retention; narrow, large and RTL layout; draft versus
saved isolation; stale-revision conflict preservation; and the explicit
sketch-to-governed-component acceptance handoff. Browser evidence can prove the
implemented states but does not certify visual acceptance, assistive technology,
forced colours, zoom or other-browser behaviour. No A2UI, AG-UI, MCP endpoint,
free-form component generator, publish operation or final product renderer is
implemented by this planning entry.

## Multi-select and responsive menu overlays (2026-11-21)

Requested connected slice: native checkbox options in dropdown and side-panel
variants, one shared multi-selection engine inheriting global/select appearance.
Optional dropdown.multiSelect stores selected-first/separate-selected-area panel
behaviour, not selected app data. Selections commit immediately; Close/Escape
retains them. Separate areas partition without duplicating options. Stable native
checkbox nodes retain focus while reordered. Preserve required/errors, disabled/
read-only, native multiple form values/reset, labels, helper text and RTL.

Popup menus (not persistent navigation) become fullscreen native modals at the
existing xs breakpoint. Shared MenuOverlay composes DropdownSurface with existing
Dialog/SidePanel and their owning-document lifecycle; migrate both simple selects
and PaletteTonePicker. Desktop keyboard/commit-cancel stays intact. Mobile locks
scroll, makes background inert, provides Close/Escape and restores trigger focus.
Inventory: contracts/validator, shared overlay and multi-select, exports/CSS,
select/palette consumers, Forms menu/editor and existing contract/type/session/
archive/browser/ownership checks. Existing fields.policy/fields.props/
surfaces.policy and recorded frontend diagnostic exception apply. No dependency,
backend or product-default changes. Verify ordering/focus/checkbox selection,
native/reset/error, save/ZIP, mobile lifecycle, RTL/themes and scanner findings;
manual AT/OS acceptance remains separate. Initial unapplied patch failed context
validation; no source was changed by it.

Delivered both public variants, Forms entries/editors and shared appearance map.
Native Checkbox composes option rows; selected-first and named selected/available
surfaces preserve focus through registered checkbox refs after partition changes.
No duplicate options, application selections or URLs enter saved design settings.
MenuOverlay owns registered popup positioning and composes existing modal/panel
lifecycle. All four selects and the palette picker use full-screen mobile modals;
static navigation/menu examples remain non-modal. Mobile palette detection uses
its always-mounted root (its enhanced trigger initially does not exist).
Animated select labels stay pointer-transparent throughout focus transitions:
diagnostic confirmed the old label changed the hit target between pointer-down
and pointer-up, losing taps. Labels remain associated/accessibly named. Long
field labels remain intact; modal headings use generic wording when necessary.

Final shared build, shared/public types, preview types,39field/archive/session
contracts and14ownership fixtures pass. Seven focused Chromium flows pass on
final inputs (six regression flows plus one three-theme/four-control mobile
flow): checkbox/native form/reset/required, partition/order/focus/save/reload,
320px RTL native fullscreen/inertness/scroll locks/Tab/Escape/restore,480px palette
modal/commit, and existing row-height/thumbnail/textarea/single-select paths.
Three raw axe attachments report0violations and1color-contrast incomplete each
(selected-area h3). Native browser-chrome/body focus during Tab cycling is
distinguished from focus on background controls; next Tab must return inside.
No scanner rules or page regions excluded. Manual screen-reader/OS/browser
review is still open, not AA certification. Desktop panel and mobile menu images
reviewed at /tmp/multi-select-{panel-desktop,mobile-menu}.png; mobile image is a
full-document capture including area above the scrolled viewport.27API-guide
links checked; README skill guided ownership/values/behaviour descriptions.

Evidence: /tmp/multi-select-{build-mobile,preview-types,shared-types,
final-contracts,hit-target-ownership,preparation-hit-target,browser-regressions}.log;
/tmp/multi-select-browser-hit-target-report.json retains raw three-theme scans;
corresponding results directories retain browser evidence. Earlier initial
syntax error, browser failures and diagnostic logs/reports remain under
/tmp/multi-select-*. No dependency/system install, preset rewrite, Git or
deployment action. Existing local browser-library workaround reused.
User also introduced future MCP authoring as an architectural goal: discussed
shared headless contracts/discovery/page schemas/versioned drafts and separate
extension/publish permissions. This is assessment only; no MCP server, authoring
service, component registry or new architecture/harness policy was implemented.

## Simple Select row height (2026-11-21)

User clarified that multiline means taller rows without requiring a thumbnail,
not adding descriptions or wrapping modes. Add optional dropdown.rowLines (1/2/3)
to the existing shared contract; preserve omitted settings and saved presets.
The shared select renderer/CSS own selected-field and option minimum content
height in text lines; existing padding, global minimum height, content growth
and thumbnail size remain independent lower bounds. Editor is shared by both
select variants, with explicit Save/Reset/session/ZIP semantics unchanged.
Existing fields.policy diagnostic and recorded frontend exception apply.
Verify closed bounds/round trip, actual row growth, no image allocation for plain
select, narrow RTL, native keyboard selection and saved reload. No new engine,
colour changes, dependencies or product-default rewrite. Manual AT review remains
pending; use existing contract/browser/ownership checks, not broad matrices.

Delivered: Minimum row height dropdown under each select's editor, with1/2/3
text-line content allocation plus existing padding. Both triggers and options
consume optional rowLines through shared CSS; text remains centred and can grow,
and thumbnail geometry is independent. Omitted policies remain unmodified.
Shared build, preview types,25field/session contracts and14ownership fixtures
pass. Three Chromium flows pass: plain select1/2/3height growth, explicit Save/
Reset/reload and variant inheritance; independent shared-only320px RTL geometry
and native keyboard selection; existing thumbnail/search/border persistence.
Evidence /tmp/select-row-height-{build,preparation,contracts,types,ownership,
browser}.log and /tmp/select-row-height-browser-results/. Existing process-local
browser library workaround reused; no system installation or new dependencies.
No change to content, colours, semantics, product defaults or publication. This
is focused regression evidence, not a new manual accessibility certification.

## Simple Select — Thumbnail (2026-11-21)

Requested connected slice: a public thumbnail-select variant of SimpleSelect,
not a parallel dropdown engine or catalogue-local component. Keep FieldKind
select so global forms and elements.select settings, label/state semantics,
popup/search behaviour and grid allocation are inherited unchanged. Extend the
optional dropdown settings with closed thumbnail line-height (1/2/3) and shape
(square/circle) values; omitted values retain all older settings/ZIP semantics.
Option image sources are app content, never stored in design settings. Shared
renderer/CSS own 1:1 media sizing, logical start placement and row/trigger space;
the catalogue owns sample images, menu entry and draft editor only.

Inventory: field-elements contract/validator, Fields SimpleSelect renderer/public
exports/types, shared fields CSS, Forms page/editor, existing field contract,
type/session/archive/browser checks and this record. Existing fields.policy /
fields.props predicates and approved chat-local frontend diagnostic exception
apply; no backend diagnostic, dependency, product preset rewrite or new check
framework. Reuse selector-owned controls.spec.ts and fields contracts. Applicable
WCAG concerns: names/roles/selection, decorative image alternatives, keyboard
commit/cancel/disabled, error state, text contrast, reflow and focus retention.
Manual screen-reader/OS acceptance remains pending.

Thumbnail implementation delivered before consolidation: public component reuses
the existing select engine; geometry and optional width/style/palette-role/step
border are saved in dropdown.thumbnail, never option URLs.37 field/archive/session
contracts, shared/preview types, ownership14fixtures and7package boundaries pass.
Browser flows prove shared settings, search, disabled-option skipping, Save/Reset,
reload, native value, failed-image fallback, exact1/2/3line square geometry and
320px RTL in three themes with shared CSS only. Border Save flow passes separately.
Retain /tmp/select-thumbnail-* initial logs: missing OS libraries recovered via
three pinned distro libraries unpacked only into /tmp/select-thumbnail-libs.aSKvEy;
placeholder scaling repaired, option list made focusable with active descendant,
floating label clears the thumbnail offset at its border destination. The slider
needed an explicit stable accessible name. Three raw theme scans show0violations;
native-popup ARIA ID review and overlapping/non-text contrast incompletes remain
explicit manual findings, not conformance passes. Browser tests also verify each
controlled ID exists. Actual catalogue screenshot /tmp/select-thumbnail-desktop.png
reviewed. No product preset rewrite or broad matrices.

User-approved next phase: consolidate popup appearance in a public shared
DropdownSurface primitive. Reuse surfaces.border/radius/menu spacing and shadow
classes; retain existing fields.dropdown colour/header/height requests as consumer
overrides, without introducing another saved schema. Primitive owns its root,
optional header/footer and scroll allocation; exposed ref explicitly permits the
interaction owner to position that root within its owning viewport. Select and
palette picker keep their independent commit/cancel/search/ARIA engines. Migrate
both actual consumers and remove their competing surface CSS. Add a static
surface specimen under the existing menu section, with no fake menu interactions.
Source inventory: Surface primitive/root exports/foundation CSS; Fields select
and CSS; palette picker/CSS; surfaces demo; existing contract/type/browser fixtures.
Existing surfaces.policy/fields.props exception applies; no backend/dependency,
new check framework, hidden save or durable governance waiver.

Consolidation delivered: DropdownSurface owns native root appearance, optional
header/body/footer slots, shared menu padding, border/radius, existing elevation,
theme-relative paint and protected reading/focus/boundary colours. Consumers
explicitly own positioning through its ref and keep their separate interactions.
Both selects and PaletteTonePicker use it; removed their duplicate popup border/
background/radius/padding/header/body CSS. Palette padding now follows the shared
menu recipe rather than its former hardcoded .375rem. Selects retain existing
surface/header colour requests, heights, state paints and card-shadow choice;
the palette retains floating elevation. Popup border colour now follows the
surface border request (contrast-resolved), never the form field border.
Added the static header/body/footer specimen under Menu surface. No preset,
saved-schema or product-source migration; thumbnail border defaults have one
code-owned definition. Source-backed Fields guide explains exports, allowed
values, content versus settings, refs, slots and deliberate interaction limits.

Final proof: shared build, all shared/public types and full preview types pass.
65 field/surface/archive/session contracts,14ownership fixtures and7package
boundaries pass. Prepared5/5 Chromium flows pass (0skipped/flaky): thumbnail
inheritance/border Save/Reset/reload; shared-only1/2/3line geometry, image fallback,
native value and320px RTL across three themes; existing textarea/select flow;
palette keyboard/aliases/steps/native-modal layering; cross-page surface border
propagation with independent form-field border. Reviewed actual catalogue images
/tmp/select-thumbnail-desktop.png and /tmp/dropdown-surface-example.png; no page
errors in the static demo.25README links and scoped whitespace pass.
Evidence /tmp/dropdown-surface-{build-corrected,shared-types,preview-types,
final-preparation,final-contracts,final-ownership,final-boundaries,final-browser}.log
and /tmp/dropdown-surface-final-results/. Raw accessibility attachments retained
in /tmp/dropdown-surface-thumbnail-report.json (one focused retention run passed):
each light/dark/desert scan reports0violations but2ARIA-popup ID review nodes and
1decorative fallback-symbol contrast review node. Controlled IDs are asserted
present/unique; incomplete findings remain explicit, not converted to AA passes.
Earlier actual floating-label overlap was corrected by clearing the thumbnail
offset at its border destination. Manual screen-reader, OS forced-colour/zoom,
other-browser and visual acceptance remain pending. All failed intermediate
attempts retained in /tmp/select-thumbnail-*; no tests/rules disabled. Normal
preview5189 remains live; isolated test5178 server stopped normally. No Git action,
deployment, runtime dependency or broad unchanged matrix work.

## Audit repairs

### Audit repairs 3–5 — shared appearance, foundation ownership, complete Design One (2026-11-21)

Authorized together: remove catalogue specimen appearance overrides; shared panel
title uses the existing typography heading role. Keep inspection outlines/exact
viewport tools and app-owned chrome explicit. Consolidate spacing defaults and
shadow expressions under their existing shared owners, retaining native CSS
evaluation on the casting object and component-specific effects. Existing schemas
and saved numeric values remain compatible. Materialize the currently effective
fields/layoutPrimitives/surfaces policies into Design One's product source, keeping
all existing preset values unchanged. No browser-tab save can be read from the
dev server: use the current repo baseline, not disposable test sessions; user
informed and may supply an exported ZIP for any different tab-only settings.

Predicates/consumers: existing layout.primitives/surfaces.policy/design.settings
admission; no new diagnostic predicate under the recorded frontend exception.
Owners are shared CSS/component/spacing/shadow code and product template JSON;
catalogue pages remain consumers. Extend existing ownership negative fixtures,
generated freshness, template contracts and representative independent/shared
browser proof (themes, RTL/reflow, title tokens, spacing/elevation, saved preset).
No dependencies, backend, Git publication or deployment. Manual AT remains open.

Delivered: panel h2 uses heading-3 tokens; quote/code appearance belongs to shared
themed typography, and active catalogue CSS no longer repaints those components,
banner size or shared buttons. Removed obsolete form-card selectors and redundant
surface overrides. The bounded ownership CSS guard rejects shared-class font/
colour/border/shadow overrides with negative fixtures; layout/inspection and the
two explicitly retained legacy geometry fixtures stay separate. This is not a
general cascade proof or adoption of every legacy diagnostic as themed UI.

spacing.ts now supplies scale defaults and calculation to runtime variables,
generated layout CSS and standalone fallbacks. One shadowExpression builder emits
surface and action-state elevations into the generated shadow stylesheet; existing
component effects/legacy recipe semantics remain. The existing surface check
enforces generated freshness. Design One pins fields, all five spacing roles,
surfaces and their current panel/modal/resize/scroll/native-cursor defaults.
All previous preset data retains SHA256
469216702a1fedbdff2b52f689697026ad89439d35974091dc4fea309a3b2bca;
effective field/spacing/surface variable maps match their preceding defaults.
The existing saved-only spacing browser assertion now compares the actual initial
baseline, rather than assuming the product omits roles.

Final proof: 60 surface/colour/bundle/session contracts, 10 layout contracts,
3 product-template contracts, 14 ownership fixtures and 7 package boundaries
pass (94 total, zero failures/skips). Shared/catalogue/brochure builds and shared
public plus full catalogue source/test types pass. Seven Chromium scenarios pass
in1.2m: shared-only consumer, state elevations using actual saved lighting,
picker keyboard/native layering, shadows/blends, docked/modal lifecycle and real
480/3840 responsive spacing. Independent consumer is320px RTL; four retained
axe reports (independent plus light/dark/desert modal) each have0violations and
0incomplete. Screenshot reviewed. Manual AT/OS high-contrast/zoom and other-browser
acceptance remain unproved; this is not WCAG certification.

Initial browser attempts retained under /tmp/audit-final-browser-initial.TlWIc6:
fixture used the wrong public ColourScope entry, then raw /@fs HTML lacked Vite's
React preamble; both fixed in the fixture. A geometry assertion assumed generic
lighting rather than Design One's saved direction/softness; it now derives the
expected profile coordinates from that actual policy, not altered preset values.
The first modal scan exposed two incomplete ARIA findings: named generic contrast
div and collapsed popover control reference. Contrast summary now has group role;
controls relationship is present when expanded, with explicit browser assertions.
No scanner rule or assertion was disabled. Reference reviews2026-11-21:
[ARIA controls](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-controls)
and [Vite raw-HTML integration](https://vite.dev/guide/backend-integration.html).
The disposable axe diagnostic initially required an explicit browser context;
corrected diagnostic reports zero errors/violations/incomplete at320px.

Evidence /tmp/audit-final-{surfaces-contract,layout-contract,preset-contract,
boundaries,shared-build,catalogue-build,brochure-build,types}.log,
/tmp/audit-final-preview-corrected.log, /tmp/audit-final-preview-types-complete.log,
/tmp/audit-final-browser-complete.log and /tmp/audit-final-ownership-complete.log.
Normal preparation passed before final proof; whitespace and46 README links pass.
README skill guided owner/API/generation/promotion notes. Preview5189 retained;
browser fixture5178 stopped normally. All enumerated architectural audit findings
are repaired; manual acceptance and the separate feature roadmap remain open.

### Audit repair 2 — explicit saved export source (2026-11-21)

Authorized: shared bundle workspace takes an explicit host identity and a registered
saved-settings reader; no catalogue selectors, DOM-discovery fallback or mutation-
observer capture. Keep existing ZIP admission/font collection/import behaviour.
Expose bounded token reads only from a caller-owned element for compiled default
values; never sample the active specimen/inspection viewport. Catalogue adapter
combines existing saved subsets with product/imported defaults; brochure adapter
exports selected/imported defaults, not unsaved primary/theme edits. Preserve
roles, offsets, responsive maps, source provenance and stable preset identity.
Old automatic draft-cache data is not trusted as a saved source: use a new cache
namespace for export identity/name only. Keep old data recoverable, not deleted.
Colour/typography imported-preset saves need explicit session scope so unrelated
product saves cannot leak into an imported preset/reset. Preserve existing product
session keys and record schemas. No new server/store/ZIP version/product default.
Existing design.settings/design.bundle/colour.invalid and chat-scoped frontend
exception cover validation; source registration is a programmer contract with a
fixed missing-source failure. Extend existing ownership guard/fixtures to reject
shared export DOM discovery and product-ID defaults; own durable rule in portable
settings standard, with README API migration/examples and selector inputs. Proof:
pure snapshot/identity/font/archive contracts, types/builds, actual saved-vs-draft
exports across pages and two-app re-import with no catalogue requests. Retain
failure evidence. Do not claim accessibility certification or run font matrices.

Delivered: both consumers register app-owned saved readers. Catalogue combines
successful saved subsets with product/imported defaults; brochure excludes local
primary/theme drafts. Explicit token scopes replace page discovery. Imported
colour/typography saves and persisted reset generations are isolated per preset;
export identity/name cache is separate from configuration. Existing ZIP schema,
font admission, product presets and dependency versions remain unchanged. Legacy
region/shell experiments without Save remain excluded, preserving baseline maps.
The portable-settings standard and bounded ownership guard reject shared DOM
discovery, MutationObserver capture and product-ID fallback.

Final evidence: shared, catalogue and brochure builds/types pass; 25 bundle/session
contracts, 13 ownership fixtures and 7 package-boundary tests pass, none skipped.
All 3 bundle browser scenarios pass (3.2m): route-independent saved-only export,
font-bearing catalogue/brochure round trip with provenance, scoped saves/reload/
reset, invalid import/font decode rollback, collision choices and storage failure.
Brochure axe assertion reports no violations; screenshot reviewed. This is not
manual assistive-technology, high-contrast, zoom or cross-browser certification.
Initial run retained at /tmp/export-source-browser.log and
/tmp/export-source-initial-browser.8JM3pJ/all-results: it exposed the scope-key
remount destroying an import dialog (fixed with explicit state refresh), a broad
viewport assertion matching legitimate region values, and an invalid-font fixture
missing unrelated required assets (both fixtures corrected, admission unchanged).
Final logs: /tmp/export-source-browser-final.log,
/tmp/export-source-{contracts,ownership,boundaries}-final.log,
/tmp/export-source-build-frozen.log, /tmp/export-source-preview-final-state.log,
/tmp/export-source-brochure-reviewed.log and /tmp/export-source-types.log.
Scoped preparation passes; no broader font matrices or next audit repair started.

### Audit repair 1 — runtime colour maths ownership (2026-11-21)

Authorized scope: extract the existing RGB/OKLCH conversion and gamut mapping
implementation into colour/conversions.ts beside values.ts. Runtime tones and
composer conversion imports, and existing public conversion exports, use that
leaf owner. Retain the old resolver path as a forwarding module for its concrete
resolver/schema/test callers; one implementation, no copied maths. Keep the
broader /colour authoring API and root runtime entry distinct. No palette, engine
version, preset, contrast threshold, schema, CSS or public signature change.
Existing colour.invalid predicates/error identity and the recorded chat-local
frontend diagnostic exception remain; no new runtime rejection predicate.
Reuse the strict root package-boundary check and selector-owned colour checks;
add focused leaf-boundary and forwarding-identity proof. Compare pre/post output
fingerprints, build before preparation, then run scoped colour/contrast/metrics/
harmony and public-type/ownership proof. Browser interaction/RTL/responsive/AT
behaviour is unchanged, not newly certified by this internal extraction.
Second finding (export/capture coupling) is discussion only, not implementation.
First boundary verification exposed an additional root path: surfaces.ts imported
three leaf helpers through the broad colour/index authoring barrel. Redirect
those imports to tones/values/contrast; do not weaken the root guard or relocate
the whole authoring engine. Preserve the initial failed boundary evidence.

Delivered: conversions.ts contains the original implementation unchanged apart
from import paths; public/resolver forwarding identity is tested. Eight source
colours,51tone offsets each and three-theme composer outputs retain exact SHA256
bf841d55909d7144bfdd808d5d91edd0d1b664aac19843db978bade0dafe50e5.
Final build/public strict types,56focused colour/contrast/metrics/harmony/surface
contracts,7package boundaries and ownership plus12fixtures pass (0fail/skip).
The previously failing root colour/resolver boundary is now closed, not waived.
Scoped preparation and whitespace pass. Evidence /tmp/colour-ownership-{build,
preparation,boundaries,contracts,types,guard}-final.log retains final results;
/tmp/colour-ownership-boundaries.log retains the initial failure that exposed
the surface barrel import. No catalogue/font matrices, browser suites, palette
regeneration or new accessibility claim; no Git/dependency/preset/deploy changes.
Export coupling was open at this milestone; repair2 above resolves it. Repairs3–5
above resolve the other enumerated architectural findings.

## Current baseline and preserved work

Typography, colour composer, named colours, shadow policies, page treatments,
24-track grids, region heights and application shells exist. Forms now includes
global form settings, text field, text area and simple select with a properties
panel, live drafts and explicit saves. The unfinished
fifty-text-template work is paused, not a delivered feature or authority to
introduce fifty renderers. Preserve user presets and unrelated work.
Selecting a component recipe must not silently mutate unrelated controls;
Global edits explicitly affect form fields only, not buttons. Specific edits
affect all instances of that control type, never application values.

## Mandatory acceptance for every phase

Follow accessibility.v1.md: WCAG 2.2 AA is required; automated scans alone cannot
establish conformance. Record actual automated findings and pending manual/AT
evaluation. All three themes (light/default, dark, desert), LTR/RTL, narrow mobile
through extra-wide widths, text growth and reduced motion where applicable are
part of the contract. Logical placement and direction-aware keyboard behaviour
must agree with DOM reading order. Never hide overflow or remove keyboard focus
to disguise a failure. Unsafe/unusable configurations must not be presented as
approved production presets.

Reusable layout props use closed typed values and responsive base+overrides.
Breakpoints have one code owner; generated CSS uses that owner. Existing 40/64rem
grid transitions and shell container thresholds remain explicit, not silently
reinterpreted. Container and viewport responsiveness are distinct mechanisms.
Inspection overlays, viewport simulations and specimen content never save.

## Phases and tracking

### P0 — architecture and governance

- [x] Record owners, sequence, compatibility and scope.
- [x] Route implementation workflow/index to this plan and the shared layout contract.
- [x] Document invariant accessibility, direction, responsiveness and save boundaries.
- [x] Record source-backed README and implementation evidence.

### P1 — Layout Foundations (first execution slice)

- [x] Add reusable Box/Flex/Container/Section and explicit shared layout props.
- [x] Extend existing Grid/GridItem rather than introducing a parallel grid.
- [x] Central named breakpoints and generated responsive layout stylesheet.
- [x] Add spacing scale and bounded scaling; retain browser text/zoom preferences.
- [x] Add live layout specimens and public-prop guide alongside existing region/shell labs.
- [x] Persist explicit saved settings by design and transport them through the existing ZIP contract.
- [ ] Prove validation/types, real responsive geometry, RTL, keyboard, themes, narrow reflow and saved-only capture.

### P2 — Spacing & Surfaces

Panel header implementation (2026-11-25): `surfaces.panelHeader` owns the shared
background/text palette roles, content/shared-spacing minimum height, heading
typography, horizontal/vertical padding and title/control gap. The policy and
capability live under contracts/src/surfaces-and-spaces/panel-header; one public
PanelHeader renderer replaces panel/dialog header markup and the side menu's
former MenuHeader use. Side panel, side menu panel and modal each admit optional
showHeader (omission shows it). Hiding removes the entire visible header, its button and row; an off-screen
title preserves accessible naming. Headerless modal overlays provide a footer
Close action; nonmodal panels retain external controls and Escape. Header border
selects existing none/top/bottom/both/all edges with shared width/style/colour,
default none. Body sizing, menu pinning and overlay lifecycle remain owned by
their existing consumers. Standalone menu/section headings are unchanged.
Spacing & Surfaces has a Panel header destination, grouped colour/contrast
editing, governed selects, a standalone specimen and measured CSS reference.
Whole-document admission carries the optional fields through existing Save,
Publish and platform consumption; no new database table or endpoint is required.
No saved/published document was mutated during implementation. Runtime emission
completed with noCheck (not a typecheck). Browser rendering observed three
shared headers and no page errors. The initial interaction pass encountered
readiness timeouts. The follow-up correction's short browser observation proved
zero hidden-header rows/buttons, shared border edges and the working headerless
modal footer Close action, using browser-response settings only. No backend
writes or page errors occurred. Existing surface regression cases were extended
but not run; full Save/Publish and manual AT review remain unperformed.

Spacing adoption/accessibility follow-up2026-11-20 — user asks to complete the
two follow-ups before Controls, and chooses a reviewer handoff for unavailable
human/AT acceptance. Extend shared menu/panel/modal/divider/resize spacing to
role references; preserve imported numeric recipes, fixed hit targets, modal
gutter bounds and intentionally literal PageLayout/region/shell specimens.
Adopt roles in active catalogue chrome/layouts (not retired diagnostic fixtures).
Use existing layout.primitives/surfaces.policy/frontend diagnostic exception;
no new runtime diagnostic, dependency, preset rewrite or control-family build.
Correct actual keyboard-focus regressions found during review. Scope tests to
shared validation/types, session/ZIP, affected surfaces/pages, reflow, keyboard
and scans; no scanner success substitutes for real zoom/AT/OS acceptance.
Record an actionable, unperformed manual review checklist with evidence in
the existing accessibility tracker, not a new audit engine.

Engineering follow-up complete. Shared card/panel/modal defaults follow
surfaceInset/contentGap; menu has a portable padding/gap recipe, with legacy
omission retaining steps3/2. Divider before/after and resize gap accept roles.
All saved numeric recipes remain explicit overrides. Menu, panel, modal,
divider and resize editors expose role sources without removing numeric steps;
the new Menu surface destination edits the actual shared sidebar appearance.
Active Layout/Type/Colour/Showcase/Controls/Surfaces layouts use named role
spacing. Shared measured header clearance replaces fixed sticky offsets where
role-driven header size can change. Inspection dimensions, PageLayout geometry,
hit targets and modal gutter remain intentionally separate. Existing Controls
keyboard-input guard verified; no focus-behaviour change was needed.

Shared/actual-preview builds and both strict type projects pass, with9 layout/
session,58 surface/contrast/ZIP/session and10 ownership checks. Initial browser
run12/13 passed; the new modal-body locator also matched a nested modal.
Preserved that trace and corrected the named region, without relaxing geometry.
Final prepared2/2 adoption flows pass,0 skipped/flaky;13 unique connected flows
pass across runs. Coverage includes saved-role/numeric precedence, actual
menu/panel/modal/divider/resize spacing, header clearance on active pages,
keyboard focus with click rings off, native overlays, three themes, responsive
viewports, RTL/narrow text growth and saved-only ZIP/navigation/design isolation.
Both spacing scans have0 violations/0 incomplete findings. Desktop/narrow
captures reviewed. Logs/traces: /tmp/spacing-adoption-*; final browser report:
/tmp/spacing-adoption-final-browser-results.json.

README skill guided the source-backed role/override/menu guide;27 local links/
anchors and its worked2rem/.5rem example pass. An initial disposable example
assertion omitted the emitted CSS fallback; retained that diagnostic and checked
the actual fallback chain without changing runtime output. Exploratory preview
types also ran before the shared build finished; retained that stale-declaration
failure and reran successfully after the build. Preparation/whitespace pass.
The actionable [reviewer handoff](accessibility-baseline-v1.md#catalogue-spacing-reviewer-handoff--2026-11-20)
is prepared, not performed: real zoom, screen reader, OS high contrast, other
browsers and prior composited/native-artwork findings remain pending. Retained
Design one's preset contrast issue; no preset rewrite, dependency, Git action,
deployment or Controls-family expansion. The first-slice record below describes
the earlier numeric-only surface scope, now extended by this follow-up.

Semantic spacing follow-up2026-11-20 — authorized after contrast rollout completes.
Add five shared roles (surfaceInset/contentGap/sectionGap/captionGap/controlGap)
above existing steps, with responsive assignments from the one breakpoint map.
Extend optional layoutPrimitives policy, public spacing props and card recipes;
preserve old presets and explicit numeric overrides, existing Save/Reset/session/
ZIP boundaries and product defaults. Shared validation uses layout.primitives
and surfaces.policy under the recorded frontend diagnostic exception. No Core
runtime predicate changes. The catalogue edits roles and consumes them in its
actual specimen groups; typography owns text metrics, not adjacent layout gaps.
New spacing/breakpoint module ownership, generated CSS, provider memoization,
authoring/reference and existing layout/surface/session/bundle tests are in scope.
No dependency, unrelated controls migration, Git or deployment action.

Completed sequentially after the contrast handoff. Shared spacing.ts owns the
five closed roles and extracted layout-breakpoints.ts prevents competing maps.
Optional role assignments, responsive generated aliases and numeric/role layout
props flow through the existing provider/session/ZIP path. Explicit nested scopes
reset breakpoint slots; card padding/gap may opt into roles while numeric recipes
and product defaults remain unchanged. The page edits scale/roles independently
of surface saves, demonstrates all five roles and uses section/caption/control
gaps between real specimens instead of the tight preceding-surface join.
Card source selection preserves existing explicit-step sliders. Other surface
internal spacing contracts remain numeric; broader legacy adoption is explicit.

Shared and actual preview builds, both strict type projects,9 layout/session,
57 surface/contrast/bundle/session and10 ownership cases pass. Initial browser
2 new flows and4 connected legacy flows pass. The first raw narrow scan flagged
one unsupported aria-label on a generic demo div; corrected its grouping role
and added an assertion for no incomplete findings. Final prepared6/6 browser
flows pass with0 skipped/flaky at /tmp/spacing-roles-final-browser-results.json:
actual480/3840 viewport changes, three-theme spacing, RTL/320px/text growth,
explicit overrides, local drafts, Save/Reset/reload, saved-only ZIP, Controls
consumer and design isolation. Final raw spacing scan has0 violations and0
incomplete findings; earlier contrast/manual/AT/real-zoom/other-browser and
composited-background review remains open, not AA certification. Desktop RTL
and narrow captures reviewed. README skill guided the source/role/override
walkthrough; executed example and12 relative links agree with source.
Final scoped preparation and whitespace pass. Logs /tmp/spacing-roles-* retain
initial proof/review findings; no product presets, dependencies or Git operations.
Preview http://localhost:5189/surfaces?section=spacing remains available.

Contrast rollout2026-11-20 — user requests all Spacing & Surfaces editor families
connected to the shared relationships. Inventory: solid page/card/menu/panel/modal
reading ink and links4.5:1; contextual focus3:1; resize normal/hover3:1 against its
opaque track/receiver; cursor stroke3:1 against filled body, retaining black/white
halo and native accessibility fallbacks; existing scrollbar protection unchanged.
Decorative borders/dividers/shadows/background tint/backdrop retain authored paint,
with explicit explanations rather than false3:1 or alpha/image certification.
Nearest shared solid-surface context owns nested interaction paint; decorated or
unknown receivers retain a needs-review marker. Runtime and editors share reports.
Existing surfaces.policy/colour.invalid/frontend diagnostic exception applies;
no new saved field, editable threshold, dependency or product preset mutation.
No spacing/margin work or action/field-policy migration belongs to this slice.
Preserve requested roles/steps, explicit Save/Reset/session/ZIP and three themes.
Completed the connected rollout. Shared and actual preview builds, shared/preview
strict types,56 surface/contrast/session/ZIP tests and10 ownership fixtures pass.
Final9/9 focused browser cases (0 skipped/flaky) pass in102.7s at
/tmp/surface-contrast-rollout-browser-results.json: card/panel/modal text/focus
across3 themes and saved-request reload; resize safe editing and cursor stroke
paint; existing border/divider/shadow/cursor/resize Save/Reset flows. Narrow RTL
has no horizontal overflow. Its one whole-page axe scan has0 violations and2
aria-valid-attr-value review nodes, retained in the raw attachment; do not count
review findings as passes. Prior manual/AT/actual zoom/other-browser/native-artwork
and decorated/composited-background limits remain open; no AA certificate or
action/field-state migration claim. README skill guided the focused public-report
guide correction; its worked example executed and25 local links resolve. Runtime
inputs were built before scoped preparation; final contract run follows completed
preparation. The earlier diagnostic contract run also passed but is not the final
prepared evidence. Logs /tmp/surface-contrast-rollout-*; no Git/deployment action.

Contrast editor follow-up2026-11-20 — user approved repairing unresponsive
lightness controls. Keep theme correction and saved role/step contracts intact;
add shared adjacent safe tones to the existing contrast report. Authoring clicks
start from effective paint, skip duplicate quantised HEX and stop at the first
unsafe tone or range limit, rather than changing invisible rejected requests.
Show effective paint in the main swatch, with requested value still explicit.
Only an explicit edit selects a new requested step; theme switching never saves
a correction. Cover both directions, themes, thumb/hover, Save/Reset and existing
unconstrained pickers. Existing frontend diagnostic exception and owners apply;
no new error code, setting field, threshold relaxation or product-default edit.

Completed the follow-up. ContrastTone now includes frozen darker/lighter
neighbours from effective paint (null at the first unsafe distinct tone or
bound); original requested/effective resolution is unchanged. Guarded picker
buttons use those neighbours, skip quantised duplicate HEX and preview effective
paint. The requested value remains explicit; only a user click sets a new offset.
Unconstrained picker behaviour and runtime palette/defaults stay unchanged.
README skill guided the bounded public-report/authoring walkthrough; its worked
example and50 local links were checked against source. Shared/preview builds,
shared/final preview types,52 contract/session/ZIP tests and10 ownership fixtures
pass. Initial browser3 palette cases pass;2 extended cases fail because the
test left hover properties collapsed after removing/reinstating custom shape.
Retain /tmp/scrollbar-step-browser-results.json and traces. Reopen the exact
native disclosure after Reset; no production behaviour, assertions, rules or
timeouts were weakened. Final2/2 extended flows pass at
/tmp/scrollbar-step-final-browser-results.json (0 skipped/flaky), proving both
thumb/hover directions and safe disabling, distinct actual paint, matching main
swatches, all3 themes, draft isolation, Reset/reload, narrow RTL and forced-colour
fallback. Reviewed final RTL capture. Six final scans have0 violations but
aria-valid-attr-value review3 nodes each; color-contrast review59 nodes in
Light/Dark and52 in Desert. Preserve raw reports and prior/manual/AT/zoom/native
OS/browser review; no full-suite or AA claim. Scoped preparation/whitespace pass.
Logs /tmp/scrollbar-step-*; live5189 responds200. No Git or deployment operation.

Contrast relationship slice2026-11-20 — approved shared opaque-colour resolver
plus major/minor scrollbar integration and authoring feedback. Preserve requested
role/steps in existing saved/session/ZIP policies; resolve after current theme
and offsets, keeping track stable and correcting thumb/hover to3:1. Reuse current
colour.invalid and surfaces.policy errors under this chat's recorded frontend
diagnostic exception; no Core/API changes or new diagnostic code. Inventory:
colour/contrast.ts and public export; surfaces.ts and native scrollbar CSS;
PaletteTonePicker/RoleTonePicker, SurfaceInteractionSettings and CSS reference;
focused shared/browser tests, check-selector inputs and existing standards/docs.
Base-palette validation remains separate. Other element families adopt explicit
relationships later; decoration is not automatically contrast-repaired. Check
three themes, actual paint, nearest nested scope, forced colours, narrow RTL,
Save/Reset and unchanged preset requests. Manual browser/OS/AT review remains.

Implemented this first relationship slice. Shared colour/contrast.ts exposes
resolveContrastTone and frozen requested/effective reports with exact ratios,
closed thresholds, deterministic nearest-step/tie handling and explicit
no-passing-tone results. Malformed inputs reuse colour.invalid. Both scrollbar
treatments now resolve opaque thumb/hover against their stable track at the
actual colour scope; standard/WebKit CSS share effective colours. Native arrow
chrome gets track-derived light/dark colour-scheme, retaining forced-colour auto.
No role palette, source preset, saved policy shape or requested step is rewritten.
The picker and CSS reference explain corrections using the same resolver.
Source roles remain selectable aliases; no parallel picker or scroll engine.
Other essential text/indicators/focus/resize relationships must explicitly adopt
the shared helper in later slices; no universal migration is claimed here.

Evidence: shared build, shared/preview types,50 focused contracts/session/ZIP
tests and10 ownership fixtures pass. The actual preview production build passes
(before the final numeric-sentence RTL markup correction); final source types and
native browser proof include that correction. Existing chunk/timing warnings
remain. Seven focused browser flows pass at
/tmp/scrollbar-contrast-browser-results.json; the two new multi-theme flows pass
again with whole-page scans at /tmp/scrollbar-contrast-rtl-browser-results.json,
0 skipped/flaky. These are7 unique flows across scoped runs, not a full-suite
claim. Both major/minor cover all3 themes, requested/effective paint, standard
and custom shapes, Save/Reset/reload, narrow320px RTL keyboard scrolling and
forced-colour fallback. Dark example: track#19221D, protected thumb#6D7872.
Reviewed final narrow RTL feedback capture; the full numeric sentence is LTR
isolated so ratio/requirement cannot exchange places through bidi ordering.

Six final whole-page scans have0 violations and explicit needs-review results:
each has aria-valid-attr-value controlsWithinPopup2; color-contrast
elmPartiallyObscured48 nodes in Light/Dark and42 in Desert. Earlier shape scans
retain14 clipped contrast-review nodes per theme. These are not passes/waivers.
Native artwork may be hidden/overridden by OS/browser preferences; computed paint
and screenshots are not proof of all native arrow artwork. Manual AT, real zoom,
other browsers/OS, decorated-background contrast and earlier review items remain
open. Final preparation,59 README local links and targeted whitespace pass.
README skill guided the bounded public resolver/scrollbar walkthrough and source
review. Logs under /tmp/scrollbar-contrast-*; local5189 responds200. No dependencies,
product defaults, Git action, backend or deployment changes.

Colour-picker rollout2026-11-19 — user approved the pilot and requested every
colour selector on Spacing & Surfaces, plus the rule for future elements.
Owners: shared surface/shadow optional role-step contracts and actual consumers;
preview PaletteTonePicker/adapters and all surface settings; colour/surface
standards and ownership guard/negative fixtures. Preserve legacy policies,
defaults, explicit instance tones and Save/session/ZIP boundaries. No product
palette/default rewrite and no unrelated action/field-editor rollout. Extend the
concrete CSS reference alongside bindings. Prove actual paint/steps, alias
deduplication, Save/Reset/ZIP, themes, RTL and narrow reflow using scoped checks.
Existing frontend diagnostic exception remains applicable: no Core/platform API
or new error predicate. Verification and remaining limits are recorded below.
Rollout proof so far:43 contract/session/ZIP tests, shared/preview types and
ownership with10 negative/positive fixture cases pass. Initial focused browser
run:18/21 pass,0 skipped. Three failures are ambiguous test locators after adding
more pickers (modal option list; divider/shadow source-mode selects). Preserve
/tmp/colour-picker-rollout-browser-results.json and its traces; scope the tests
to the intended colour group/listbox, not a first-match workaround. Tighten the
solid-background type to exclude decoration offsets and cover per-caster shadow
offsets under nested colour scopes. Retire obsolete swatch-list CSS here only;
action/field editors elsewhere retain their existing implementation and debt.
Initial preparation rejected directory arguments; repeat with explicit files
under the same workflow (no recovery bypass). Final proof follows after rebuild.
Final rollout evidence:44 contracts/session/ZIP tests and10 ownership fixtures
pass, shared/preview types pass, and the real preview product builds successfully
(existing large-chunk/bundler timing warnings retained). Logs:
/tmp/colour-picker-rollout-verified-{units,ownership,shared-types,preview-types}.log
and /tmp/colour-picker-rollout-preview-build.log. The corrected browser selection
passes20/21 flows at /tmp/colour-picker-rollout-verified-browser-results.json:
all11 editor types pass live paint, explicit Save, draft isolation, Reset and
reload. The remaining older modal assertion expected the role picker to rewrite
tone. Assert preserved tone=raised plus colour=surface.section and toneSteps=0
instead; keep actual-paint and three-theme checks. Its first corrected rerun
reaches the final cold reload but exhausts the30s total budget. Retain
/tmp/colour-picker-rollout-modal-results.json. The same unchanged assertions pass
with a90s total budget (37.8s including browser setup) at
/tmp/colour-picker-rollout-modal-verified-results.json. No individual assertion
timeout, interaction requirement or runtime code is weakened. This is21 focused
flows across scoped runs, not a claim that the full historical suite is green.
The picker aliases and light/dark/desert scans have0 violations, retaining
aria-valid-attr-value needs-review1 and clipped colour-contrast nodes2/6.
Cursor scans retain5 contrast-review nodes per theme; native scrollbar shape
scans retain14. These are not passes. Real AT/zoom/other browsers and the earlier
traced modal-scroll scenario remain open. Reviewed the narrow RTL picker capture;
both source-backed guides have37 valid local links and targeted diff whitespace
passes. Removed the superseded pilot-only approval note from the Dialog guide.
Ready for user visual review at /surfaces on the existing5189 preview. No product
default rewrite, unrelated action/field migration, commit or deployment.

Historical colour-picker trial2026-11-19 (subsequently approved): replace
only ModalSettings' backdrop role list with a compact dropdown. Reuse the
composer's existing group order, deduplicate current HEX globally, keep role
aliases selectable so theme-following intent is not lost, and show aligned
swatch/name/HEX rows plus selected-paint preview. Keyboard exploration must not
commit until selection; Escape cancels the picker rather than its containing
modal. Use native top-layer popover with a select-only combobox/listbox; retain
a native select fallback. No new dependency or shared control engine.
Reuse adjustColourTone's governed0.04 OKLCH integer steps−25..25, never CSS
brightness or a new shade algorithm. The narrowly scoped optional modal field
backdropToneSteps stores this relationship through existing Save/session/ZIP;
omission preserves all prior bytes/rendering. Validate integer/bounds/explicit
undefined through surfaces.policy under the existing approved frontend exception.
The shared Dialog resolves role plus steps against its current theme before
backdrop opacity. A default neutral-black source is still supported.
Owners: shared surfaces validator/Dialog/tests, app inspection picker/model/CSS,
ModalSettings, existing unit/browser checks and guide/reference. Prove unique
rows/complete aliases, keyboard/pointer/cancellation, modal/top-layer containment,
theme-following paint, steps/limits, Save/reset/reload/ZIP and320px RTL reflow.
The trial originally excluded other properties, surface migration and a universal
rule. User sign-off now authorizes the rollout above; product defaults and other
pages remain unchanged.
Initial proof:37 surface/session/ZIP units, shared/preview types and ownership
pass; existing modal appearance/save regression passes. New picker flow proves
unique roles/paints, cancellation, offsets/real backdrop paint, saved-only capture,
alias selection and reset before its scan finds label-content-name-mismatch.
Remove option aria-label overrides that omit visible alias counts, include the
trigger HEX in its accessible value, match visible tone labels and use actual
decorative SVG icons. Preserve /tmp/palette-picker-results.json and trace. The
popover-control relationship and clipped-row contrast results remain explicit
manual review, not passes. Bind the unit helper and reused composer group source
to the existing contract check identity; do not create a new test framework.
The next run has0 violations in all three themed open-picker scans and passes
the appearance regression; narrow RTL detects a915px popup bottom in a900px
viewport. Retain /tmp/palette-picker-final-* evidence. Replace option
scrollIntoView (which can scroll top-layer DOM ancestors) with list-only native
scrollTop adjustment, and clamp final popup placement inside its owning viewport.
Do not relax the bounds. Match alias/native fallback visible labels too, and
scan expanded alias selection. Remove the superseded modal-only old-swatch CSS
selectors while retaining old styling for all unmigrated controls.
Both corrected browser cases then pass, but visual review of the320px/doubled-
text screenshot catches a one-character-wide trigger label and44px dropdown.
Retain verified-results.json and its screenshot: numeric bounds alone were not
readability proof. Stack the trigger/preview/step buttons using the picker's own
small inline-container query; when the anchor leaves insufficient popup room,
use a readable viewport-bounded floating allocation. Require at least160px menu
height and100px label width for this900px-high fixture, retaining the original
outer bounds and no-horizontal-overflow checks. No change to saved values.
The same small-container layout gives option names/HEX their own wider column,
with the check under its swatch; require the selected row to fit inside the
visible menu rather than accepting a clipped oversized option. Native fallback
read-only browser simulation passes21 unique options, selection and one-step
adjustment when showPopover is unavailable. Retain responsive diagnostic images.
Final connected proof: shared build,37 surface/session/ZIP tests, shared/public
types, final preview types and9 ownership fixtures pass. Both focused traced
browser cases pass in /tmp/palette-picker-responsive-results.json, with images
and raw scans in responsive-browser. They cover the unchanged modal appearance
regression plus deduplication/all28 role aliases, real popup layering, keyboard
selection/cancellation, source binding, actual theme-relative backdrop paint,
tone preview ink, saved-only capture, Save/Reset/reload, themes and320px RTL with
doubled text. The strengthened narrow checks require readable menu/label/row
allocations, not only containment. Final light/dark/desert and narrow screenshots
reviewed. The initial failures and misleading first bounds-only screenshot remain
in the preceding results/trace directories; no assertions or scan rules excluded.
Four scans have0 violations. Each themed open-picker scan retains one
aria-valid-attr-value popover-controls review node and six clipped-content
color-contrast nodes; expanded aliases retain one relationship/two contrast
review nodes. These need human/AT evaluation, not a claim of AA acceptance.
The prior modal tracing-only scroll investigation and earlier review groups
remain open and were not disguised as fixed by this independent slice.
The README skill guided the narrow public setting/save/source explanation;
source/reader review,12 guide links and changed-source whitespace pass. No
site-wide UI standard, workflow rule, dependency, product-default or Git change.
Only the backdrop uses this trial; check metadata names its real dependencies.
Await user approval before codifying the picker rule and migrating other roles.

Modal surface2026-11-19 (implemented for visual review; acceptance open): implement optional surfaces.modal with
reading/wide maxima from Layout Foundations, content/viewport height, inset/full-
screen mobile at the existing xs breakpoint, spacing steps for padding/gap/gutter,
paired tone, existing shadow preset, shared border/radius/dividers, backdrop
opacity0–80% and optional palette role (omit for neutral black). Gutter is1–9;
padding/gap0–9. No arbitrary CSS/HEX, motion or dismissal preference is authored.
Dialog is a shared native showModal component with labelled title, optional
short description/footer, heading/explicit initial focus, native inertness,
Escape/close, focus return and reference-counted owning-document scroll lock.
Extract the existing SidePanel lifecycle/lock instead of duplicating a focus trap
or changing shell allocation. Generated per-instance backdrop CSS contains only
a code-owned identifier and validated resolved HEX/opacity; nonce is optional for
consumer CSP. No user stylesheet/HTML or global repaint. Forced colours remain
system-owned; no default animation. The actual editor inside the modal supports
live appearance changes and existing explicit Save/Reset/session/ZIP, while
content/open state remain local. Include exact iframe viewport and CSS reference.
New closed-modal enums/bounds/roles/description/title/prop predicates remain
surfaces.policy under this chat's approved frontend diagnostic exception; no
Core/platform contract. Prove legacy omission, malformed values, detached freeze,
SSR/public types, session/ZIP, native modal/nesting/scroll/focus, mobile/reflow,
three themes/RTL, actual backdrop paint and saved-only capture. Retain manual/AT
and earlier contrast/review findings. No product-default or Git mutation.
Initial proof:35 units, shared/preview types,9 ownership and6 boundary fixtures
pass. Eight browser cases:3 pass,5 fail. Retain /tmp/modal-surface-* results and
traces. One new test's body selector matched its closed nested body too; scope
to the direct body and add explicit native Tab/Shift-Tab proof. Actual diagnostic
geometry shows the RTL inspection iframe entirely off-screen at3840 because
inset:0 with a physically top-left scale origin overconstrains RTL placement.
Anchor that physical pixel canvas top-left, keeping app RTL inside the frame.
Visible native scrollbars expose reserved15px body/10px slot gutters narrowing
attached panels and a100% modal maximum limiting viewport panels to305/465px.
Use auto gutters on redundant panel shell wrappers (native scrolling retained)
and viewport-relative width/maximum for native overlays. Dialog/body use auto gutters
so header/footer dividers reach the border when no scroll is needed. No change
to shell fractions or interaction engine; keep the original strict assertions.
Reprepare corrected CSS/test inputs and rerun connected proof; do not force
offscreen clicks, hide scrollbars, exclude rules or accept reduced viewport width.
The modal body consumes the existing labelled/focusable ScrollArea, including
End/Page keyboard scrolling; no duplicate scrollbar component is introduced.
Retain a min(8rem,30dvh) body allocation when header/footer text grows; outer
native overflow is the fallback, not an invisible zero-height body.
The subsequent units caught an overly broad no-tabindex assertion after adopting
ScrollArea. Keep native dialog itself without tabindex, explicitly require its
body region's tabindex0 and retain the failure in complete-units.log. Do not
remove keyboard scrolling to satisfy the old assertion.
Corrected run:35 units/types/ownership/boundaries pass;7 of9 browser cases pass.
Direct keyboard diagnostics confirm the narrow body has402px allocation and
End scrolls from0 to10333px. Await actual native open/heading focus before
testing that key, rather than racing the opening effect. The old iframe scan
also catches its outer viewport label partially clipped by the scrolling main;
scroll the label fully into view and assert its visible ratio before scanning,
without excluding the element or contrast rule. Retain corrected-results.json,
the native keyboard geometry and screenshots; these are test-readiness fixes,
not a relaxation of required scroll, focus, paint or viewport geometry.
Tracing diagnostic: untraced exact modal flow passes; with native tracing the
first End event reaches the focused402px body but does not scroll. PageDown
scrolls351px, then Control+End reaches10333px. Prove native page scrolling and
arrival at the actual bottom instead of adding a custom key handler. Keep the
initial failures, trace and direct comparison. Hit testing/screenshot confirm
the viewport label is not actually clipped after readiness scrolling: the
remaining scan finding is its transparent background. Explicit existing page/
text palette roles clear it without a rule exclusion or changing its geometry.
Final evidence: shared build,35 surface/session/ZIP units, shared/public and
preview types,9 ownership fixtures and6 package-boundary fixtures pass. The
traced nine-case browser run has8 passes/1 failure: native lifecycle/nesting,
live appearance/save/reset/isolation, three attached-panel regressions, both
reference cases and real layout viewport geometry pass. Evidence is
/tmp/modal-surface-verified-results.json and verified-browser; initial failures
remain in the preceding results/complete-units logs. The remaining responsive
modal flow passes unchanged in the regular runner with --trace off:
/tmp/modal-surface-untraced-results.json (1 pass). This proves real480px iframe
fullscreen,3840px RTL pointer close, retained note,320px/doubled text reflow,
PageDown and Control+End scrolling to the actual bottom, reachable footer/close,
forced colours, reduced motion and focus return. Trace recording alone still
leaves the first scroll-key action ineffective; opening readiness, actual Tab
navigation, repeated keys and a pre-scroll screenshot did not resolve it. Keep
this as an open runner/native-scroll investigation, not a green traced suite.
Do not disable tracing in versioned configuration or replace native keys merely
to mask it. Read-only traced/untraced comparisons and screenshots are retained
under /tmp/modal-native-* and /tmp/native-diagnostic-*.
Three modal theme scans each have0 violations/1 color-contrast incomplete node:
the second body paragraph, elmPartiallyObscuring with no related node. Screenshots
show readable text but this remains manual review, not a passed contrast claim.
The three iframe-panel scans have0 violations/0 incomplete; the unchanged layout
scan retains11 partially obscured/clipped contrast-review nodes. Preserve prior
contrast, manual/AT/real-zoom/other-browser review groups. Light/dark/desert and
narrow RTL/forced-colour screenshots reviewed. Source/reader review covers the
shared API, ScrollArea, lifecycle, CSP and save/consumer boundaries;158 guide file
links and23 full source-file whitespace scans pass before the final guide link.
No product default, dependency, Git or deployment mutation. The modal is available
at /surfaces?section=modal; accessibility acceptance is not marked complete.

Agreed next sequence: finish this modal slice, then core action controls needed
by navigation (buttons/icon buttons, tooltips, disclosure/popover/action menus),
then a dedicated Navigation & Toolbars page, then remaining control families.
Navigation behaviour composes shared surfaces/layout; a value-select dropdown
is not an action menu or destination menu. No navigation placeholders are added.

Resize visible-gap correction2026-11-19 (delivered for review): the earlier setting
spaced the whole24px hit strip, leaving half that strip between the surface and
its centred handle even at step0. Align the visible handle to its controlled
logical edge; retain the full strip extending away from the controlled surface,
without overlaying neighbouring controls. Keep longitudinal handle centring.
The demo reserves the whole strip in remaining space, not half on either side;
its percentage anchors the handle's controlled edge. Reuse gap0–9 and existing
Save/Reset/ZIP with no schema, validator, diagnostic or persistence additions.
Update shared CSS, real demo allocation, exact reference/help and ResizeBar guide;
prove visible0/4/16px gaps, both axes/RTL, all handle shapes, unchanged24px target
and pointer/keyboard/Escape/save behaviour. No product defaults or shell engine.
First focused run passed, but visual review exposed an additional17px stable
scrollbar gutter between the wrapper edge used by the test and the actual card.
Replace the redundant scrolling wrapper with the shared Surface as the actual
controlled scroll owner; retain native major scrollbars inside its border.
Remove the superseded child-sizing rule and assert the measured pane is the real
shared card. Retain the first run/capture as incomplete visual-geometry evidence,
then reprepare and rerun the corrected consumer proof.
Final consumer proof passes: actual shared card-to-handle gaps0/4/16px, four
handle shapes, RTL/vertical/horizontal geometry, unchanged24px target, dragging
from outside the visible line, keyboard/Home/End, Escape and non-drag controls,
Save/Reset/reload and480px reflow. Two browser cases pass; three resize scans
have0 violations/0 incomplete. Shared build,33 unchanged-contract/session/ZIP
units, ownership and final preview types pass. Actual zero-gap capture reviewed:
surface border meets handle with no wrapper gutter. README skill source/reader
review covers the controlled Surface, strip allocation and spacing semantics;
guide file links/whitespace checked. No new validation predicate or API/schema.
Evidence /tmp/resize-visible-gap-*: initial incomplete wrapper capture/results,
consumer-preparation.log, final-preview-types.log, final-results.json,
final-browser/ and final-zero.png. Earlier manual/AT/OS/other-browser and contrast
review limits remain open; this bounded correction is not AA certification.

Custom-cursor and resize-gap follow-up2026-11-19 (delivered for review): user approved
updating the native-only harness boundary then implementation. Extend optional
cursorAppearance partial role recipes with bounded size, palette fill/border,
borderWidth and solid/outline/two-tone style; static generated SVG only, accurate
hotspots, dual halo, native keyword fallback, forced-colour/coarse-pointer/native
preference escape, default native and no arbitrary assets/pointer overlay.
Shared renderer and nearest colour context own art; UI previews all roles using
the same output. Preserve cursors native map and existing per-design Save/Reset/
ZIP; enlarge bounded session records to8192 characters for12 complete recipes.
Add resizeBar.gap spacing step0–9 outside its24px hit strip on the controlled
logical edge; reserve it in the demo allocation and prove both orientations/RTL.
New closure/enums/non-finite/bounds/outline-width predicates remain surfaces.policy
under the existing approved frontend diagnostic exception; no Core/platform API.
Test native compatibility, complete12-role serialization, safe SVG output/themes,
all fallback paths, gap geometry/drag, saves and ZIP. Keep manual cursor artwork/
OS/accessibility and earlier needs-review findings explicit. No product defaults,
dependency changes, commit or publication.

Surfaces standard v11 governs the opt-in extension. Shared build,33 surface/
session/ZIP units, shared/public and preview types, and9 ownership fixtures pass.
Five focused Chromium cases pass: all12 custom roles render/load at natural size;
size/style/palette/border edits, live light/dark/desert paints, native per-role
reset, forced colours, coarse pointer and native-preference escape, saved reload,
320px RTL/doubled text, gap spacing/unchanged bar position, horizontal/RTL drag,
Escape/non-drag alternatives and major/minor scrollbar consumers. Both native
and generated art paths use the nearest shared colour scope. Existing presets
remain untouched. Cursor and resize screenshots reviewed; guide source/reader
review and25 relative file links pass. README skill made the recipe API, browser
limits and caller-owned split-space allocation explicit.

Evidence: /tmp/custom-cursors-gap-build.log, final-units.log, final-shared-types.log,
final-preview-types.log, final-ownership.log, final-results.json and final-browser/
under the /tmp/custom-cursors-gap- prefix. Retain the earlier ZIP assertion failure
(required metadata files are present; there are no cursor assets) and type-fixture
literal-inference failure alongside their corrected scoped preparations/results.
Three new custom-cursor scans have0 violations and5 partially obscured header/
intro contrast nodes needing review each because the native main region is
scrolled; raw results/annotations are retained. Existing native-cursor scans have
0 violations/0 incomplete across three themes. No rule exclusion or AA claim.
Manual hotspot/visibility, OS cursor preference/zoom, other browsers and AT review
remain required alongside earlier open findings. No new font/colour matrices.

Scrollbar adoption correction2026-11-19 (delivered): the inner ScrollArea and
surfaces sidebar opted into shared scrollbar classes, but the outer main page,
other catalogue settings panes and document viewport did not. Explicitly adopt
major for content and minor for settings/menu/editor allocations, including the
shared shell's known scroll containers. Add a preview-owned document bridge
that reads resolved shared major variables from the current scope and restores
prior root variables/class on unmount. Reuse saved surfaces and selected palette;
surface drafts/theme override only their page. No schema, validation predicate,
new diagnostic, hidden/native-scroll replacement or new persistence path.
Cover actual outer/inner paint, live independent major/minor shapes, document
scrolling at mobile width, theme/RTL, saved navigation and cleanup. Keep prior
native-scroll contrast review evidence open. Public build precedes scoped proof.

Known catalogue scroll owners now explicitly use the shared classes: main/lab/
viewport allocations major; settings/relationship/compact inspection panes minor.
Shared shell body/main use major and navigation/panel/bar allocations minor.
PreviewSurfacesProvider supplies the saved palette fallback; local colour and
surfaces scopes retain precedence. PreviewDocumentScrollbar copies only resolved
major variables into its own document root, restoring earlier class/inline values
on cleanup. A hidden noninteractive sample introduces no scroll engine or new
landmark. Each active authoring page and the surfaces iframe adopts it explicitly.
No arbitrary global descendant repaint or contract changes.

Build, shared/preview types,29 surface/session/ZIP units,10 shell units and9
ownership fixtures pass. Three focused browser cases pass with actual native
scrollbars visible (temporary Playwright launch override removes its headless
hide-scrollbars argument). New case checks live outer/inner shape/colour, all
root transported variables, independent minor treatment, light/dark/desert,
480px RTL document scrolling, the owning iframe and saved values across Layout,
Typography, Composer, Named colours, Controls and Showcase. Existing appearance
and native-scroll keyboard cases also pass. Native outer/inner and mobile
screenshots reviewed. A retained initial test failure exposed Chromium's root
computed pseudo-style reporting hover ink while actual resting pixels and shared
variables use the correct thumb ink; assertions now check all resolved root
variables/native dimensions and actual source paint, with visible pixel review.
Evidence /tmp/scrollbar-adoption-*, final visible-results.json. Three existing
shape scans retain0 violations/14 clipped-text contrast review nodes each; no
AA certificate. Manual/AT/other-browser and earlier review groups remain open.

Foundation interaction follow-up2026-11-19 (delivered): group navigation into
Foundations (spacing, edges, lighting, cursors, resize and native scrollbars)
then Surfaces (page background, content card, side panel). Add closed optional
cursor-role mappings, bounded resize appearance (line/pill/grip/double, length,
corners, track) and optional native-scrollbar shape (thickness/radius/inset/hover).
Shared surfaces validation/variables/classes own appearance; public ResizeBar,
native ScrollArea/panel/sidebar, actions and menu links consume it. Preserve
24px resize hit strip, drag/keyboard alternatives, native scroll and OS cursor
preferences. Custom scrollbar shaping is progressive WebKit support; standard
colour/weight fallback remains elsewhere and forced colours restore native.
No custom cursor images/hidden cursors, simulated scrollbar, asset handling or
new interaction engine. Existing surfaces Save/Reset/session/ZIP retain optional
values; omitted fields preserve old presets. New invalid-enum, unknown-field,
non-finite/bounds and too-small-thumb predicates stay surfaces.policy under the
approved frontend diagnostic exception. Update concrete CSS reference, scoped
contracts/types/session/ZIP/browser/ownership and source-backed API documentation.

Public build, shared/preview types,29 surface/session/ZIP units and9 ownership
fixtures pass. Six focused browser cases pass across the initial five successful
cases and the corrected appearance case. Menu ordering/native cursor choices,
Save/Reset/reload, real button operation, narrow320px RTL doubled-text geometry,
all resize shapes and keyboard sizing, independent native major/minor shapes,
session retention and forced-colour fallback are covered. Desktop screenshots
for cursors/grip and RTL custom scrollbars were reviewed. Cursor scans across
light/dark/desert have0 violations/0 incomplete. Custom scrollbar scans have0
violations and14 clipped-scroll-paragraph contrast nodes requiring review per
theme; these are not accessibility passes. The browser case permits only this
specific incomplete rule/content/reason, not new violations or other review
findings. Initial ambiguous-label test failure and raw clipped-text results are
retained at /tmp/surface-interactions-*, alongside final reports. Source-backed
README/link review documents native cursor art and progressive WebKit shaping.
Actual OS cursor art, non-Chromium appearance, real forced colours, screen-reader,
real zoom and manual clipped-text/usability review remain open, as do prior
reference/nonmodal review groups. No AA certificate, publication or Git commit.

Page-background follow-up2026-11-19 (delivered): shared optional pageBackground
policy and PageBackground native container; add a Page background destination to
the existing surfaces page. Solid fallback is always surface.page; gradient and
built-in dots/grid/diagonal treatments reference palette roles with bounded
strength/angle/tile size. No raw URLs, uploads, asset storage, animation, global
page repaint or product-default edits. Solid content Surfaces protect text from
decoration. Existing per-design drafts/Save/Reset/session/ZIP remain the only
settings path; missing policy retains solid rendering. Add concrete CSS reference
and exact viewport/theme/RTL inspection. Predicate inventory: wrong kind/role,
extra or missing fields, non-finite/out-of-range dimensions all use surfaces.policy
under the existing approved chat-scoped frontend diagnostic exception. Scoped
surface/session/ZIP/types/browser and ownership proof; no font/colour matrices.

Public build/shared and preview types,27 surface/session/ZIP units and9 ownership
fixtures pass on the final renderer. Five browser cases pass: new live background
editing, all three themes/unchanged content opacity, Save/Reset/reload/design
isolation, all built-in patterns, actual480px viewport,320px RTL with measured
doubled text and text-spacing overrides, plus reference coverage/navigation and
existing shared-card regressions. Three raw background axe reports each have0
violations and0 incomplete groups. Preserve the initial CSS expectation failure:
grid has two background-size entries, one for each gradient layer; the corrected
test checks both. Visual review also caught diagonal tile seams; corrected the
shared diagonal gradient and repeated scoped proof. No assertions/rules disabled.
Evidence /tmp/page-background-complete-{units,shared-types,preview-types,ownership}.log,
/tmp/page-background-complete-results.json and associated screenshots/raw reports;
earlier runs retained. README skill guided the public export/example and explicit
save/upload/adoption limits; reader/source review and13 relative links pass.
Scoped preparations pass. Normal-width screenshots reviewed; automated narrow
geometry/text checks are not human usability/AT approval. Earlier outstanding
reference/non-modal review groups, manual AT/zoom/forced colours and other-browser
review remain open. No conformance certificate, dependencies, product defaults,
automatic brochure repaint, image upload/storage, Git or deployment changes.

Mobile side-sheet width follow-up2026-11-19 (delivered): added optional
panel.mobile.widthPercent, an integer50–100 of the owning viewport for
side-overlay only. Omission preserves the existing fraction/readability floor;
desktop, top-push and fullscreen geometry remain unchanged. Public surfaces
validator/runtime own the setting; PanelSettings and the CSS reference consume
it. Save/Reset/session/ZIP retain the relationship. New malformed/out-of-range
or non-side-overlay width predicates use the existing safe surfaces.policy
diagnostic under this chat's approved frontend exception. Prove closed bounds,
legacy omission, shared rendering, session/ZIP, real iframe percentage/RTL and
modal focus/close/theme behaviour. Page-background images/gradients are advice
only, not executable scope. No publication, product defaults or Git mutation.

Shared build/public and preview types,25 surface/session/ZIP tests and9
ownership fixtures pass. Two focused browser scenarios pass across retained
runs: existing top-push/side/fullscreen/height behaviour and new mobile width.
The new proof measures50/80/89/90/95/100% in the actual480px iframe, keyboard
adjustment, RTL attachment, three theme pairs, Save/Reset, reopen/Escape/focus
return, legacy width restoration, desktop independence and reload persistence.
Three raw width-scenario axe reports each have0 violations and0 incomplete.
Initial test incorrectly closed the retained disclosure on reopen; corrected
the test to use the preserved open state, with no runtime/assertion workaround.
Evidence /tmp/mobile-width-{build,units,shared-types,preview-types,ownership}.log,
/tmp/mobile-width-browser-results.json and /tmp/mobile-width-final-results.json;
initial failure retained. Screenshot reviewed; scoped preparations and changed-
file whitespace pass. Prior reference/non-modal review groups and manual/AT,
real zoom, forced-colour and other-browser review remain open, not certified.

Requested reference follow-up2026-11-19: replace generic end-of-demo prose with
a shared reference Surface under each of the ten Spacing & Surfaces demos.
Show policy/prop path, allowed values, emitted CSS/token mapping, live draft and
actual computed specimen values, plus concrete consumption examples. Spacing
must expose the ten-step scale, unit/scaling formula, rem and actual CSS px,
logical padding/margin/gap guidance and shared-stack/divider rules. Reuse public
maps/emitters/defaults; do not invent new primitives or imply arbitrary CSS is
accepted. Exact-viewport documentation remains outside the simulated document
and samples that document, not the editor. Distinguish design, instance,
invariant and inspection values. No save/capture/API contract change or new
rejection predicate; existing diagnostic exception/boundaries remain unchanged.
Scope proof to preview types, reference/browser behaviour, live-value accuracy,
themes/RTL/narrow reflow and existing connected surface regressions.
Immediate review follow-up: simplify the busy four-column reference. Show plain
setting labels, concise current values and allowed ranges by default; disclose
raw paths/ownership, CSS expressions, browser readings and longer guidance per
setting. Collapse code examples and measurement/save notes. Keep the actual
spacing scale visible and all concrete source-backed information accessible.
No design policy or save semantics change.

Delivered reference/readability follow-up2026-11-19: one source-backed reference
Surface under every selected demo, outside the exact-viewport iframe. The shared
reference model consumes public emitters/defaults/enums and supplies allowed
values, CSS mapping, current draft, scope and examples. Sampling reads the actual
specimen document, including rem-to-CSS-pixel tokens and divider neighbour gaps.
Spacing shows all ten steps, multiplier/unit/scaling formula, logical spacing
props and shared-stack rules. The immediate readability review replaces the
wide four-column presentation with plain names/current values/allowed ranges;
per-setting technical details contain full paths, CSS, ownership and measured
results. Examples, palette-role list and measurement/save notes are collapsed.
The spacing scale remains visible. Reference reading width is bounded and the
same content reflows at320px in RTL; no design values were changed to style it.

Preview TypeScript and9 ownership fixtures pass. Five focused model/browser
scenarios pass: all ten destinations and admitted boundaries, live draft/token
changes without Save, keyboard disclosure/readable defaults, actual iframe
480x720 sampling with a20px root (step5 measures30px rather than the editor's
24px), normal-view reset, three themes, narrow RTL and connected shared-surface
regressions. Screenshots reviewed. Six raw axe reports have0 violations; three
reference-scrolled reports each retain1 contrast needs-review group affecting
5 clipped/offscreen intro/toolbar text nodes. The three normal shared-surface
reports have0 incomplete groups. No rules/regions/assertions disabled; do not
describe the reference-scrolled scans as zero issues or AA certification.
Earlier non-modal overlap and AT/actual zoom/forced colours/other-browser review
remain open. Initial strict optional-field TypeScript failure is retained and
corrected by omitting absent fields; the final type check passes. Scoped
preparations and source diff check pass. Evidence /tmp/surface-reference-*;
preview http://localhost:5189/surfaces?section=border. No package policy/API,
Save/ZIP, dependency, product-preset, unrelated matrix, Git or deployment change.

Active requested follow-up2026-11-19: add shared ResizeBar and major/minor native
ScrollArea treatments with real editable specimens. Add optional panel content/
parent/viewport height and mobile top-push/side-modal/fullscreen-modal policies.
Keep old omitted settings behaviour. Reuse region sizing, shell and native
dialog; no custom scrollbar engine, dependency or broad consumer rewrite.
Shared appearance lives in surfaces settings; runtime resize dimensions remain
caller-owned inspection state. Add palette-aware settings and explicit Save.
Safe validation uses the existing surfaces.policy error and chat-scoped frontend
diagnostic exception; no new diagnostic code/Core/platform contract is added.
Prove bounds/closure, native semantics, pointer/keyboard/RTL resizing with click
alternatives, scrolling, mobile geometry/focus/scroll cleanup, themes and saved
round-trip. Use connected surface contracts/types and focused browser scenarios,
not unrelated font/colour matrices. Prior non-modal overlap review stays open.

Delivered this follow-up2026-11-19: shared ResizeBar/ScrollArea APIs, optional
validated resize/scroll appearance, live palette-aware destinations and panel
height/mobile settings. The user explicitly approved modal side/fullscreen
mobile overlays and non-modal top-push. ResizeBar has named separator/value
semantics, pointer capture/cancel, logical RTL arrows, Home/End and Escape
rollback. The catalogue composition adds size buttons/numeric input, with local
dimensions excluded from saves. This is a reusable primitive/specimen, not an
automatic drag retrofit of every shell panel. Scroll areas retain native
scrolling/auto-thin styling, with major panel bodies and minor catalogue settings.
Optional additions round-trip through the existing saved-only ZIP contract;
omitted old fields retain their previous shape/behaviour. No preset rewrite.

Shared build/public types, preview types,22 scoped surface/session/bundle cases
and9 ownership fixtures pass. Six connected browser scenarios pass: pointer/
keyboard/RTL/cancel/non-drag resizing and saved line appearance; major/minor
native scrolling and theme role resolution/save isolation; mobile top-push
geometry, modal side-sheet/fullscreen dimensions, mode transitions, independent
height and retained content; existing exact viewport, docked and native-modal
regressions. After adding direct content-sized versus100dvh geometry and mobile
theme paint assertions, the affected mobile scenario passes again. Nine raw
axe reports across Resize/default native modal/exact viewport and all themes
have0 violations/0 incomplete groups; this does not cover every new combination
or certify AA. Earlier non-modal overlap needs-review remains unresolved and
its strict failing assertion is unchanged. Screen-reader, actual zoom/OS forced
colours/other browsers/touch and wider P1/preset issues remain open.

README skill guided the public API/reuse/ownership/compatibility guides; source
and reader review completed,113 relative links resolved before the final API
cross-reference addition. Narrow resize, scrollbar RTL and full-screen mobile
screenshots reviewed. Evidence /tmp/surface-primitives-* (including final-browser
and final-preparation). Both preparations pass; source diff checks pass. Preview
remains http://localhost:5189/surfaces with section=resize, scrollbar-major,
scrollbar-minor or panel. No dependencies, full font/colour matrices, staging,
commits, pushes or deployment. Runtime resizing remains app-owned, not saved
geometry; native scrollbar thickness/visibility remains browser/OS-owned.

Current review slice: use a real content Surface over surface.page in the panel
workspace; add squeeze/non-modal-overlay/modal-overlay choices without changing
the old serialized overlay meaning; reuse the existing exact iframe viewport
tool under Design and inspection. Extract one shared settings UI/stylesheet rather
than copying the Layout lab. Owner-document media/focus are required for actual
iframe proof. Inspection dimensions and local field state do not export. Reapply
the selected DOM scopes inside the iframe. Relevant source: shared surfaces/panel,
the Surfaces page, ViewportSettings/LayoutViewport and their Layout lab consumer.
Prove closed mode admission, shell overlay/main geometry, page/surface paints,
real viewport bounds, RTL/themes, preserved values and portable saved mode. Run
only connected surface/panel tests and the existing Layout viewport regression;
no unrelated font/colour matrices. Existing safe surfaces.policy predicate and
the recorded frontend diagnostic exception remain unchanged.

Implemented review slice, 2026-11-19: the user confirmed three separate modes.
The workspace now contains an actual shared Surface over surface.page. The new
overlay-nonmodal value uses the existing shell overlay without taking main
tracks, trapping focus or locking scrolling; existing overlay still means native
modal. Shared ViewportSettings and its stylesheet are extracted from Layout
Foundations. Exact inspection reapplies the selected DOM scopes inside the real
iframe, using that document for panel media queries, focus and scroll ownership.
Local text and drafts survive viewport switches; inspection dimensions do not
save or export. README skill guided reuse, compatibility and inspection/save
boundary documentation; 97 relative source/documentation links resolve.

Shared build/public types, preview types, 19 surface/session/bundle cases and
9 ownership cases pass. Five of six focused browser scenarios pass: existing
Layout viewport regression, docked geometry/paint/save, native modal behaviour,
saved-only ZIP/fresh import and new exact Surface viewport inspection. The latter
proves 3840x1600 and 480x720 dimensions, iframe-owned modal sizing/scroll lock,
RTL, all themes, invalid input handling and preserved text/drafts. Its three
theme scans each have 0 violations/0 incomplete groups. Screenshots reviewed.

The non-modal scenario is NOT green: its strict zero-incomplete assertion finds
one color-contrast needs-review group (three covered/clipped text nodes). Raw
reports show 0 violations but unresolved background overlap in Default, Dark and
Desert; do not describe these as zero issues or AA approval. No rule, region or
assertion was disabled. Supplemental browser evidence confirms all three reports
and Save/reload/Escape/focus/value retention. Review remains required for exposed
and scrolled panel text, the covered workspace helper, and focus visibility when
a non-modal allocation covers background controls, particularly at narrow sizes.
Close the panel to compare the uncovered content; review the panel body at both
scroll edges. Manual AT/actual zoom/forced-colours/other browsers and earlier
P1/preset issues also remain open. No production accessibility sign-off.

Evidence: /tmp/panel-viewport-{preparation,build,unit,types,preview-types,ownership}.log,
/tmp/panel-viewport-browser and /tmp/panel-viewport-overlap-review. The strict
browser failure is retained, along with diagnostic overlap geometry/screenshot;
the two supplemental script setup failures were corrected, not counted as proof.
Live review: http://localhost:5189/surfaces?section=panel. No dependencies, unrelated
font/colour matrices, product-default rewrite, stage/commit/push or deployment.

Current approved slice: shared SidePanel/SidePanelLayout with optional panel
settings in surfaces, existing shell renderer/resolver for docking, native modal
dialog for overlays and real Side panel properties editing. Validate before
rendering, preserve old settings and use saved-only session/ZIP capture. Initial
consumer is this section's properties panel, not a wholesale catalogue migration.
Use scoped surface/shell/portable settings tests, panel interaction browser
proof and existing ownership checks; no unchanged font matrices or deployment.
Applicable AA criteria include1.3.1,1.4.3/10/11/12,2.1.1/2,2.4.3/7/11,2.5.8 and4.1.2.
Manual AT/zoom/forced-colour/other-browser acceptance remains open until reviewed.

Review follow-up: replace the floating-card panel with an attached region, not
another variant. Shared source owns square/no-shadow geometry, a single frame
and joining edge, zero exterior inset, allocation filling and unchanged shell
stacking/RTL. The catalogue workspace uses Box rather than a second floating
card. Retire panel elevation from authoring/normalized settings; read/strip only
the concrete legacy panel.shadow field for existing session/ZIP compatibility.
No unrelated card, radius, shadow or Controls-page rewrite. Prove joined geometry
including a definite-height parent and narrow stacking, migration, saved-only ZIP
and the already scoped native-modal/theme checks. Existing diagnostic exception
applies to the same surfaces.policy predicate; no Core/platform change.

- [ ] Left navigation groups: foundations; surfaces; composition/behaviour.
- [x] Foundations: spacing, border, radius, scaling, divider, existing shared shadows.
- [ ] Surfaces: content card, hover card, side panel, menu dropdown, modal, primary/minor scroll areas.
- [ ] Navigation: top, bottom, secondary, vertical toolbar and minimized toolbar.
- [ ] Card columns: drag/reorder plus keyboard and click/tap alternatives.
- [x] Optional noninteractive box outlines in the first card/Grid specimen; future surfaces reuse this inspection choice.
- [ ] Catalogue menu consumes shared navigation; selected colour/type/spacing/radius/shadow propagate across catalogue pages.
- [x] Migrate shadow editor, preserving policy/session/ZIP; remove standalone Shadows page after reference inventory.
- [ ] Establish overlay/focus/dismissal contracts before claiming interactive surfaces complete.

First slice implemented2026-11-18 (review/AT acceptance remains separate):

- [x] Six working left-menu destinations, no placeholders for unfinished families.
- [x] Shared Surface card/menu appearances and native Divider, with closed portable settings.
- [x] One live-editable card and migrated Controls card, preserving its named-section semantics.
- [x] Explicit independent Save/Reset for spacing, surfaces and lighting; failed saves preserve baselines.
- [x] Saved-only ZIP export/import, design isolation and navigation/refresh persistence.
- [x] Three-theme paint/axe, RTL, keyboard, text-growth/reflow and affected consumer proof.
- [x] Active catalogue spacing-role adoption and explicit overrides across shared surface families.
- [x] Prepare catalogue accessibility reviewer handoff, without claiming manual acceptance.
- [ ] Remaining surface/navigation families and actual manual/AT acceptance.

### P3 — Controls, in connected families

Ownership repair2026-11-20: preserve approved textarea resizing while replacing
ancestor discovery/mutation with explicitly registered control/frame/body/box/
allocation refs. FieldSizing pattern owns fitting; TextArea retains native
editing and auto-grow. GridItem/FieldBox gain additive native div refs; saved
policy/ZIP schemas and presets unchanged. Existing field diagnostics/frontend
exception apply; no new rejection predicate. Extend layout ownership standard
and owning workflow, and reuse selector-owned design-ownership AST guard with
negative/positive fixtures (no check-selector duplication). The guard is bounded
to direct/local aliases and common style/class mutators, not arbitrary indirect
JavaScript. Verify existing resizing, standalone composition without catalogue
CSS, smooth intermediate frames, public ref types and ownership enforcement.
The previously reported colour/root-closure test failure is separate work and
must not be hidden or weakened by this change.

Delivered: shared build, strict public types (including div-ref positive/negative
cases), existing ownership scan and12guard fixtures pass. Scoped preparation,
four harness metadata headers and whitespace checks pass. Independent Chromium
consumer loaded only shared styles: standalone and boxed textareas each resized
through10intermediate4px steps, retained dimensions while typing and after resize
off/on, and left the unrelated outer section unchanged. Explicit FieldBox ref
matched its rendered node; fitted box chrome remained34px;0page errors. Catalogue
resize enabling retained794x110px. Initial disposable fixture failures were Vite
CJS/refresh setup errors; corrected fixture passed, not product failures hidden
by changed assertions. Evidence /tmp/field-ownership-{build,types,guard,guard-fixtures,
preparation,harness-headers}.log and /tmp/field-ownership-independent.png. No broad
suite rerun or fresh accessibility/cross-browser certification. Other audit
findings, especially the prior colour/root-closure failure, remain open.

Smooth native resizing2026-11-20: the native width observer only fits surrounding
surfaces; it must not recalculate auto-grow height during a corner drag. Text
entry, font loading and actual allocation/viewport changes retain auto-grow.
Use untransformed layout widths, not visual transformed bounds, for constraints
and wrapper fitting. Existing schema/diagnostic exception applies. Check
intermediate drag frames with auto-grow enabled and inset/boxed appearance;
endpoint-only evidence is insufficient for this reported interaction.
Delivered: shared build and narrow Chromium walkthrough,48intermediate frames
with inset/double-edge/boxed appearance across both drag directions and auto-
grow on/off. Every4px pointer step produced4px geometry change; fitted box
remained in sync,0page errors. Added fixture, no broad suite run. Source
whitespace check passed; manual/cross-browser acceptance remains open.

Textarea resize correction2026-11-20: replace wrapper/child percentage feedback
with a stable grid-allocation measurement. Native corner dimensions own the
field, inset frame and boxed outline; max width is a bound, not a requested
size. Resize-mode changes do not reset width/height or trigger auto-grow.
Existing field policy and diagnostic exception apply; no schema/preset change.
Extend the narrow drag fixture and inspect the actual toggle/drag/max-width
sequence, with boxed/inset labels; no broad suite rerun.
Delivered: live toggle preserves750.09x110px; native drag658x183px survives
typing and off/on. Raising max100→150ch retains590px textarea, with fitted
600px frame /634px padded field box. Narrow viewport stays bounded;0page errors.
Shared build passed; reviewed /tmp/forms-resize-preserve-box.png. Existing
browser fixture extended, not run as a broad suite. Manual AT acceptance open.

Follow-up2026-11-20: replace the sticky search input with an attached dropdown
header surface and a separate native options scroller. Optional closed
dropdown.searchHeader role/steps follows popup paint when omitted; shared
divider/spacing tokens and theme-resolved text/focus protection apply. Expose
the approved palette editor only when search is enabled. Supersedes the old
sticky-search scroll-padding and inset-frame paint exceptions.
User clarified text-box resizing means a textarea corner grip, not padding.
Expose optional textarea.resize none/vertical/horizontal/both using the native
grip within configured limits/allocation; auto-grow recalculates on typing.
Preserve live draft/explicit Save, existing fields.policy diagnostic ownership
and chat-scoped frontend diagnostic exception. No new backend predicates.
Shared build and three focused contract cases plus live visual/drag inspection
only; broad suites and manual accessibility certification remain out of scope.
Delivered: attached header stays fixed during option scroll; filtered keyboard
commit works. Native corner drag and typing preserve plain/inset dimensions;
mode survives Save/reload. Header text ratios18.88/14.96/17.86:1 across default,
dark/desert; RTL inherits. Build and3contracts passed,0skip/fail; no full suites.
Evidence /tmp/forms-header-resize-* and screenshots recorded in session log.

Text box sizing editor2026-11-20: expose the existing validated fields.sizes
minHeight (2–6rem), paddingBlock (0–2rem), and paddingInline (0.5–2rem)
under a separate Global form settings entry. No shared schema/runtime/default,
diagnostic predicate or generated output change: this is inspection chrome
consuming current fields.policy validation/CSS. Respect effective compact vs
comfortable fallbacks, preserve unrelated size overrides on reset and retain
live draft/explicit Save/session/ZIP. Minimum height is not clipping/fixed height;
grid width and multiline textarea dimensions keep their existing owners.
Use focused live sizing/save/reset inspection, not the broad suites, following
the user's verification preference. Extend the existing browser fixture owner.
Delivered: Text box size appears as its own menu entry/deep link, with three
sliders and a reset that preserves unrelated text sizes. Narrow live Chromium
inspection:6rem produces96px actual/minimum text-input height,0.5rem block
padding produces8px,1.5rem inline padding produces24px. Explicit Save/reload
retains settings; SimpleSelect trigger inherits96px. Reset returns44px while
the independent17.5px entered font remains unchanged.0page errors; reviewed
/tmp/forms-text-box-size.png. Extended the existing browser fixture, not run
as a suite. No shared rebuild/full suites needed for this chrome-only exposure;
manual accessibility acceptance remains outstanding.

Text Area / Simple Select slice2026-11-20: extend shared fields/v1 with optional
closed textarea and dropdown configurations, preserving existing native Select
and TextArea callers. Textarea axes each have one unit and ordered finite
minimum/initial/maximum: height in lines or dynamic viewport percent, width in
characters or dynamic viewport percent; clamp to allocation and optionally grow
with entry up to the maximum. Dropdown consumes global field appearance and
shared menu spacing/radius/shadow, with role/tone surface and option colours,
chevron/triangle, fixed/rotating arrow, optional search, bounded popup heights,
separators and bounded state motion. Disabled choices never commit. Native form
submission/reset/required, APG keyboard navigation, cancel/return focus, RTL,
top-layer placement and reduced motion are component responsibilities. Existing
fields.policy/fields.props diagnostic exception covers closed shape, enum,
finite/range/order, option uniqueness and selection predicates; no new codes.
Preview adds two element entries and live draft/explicit Save/Reset using the
existing provider/session/ZIP. No new dependency, preset or global typography
change. Keep verification to shared compile, focused contract cases and live
component interaction/geometry; no broad suite rerun or manual-AA claim.

Live review follow-ups: TextArea width gains integer grid spans1–24, default24
and100% fill inside its FieldBox. FieldBox kind=textarea consumes the saved
preferred span, ahead of global form width; explicit instance span still wins,
and existing narrow-container stacking remains. Character/vw modes retain their
own limits inside globally allocated boxes; no silent rewrite of saved choices.
Custom SimpleSelect supplies active/filled state to the shared FieldFrame so
replacement/floating/disappearing captions use the same animation and single-row
layout as text fields. Native Select remains unchanged. Exclude popup controls
from inset-frame transparent/bottom-border resets; search keeps its opaque themed
surface and own boundary, including during option scrolling.

Delivered proof: shared build passes; the preview source type-check passed
before the three live-review follow-ups. Three updated focused field-contract
cases pass after scoped preparation,0fail/skip. No broad suite rerun. Live
Chromium inspection confirms textarea growth/shrink/max scrolling, character
and viewport sizing, saved-only reload and selection/search/cancel/disabled
behaviour. Dark RTL480px popup stays within viewport; six option text ratios
10.15–16.51:1,0page errors. Final three-defect check with global maxSpan12:
textarea grid24 fills100% and grid12 fills48.99%; saved24 reloads. Replacement
select labels yield on activation without a new row (55px shell/45px entry);
Floating lifts into the border and persists while filled after blur. Search is
opaque white with its solid boundary under inset framing and scrolling.
Keyboard-scroll padding keeps the highlighted option below sticky search.
Very small popup maxima retain a usable option/search-row floor, capped by
available viewport space. Source/reader README review covers the new APIs and
explicit legacy native Select boundary; the README skill informed that guide.
Evidence: /tmp/forms-three-fixes-build.log, /tmp/forms-three-fixes-contract.log,
/tmp/forms-three-fixes-preparation.log, /tmp/forms-elements-preview-types-final.log,
/tmp/forms-three-fixes-final.png, /tmp/forms-select-mobile-final.png and
/tmp/forms-select-dark-rtl-mobile.png. Browser assertions were narrow live
inspection scripts, not a full Playwright/axe suite; new browser/type fixtures
are authored but not run as a separate suite. Manual AT/OS/zoom/other-browser
acceptance remains open. No Git, deployment, dependency or preset mutation.

Catalogue naming2026-11-20: the user-facing page is Forms at /forms, with
Spacing & Surfaces immediately before it in shared navigation. Retain /controls
and /fields as working aliases for existing bookmarks/fixtures; persisted field
policies and shell IDs remain unchanged. Both left menus share grouped menu-link
styling and real Heading level4 components consuming heading-4 tokens. Remove
the Surfaces menu's hard-coded heading size, uppercase and tracking overrides.
Forms section links support direct URLs and keep action buttons for actual
actions such as Edit/Save/Close. Narrow live typography/navigation inspection
only; no test-suite rerun.

Label follow-up2026-11-20: typing/caret keys must not enable click-focus rings;
Tab retains keyboard-navigation indication. Add shared optional disappearingLabel,
floatingLabelDuration (finite0–500ms) and floatingLabelScale (finite0.75–1),
with controls disclosed by Floating under in-field label placements. Disappear
visually hides focused/filled labels without removing native accessible names.
Preserve space, restore empty blurred labels, honour reduced motion and explicit
Save/Reset/session/ZIP. These are shared field settings, not specimen-only CSS.
Subsequent user review requires actual positional animation, not a grid-row
switch. Keep the real label mounted, reserve wrapping space with an aria-hidden
sizing copy sharing the entry row. Only floatingLabel=true enables movement,
from the in-field position to the top border, never an internal header row.
Without Floating, replacement labels hide immediately on focus or when filled.
An empty blur restores the label immediately, without downward animation.
Exclude these captions from generic hover translation. Preserve final placement with
reduced motion. User explicitly requested no further automated test runs for
this adjustment; rebuild the shared package only to update the running preview.
Evidence before this final positional revision: shared build/public types,
42 field/action/archive cases and10 ownership fixtures pass. The separate
typing-focus case passes. /tmp/controls-label-browser-results.json retains
2passing focused cases and2 broader timeout failures (exact viewport and cold
Showcase route),0skip/flaky; those failures are not baselined as passes.
Responsive480/320px assertions precede the Showcase timeout. The final mounted-
label/spacer animation change is build-only at the user's explicit request;
do not extend earlier browser evidence to claim this motion was verified.
Manual accessibility acceptance remains open.

Review amendment2026-11-20: separate Width and boxes, Borders, Label behaviour,
Text sizes and State colours into shared-form menu entries. Text Field edits
application text only; state/sample selection remains inspection. Active means
focus engaged in an editable field, not the pressed pseudo-class. Keep focus
indication separate and retain explicit Save/Reset. Add optional insetEdge plus
bounded insetGap/insetWidth sizes and independent placeholder size; reuse label/
helper sizes. Add an in-field replacement label that yields to the placeholder
on focus; preserve its native accessible name while visually hidden. Optional
Floating moves it into the border instead. Shared validation/CSS/frame/native APIs own these behaviours, not
the page. Existing fields.policy/props predicates and chat-scoped diagnostic
exception apply. Prove closed bounds, persistence, focused/blurred/filled states,
double-edge geometry, themes, RTL/reflow and raw accessibility findings. Keep
button presets and unrelated families unchanged. This supersedes pressed-only
active semantics and the combined Text Field appearance editor.
Remove the unreferenced FieldElementPanel, its obsolete CSS and named palette
exception rather than extending the retired editor's exhaustive size map.
Keep a temporary recovery copy under /tmp for this removal.
Responsive range allocation must include actual CSS column gaps in both the
column budget and minimum readable span; nominal track fractions alone may
produce fields narrower than the existing12rem safety budget. Recalculate when
the field gap or viewport changes. Preserve the real minimum-width assertion.

Controls extension, 2026-11-20: add the existing exact viewport tool under
Design and inspection. Extend the optional field layout with min/max track
spans, maximum columns and saved boxing; retain legacy span/gap behaviour.
Shared field appearance owns border style/placement, logical label placement,
floating labels and per-state palette-role/step settings. Reuse the existing
contrast resolver after theme resolution; saved requests remain unchanged.
Current TextInput demonstrates leading/trailing decorative icons and all six
states (rest, hover, focus, active, disabled, invalid). Shared FieldFrame/CSS and
field policy serve all existing form controls; do not rebuild other families.
Placeholder/helper/error wording remains app-owned specimen content. Explicit
Save/Reset and saved-only ZIP remain. Validate ranges/relationships and malformed
state/role/step/chrome values under fields.policy/fields.props and the already
approved frontend diagnostic exception; no new runtime diagnostic or dependency.
Proof: legacy contracts, actual width limits/column ceiling, viewport/RTL/reflow,
labels/icons/native states, three-theme contrast and save/ZIP consumption.

First connected slice2026-11-20: implement shared FieldGrid/FieldBox over the
existing24-track Grid, with optional portable fields.layout {span,gap}. Omission
keeps full-width fields and contentGap; spans1–24 activate above the shared
xs container threshold and a12rem nominal budget per field (24/span ×12rem),
with narrower allocations full-width. This is a composition safety budget, not
a second global breakpoint map or a fixed field height. Instance spans
override the design default. Grid stretches sibling boxes, not fixed text/error
heights. Box outlines/sample count/theme/direction and specimen content/state
are inspection-only. Reuse native TextInput, shared Button/IconButton and existing
field/action/settings providers; no revived fifty-template selector or new
control families. Right properties edit shared layout and specimen content,
with live draft/explicit field Save/Reset and saved-only ZIP/session isolation.
Do not add unprotected colour editors in this slice. Existing fields.policy,
fields.props and layout.span/layout.primitives checks stay under the recorded
chat-local frontend diagnostic exception. Verify their actual consumers, closed
bounds, portable layout, responsive container geometry, themes, RTL, keyboard,
helper/error semantics, reflow and raw scanner outcomes. Human review remains
pending under the existing reviewer handoff; preserve the approved button preset.
First-slice implementation and final narrow-screen regression complete.

- [x] Shared field box: responsive default track span with explicit overrides; form column controls and optional outlines.
- [ ] Actions/loading: button, spinner, page-load feedback.
- [ ] Text/numbers: number, text, tags input, search, textarea.
- [ ] Selection: radio/group/cards, checkbox/cards, switch/cards, single/multiple select.
- [ ] Dates: single date/date-time and date/date-time ranges.
- [ ] Feedback/content: tooltip, rating, thumbnail, status, callout/toast.
- [ ] Operations: reorder, drag/drop, upload/download.
- [ ] Per-family applicable states: labels, placeholder, helper, errors, overflow and accessible full-content disclosure.
- [ ] Template/Global/Specific editing with swatches, live draft, explicit Save/Reset and true shared inheritance.

Use Grid for exact track spans and Flex inside suitable layouts. Adjacent field
boxes may stretch equally; controls and messages retain natural content growth.
Not every utility needs an invented invalid state: distinguish field validation,
action/upload failure and loading/status announcements. Never truncate essential
instructions/errors. Tooltips escape ordinary clipping but remain scoped to the
active overlay, rather than an unbounded z-index above every modal.

### P4 — consumer acceptance

- [ ] Brochure proves selected typography/colour/layout/surfaces/controls together.
- [ ] ZIP round trips retain named settings, reset and per-design isolation.
- [ ] Record actual manual/AT/browser coverage; unresolved failures prevent an AA conformance claim.

## Execution and proof ledger

Controls shared-settings extension delivered, 2026-11-20: the Controls menu now
includes the same real iframe viewport tool as Layout/Surfaces. Optional
fields.layout minSpan/maxSpan/maxColumns/boxed extend legacy span/gap without
rewriting old presets. Shared FieldGrid/FieldBox own responsive measured spans
and the column ceiling; too-small maximum widths fall back to a full row rather
than squashing content. FieldAppearance adds shared border/label choices and
per-state colourSteps; active is distinct from rest and focus. Shared frame/CSS
and text/textarea/select/choice renderers consume the same policy. Choice labels
retain their native structure. TextInput's decorative logical icon slot and an
expandable six-state gallery exercise current controls without restoring retired
templates/families. Placeholder/helper/error wording and instance samples remain
inspection/app content, not global design copy. Explicit Save/Reset, saved-only
ZIP and existing providers remain the only persistence path; buttons stay separate.

The approved palette dropdown/step editor is reused; its unchanged CSS moved
beside the shared picker so direct Controls loading does not depend on visiting
Surfaces first. Pure resolveFieldColours uses theme-resolved roles and actual
opaque Surface context: text/placeholders/messages4.5:1, required boundaries3:1,
focus3:1 across both receiver and control paint. Saved requests are preserved;
legacy colourless fallback remains. Checked fills keep their hover/focus meaning.
The existing frontend diagnostic exception covers closed fields.policy/props
and inherited colour failures; no new diagnostic, dependency or preset rewrite.

Final builds and both strict types pass; 40 field/action/bundle contracts,
9 generated-layout/session cases and10 ownership cases pass. Browser8/8 pass
in124.0s, zero skipped/flaky. Proof covers actual equal widths/row ceilings in
LTR and RTL, a colour selection plus governed darker step, six state samples in
three themes, native disabled/error semantics, real480/3840 viewport dimensions,
saved-only session/ZIP, legacy fixed-span behaviour and320px/200% reflow.
Normal and exact-viewport new scans each have0 violations/0 incomplete groups.
The retained enlarged/reflow scan has0 violations and2 incomplete groups: the
partially obscured h1 background and the named decorative close icon. Human AT,
actual zoom/OS/other-engine and unknown/composited-background review remain open;
this is not an AA certificate or completion of the other P3 families.

Retain the initial strict-fixture TS2352 failure and initial browser8/8 pass:
visual review still found first-row items losing their spans when grid-column-start
overrode the span shorthand. Fixed the generated explicit end span and added
actual equal-width/minimum-width assertions; corrected RTL capture reviewed.
Evidence /tmp/controls-global-* includes the initial narrow-item screenshot and
raw reports. README skill guided the shared/instance/inspection walkthrough;
19 links resolve and its policy example is covered by the shared contract test.
Live5189 was stopped at handoff inspection; restarted it separately from the
isolated test server. Actual Chromium smoke on5189 opens the new Global editor
without page errors; /tmp/controls-global-live-preview-final.log. No Git,
deployment or button-preset change.

Controls first connected slice, 2026-11-20: shared FieldGrid/FieldBox and optional
fields.layout now connect the Controls draft/Save/Reset editor, session/ZIP and
the existing Showcase ProjectForm. Controls uses shared native TextInput and
saved Button/IconButton, typography and colour providers. Sample count, state,
content, outlines and inspection direction/theme remain outside saved settings.
No new control families, fifty-template editor, appearance editor, dependencies,
approved preset changes, Git operations or deployment work.

Shared/preview builds and strict types pass; 35 shared contracts, 9 layout,
58 surface/bundle/session and 10 ownership checks pass (112 total). Connected
browser suite passed 7/7 with no skipped/flaky tests. Initial failures exposed
an inherited nested-main landmark, a mobile settings drawer blocking a real
form action, and scrollport geometry measured including the native scrollbar;
fixed semantics, normal drawer interaction and client-allocation measurement,
without forced clicks, scanner exclusions or weakened fraction tolerances.
Desktop/RTL/480px, saved-only ZIP/fresh import, theme text/placeholder contrast,
native states, values, errors and keyboard behaviour are covered. Screenshot
review then found enlarged mobile chrome squeezing the workspace: narrow canvas
height now grows naturally and removes duplicate outer inset while preserving
card padding. The final regression additionally requires the whole focused
input to remain visible at 320px/200% text, with at least 120px usable width.

Final prepared mobile regression passes 7/7 (117.6s), zero skipped/flaky; the
full focused-input visibility and usable-width assertions pass. Raw scanner
report has zero violations and two incomplete groups: the named close icon with
decorative ×, and heading contrast whose background cannot be determined because
it is partially obscured in the sampled scrolled state. Preserve both raw
findings for human review, not AA certification. Real AT, browser zoom, OS forced colours, other engines,
arbitrary custom field-colour combinations and prior approved preset contrast
issues remain open under the accessibility reviewer handoff. README skill
guided the public API/ownership example; its rendered example and 19 relative
file links pass. Evidence: /tmp/controls-foundation-*; live review:
http://localhost:5189/controls. Final evidence includes
/tmp/controls-foundation-mobile-final-browser-results.json. The remaining P3
families above are not complete.

Delivered attached replacement, 2026-11-19: the existing shared panel is now a
square, zero-gap, no-elevation layout region. SidePanelLayout supplies one frame
and one joining edge, reusing the shell's live stacking marker rather than
copying breakpoints. A definite allocation fills at top/bottom with independent
body scrolling; the joining edge moves with start/end, RTL and narrow stacking.
The real workspace now uses shared Box, not another floating card. Modal sizing,
native focus/Escape/scroll ownership, width choices and explicit Save/Reset are
retained. Remove panel elevation from the public policy and editor. Previously
valid saved panel.shadow values validate and normalize away at the boundary;
new session saves and ZIP exports omit them. Existing card radius/elevation and
other editors are unchanged. This supersedes the earlier floating appearance,
not its retained interaction/history evidence below.

Shared build, public types, preview types, 19 surface/bundle/session cases,
9 ownership fixtures and all 3 connected panel browser scenarios pass. Actual
geometry proves square/no-shadow/no-margin, a single seam without a gap, matching
workspace/frame top and bottom, a 32rem allocation with scrolling, start/end/RTL
fractions and flush narrow stacking. Existing saved-only ZIP/fresh import and
native modal cases pass; default/dark/desert each scan with 0 violations and
0 incomplete groups. Desktop and narrow screenshots reviewed. Preparation and
scoped diff checks pass; no unrelated suites run. README skill guided the reuse
example, definite-parent ownership and retirement notes; 95 relative file links
resolve. Evidence /tmp/attached-panel-*; live review remains
http://localhost:5189/surfaces?section=panel. Manual AT, actual zoom, forced
colours, other browsers and prior P1/preset issues remain open, not AA approval.
No dependency, product-default, Git or deployment mutation.

Delivered side-panel slice, 2026-11-19: optional validated panel policy and shared
SidePanel/SidePanelLayout reuse the existing shell renderer/resolver for docked
geometry, ordering and readable stacking. Native modal overlays use the same
width choices against the viewport and become full width on narrow screens.
The Side panel section's actual properties editor is the first consumer; other
editors are not silently migrated. Live drafts, explicit Save/Reset and saved-only
ZIP import/export work; titles, content and open state remain application-owned.
Panel tone, spacing, border/radius and elevation consume shared foundations.

Shared build, public types and preview types pass. The surface check has 19
passing cases, shell contracts 9, ownership 9 and package boundaries 6. Three
connected panel scenarios and the existing shared-card/menu editor case pass on
5189. After the final close-icon change, the two panel contracts and affected
modal scenario pass again. Modal scans in default/dark/desert each have zero
violations and zero incomplete groups. Real keyboard opening, native inertness,
nested-dialog Escape, focus return, exact document overflow restoration, RTL,
fractional docked widths, narrow stacking, 320px/200% text growth, scrolling and
saved-only ZIP portability are covered. Docked and modal screenshots reviewed.
Native keyboard navigation may visit browser chrome, never inert page controls;
this is documented with the HTML focus rules, not replaced by a parallel trap.

Retain initial evidence: an exact-file preparation error, the output/status
selector ambiguity, an incorrect one-keystroke assumption about native browser
chrome, and the close multiplication character's label-review result. Use the
shared IconButton with a decorative vector and explicit accessible name; the
final scan checks both violations and incomplete groups rather than suppressing
the rule. Receipts are /tmp/side-panel-*, including browser-final and modal-close
folders. Scoped preparation passes. README skill guided API and app/design
ownership documentation; 107 relative links resolve. Preview remains available
at http://localhost:5189/surfaces?section=panel (server session 88931).
Manual screen-reader, actual zoom, forced colours and other-browser acceptance,
the earlier P1 work and known preset contrast issue remain open. This is not AA
certification or completion of all P2 surfaces. No dependencies, product preset
rewrites, Git mutations or deployment actions.

Active phase: P2 first slice; P1 manual acceptance remains open. No complete
controls/surfaces rollout claimed. Approved first slice: shared surfaces policy,
Surface/Divider, palette/typography-aware authoring page with left navigation,
spacing/border/radius/divider/lighting editors, one editable content card, explicit
independent Save/Reset, session and ZIP integration. Reuse spacing and lighting
contracts and keys; replace standalone Shadows UI with the consolidated editor.
Review follow-up2026-11-19: extend the same policy with subtle/strong dividers,
optional instance labels and inset/raised depth through existing lighting.
Each divider weight can follow a darker shade of its actual surface, instead
of a fixed palette role, with a visible swatch and portable saved relationship.
Second review follow-up: surface/container/menu divider classes, independently
saved before/after spacing per class, direct-container edge-to-edge reach and a
compact menu example. Rework bevel as crisp edges (remove the old thick groove),
and raise with tighter geometry plus bounded depth strength using shared tint.
Labels stay surface-only; old saved shapes retain defaults. Scope proof to
spacing/RTL/edge geometry, saved settings and the affected theme/label/depth case.
Delivered: shared build/public types and preview types pass,17 scoped units and
ownership plus9 negative fixtures pass. Two connected divider browser cases pass
on5189: exact independent gaps (including zero), full container reach in LTR/RTL,
compact menu spacing, label eligibility, depth strength, Save/reload and no narrow
overflow. ZIP round-trip covers new spacing/depth. Three theme axe reports have
0 violations/0 incomplete groups; manual/AT acceptance remains open. Revised
raised/menu and container/bevel screenshots reviewed. README skill guided the
class/spacing/edge-reach examples and limitations;96 relative links resolve.
Evidence /tmp/divider-classes-*. No new dependencies, product preset changes,
unrelated suites or Git actions. Preview remains on5189, session7851.
Opt-in nested radii derive an explicitly marked outer surface from its inner
radius plus padding/border; show the pair in the Radius editor. Preserve old
saved surface shapes and the existing session/ZIP path. Set this page's header,
sidebar and shared menu to surface.raised. Focused proof covers geometry,
variants, persistence and affected theme/direction/reflow; no unrelated suites.
Delivered review follow-up2026-11-19: shared policy, renderer and editor support
those choices. Old surface shapes still validate; ZIP preserves nestedRadius,
strong line, depth and source-relative shade. Labels stay per-instance content.
Shared build, preview types,16 scoped units, ownership plus9 negative fixtures
and3 connected browser cases pass on the actual5189 server. The affected divider
case passes again after the final swatch-caption CSS correction. Three final
theme axe reports have0 violations/0 incomplete results, not an AA certificate.
Nested geometry, spacing/border changes, zero-radius case, Reset/Save/reload/ZIP,
RTL/narrow wrapping, raised navigation paint and actual surface-derived line
colour are covered. Screenshots/source-backed README and96 relative links
reviewed. Initial browser failures were a range-fill spelling and insufficient
case budget, not relaxed geometry/contrast assertions; retained reports remain
in /tmp/surface-details-browser. Final evidence is /tmp/surface-details-shade-*
and /tmp/surface-details-final-browser*. Manual AT/actual zoom/forced colours and
other-browser acceptance remain pending. No unrelated matrices, installs, source
preset rewrite, commit or push.
Safe predicates: bounded closed surface shape/roles/steps and validated session
load/save, using LayoutInputError surfaces.policy. Existing frontend diagnostic
exception applies. No backend, new dependencies or product-default rewrite.
Follow-up requested during review: remove fixed specimen counts for Box/Flex/Grid,
show complete rows through24 columns, add a decorative24-track guide, and inspect
real viewport sizes480×720 through3840×1600 with independent physical gutters.
These are app inspection settings, not new exported design contracts. Box uses
explicit grid display; Flex composes equal-width rows using shared flex props.
An app-owned constant-document iframe retains React design contexts and copies
only stylesheets/styles, never scripts or user markup. Its actual viewport runs
the shared CSS media queries; visual fit scaling never changes breakpoint width.
Predicate inventory: bounded layout policy, responsive props, closed primitive
options and saved settings admission. Shared LayoutInputError fixed codes own
safe failures; no arbitrary rejected values logged. Existing chat-scoped frontend
diagnostic exception applies; no Core/platform diagnostics changed.
Build shared public JS/declarations before consumer proof, freeze inputs, run
scoped chat preparation once per verification stage, then focused checks serially
on WSL. No unchanged font/colour assessment matrices, dependency upgrades, Git
commit, publication or deployment are part of this execution.

2026-11-18 P0/P1 implementation evidence: shared package build/public types pass;
seven layout/session, nine bundle/runtime and six package-boundary tests pass;
ownership guard and nine negative fixtures pass. Source-backed README/link
review and preview source-only TypeScript pass. The full preview test-project
typecheck was blocked at this stage by seventeen existing possibly-undefined
geometry variables in paused Controls tests143–160. P2 resolves these below;
no exclusions were added.

Review exposed fixed header ink overriding Dark roles; narrowed the legacy span
selector and mapped navigation to the actual link role. Final ordinary three-theme
paint/axe proof has zero violations/incomplete results per theme. Receipts:
`/tmp/layout-primitives-colour-final.log`, `/tmp/layout-primitives-colour-final/`.

Column/viewport follow-up: three focused geometry/RTL/reflow, Save/ZIP and
column-count cases pass in `/tmp/layout-viewport-browser.log`. That run was
interrupted at a numeric-label locator; explicit concise names now retain range
descriptions. The remaining two cases pass in
`/tmp/layout-viewport-browser-final.log`: actual480×720/3840×1600 viewports,
1023/1024px breakpoint, independent32/64px gutters, RTL, fit scaling, keyboard,
and three themes. No source changes after final scoped preparation.
The framed Dark scan has zero violations but one incomplete color-contrast rule
covering eleven scrolled/clipped sidebar labels/short outputs. Preserve raw
`viewport-axe.json`; this is needs-review, not zero issues or an AA certificate.
Other three theme scans have zero violations/incomplete results. Manual/AT,
actual zoom, forced colours and other-browser acceptance remain pending; P1's
acceptance checkbox stays open. The existing user-approved button contrast issue
is not changed or waived. No Surfaces/expanded Controls rollout is claimed.

Parallel user-requested named-colour follow-up: HEX copy buttons now sit inside
swatches and select the higher WCAG black/white contrast ratio using the shared
colour API. Eight focused browser cases pass; seven retained axe reports have
zero violations/incomplete results. Boundary greys, hover, keyboard focus,
clipboard, filters and narrow reflow were exercised. Receipts:
`/tmp/named-colour-contrast-browser.log`, `/tmp/named-colour-contrast-browser/`.

2026-11-18 P2 first-slice handoff: shared surfaces.ts owns bounded radius,
border/divider roles and card step/tone/elevation. Surface/Divider consume the same
policy in authoring and runtime, with inherited/local/imported/default scopes.
Existing spacing and lighting contracts remain independent. Optional surfaces
round-trip through archive validation, including a non-catalogue runtime consumer.
The consolidated /surfaces page consumes saved typography/colours and offers
explicit subset Save/Reset, a shared native-navigation appearance and one live
card. Controls consumes Surface as a section; other legacy page cards remain
explicit later migrations. Native section semantics were preserved, and the
composition layer resets child type margins so gap is not double-counted.

Standalone ShadowsPage.tsx/shadows.css were retired after moving lighting controls
to ShadowSettings and the new page; /shadows redirects to /surfaces?section=shadow.
Existing session keys and public shadow engine/classes remain. Lighting now saves
explicitly; storage failure preserves the previous baseline. settings="local"
on ShadowScope prevents an imported baseline from masking explicit preview
policies. Two obsolete lighting tests depending on the retired Controls editor
were replaced with migrated lighting/session/blend cases; broader action-state
interaction acceptance belongs to P3, not an implied pass here.

Shared build, full shared/public types and full preview types pass. The17 prior
Controls type errors were resolved by validating boxes before fixed-tuple access,
not by excluding tests. Fifteen focused contract/session/lighting/bundle tests,
ownership guard plus nine negative fixtures and six package-boundary tests pass.
Six unique new surface/lighting browser cases pass across retained receipts;
final affected card/theme cases pass after native-semantic and spacing-layer
corrections, all four Controls cases pass, and two layout geometry/theme cases
pass. Three final surface axe reports: zero violations and zero incomplete groups.
Screenshots reviewed, including actual palette swatches and narrow RTL/text growth.
Manual/AT, real browser zoom/forced colours and other browsers remain unverified;
P1's earlier clipped-sidebar review and the user-preserved button contrast issue
remain open. This is not an AA conformance claim or full P2/P3 delivery.

Receipts: /tmp/surfaces-contract-complete.log, /tmp/surfaces-ownership-complete.log,
/tmp/surfaces-boundaries-complete.log, /tmp/surfaces-shared-build-complete.log,
/tmp/surfaces-shared-types-complete.log, /tmp/surfaces-preview-types-complete.log,
/tmp/surfaces-browser.log, /tmp/surfaces-browser-final.log,
/tmp/surfaces-browser-complete.log, /tmp/surfaces-controls-complete.log and
/tmp/surfaces-consumers-browser.log. Keep initial failures: invalid directory in
preparation; blend-mode/default assumption; fractional border pixel snapping;
lazy-route keyboard timing; and the Controls landmark mismatch. No assertions
were weakened, scan rules disabled or failures baselined. Corrected scopes were
prepared and only affected proof rerun. New checks are registered with governed
wrappers; the duplicate design:layout:check key was corrected by naming the
primitive command design:layout:primitives:check, preserving the original
direction-layout command. README skill guided source/reader review and120 file
links pass. No installs, product preset rewrites, Git mutation or deployment.
Live review: http://localhost:5189/surfaces.

References reviewed 2026-11-18:
[Radix layout](https://www.radix-ui.com/themes/docs/overview/layout),
[breakpoints](https://www.radix-ui.com/themes/docs/theme/breakpoints),
[direction](https://www.radix-ui.com/primitives/docs/utilities/direction-provider),
[accessibility](https://www.radix-ui.com/primitives/docs/overview/accessibility),
[WCAG dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html),
[hover/focus content](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).
Radix is inspiration, not an installed replacement, a source of arbitrary CSS
escapes or automatic accessibility certification.

## Persisted panel implementation — consolidated source review (2026-11-22)

Reviewer: implementing agent (explicit self-review; no delegated work). Reviewed
contracts, preserved frontend move, feature/mount, conditional SQL and migration,
Platform loader/browser scope, entity-smoke/product bootstraps, shared fixture
extraction, public declarations, generated catalogues and registered proofs.
The approved consumer/predicate inventories near the top remain the task boundary.

Closed corrections: one server/renderer validator (identity assertion, not copied
bounds); moved frontend imports/tests; loading and draft retention; actor/target
access before persistence; safe field messages; original failures retained privately
without replay; separate truthful diagnostic classes/actions; conditional revision
and history insertion in one transaction; immutable publication and identity/version
admission; separate read-only credentials; no external image pulls in local proof.
The existing fixture runner retains its explicitly authorized image-pull behavior.

Material counterexamples and rejecting assertions: invalid panel field path and
server write rejection; unauthorized actor/target produces no repository call; stale
expected revision produces 409; forced history failure leaves head/history unchanged;
unpublished edits cannot change consumer geometry; published version 2 cannot change
a version-1 consumer; a changed/missing identity/version cannot fall back; API/pool
restart preserves both current draft and pinned publications. Public emitted Node
imports assert the exact browser-free workspace closure and generated JSON catalogues.

Legacy ZIP transport remains for existing catalogue/session settings, not the new
persisted panel. The editor and app guide state this explicitly. This slice publishes
panel versions through the authoring API; it does not redesign the whole-design ZIP
schema, move fonts, add sketch composition, build MCP/AG-UI/A2UI adapters or deploy.

Verification budget: final focused local proof is budgeted at fifteen minutes.
Do not run all release/cloud obligations as part of this local slice. The first
read-only impact inventory took 125.209s and identified incorrect new argv/effect
declarations; the owning validator now accepts the corrected Bash adapter. That
failed inventory is retained, not described as a passing or executed check.
Builds, browser interaction and real PostgreSQL assertions are separate evidence
from release-wide integration/container/live acceptance, which remain unclaimed.
