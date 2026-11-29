<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.product-owned-designs-v1
version: 5
status: active
created_on: "2026-11-07"
updated_on: "2026-11-22"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture, agentic]
kind: standard
purpose: Separate shared rendering, catalogue authoring and product-owned compiled designs with browser app composition.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.product-design-composition
  path: .agentic/03.product/design/workflows/implement-product-designs.md
-->
# Product-owned designs v1

Current application status (2026-11-22): the catalogue UI in `apps/design-system-authoring/frontend` and its `products/design-system-catalogue/frontend` bootstrap have been restored at the user’s request. The brochure remains retired. Preview-only routes and checks apply again; brochure transfer/deployment claims remain historical. See the [recovery record](../plans/migration/retire-brochure-and-preview-apps.md).

The [colour standard](colour-foundations.v1.md) specializes the earlier colourless
boundary below: product design v2 supports selected compiled light-theme colours.
Its selected-policy extension permits local primary and supported-theme choices
through shared ColourScope, not arbitrary style overrides. The colour standard's
explicit source-v3 theme extension owns Dark support for all current directions
and pairings, including Near-white's near-black counterpart. Its source-v4
extension adds explicit Desert support without changing earlier source contracts.

This standard supersedes the earlier single-package ownership of catalogue data
and selected designs. Native typography, 24-track layout, safe token syntax and
font capability rules remain unchanged. The original migration added no colour
generation; the specialization above now owns colour and supported theme choices.
An RTL-switch contract, viewport simulation, deployment and a backend remain absent.

## Ownership and dependencies

Historical source snapshots retained before tool retirement are reference data,
not executable app inputs. The existing design ownership check verifies every
files-entry content hash, unique relative source path and confined optional
restoration target in the retired-colour-tools archive. This establishes stored
source integrity only, not current compatibility, recoverability of unmanifested
auxiliary text, or permission to restore files over live work.

- packages/colour-catalogue owns independent named-colour sources/licences,
  classification, palette scoring/generation and generated indexes. It depends
  only on shared design-system maths/contracts, never design-catalogue or apps.
  Design-specific direction/theme recipes remain in design-catalogue. Its old
  classifier/palette public APIs delegate to colour-catalogue, without copies.
- The former composer, named-colour browser, preview and brochure applications
  are retired. Shared catalogue data, licences, classifier and offline palette
  APIs remain. A future authoring app must explicitly compose those public APIs
  and the shared renderers through the agreed feature boundary; no existing
  browser routes or cross-app session synchronization remain available.

- packages/design-system owns domain-neutral rendering, semantic contracts,
  generic compilation and a registry-injected provider. Its browser entry point
  must not import catalogue metadata, Node tooling, products or apps.
- packages/design-catalogue owns font assets/licences/assessments, spectra,
  authored suggested recipes and authoring-specific compilers. Its example
  design-one/design-two sources are unapproved catalogue/compiler fixtures,
  not selected customer designs. Shared validators delegate to public compiler
  exports rather than fork their implementation.
- products/<id>/design owns a product's explicit default, allowed designs,
  recipe selections, bounded overrides and generated CSS/runtime registry.
  Build-time tools may consult the catalogue; emitted browser definitions must
  contain only selected design metadata and required font faces, not assessments
  or the entire recipe catalogue. No handwritten generated outputs.
- products/design-system-catalogue owns the restored catalogue browser bootstrap
  and its selected configuration fixtures. products/kanbien-platform retains
  selected design assets and its server; the brochure bootstrap remains removed.
- apps own page content, state and inspection chrome. Public browser app modules
  receive product configuration; they do not import their product composition
  root. Product-owned HTML/browser bootstrap supplies that configuration.

Browser registrations are separate from server PlatformApp mounts. Register
public app metadata and a product-owned browser entry, with no fabricated HTTP
routes/jobs/health checks. Existing server exports remain browser/React-free.
Browser product bootstraps may import public app/browser modules and selected
compiled design modules, never app internals. Product roots must not introduce
an app/product import cycle. Registration does not imply deployed hosting.

Separate browser source files are not sufficient package isolation. When a
product also has a Node composition, give its frontend and selected design
assets nested workspace manifests; the Node package must not depend on them.
The existing Kanbien folders use `product-kanbien-platform-frontend` and
`product-kanbien-platform-design` respectively, preserving source/generated
locations and the server's existing package name. Browser registration accepts
the product's conventional `@kanbien/product-<productId>-frontend/<export>` as
well as the existing single-package form; neither permits another product's
package, arbitrary suffixes, URLs or private paths. Fonts belong to the selected
design asset package. Tooling and product-fixture dependencies belong in the
actual test/build owner's devDependencies, never its runtime dependency list.

## Compilation and runtime

