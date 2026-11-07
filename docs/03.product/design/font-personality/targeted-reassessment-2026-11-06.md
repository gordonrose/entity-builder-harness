<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.targeted-reassessment
version: 1
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record twelve substantive font endpoint reassessments with changed-copy contrasts and before-after decisions.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Targeted font reassessment — 2026-11-05–06

## Outcome

Twelve targeted endpoint judgments were reassessed from actual normal-400
specimens. Six fit indices changed, seven judgments gained high assessor
confidence, and Megrim Historical moved from low to medium. Nine keys changed
fit/confidence; three retained their values with explicit reasons. Pilot totals:

| Assessor confidence | Before | After |
| --- | --- | --- |
| High | 5 | 12 |
| Medium | 101 | 96 |
| Low | 2 | 0 |
| Total reviewed endpoint judgments | 108 | 108 |

High is now 12/108 (11.1%), not the requested eventual 70% (at least 76/108).
The 111 unassessed families and the other 96 endpoint judgments remain unchanged.
High follows the existing [assessment standard](../../../../.agentic/03.product/design/standards/font-personality-assessment.v1.md):
consistent observations across recorded samples and contrasts. It is **not**
independent audience agreement, a measured probability, validated predictive
accuracy, or human approval. None of those claims was established by this review.
No source tags were converted into our numeric fit values.

The [collection](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json)
is the editable source; this is a dated decision record, not another runtime
configuration. Existing role restrictions, capability metadata, font assets,
recipes and rubric semantics did not change. No ranking or automatic profile
selection was added. Supplementary copy tests probe robustness in the same
declared context; they do not silently change the bound baseline specimen.

## Before and after

| Family | Endpoint | Before | After | Decision |
| --- | --- | --- | --- | --- |
| bodoni-moda | playful | 0/100 · medium | 0/100 · high | Revise |
| caveat | playful | 50/100 · medium | 25/100 · high | Revise |
| kablammo | futuristic | 0/100 · medium | 0/100 · high | Revise |
| kablammo | playful | 100/100 · high | 100/100 · high | Retain |
| oi | playful | 75/100 · medium | 100/100 · high | Revise |
| uncial-antiqua | playful | 25/100 · medium | 25/100 · high | Revise |
| zen-dots | futuristic | 100/100 · high | 100/100 · high | Retain |
| quantico | historical | 25/100 · medium | 50/100 · medium | Revise |
| quantico | futuristic | 50/100 · medium | 75/100 · high | Revise |
| megrim | historical | 50/100 · low | 25/100 · medium | Revise |
| megrim | futuristic | 50/100 · low | 75/100 · high | Revise |
| megrim | playful | 50/100 · medium | 50/100 · medium | Retain |

Opposite ends are independent, not a required sum. Raising Megrim Futuristic
does not mechanically lower Historical; each has its own comparison evidence.
A zero with high assessor confidence is a well-supported absence **in this
specimen/context**, not proof that the entire family can never convey the trait.

## Endpoint-specific decisions

### bodoni-moda / playful

Across both copy sets at 48/64/32px, controlled upright serifs, stable rhythm and restrained curves contribute no useful graphical joke or bounce; contrast with Caveat, Oi and Kablammo makes the absence consistent.

Confidence decision: Repeated absence is visible against mild and defining play comparators, rather than inferred from the Serious score.

Countercue/scope: High is scoped to this 400-normal display specimen, not every Bodoni treatment. Contrast or elegance alone is not play; expressive composition could change the result.

### caveat / playful

Across both copy sets at 48/64/32px, pen variation and a slightly wandering baseline add a weak lively accent; unlike Oi and Kablammo, graphical mischief does not become a supporting display theme.

Confidence decision: The weak-contribution anchor fits both samples against quiet DM Sans and overt Oi/Kablammo; the earlier 50 over-weighted informality.

Countercue/scope: Natural handwriting primarily supports personal tone here, not automatic playfulness. Other alternates, weights, copy or layout could be more playful.

### kablammo / futuristic

Both display copy sets retain organic curls, interior dots and toy-like silhouettes without a coherent engineered or speculative-world vocabulary; contrast with Zen Dots, Quantico and Megrim confirms novelty alone is insufficient.

Confidence decision: Consistent lack of the defined future-world cues across samples and distinct future comparators supports high assessor confidence for zero, not a universal absence claim.

Countercue/scope: This is the bundled static 400-normal instance, not Morph animation or every synthetic treatment. A cartoon can depict the future without its lettering supplying this endpoint.

### kablammo / playful

Illustrated curls, dots and irregular toy-like shapes dominate brand, banner and heading in both copy sets; visual play remains defining without relying on the words' meaning.

