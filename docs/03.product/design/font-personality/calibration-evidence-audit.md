<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality-calibration-evidence
version: 2
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record primary-source review and external dataset suitability without claiming empirical calibration.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.font-personality-calibration-v1
  path: .agentic/03.product/design/standards/font-personality-calibration.v1.md
-->

# Font assessment evidence and benchmark-readiness audit

Reviewed 2026-11-05 by Codex. This is a primary-source and dataset-suitability
audit under the [calibration method](../../../../.agentic/03.product/design/standards/font-personality-calibration.v1.md),
not a participant study, new visual pass, trained predictor or successful
perception benchmark. The product owner is not used as the expert validator.


Subsequent status: this report and its inventories are a frozen audit-stage
snapshot. The later [targeted reassessment](targeted-reassessment-2026-11-06.md)
records actual changes to twelve reviewed keys; current confidence totals are
12 high, 96 medium and zero low. Earlier hold decisions/source bindings below
remain evidence of that stage, not the current live collection.

## Current claims and outcomes

The [collection](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json)
has nine reviewed normal-400 families, 108 independent authored fit judgments
and 111 unassessed families. Its confidence labels comprise 101 medium, five
high and two low assessor judgments. **None of those 108 has been empirically
validated by this work.** Reviewed means its source/capture/agent record is
complete, not that its subjective fit is independently established.

Existing assets, scores, confidence values, review history and 39 coordinated
recipes are unchanged. The preview now distinguishes authored fit /100 and
assessor confidence, and explicitly states that this pilot is uncalibrated.
The report statuses in the new method are not stored JSON fields or an
implemented recommendation engine.

## Primary-source audit of all nine pilot families

The following statements concern intent, features or provenance. Implications
for perceived personality remain authored hypotheses. Each linked primary
description was read on the review date; a project/source description may concern
the broader family rather than precisely our bundled instance.