Validate closed shapes, bounded IDs, explicit registered defaults, duplicate
IDs, known recipes/subsets, confined source paths and native font instances.
Resolve complete layout/typography values before writes. Preserve fixed safe
errors without rejected values. Emit deterministic CSS and a bounded runtime
registry; use product-qualified scopes so another product cannot supply values.
The renderer accepts a validated supplied registry and rejects unsupported IDs.
Selecting another design retains content and shared component identity.

Product-local defaults may override shared starting values through supported
semantic fields only. Multi-parent configuration inheritance is not introduced.
Apps receive the product registry explicitly; folder nesting grants nothing.
Font assets must carry original licences and pinned native capability metadata.
The article runtime must not resolve raw tokens or fetch the authoring catalogue.
The design-system-preview is the explicit authoring consumer described above.

## Brochure v1 and temporary chrome exception

The initial Kanbien brochure demonstrates typography and design switching.
Its app-local collapsible sidebar may use ordinary React/CSS until shared
controls exist. Limit that exception to sidebar/shell files; the specimen uses
public design-system components and generated product CSS. Chrome may not
override specimen tokens or masquerade as compliant shared controls.
Migrate each sidebar control when its supported shared equivalent is adopted.

Primary and supported-theme choices now follow the colour specialization above.
RTL/LTR selection and viewport simulation remain visibly disabled; unsupported
themes must not be offered as working options. Default was the only initial theme.
Ordinary browser resizing is not a viewport-simulator implementation. No fake
colour/theme token values or backend persistence may imply supported behaviour.

## Preview session colour baseline

Shared design-system colour code resolves authored primary/secondary/accent
anchors and semantic treatments. Catalogue code only suggests candidates; it
must not be a dependency of saved-colour application. The preview converts the
resolved themes to a validated RuntimeColourwayDefinition and uses ColourScope.
No arbitrary CSS or unvalidated storage values may enter the Showcase scope.

Save is explicit and local to the tab session, keyed by product and design ID.
It stores a versioned closed record of the three anchors, selected theme and
per-theme source-relative treatments, not generated CSS or catalogue payloads.
Validate every loaded field and all three themes, including contrast and surface
limits; reject foreign identities, unknown fields and oversized/corrupt records.
Unavailable storage must report failure, never a false successful save. A failed
save must preserve the prior baseline. No server, repo-file or permanent product
configuration write is implied. Browser session restoration can restore tab data.

Precedence is page-local colour/theme edits, then saved session settings, then
the Showcase’s selected catalogue defaults. Local edits do not implicitly save. Reset clears local
edits back to the saved baseline. Page navigation and refresh retain the baseline;
page-local drafts need not survive navigation. Design switching isolates saved
palettes and remembers the selected registered design within the tab session.
The preview uses its own versioned storage namespace and injected catalogue
product/design IDs; prior brochure-session records are not imported. Palette
choice is independent of typography/layout direction: do not claim an authored
colour automatically matches a direction because it can be displayed with it.
Switching font pairing or layout must retain applied colours and page content.

## Preview session typography baseline

The preview may explicitly save its registered direction, pairing and eligible
per-role alternatives, scoped to the same injected product/design as colours in
an independent versioned tab-session record. This supersedes the workbench's
previous unsaved-only inspector limitation, not the product compilation contract.
Saving is not approval of a font assessment or a write to product design sources.

Store only registered IDs, native weight/style and restricted-Banner opt-in. Reject
unknown fields/roles, foreign identities, corrupt/oversized data, missing pairings,
unsupported instances and candidates no longer eligible for that direction/role.
Use the same candidate lookup as the arrows, including neutral registered choices
and direction75 filtering. Persist Heading 1 once and expand it to H1–H6; code
remains the registered pairing. Derive CSS only from trusted generated metadata
following validation, never from stored strings or arbitrary style properties.
The resulting scope is preview authoring, not a new production-provider API.

Save and Reset apply on the typography page; Showcase consumes saved typography
with independently saved colours and its layout choices. Page-local pairing edits
and catalogue source selection override only typography until Reset. Layout/colour
direction changes must not silently replace saved typography. Save one subset
without changing the other. Preserve content and component identity while changing
choices; session navigation/refresh restores baselines, not unsaved page drafts.
Malformed storage falls back visibly, failed saves preserve the old baseline,
and unsupported storage never reports success. Existing tab-session/no-backend
limits apply equally. Scope proof to saved selections and actual consumer rendering.

## Portable named design presets

The approved portable-settings extension permits explicit browser ZIP export and
import in both apps without a cross-origin save service. Shared settings contracts,
validation and application belong to design-system; archive/font/storage/editor
tooling uses an isolated bundles entry, never the ordinary runtime entry. Apps
must not import each other's private session helpers. The brochure still cannot
resolve catalogue recipes or load assessments. Imported runtime settings are a
local appearance layer, not an approved product-source or registry migration.