Confidence decision: The existing high judgment survives changed copy and direct comparison with weak, supporting and defining play examples.

Countercue/scope: Only the static default is inspected. Defining display play does not make decorated small reading or interface text suitable.

### oi / playful

Bulging slab forms, compressed counters and cartoon-like swelling dominate both 48/64/32px copy sets; their visual humour is defining beside DM Sans and Caveat even without Kablammo's interior illustration.

Confidence decision: Both samples show defining graphical exaggeration. The earlier 75 incorrectly treated Kablammo-like internal decoration as necessary for the 100 anchor.

Countercue/scope: Mass alone is not humour: the judgment rests on distorted contours and swelling. Short display only; no new small-text suitability or general friendliness claim.

### uncial-antiqua / playful

Across both display copy sets, curved calligraphic shapes supply a weak lively accent, but an orderly formal rhythm persists; unlike Oi or Kablammo, graphical play is not a supporting theme.

Confidence decision: The weak-contribution anchor is consistent across neutral copy and contrasts with quiet DM Sans, mild Caveat and defining Oi/Kablammo.

Countercue/scope: Unfamiliar or historical shapes are not automatically playful or serious. This weak contribution is independently assessed, not subtracted from Historical.

### zen-dots / futuristic

Broad extended proportions and repeated engineered, segmented forms make a constructed speculative voice defining in both display copy sets, more emphatically than Quantico's industrial rhythm or Megrim's skeletal experiment.

Confidence decision: The previously high decision remains consistent across alternative wording and explicit historical-industrial, period and experimental contrasts.

Countercue/scope: Science-fiction author intent supports provenance, not measured audience agreement. This is one 400-normal instance and does not establish small-text suitability.

### quantico / historical

Stamped-looking angular forms and military/packaging references make a supporting historical-industrial contribution at 48/64px in both copy sets; historical need not mean manuscript or classical serif.

Confidence decision: The earlier 25 used an overly narrow classical comparison. The wider historical anchor fits 50, but period specificity remains interpretive, so confidence stays medium.

Countercue/scope: The primary description supports influences, not an exact period reading or audience score. Mechanical forms also support Futuristic; no complementary split is required.

### quantico / futuristic

Clipped corners, squared bowls and repeated angular modules persist at 48/64px with both copy sets, strongly supporting constructed technical/speculative lettering; the effect is less defining than Zen Dots' extended manufactured silhouette.

Confidence decision: Strong recurring construction remains visible against period Limelight/Uncial, neutral DM Sans and defining Zen Dots; historical provenance is a countercue, not a forced score ceiling.

Countercue/scope: Industrial and military historical references coexist; they do not cancel this independently assessed contribution. Not every engineered font or technical product is futuristic.

### megrim / historical

Fine capital-like geometry and triangular substitutions offer a weak retro-decorative association at 48/64px, but both copy sets lack Limelight's coherent period vocabulary; manuscript construction is not the only historical comparator.

Confidence decision: Adding an actual Art Deco comparator exposes the earlier 50 as too generous for unspecified retro resemblance; remaining ambiguity prevents promotion to high.

Countercue/scope: This is a visual association, not a claim of Art Deco origin. The primary author describes experimentation, not historical influence; residual period ambiguity keeps confidence medium.

### megrim / futuristic

Triangular substitutions, interrupted arcs and skeletal capital-like construction persist at 48/64px across both copy sets, strongly supporting experimental speculative lettering; Zen Dots remains the more defining manufactured extreme.

Confidence decision: Consistent specific construction across changed copy and period/neutral/defining-future contrasts supports 75 with high assessor confidence, without relying on author intent or complementary arithmetic.

Countercue/scope: Experimental geometry is not exclusively futuristic; a weak retro association survives independently. Reading and interface remain unsuitable at 16/14px.

### megrim / playful

Triangular substitutions and interrupted letter shapes make both display copy sets into graphical word puzzles, supporting play even without comic mass, bounce or illustrated ornament.

Confidence decision: Retain 50/medium: the added samples confirm wordplay but do not resolve serious experimentation versus play strongly enough for high.

Countercue/scope: The same formal experiment can read as serious design exploration. Play need not be cartoonish, but its prominence remains ambiguous in this instance.

## What was actually inspected

Same assistant, not blinded and not an independent reviewer. Captures began
2026-11-05; source decisions/report were completed after midnight on 2026-11-06.
Chromium at 1280×1100, device scale 1, normal 400. Baseline reference sizes were
brand 48px, banner 64px, heading 32px, reading 16px and interface 14px.
Computed family, weight, style, size, font-optical-sizing auto and
font-variation-settings normal were checked; declared FontFace loading completed.
The actual same-origin WOFF2 responses returned 200 and matched the pinned
manifest SHA-256 values below. No page errors or document overflow were observed.

