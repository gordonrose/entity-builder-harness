<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.preview.font-comparison.readme
version: 2
status: active
created_on: "2026-11-06"
updated_on: "2026-11-22"
layer: 03.product
domain: apps.design-system-preview
disciplines: [frontend, architecture]
kind: readme
purpose: Explain frozen anonymous font comparisons, response validation, local persistence and evidence limits.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.preview.readme
  path: apps/design-system-authoring/frontend/README.md
-->

# Legacy comparison data — page removed

The anonymous-comparison page and its stylesheet have been removed from the
preview. Typography view now offers only Coordinated pairings, Font candidates
and Font assessments. Old view=compare links open coordinated pairings instead;
the app does not read, overwrite or delete saved comparison responses.

The frozen protocol and pure session/storage helpers remain to interpret legacy
exports without changing their identity. They are not imported by the preview
runtime. The following UI sequence documents the retired interface, not an
available page or a prerequisite for font assessment.

A reviewer can ask which of two identical headlines feels more playful without
being shown the font names or our existing scores. This folder supplies that
comparison's fixed questions, exact font instances, repeatable trial order and
response storage. The retired page supplied controls and anonymous specimens;
it never updated the design-system ratings.

This is app-local collection tooling. It is not a font-feature extractor,
participant-recruitment service, validated benchmark, scoring model or shared
design-system component. No platform database, external endpoint or new font
dependency is introduced.

## Files and ownership

| File | Job |
| --- | --- |
| [protocol.v1.json](protocol.v1.json) | Frozen v1 context, twelve endpoint questions, two channels/copy variants, exact nine font assets, six/three family split and repeat/analysis limits. Not raw design-token input. |
| [protocol.ts](protocol.ts) | Export the protocol/hash/types, check installed asset compatibility and generate deterministic anonymous pairs. |
| [session.ts](session.ts) | Validate response envelopes, append an answer, import/export, describe repeats and handle the owned browser-storage key. No React or network calls. |

The retired UI used the package's public generated font-asset export; it did not read
token sources or build validators. Font loading reuses
[useFontLoadingStatus](../inspection/FontLoadingStatus.tsx), which checks actual
loaded normal-400 faces. Old load completions cannot enable a new pair.
Its inspection-only stylesheet was removed with the page.

## What v1 freezes

The protocol's canonical JSON SHA-256 is
ebe5f5d250d3267f86b6b8f2fd32c1b435b1d0ec15fcc4335ba8d4c46a5e5506.
The unit test recomputes it. Do not edit a collected v1 protocol and silently
reuse its identity; a later protocol needs a new explicit version and its own
validation/migration decision. A changed asset blocks new collection rather
than silently using a different instance.

English/Latin, general SaaS is the provisional context. Category conventions
are explicitly assumed, not established by a market survey. The twelve
questions ask about each endpoint independently; choices do not imply an
opposite score or a percentage of people.

Banner uses 4rem/1.25 leading; product passage uses 1rem/1.65. Both use 400
normal, zero tracking, normal kerning, default optical sizing and no custom
variation coordinates. Two neutral copy variants are fixed per channel; both
specimens always show the same assigned variant. Changing browser root size
scales rem samples and is recorded. At narrow widths A/B stack without changing
DOM order; equal content widths are checked before recording.

Calibration families: Bodoni Moda, Caveat, Kablammo, Uncial Antiqua, Quantico and
DM Sans. Reserved families: Megrim, Oi and Zen Dots. This is a prospective split
for response collection, not evidence of held-out predictive performance.
All nine already have authored assessments. Their ratings are not consumed by
trial generation and are hidden from the participant presentation.

Each session chooses one endpoint, channel and set. All unordered within-set
pairs appear once in a seeded shuffle: fifteen calibration originals or three
reserved originals. Cyclic A/B assignment balances original exposure to within
one appearance per family. Two mirrored repeats follow, producing seventeen or
five trials. Repeats retain their original copy and swap A/B; they are consistency
checks, not additional independent pair observations. Seeded assignment makes
an exported session reproducible, not statistically adequate.

Responses are a, b, similar or uncertain. Similar says neither contributes more;
uncertain says the respondent cannot judge. Repeat agreement follows selected
font identity rather than A/B position. Uncertain repeats are separately counted;
disagreement is flagged, never automatically excluded. No win-rate ranking,
model fitting, confidence promotion or conversion to our 0–100 index is performed.

## Trace one answer

1. The page collects endpoint/channel/set and response origin. A checkbox
   acknowledges local storage/export behaviour. It creates a random seed and
   opaque session ID through browser crypto; no Math.random fallback is used.
2. createSession checks these fields. makeTrials(seed, set) reconstructs the
   complete ordered trials. The current trial is answers.length.
3. The page displays only Specimen A and Specimen B. Voting stays disabled until
   both real faces load. Before addAnswer, the page checks computed family,
   weight/style, size, kerning, tracking, optical/variation settings and widths.
4. addAnswer creates a new response prefix and validates it before the UI calls
   saveSession. For example, selecting Uncertain on the first banner trial stores
   the following projection, with actual numeric geometry replacing the example:

```json
{
  "trial": 0,
  "choice": "uncertain",
  "rendering": {
    "viewportWidth": 1440,
    "viewportHeight": 1000,
    "rootFontPx": 16,
    "pixelRatio": 1,
    "direction": "ltr",
    "paneWidths": [500, 500],
    "sizePx": 64,
    "facesReady": true
  }
}
```

The viewport/widths above are illustrative, not required fixed dimensions.
Both widths must agree within one CSS pixel; size must match the channel's rem
size at the recorded root size. A fabricated loaded flag in an edited export
does not prove actual rendering; import validates representation, not truth.

## Module exports and failure behaviour

protocol.ts implements these app-local exports:

- protocol and protocolSha256 expose the frozen snapshot and identity.
- Endpoint, Channel, CollectionSet, Choice, Origin and Trial describe accepted
  selections and reconstructed trials. They are not shared package APIs.
- ComparisonError exposes a fixed comparison.format/binding/order/render/selection
  message and code. Rejected values and native exceptions are not echoed.
- protocolCompatible(assets?) checks exact family, version, normal-400 capability
  and WOFF2 hash against the public manifest. Missing/changed faces return false.
- makeTrials(seed, set) checks the unsigned 32-bit integer seed and registered set,
  then returns deterministic pairs, copy indexes and repeatOf references.

session.ts implements these app-local exports:

- ComparisonSession, Answer and Rendering describe one bound response prefix.
  StoragePort is the getItem/setItem/removeItem interface; Saved distinguishes
  saved, empty, invalid and unavailable reads.
- storageKey is kanbien.font-comparison.session.v1. maximumFileBytes is the
  deliberate initial 128 KiB import cap, not a browser-storage guarantee.
- validateSession(value) checks closed keys, exact protocol identity, registered
  selections, opaque ID/seed, sequential answer indexes, permitted choices and
  bounded rendering values. It returns detached JSON; wrong bindings, gaps,
  extra answers, sparse arrays and malformed geometry throw fixed errors.
- createSession(input) creates a validated empty session. addAnswer(session,
  choice, rendering) returns the extended validated session, leaving its input
  unchanged. It cannot append beyond the declared trial count.
- exportSession(session) creates a JSON envelope with the full frozen protocol,
  hash and validated session. integrity is self-reported-unverified.
- importSession(text) checks byte cap, parse, exact envelope, protocol snapshot/
  hash and the complete session before returning a replacement candidate.
  It never writes storage. The UI requires confirmation before replacement.
- repeatSummary(session) returns agreed/disagreed/uncertain counts for answered
  mirrored trials. It does not alter or remove answers.
- readSaved(storage) distinguishes missing, malformed/stale and inaccessible
  data. It never deletes a bad entry.
- saveSession(storage, session) validates before attempting one owned-key write.
  false means the write threw; no retry or quota/permission cause is guessed.
- discardSession(storage) removes only the owned key and returns false if the
  removal throws. The page requires confirmation before calling it.

The browser keeps one session. Reloading the comparison URL, or returning to
this view through the selector, resumes a valid saved prefix. Starting another block requires explicit discard; export
first to retain it. Write failure leaves progress in memory with an unsaved
warning and working export. If the initial read throws, this mounted view makes
no storage writes, protecting an unknown existing value; export or reload to
retry. Failed deletion keeps current state. Unknown/malformed data blocks a new
start until explicit discard or validated, confirmed replacement.

A malformed import such as {"schema":"other"} produces a fixed rejection
message and no replacement. Imported rendering/identity claims can still be
forged; validation is not authentication or independent-person evidence.

## Privacy and evidence limits

No names, contact details, free text, response timings, analytics or uploads.
Exports include protocol font identities, random session ID, response-origin label
and rendering dimensions. No participant identity/deduplication or consent-study
administration is implemented. The checkbox acknowledges this local tool's
behaviour; it is not a substitute for an independently approved study protocol.

Self-report labels are unverified; agent/tool runs must choose test origin.
Browser smoke-test results are not human perception data and are not committed
as study responses. Anonymous here means names/scores are hidden from the
presentation and accessible labels, not from developer tools or export.

Reading comparisons intentionally include display faces already unsuitable for
product reading. Perception collection does not override those restrictions.
A higher personality contribution cannot approve an unsuitable reading font.
The [practical recommendation method](../../../../.agentic/03.product/design/standards/font-personality-calibration.v1.md)
does not require this legacy response-collection tool. Assessments use agent
typographic judgment, actual specimens, sources and explicit comparisons.
These exports do not independently validate ratings. Any future audience study
requires its own separately approved protocol; no such study is implemented.

## Checks and review

From the repo root, run npm run design:comparison:check for
[protocol/session/storage units](../../unit/font-comparison.test.ts).
The registered preview check also invokes them; its input list includes unit/.
[Browser tests](../../tests/font-comparison.spec.ts) now cover page/menu absence,
old-link fallback, retained direction/pairing parameters and untouched browser
storage. They do not exercise the retired collection interface.

See the [preview guide](../../README.md#anonymous-comparison-workbench) for the
removal boundary. Test success proves exercised software behaviour, not a valid audience
sample or the correctness of our personality interpretation.