Export one named preset with a stable opaque ID, optional description and source
provenance. Names are labels, not identities or paths. Include validated resolved
typography/layout, colour definitions/themes, action and lighting policies;
retain bounded authoring references separately. Reuse existing policy validators.
Carry required same-origin WOFF2 assets and original notices, not the entire
catalogue, JavaScript, arbitrary CSS, remote URLs or page/application content.
Inspection chrome, unsaved live drafts, page-local primary/theme choices and
individual demonstration-element overrides are excluded and identified in the
export UI. The host explicitly registers one reader of saved configuration;
shared tools must not discover the specimen from app selectors, monitor DOM
mutations for capture, or invent product/design IDs. Missing source registration
fails explicitly. Catalogue readers assemble existing successful session saves
over imported/product defaults; brochure readers preserve selected/imported
configuration, not unsaved appearance. Preserve authored roles/steps, responsive
maps and source provenance instead of freezing effective paint or viewport pixels.
Compiled defaults may be read from a caller-owned isolated token scope, never
from whichever visible specimen/iframe happens to match a selector.

Portable snapshots retain ID/name between exports, but old automatic DOM-captured
draft caches cannot be treated as authoritative saved settings. Leave old cache
data untouched and use a separate saved-export cache. Imported-preset saves are
scoped separately from product saves. Persist per-preset reset revisions in the
existing workspace cache: reload and switching retain saves; explicit reset or
replacement changes only that preset's save scope. Existing ZIPs/session product
records remain supported. The existing ownership guard rejects shared export
DOM discovery/observation and literal catalogue/design fallbacks, with negative
fixtures; actual saved-only capture and consumer transfer need runtime proof.

Read archives as untrusted input. Bound compressed/uncompressed bytes, individual
entries and counts before decompression; reject duplicate/unsafe paths, unknown
files/versions, malformed data, asset digest mismatches and unreferenced assets.
Validate every required font and setting before activating or replacing a preset.
Digest checks establish integrity, not authenticity. Never execute archive code.
Explicitly resolve same-ID replacement versus a separate copy; duplicate display
names do not authorize replacement. Failed imports/storage preserve active state.

Both apps use the same runtime settings scope and browser tooling. Local edits
take precedence over the imported baseline, which precedes product defaults.
Imported presets and working snapshots survive same-tab page navigation; browser
asset caching may use IndexedDB with a session namespace, not font bytes in
sessionStorage. No automatic synchronization between origins is implied.
Reset/disable returns to product defaults without deleting product definitions.
Prove named round trips in both real apps, assets loaded without catalogue access,
all three themes, local override/reset, isolation and rejection preservation.
The existing chat-only frontend diagnostic exception covers fixed settings/bundle
validation failures; it does not introduce platform diagnostics or a durable waiver.

## Enforcement and proportional proof

Catalogue styles may arrange examples and draw inspection outlines, not override
shared component fonts, colours, borders or shadows. Change the shared owner or
its supported configuration instead. The ownership guard scans positive shared-
class selectors with negative fixtures; excluded selectors, layout-only rules,
the explicit text-growth inspector and two retained legacy geometry fixture
stylesheets are bounded exceptions, not permission for new themed overrides.
This is not a complete CSS-cascade proof: review broad ancestor/tag rules too.
Panel titles consume a shared heading role, not hardcoded paragraph typography.

Spacing defaults, fallback references and generated scales use spacing.ts. Generic
surface and action-state elevation expressions are generated by one shadowStyles
builder; retain component-specific effects rather than copying the elevation
formula. Freshness belongs to the existing layout/surface contract checks.
Products may explicitly pin currently effective optional foundation policies;
preserve old schemas/omission semantics for existing ZIPs. Promotion records its
actual source (repo settings or supplied exported saves), not an inaccessible
browser session. Preserve unrelated selected settings and prove effective-value
equivalence when materializing defaults. Old numeric recipes remain explicit;
legacy omitted menu spacing stays compact rather than being silently migrated.

The executable ownership check must reject forbidden imports and misplaced
catalogue/product data, with negative fixtures proving the check itself fails.
Register real commands and exact owning inputs in the existing check selector.
Separate chrome checks, catalogue validation, product compilation, runtime
contracts and browser consumption; do not attach every surface to every check.
Chrome-only edits use affected interaction/layout checks, not catalogue rebuilds
or complete font/profile matrices. Contract/boundary changes need connected
build/type/boundary proof and representative real browser consumption once.
Unchanged font assessments/assets/history retain their bytes; moving them is
not reassessment or a new visual approval. Historical reports remain history.

Ordinary diagnostic coverage remains required through the owning shared workflow.
The existing user-approved chat-only exception applies to this migration's local
closed design/frontend validation errors; record it in the task/session, never
make it a permanent waiver or introduce platform/Core diagnostics under it.

See [the implementation workflow](../workflows/implement-product-designs.md)
and [migration tracker](../plans/migration/product-design-catalogue.md).