Original copy: brand “Common Ground”; banner “Make room for what matters.”;
heading “A considered next step”.

Alternative neutral copy: brand “North Street”;
banner “Consider a different point of view.”; heading “Patterns, people and possibilities”.

Quantico and Megrim additionally had their five-role view captured with alternative
reading copy “Clear words help people compare the options. Look at familiar words, punctuation and the shape of each line. The message stays the same while the letterforms change.”
and interface text “Project 047 / Total 1,024.50 / I l 1 O 0”.
Their original small-text restrictions remain; no task-reading experiment was run.

Side-by-side sheets used identical text per face at 48/64/32px, 400 normal,
1.25 line height, two columns, 16px gap, black on white. This is an additional
controlled visual comparison, not a production typography recipe or baseline.
Era order: Limelight, Uncial Antiqua, Bodoni Moda, Megrim, Quantico, Zen Dots.
Tone order: DM Sans, Bodoni Moda, Caveat, Uncial Antiqua, Megrim, Oi, Kablammo.
The same assistant visually inspected all six supplementary captures below.
Alternative words and comparison order differ from the original pilot; repeated
views are still not independent raters or population measurements.

Limelight is comparison-only and remains unassessed. Its author documents an
Art Deco reference; adding it avoids defining Historical solely by manuscript
lettering. It does not establish any Art Deco provenance for Megrim.

### Supplementary capture identities

| Capture | SHA-256 |
| --- | --- |
| [reassessment-r2-quantico-alternate.png](evidence/reassessment-r2-quantico-alternate.png) | d3561e5fd092db179b3fc1d8ec99750fc3fc30576b6486532a0554669a5117c3 |
| [reassessment-r2-megrim-alternate.png](evidence/reassessment-r2-megrim-alternate.png) | 872490134c1714dcac6953497133f699f7a519cd23a545ab9db2e4c75af3fa8c |
| [reassessment-r2-era-baseline.png](evidence/reassessment-r2-era-baseline.png) | 4eb5a08423dbe665c4d8f4075834e9c1090271db436e4aed2c7baf5ef3827d98 |
| [reassessment-r2-era-alternate.png](evidence/reassessment-r2-era-alternate.png) | 587efdf6dd12f23f389d720a448f0e6b38d35dbca92d9e07c1c5b564a68fe6cc |
| [reassessment-r2-tone-baseline.png](evidence/reassessment-r2-tone-baseline.png) | fcd60668af8835634c8c817652a101a0e93dcbbf58c64ac0c800289a97b1dcb2 |
| [reassessment-r2-tone-alternate.png](evidence/reassessment-r2-tone-alternate.png) | 4cb3121f758d54a756b1189ff7a97a705b4087ed3679faef58187336a98879bb |

The original eighteen pass-1/pass-2 PNGs and their collection hashes are retained.
The existing schema still binds exactly those two original captures per reviewed
font. These six additional files are recorded here, not falsely described as
automatically verified new schema fields. Focused integrity checking covers their
bytes and this report's relative links separately.

The first capture attempt received HTTP 304 on a conditional font request rather
than the required 200; that run was not accepted as response-byte evidence.
A fresh browser context with cache disabled supplied the accepted 200/hash checks.
The two ambiguous first-attempt captures were moved to task-specific /tmp paths;
no original review evidence was overwritten and no assertion was weakened.

### Exact normal-400 asset identities

| Face | Installed package version | WOFF2 SHA-256 |
| --- | --- | --- |
| bodoni-moda | 5.3.0 | 192ae876c21d9258d096a526dad5bddf37f0daa69cfe943cae5f6be5a52adda2 |
| caveat | 5.3.0 | 891951df5e8b5b0f0bc760d31375405e795c666b5add70437de12d4a6482b33f |
| kablammo | 5.3.0 | 63672a05390a721d70c6fe7923467c06ce3b83e1897babe343e6d8d4b5f62674 |
| oi | 5.3.0 | 6417013e90278f69ecbb7d1ac2c9a08ba780d31dae388b22d276ea8495ae4d70 |
| uncial-antiqua | 5.3.0 | 4aad6ac5e6726069edbaafc10323af511baca1f1c9cc2b29c3f4ec601ba06284 |
| zen-dots | 5.3.0 | aaad72a24e4047bf39cac4bca3c5de075c83b11476b3b162e2a3939b9fe5fceb |
| quantico | 5.3.0 | 93e051a858871edb3ae5f429957710e1fd61737f138600b5f7bef481b06f8cf6 |
| megrim | 5.3.0 | c161cb25627927f4d686d2b2fff1686101c2719edcfb9d77830fe15c59620bfe |
| dm-sans | 5.3.0 | 9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543 |
| limelight | 5.3.0 | ba3e86ecc0e1ce145784f4eb7fb593af683e88568336ea2ae9c26a486ffe0dfc |

