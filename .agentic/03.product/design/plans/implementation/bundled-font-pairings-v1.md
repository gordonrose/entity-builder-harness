<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.bundled-font-pairings-v1
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: plan
purpose: Track bundled font catalogue implementation, paired typography and loading proof.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Bundled font pairings v1

User approved the self-hosted font slice on 2026-11-04. Use this chat's recorded
design worktree; do not change the IDE's unrelated worktree. No commit, deployment,
remote runtime font service, persistence or silent default changes.

## Milestones

- [x] W1: Establish governed contract, source research and predicate inventory.
- [x] W2: Install exact font dependencies and review metadata/assets/licences.
- [x] W3: Extend catalogue validation and deterministic asset generation.
- [x] W4: Add two compatible web pairings per profile and preview load feedback.
- [x] W5: Prove unit/type/browser/public asset consumers and production build.
- [x] W6: Guides, preparation, selected final checks and handoff.
- [ ] W7: User visual acceptance.

## Sources and dependency decision

Fontsource official installation/variable guides and Google Fonts metadata reviewed.
Six package versions read from npm: lora, playfair-display, inter, space-grotesk,
jetbrains-mono 5.3.0; source-sans-3 5.3.1. All declare OFL-1.1. Inspect installed
metadata and notices before trusting range/style declarations. These fonts are
curated proposals, not universal interpretations of brand personality.

## Consumer and diagnostic predicate inventory

| Observed alternatives | Owner -> consumer | Planned proof |
| --- | --- | --- |
| Catalogue v1/unknown versus explicit v2; local versus bundled; malformed/extra keys | font-catalogue schema -> generator | Unit shape/version/canary fixtures |
| Package absent/read failure, malformed metadata, identity/version/licence mismatch versus exact dependency | asset resolver -> generator | Injected dependency-root fixtures and actual installed packages |
| Unsafe source path/URL, absent face, unsupported range/style/subset, invalid WOFF2/header/hash versus matching file | asset resolver -> CSS/manifest | Negative asset fixtures, no writes on failure |
| Missing/incorrect notice versus retained original notice | builder -> public licence asset -> app link | Notice integrity and production URL tests |
| Pairing permitted request fits every face versus missing style/weight | existing profile and resolved capability validators -> variants | All choices plus incompatible-font counterexamples |
| Browser absent API, empty face results, pending, resolved faces, rejection versus ready | FontLoadingStatus -> visible polite status | Real delayed/failed route tests and loaded-face assertions |
| Selection changed/unmounted while pending versus current completion | effect cleanup -> status | Controlled font-request race |
| No selected web font versus selected pairing; original design restoration | generated manifest -> preview | No eager loads, all families, both designs, narrow/RTL/zoom |
| Dependency bytes changed versus frozen proof | check selector runtime + font asset manifest | Build before freeze, exact package inputs, selected checks |

Reuse existing source reader, object/key guards, typography weight validation,
profile capability checks and generated-output freshness. Keep fixed closed codes
and logical locations; no raw paths/errors in diagnostic messages. Extend the
existing package/browser check identities rather than add a parallel test system.
The user's chat-scoped diagnostic-adoption exception remains active; the newer
Core/ledger machinery is not available here and is not imported from the other task.

## File/API ownership

Source: font-families.json, font-catalogue.json and sixteen profile pairing arrays.
Build-only: font catalogue schema and asset resolver through buildTokens.
Generated browser exports: fontAssets metadata; CSS declarations and licence text.
Runtime: native preview-only FontLoadingStatus, existing provider/components unchanged.
Guides: package public exports, token schema, preview controls and governed standards.
No production application or platform/config changes.

## Evidence

W1-W6 complete. W7 remains independent of automated checks.

Source review found Source Sans 3 package 5.3.1 LICENSE/metadata attribute Google
Inc., whereas upstream OFL retains Adobe's reserved-name/copyright notice.
Preserve both the package's entire notice and the upstream copyright line,
reviewed at google/fonts commit 4013637d2e1a67ceb8b0a50957bbbff41a27d0f6,
ofl/sourcesans3/OFL.txt. Font bytes are unchanged. This is conservative notice
preservation, not legal certification. Other font copyright lines match package
notices; their pinned licence hashes remain unchanged.

Development evidence (final selected verification pending):

- /tmp/webfont-install.log: six exact packages installed, npm audit reports zero
  vulnerabilities. Reviewed actual package metadata, nine WOFF2 assets, OFL
  notices and upstream Source Sans attribution; no font binaries modified.