| Family | Source-backed finding | Boundary or counterevidence |
| --- | --- | --- |
| Bodoni Moda | The registered [project description](https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/DESCRIPTION.en_us.html) links Owen Earl's Bodoni project; its [upstream README](https://github.com/indestructible-type/Bodoni) identifies inspiration from Giambattista Bodoni. | Historical lineage supports provenance, not an automatic authoritative/serious percentage. Digital-age wording does not establish futuristic appearance. |
| Caveat | The [author description](https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/DESCRIPTION.en_us.html) identifies handwriting, contextual variation and intended annotation/body-text use. | Emotional/approachable remain inferred effects. Stated body-text intent does not override our instance-specific reading observations. |
| Kablammo | The [project description](https://raw.githubusercontent.com/google/fonts/main/ofl/kablammo/DESCRIPTION.en_us.html) names maximalist decoration, Memphis/1990s influences and cartoon/toy references. | Strong corroboration of design intent for expression/tone, not independent audience agreement; do not generalise uninspected morph settings. |
| Oi | The [designer's project description](https://raw.githubusercontent.com/google/fonts/main/ofl/oi/DESCRIPTION.en_us.html) documents nineteenth-century slab-serif roots and deliberately conspicuous, whimsical display intent. | Historical lineage and contemporary distortion coexist. Attention-seeking does not prove welcoming social tone or an exact maximalist score. |
| Uncial Antiqua | The [author description](https://raw.githubusercontent.com/google/fonts/main/ofl/uncialantiqua/DESCRIPTION.en_us.html) identifies a hybrid of Uncial/Half Uncial construction. | Period vocabulary has a concrete basis; authority, seriousness and category disruption still require separate evidence. |
| Zen Dots | The [project description](https://raw.githubusercontent.com/google/fonts/main/ofl/zendots/DESCRIPTION.en_us.html) explicitly identifies speculative vision and science-fiction film influences. | Supports futuristic intent, not automatic rationality, universal perception or historical absence. |
| Quantico | The [author description](https://raw.githubusercontent.com/google/fonts/main/ofl/quantico/DESCRIPTION.en_us.html) names old beer packaging, military lettering and angular construction. | Useful counterevidence to futuristic-only readings; military association alone does not validate rational/authoritative/serious scores. |
| Megrim | The [author description](https://raw.githubusercontent.com/google/fonts/main/ofl/megrim/DESCRIPTION.en_us.html) describes experimental construction and alternates. | It does not establish an Art Deco origin, historical strength or futuristic intent. Retain both low-confidence era judgments; generic catalogue tags are not corroboration. |
| DM Sans | The [project description](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/DESCRIPTION.en_us.html) documents low contrast, geometric construction and intended small-text use. | These features are not proof of rationality, friendliness, minimalism or a mainstream SaaS convention survey. |

### Six-spectrum source coverage

D means a primary source documents an influence/intent relevant to at least one
endpoint. I means the endpoint assessment remains an interpretation of the
features/context without a directly documented spectrum intent. **Neither code
means an empirically validated fit score.** All 54 cells were considered; a D
does not establish both endpoint ratings or their numeric strength.

| Family | Convention | Motivation | Expression | Relationship | Era | Tone |
| --- | --- | --- | --- | --- | --- | --- |
| Bodoni Moda | I | I | I | I | D | I |
| Caveat | I | I | I | I | I | I |
| Kablammo | I | I | D | I | D | D |
| Oi | I | I | D | I | D | D |
| Uncial Antiqua | I | I | I | I | D | I |
| Zen Dots | I | I | I | I | D | I |
| Quantico | I | I | I | I | D | I |
| Megrim | I | I | I | I | I | I |
| DM Sans | I | I | I | I | I | I |

No confidence label was raised from this source audit. Duplicate reproductions
of these descriptions are not independent confirmation. The existing
[Megrim report](megrim.md) retains its earlier uncertainty and correction.

## External benchmark candidate: O'Donovan et al., 2014

The [published project](https://www.dgp.toronto.edu/~donovan/font/) supplies the
paper and an attribute archive. The [paper](https://www.dgp.toronto.edu/~donovan/font/fontSelection.pdf)
uses comparison judgments to estimate attributes and predicts them from geometry;
that is methodological precedent, not evidence for our current scores.
The [supplement](https://www.dgp.toronto.edu/~donovan/font/supplemental.pdf)
reports different performance across attributes. Do not apply its results,
sample sizes or thresholds to our six spectra without validation.

### Actual archive inspection

Downloaded the author's linked [attribute archive](https://www.dgp.toronto.edu/~donovan/font/attribute.zip)
to a task-specific temporary directory. Inspected its README, file listing and
CSV header/name coverage in memory; no font installation, participant-data
processing, rating adoption, training or redistribution occurred. The web reader
could not decode ZIP; local unzip was unavailable, so Python's standard-library
zipfile/csv reader was used without installing anything. The initial CSV read
rejected legacy newline formatting; explicit newline handling produced the
counts below. No participant identifiers or response rows were printed.

| Check | Observed result |
| --- | --- |
| Archive SHA-256 | 9f6d852feb46fdc37f12f788f654abca4c885a6f4d73805eccec5c7a834ddece |
| estimatedAttributes.csv SHA-256 | d2a22fb4668847579758c2660cfc3c07afed940f07e719079661f726309cfc59 |
| Attribute rows / rendered PNG samples | 200 / 200 |
| Attribute columns | 37: 31 relative attributes plus six binary classifications described by the paper. |
| Pilot family-name overlap | Megrim only; 1 of 9. This is a candidate name match, not an exact instance match. |
| Exact canonical endpoint column names | playful only; 1 of 12. Label spelling is not proof of construct equivalence. |
| Notice in attributeData/readme.txt | Attribution-NonCommercial (CC BY-NC), with a requested paper citation. No version number is specified in that notice. |
| Adoption for intended commercial SaaS tooling | Not admitted. No reuse clearance or appropriate six-axis/instance coverage established. |
| Held-out six-axis benchmark | Not run; no applicable adopted benchmark. |
| Measured predictive accuracy of our system | Unknown. |

The archive's licence notice, not the open-source licences of individual fonts,
is the relevant data-admission evidence. The non-commercial condition means this
candidate is not approved for our intended commercial adoption under the method;
this report is not a legal opinion or a finding that every possible use is
prohibited. Do not vendor data or train on it pending appropriate rights review.
No external contact or permission request was sent.

The archive has no historical/futuristic columns. Its modern, friendly, formal
and technical attributes are not automatically our era, relationship or motivation
endpoints. Its fitted attribute scores are not raw newly observed responses.
Current asset version/hash, role/copy/size equivalence and population transfer
have not been established even for Megrim.

### Reproducing the bounded coverage check

After obtaining the linked archive under appropriate terms, run this read-only
example with its local path as the first argument. It reads only the archive's
header and font-name column, does not extract images or execute downloaded code,
and does not print scores or participant data.

```python
import csv, hashlib, io, sys, zipfile

archive = sys.argv[1]
with open(archive, "rb") as stream:
    print("archive-sha256", hashlib.sha256(stream.read()).hexdigest())
with zipfile.ZipFile(archive) as source:
    data = source.read("attributeData/estimatedAttributes.csv")
    rows = list(csv.reader(io.StringIO(data.decode(), newline="")))
    names = {row[0].lower().replace("-", "") for row in rows[1:]}
    print("attribute-sha256", hashlib.sha256(data).hexdigest())
    print("rows", len(rows) - 1, "attributes", len(rows[0]) - 1)
    print("megrim-name-present", "megrim" in names)
```

The temporary archive is not a repository dependency. Checksums identify what
was inspected, not a right to redistribute it. The archive/source audit is a
completed readiness check; it is not a failed or passed perception experiment.

## Next bounded implementation

Before bulk rating or claiming calibrated recommendations:

1. Find an intended-use-cleared dataset with usable instance and construct
   coverage, or explicitly authorize relevant independent data collection.
2. Specify reproducible features on pinned assets and the observation-to-endpoint
   hypotheses. Preserve unresolved mappings rather than infer them from synonyms.
3. Register an endpoint/use-specific comparison protocol, baseline, acceptance
   criteria and family-separated holdout before fitting a rule or predictor.
4. Evaluate and report success, failure and uncertainty. Introduce machine-readable
   evidence/measurement contracts and validators alongside their actual consumers,
   not empty metadata that suggests a benchmark has already run.

No product-owner expert sign-off is needed to supply empirical ground truth.
Their intended audience and brand objectives remain product inputs. The
[tracker](../../../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md)
keeps dataset admission, extraction and actual benchmark execution distinct from
this completed method/readiness slice.

## Subsequent Google-tag audit — 2026-11-05

The [Google tag audit](google-fonts-tag-audit.md) separately examines curated
annotations with much broader pilot-family coverage. Its
[108-row gap record](google-fonts-evidence-gaps.csv) records every endpoint's
current reasoning, source correspondence, countercues and missing evidence.
That source is not the non-commercial research archive assessed above; its own
intended-use clearance, per-row provenance and instance/construct coverage remain
unresolved. No external numeric values have been adopted into live ratings.
The earlier archive findings and absence of empirical validation remain intact.