### Bound collection snapshots

Before source SHA-256:
74cfaf6d10b4a21bcfc5e0320e20e999630a9f09041eaa416b316fc999461b31.

After source SHA-256:
be24f2a907dddc4389b13151e4dcc0c93f728e772ac22d28fe3da6d40defb4e5.

The earlier [Google-tag audit](google-fonts-tag-audit.md) and
[108-row CSV](google-fonts-evidence-gaps.csv) remain frozen **before** snapshots,
not current confidence inventories. Their all-hold decisions described that
audit-only stage. This report records the subsequent actual reassessment.

## Sources and independence limits

Author descriptions were reviewed for influences and countercues, not treated
as independent reader validation. They do not supply our fit percentages:

- [Limelight](https://raw.githubusercontent.com/google/fonts/main/ofl/limelight/DESCRIPTION.en_us.html): documented Art Deco/1920s display reference; only a comparator here.
- [Megrim](https://raw.githubusercontent.com/google/fonts/main/ofl/megrim/DESCRIPTION.en_us.html): experimentation and alternates, not a documented historical origin.
- [Quantico](https://raw.githubusercontent.com/google/fonts/main/ofl/quantico/DESCRIPTION.en_us.html): old packaging, military lettering and angular construction; historical and future-looking readings can coexist.
- [Oi](https://raw.githubusercontent.com/google/fonts/main/ofl/oi/DESCRIPTION.en_us.html): deliberately exaggerated slab-derived design; observed distortion, not mere mass, supports play.
- [Caveat](https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/DESCRIPTION.en_us.html): handwriting and variation do not by themselves prove strong play.
- [Kablammo](https://raw.githubusercontent.com/google/fonts/main/ofl/kablammo/DESCRIPTION.en_us.html): cartoon/toy influences; other Morph instances were not inspected.
- [Zen Dots](https://raw.githubusercontent.com/google/fonts/main/ofl/zendots/DESCRIPTION.en_us.html): science-fiction influence; intent alone would not justify high.
- [Uncial Antiqua](https://raw.githubusercontent.com/google/fonts/main/ofl/uncialantiqua/DESCRIPTION.en_us.html): historical script construction, not automatic humour or solemnity.
- [Bodoni Moda](https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/DESCRIPTION.en_us.html): project identity and optical/weight context, not a measured personality assessment.

The pinned tag audit helped identify disputed questions; its scale, per-instance
coverage, construct equivalence, assessor independence and intended-use clearance
remain unresolved. No tag values or new dataset were admitted into live ratings.
The [calibration method](../../../../.agentic/03.product/design/standards/font-personality-calibration.v1.md)
still requires independent, relevant evidence and held-out evaluation before
claims about empirical accuracy. The owner's personal expert confirmation is
not required and would not substitute for such evaluation.

## Verification and preview

Focused proof passed on 2026-11-06:

- Eight personality unit tests, including all twelve decision regressions,
  unknown/draft distinction, malformed values, stale identities, tampered
  evidence and fail-before-write behaviour.
- Package build, strict type checking, preview production build and generated
  freshness (zero stale outputs).
- Sixteen inspector browser cases in 38.7s: all nine actual faces and displayed
  scores/reasons/confidence, unassessed state, pairing-state preservation,
  selected-only loading, visible failure/recovery, keyboard control and
  320/768/1440 enlarged RTL containment.
- Focused integrity comparison: other 96 judgments, role/capability/context
  bindings and approval state unchanged; 111 families pending; original eighteen
  and supplementary six capture hashes match. Fourteen generated artifacts
  unchanged; only font-personality.ts changed. All 230 checked relative
  Markdown links resolved.
- Existing live localhost:5173 preview checked Megrim, Oi, Caveat and unassessed
  Inter; actual normal-400 assets returned 200 with matching hashes, correct
  displayed judgments and no page errors. Final Megrim inspector screenshot was
  visually reviewed.

Review [Megrim in the preview](http://localhost:5173/typography?view=fonts&font=megrim)
and use Assessment font to inspect the others. Existing coordinated pairings do
not consume these ratings yet. No full legacy browser matrix, independent
perception benchmark, CI/deployment run, commit or human approval is claimed.