- /tmp/webfont-package-development.log: strict tool type check caught a narrowed
  unknown-array property inside a callback; corrected using a stable local.
  A rejected patch syntax attempt made no edits; the corrected patch was applied.
- /tmp/webfont-package-development-3.log: 40 unit/component + 5 boundary PASS.
  /tmp/webfont-package-development-4.log and -5.log: 41 + 5 PASS after adding
  unprofiled bundled-capability and notice checks. Types/generated freshness pass.
- /tmp/webfont-browser-development.log stopped at strict test string-set typing;
  fixed its Set<string> annotation, not the asset hash assertion.
- /tmp/webfont-browser-development-2.log: 54 pass, 2 fail. Closed details sample
  nodes eagerly loaded six normal fonts; production Warm Heritage fetched seven
  faces instead of three. Corrected actual sample mounting to depend on the panel
  being open; did not relax download-count or byte-integrity assertions.
- /tmp/webfont-browser-development-3.log: 56 Chromium tests PASS (2.1m), including
  all six loaded families, delayed/failing/obsolete loads, API gaps, both layouts
  under narrow RTL/enlarged stress, same-origin byte hashes and a real production
  Vite preview serving font and notice assets.
- Final review split stress cases per design, retained all 164 profile/pairing/
  scale combinations and moved duplicate scale assertions into one focused case:
  final browser suite has 58 cases. Upstream attribution and same-buffer metadata
  parsing changes still require final proof.
- New declared consumed inputs: six Fontsource runtime packages for each design
  check and preview dist for browser proof. design:browser builds public package
  and production preview first. Build both before preparation to avoid uncertain
  input receipts; no source/font fetch during token generation.
- README skill used for bounded actual exports, source formats, source-update
  procedure and active preview states. Legacy v1 retained as historical contract.
  No changes to the unrelated observability worktree or dormant RAG machinery.

Final evidence:

- /tmp/webfont-freeze-build.log: public package and actual Vite production
  preview built before preparation; nine hashed WOFF2 files and the retained
  notice asset emitted. No runtime/source/font fetch by the generator.
- /tmp/webfont-preparation.log: full task preparation PASS, including changed
  root commands, lockfile and check catalogue; zero selector findings.
- /tmp/webfont-final-verification.json is empty: that attempt exited 143 before
  a final report. Reconciled its process state before retrying unchanged inputs
  in a persistent terminal. No interrupted batch accepted as a pass. The runner
  independently revalidated four genuine per-check passes retained by that run.
- /tmp/webfont-final-verification-retry.json: PASS, zero findings; 41 local check
  instances passed (37 executed, four matching passes reused). Seventeen later
  container/deployment/live-acceptance checks remained deferred. Elapsed
  1380.457586 seconds; execution 1242.647647 seconds. Final input-identity sweep
  passed. No timeout, assertion, stage or proof-input exclusion was weakened.
- Final design checks: 41 unit/component and five boundary tests, strict package/
  tooling/public types, generated freshness, public build, strict preview/Vite
  production build and 58 actual Chromium tests PASS. Browser coverage includes
  all 164 approved variants, six loaded families, selected response byte hashes,
  normal/italic loading, failure fallback geometry, obsolete completions, API gaps,
  both designs under narrow RTL/enlarged stress and actual production notice URLs.
  Unit tests verify all nine pinned assets. Check-selector regression also passed
  all 80 tests. Browser libraries remained
  confined to the previously recorded process-local temporary library path.
- Full metadata PASS for 1,459 artifacts; 121 relative links across 19 design
  Markdown files resolve; whitespace PASS. The public README web-font example
  was rendered through compiled exports and its requested family, weight, size
  and leading asserted. No hand-edited generated output.
- Fresh live Chromium smoke after rebuild: HTTP 200 at
  http://127.0.0.1:5174/typography, Warm Heritage -> Lora / Source Sans 3 reports
  Fonts ready, three successful same-origin WOFF2 responses, no page errors.
  Existing port 5173 process was left alone. URL depends on the live process.
  /tmp/webfont-preview-controls.png and /tmp/webfont-specimen.png inspected as
  review candidates, not user acceptance. Reload restores original defaults.
- Only tracker/session handoff prose changed after final runtime proof. No
  package, app, generated asset, dependency, check implementation or catalogue
  changed afterward. The report precedes the final handoff prose updates.
  No commit, merge, push, deployment, platform/config adoption or persistence.
  This is a versioned extension of the existing design-configuration boundary,
  not a new architecture layer. Chat-scoped diagnostic exception remains explicit.
