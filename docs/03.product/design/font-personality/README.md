<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.readme
version: 8
status: active
created_on: "2026-11-05"
updated_on: "2026-11-27"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: readme
purpose: Index the complete font assessment collection and preserve earlier research history.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Individual-font assessments

Application status (2026-11-22): preview routes and inspectors mentioned below
are historical. The app has been retired; assessment data and reports remain.

The same banner can feel playful, historical or deliberately quiet depending
on its lettering. All 240 bundled families now have actual specimen reviews,
eighteen separate endpoint judgments and four independent role decisions.
These are informed agent design recommendations, not measured audience agreement.

The [identity-role retirement](brand-role-retirement-2026-11-06.md) removes Brand
from active contracts and the preview, preserving the original five-role evidence
in history. Current assessments have four roles; Banner remains expressive
on-screen typography, while products supply logos/wordmarks. All240 fonts and
all4320 endpoint judgments remain unchanged. Earlier dated reports retain their
original scope and should not be read as new four-role captures.

## Review the complete collection

Open /typography?view=fonts in the running design preview and choose an
Assessment font. All 240 families are selectable with their authored /100 fit,
reasons, confidence and role restrictions. The browser does not edit ratings
or automatically change coordinated pairings.

The [initial 120-family review](collection-review-2026-11-06.md) and
[additional 120-family review](collection-expansion-240-2026-11-06.md) index the
240 reports in ten-family batches, explain the source/visual comparisons
and record scope and preserved history. Each report names the exact installed
face and source, both copies, capture geometry/hashes and dated reasons/caveats
and the five role decisions at that time. Current source assessments retain the
four screen roles after identity-role retirement. A strong display fit never approves the same face for
paragraphs or controls.

The [genre and setting reference review](genre-and-setting-reference-review-2026-11-06.md)
compares actual specimens for Fantasy / Sci-fi, Horror / Romantic and Rural / Urban.
Its six endpoints have qualified reference choices. The
[nine-axis migration](nine-axis-migration-2026-11-06.md) records 1,440 additional
independent judgments, 240 applicability reviews, retained old decisions and
eighteen new paired treatments. Current coverage is 4,320 judgments across 240
families, with nine axes and nineteen reference directions. The subsequent
[candidate and pairing-breadth slice](candidate-pairing-review-2026-11-06.md)
connects single-endpoint fit/role/native-instance filtering to the preview and
added 38 authored combinations: 95 selections then used 160 families, with 80 not
yet paired. After identity-role retirement, the same 95 selections use 132
families across the remaining roles, with 108 not yet paired. The slice did not
change stored scores or generate mixed-profile pairings.

## Files and ownership

- [font-personality.json](../../../../packages/design-catalogue/01.tokens/01.foundation/font-personality.json)
  is the only editable live rating collection. Generated public metadata supplies
  the preview; report tables are dated snapshots, not another live score table.
- [Collection guide](../../../../packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md)
  explains fields, validation, evidence checks, generation and public consumption.
- Per-family .md reports hold source facts, observations and dated decisions.
  See the full linked inventories in the two collection reviews.
- evidence/ holds 480 current baseline/changed-copy PNGs, six preserved
  supplementary targeted-review images and eighteen new paired-composition
  captures, plus the candidate-breadth slice's new paired inspection captures.
  These are real captures, not accepted visual regression baselines.
- [history/pre-backfill-2026-11-06.json](history/pre-backfill-2026-11-06.json)
  preserves the previous collection. history/evidence/ holds the 18 previous
  nine-family captures; their hashes and prior decisions remain recoverable.
- [Pre-nine-axis collection](history/pre-nine-axis-2026-11-06.json),
  [report texts](history/pre-nine-axis-reports-2026-11-06.json) and
  [brief/recipes](history/pre-nine-axis-brief-2026-11-06.json) preserve the complete
  state before adding the six new endpoint judgments. The
  [paired-capture manifest](nine-axis-pairing-captures-2026-11-06.json) records the
  new compositions' actual requested faces, capture hashes and delivery evidence.
- [Pre-candidate recipes](history/pre-candidate-pairings-2026-11-06.json) preserve
  all 57 preceding coordinated selections before the v4 breadth extension.
- [Candidate-pairing capture manifest](candidate-pairing-captures-2026-11-06.json)
  binds all 38 new canonical images, native-role metrics and actual delivery hashes.

The [assessment workflow](../../../../.agentic/03.product/design/workflows/assess-font-personality.md)
uses typographic knowledge, actual loaded specimens, primary sources and named
contrasts. The agent supplies the typography judgment; owner expert sign-off,
trained models and perception studies are not prerequisites for this design task.
Fit is an authored index, not a probability. Confidence describes cue clarity
and context, not scientific accuracy. Future genuinely missing evidence can
remain draft/unknown; the current collection has no pending families.

## Earlier pilot and research history

The [targeted reassessment](targeted-reassessment-2026-11-06.md) records the earlier
nine-family era/tone review. Its dated 108-judgment counts are historical, not
current totals. The new backfill retains those nine current decisions and adds
the other 111. Earlier report tables remain in their family reports.

The [source/benchmark audit](calibration-evidence-audit.md),
[Google tag audit](google-fonts-tag-audit.md) and
[108-row gap CSV](google-fonts-evidence-gaps.csv) retain earlier findings, not
current pending-work or eligibility requirements. They do not establish
independent perception validation.

The [unsuccessful FontCLIP result](font-matcher-first-run.v1.json) and frozen
[protocol](retired-research/fontclip-protocol.json),
[references](retired-research/fontclip-references.json),
[admission](retired-research/fontclip-admission.json) and
[source facts](retired-research/source-facts.json) are retired research.
No active build, public export or assessment gate consumes them. Do not restore
model inference or automatic support-status classification as prerequisites.

The anonymous-comparison page has been removed; its
legacy data helpers (retired with the preview app)
and browser-local data are preserved, not evidence of newly collected independent
responses. The original 39 coordinated treatments
and 625 legacy profiles retain their selection IDs and surviving role settings;
the earlier nine-axis migration added eighteen new treatments without assigning
fonts automatically. Assessment-based profile ranking and
cross-subset brand matching remain future implementation work.

## Package relocation

The authoring collection now lives in packages/design-catalogue. Individual
assessment reports are retained history: their old source identifiers/paths and
content-bound hashes are intentionally not rewritten. Use the current collection
and schema links above when continuing an assessment.
