<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.history.retired-colour-tools
version: 1
status: active
created_on: "2026-11-21"
updated_on: "2026-11-21"
layer: 03.product
domain: design-colour
disciplines: [frontend, architecture]
kind: documentation
purpose: Preserve reference history and recovery pointers for retired colour authoring experiments.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.plan.product-design-catalogue
  path: .agentic/03.product/design/plans/migration/product-design-catalogue.md
-->
# Retired colour authoring pages

The colour composer replaces the Colour laboratory and Palette generator as
the interactive place to choose colours and inspect them on a page. This record
preserves what those experiments tried before their UI source was removed on
14 November 2026. It is reference material, not an active implementation plan.

## What was built

### Colour laboratory

The laboratory took a direction, pairing strategy, primary HEX and optional
secondary HEX. It mapped the primary to the direction's nearest accepted hue
family, chose an authored composition, then resolved semantic roles: page,
section, raised surface, banner, actions, accents and text. Nineteen directions,
seven current pairings and twelve primary presets provided 1,596 default cases;
three legacy treatments were also available.

Default, Dark and Desert treatments could be inspected alongside another
direction with the same inputs. Near-white gave reading surfaces a restrained
baseline. Exact surface swatches were shown separately from tonal ramps because
not every authored surface was a ramp stop. Mapping details, rationale, source
links and measured foreground/background contrast helped explain the result.

This was useful for proving product colour resolution and theme rules. It did
not establish that direction labels or mathematical hue relationships produced
attractive combinations. Earlier green-tinted reading surfaces and insufficiently
dark themes highlighted why applied roles must be inspected, not just swatches.
The composer now lets the author keep an exact primary, choose companions by
relationship, and adjust a role's source-relative treatment directly.

### Catalogue-backed Palette generator

The generator retrieved named colours from the catalogue using category,
feeling, era/setting and optional seasonal inputs. Secondary and tertiary
categories constrained their own slots. A deterministic seed, pinned primary,
exclusions and provenance supported repeatable experiments. A worker loaded the
palette index off the main thread; stale responses were ignored and loading
failures could be retried. The initial presentation used 60/30/10 colour areas.

The later pair-first experiment qualified a two-colour foundation before adding
an optional accent. Six recipes imposed separation and contrast requirements;
bounded, stratified candidate sampling reduced domination by similar shades.
It showed base pairs at 2:1 with a small accent strip and allowed comparison
with the original engine using the same inputs. No-match, exhaustion and partial
results were explicit rather than silently weakening constraints.

For example, Orange / Playful / Mod with seed 42 was a repeatable retrieval
request, not a promise of beauty. Feeling and era percentages represented
authored scoring heuristics, not measured audience agreement. Strong structural
contrast also did not guarantee attractive combinations. The user's supplied
palettes became reference examples, and source-relative substitution experiments
led to the composer. Those reference cards were subsequently archived in the brochure migration below.

## What was removed and what remains

Eight UI-only files were retired: the laboratory page and its mapping, ramp and
surface inspectors; the generator page, worker and pair-first renderer; and an
unused colour top-navigation component. Their exact paths and contents are in
[source-snapshot.json](source-snapshot.json), with SHA-256 hashes and the source
branch/HEAD. The snapshot includes pre-retirement browser tests, shared styles
and implementation documentation as context. It captures uncommitted work too;
the HEAD alone is **not** enough to recover it.

The shared specimen, contrast inspector, colour controls and CSS remain because
the composer or showcase still uses them. Direction recipes and theme resolvers
remain part of product design resolution; retiring a lab does not remove those
production contracts. The catalogue and named-colour classifications remain.

The [offline palette engines and CLI](../../../../packages/colour-catalogue/colour/palettes/README.md)
are deliberately retained as reusable/reference logic, with their data and unit
tests. They no longer have an interactive generator page. This retirement does
not remove public package exports or migrate existing product configurations.

## Routes and recovery

The design-system preview hosts `/colour` and `/colour/named-colours` on port5189,
with saved palettes consumed by `/showcase`. The brochure is a separate product
consumer. The separate colour-preview app, its product bootstrap and reference-
palette pages remain removed.

To revisit an experiment, inspect the snapshot's `files` entries and verify each
content hash. Restore selected files into a new reviewed change, **not over
existing work**. Reconnect routes, navigation and worker imports deliberately;
the snapshot is not a runnable app or an instruction to apply every historical
file. Retained engines describe their own configuration and limits. Historical
browser tests are examples, not current passing evidence.

## Brochure consolidation, 14 November 2026 (superseded destination)

[preview-migration-snapshot.json](preview-migration-snapshot.json) preserves35 exact
source files with original paths, intended destinations and SHA-256 hashes. It
captures the dry-run inventory before any move or removal, including uncommitted
sources. A null target means retired; a non-null target identifies a moved source
that was subsequently adapted. Archive hashes were checked before applying moves.

The retained composer, relationship editor, specimen and contrast inspector moved
from design-system-preview into brochure/src/colour. Named colours, styles and
its tests moved from colour-preview. The standalone app/entry, reference cards,
shuffle/relationship worker helpers and obsolete browser cases were retired.
Reference cards explored user-supplied triples, exact-primary substitutions and
random eligible replacements while preserving measured relationships; they did
not establish universal aesthetic quality. Their full implementation is recoverable
from this snapshot. The shared colour catalogue, licences, classifier and offline
palette engines remain; the article uses only pure shared role resolution.

Current focused checks cover the replacement routes and composer links/themes.
Full historical browser matrices are not being rerun for this retirement.
No aesthetic quality or accessibility-conformance claim follows from these checks.

## Preview ownership correction, 14 November 2026

The user corrected the intended destination from brochure to design-system-preview.
[preview-owner-correction.json](preview-owner-correction.json) preserves the16
exact pre-move sources, destinations and hashes, plus the pre-correction brochure
entry. All moved sources were untracked; destinations were absent and hashes were
checked before moving. The earlier archive is unchanged.

Composer, named colours, related panels/styles, session helpers and tests now live
in the preview. Save is scoped to its injected catalogue product and selected design;
Showcase applies that saved palette beside its typography/layout controls and offers
page-local overrides and Reset. The brochure was restored to a consumer with no
catalogue dependency or session-save UI. No cross-app synchronization is implied.
The old experiment and reference pages remain retired; catalogue data is retained.
