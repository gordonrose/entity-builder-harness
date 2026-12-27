<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.plan.frontend-performance
version: 16
status: active
created_on: "2026-11-28"
updated_on: "2026-11-29"
layer: 03.product
domain: frontend.performance
disciplines: [frontend, architecture]
kind: implementation-plan
purpose: Deliver responsive catalogue pages, lightweight previews and reusable performance recording on the permanent local server.
portability: {class: source-only, targets: []}
used_by:
- id: product.readme
  path: .agentic/03.product/README.md
-->
# Fast pages and responsive controls

The catalogue should load promptly and respond immediately to edits. The target
is a usable page within one second, maximum two seconds, and visible action
results within 200ms, maximum 400ms. The permanent entry is
http://127.0.0.1:5194/. Saved designs and publications must survive the work.

This is the single implementation plan. The user retired the separate planning
layer, job catalogue, story/task templates and associated plan hierarchy on
2026-11-29. Execution uses the existing product workflow and completion standard.
Historical work and earlier proof remain in the session log (removed; see Git history);
the removed documents were archived before removal. No new planning machinery.

## Existing implementation

- Shared Contracts define operations, contexts, budgets and safe failures.
- The browser recorder, local collector and existing report/capture/compare
  command work together. Reports retain individual observations and source IDs.
- Authoring page recording covers initial readiness, opening settings, Text
  Field CSS selections and design switching, including applied region/shell frames.
- Scrollbar updates now group reads, skip unchanged writes and restore ownership.
- Three settings/provider values reuse unchanged inputs without bypassing validation.
- Selection/authoring/rendering package entries replace seven broad imports.
  Their catalogue-only dependency graph fell from 4,953,082 to 403,939 bytes.
  This is a source-loading reduction, not a measured browser-speed claim.
- The permanent service serves prepared frontend assets on 5194/5196, using the
  existing persistent API/database. Source editing remains an explicit dev mode.

## Implementation order

1. **Remove the abandoned planning machinery.**
   Remove `.agentic/BB.Planning/`, its active routing/taxonomy references and the
   redundant child planning documents. Keep this plan and the session history.
   Preserve useful execution, diagnostic, scope-control and performance rules.

2. **Connect the permanent preview.**
   Use the current `design:local` launcher and existing persistent database.
   Confirm a verified backup before restarting the chat-owned service.
   Load frontend configuration using the installed TypeScript-aware Vite loader.
   Confirm 5194 HTML, authoring JSON, metadata and report endpoints, and unchanged
   saved revision/settings digest. Do not alter saved/published settings.

3. **Share the preview settings connection.**
   Introduce one app-owned preview settings channel with checked messages,
   selected design/theme, full current settings, version matching, origin/source
   checks and acknowledgement after the frame applies that version. Reuse the
   existing public settings validator. Reject stale/wrong-source messages.
   Connect layout-region and shell examples, preserving their own edit messages,
   independent viewport, scale, scrolling, keyboard behavior and reload recovery.

4. **Start embedded examples without the full editor.**
   Select frame routes before importing App or its workspace, API, export and
   authoring providers. Expose one small specimen entry from the app package.
   Region and shell routes share the selected settings scope and readiness
   connection. Keep existing documented routes and public root compatibility.

5. **Finish page/action recording.**
   Connect root/layout and the other catalogue page layouts through the existing
   adapter. Essential frames participate in page/design readiness only after the
   matching settings acknowledgement and fonts/drawing opportunity.
   Capture input timestamps at actual actions; never delay/replay real handlers.
   Cover settings opening, CSS selection and design switching; distinguish prompt
   Save/Publish feedback from confirmed remote completion and failure.
   Use existing read-only requests and controlled fixtures for write behavior;
   live proof must not modify the user's saved data.

6. **Reduce remaining startup cost.**
   Keep optional legacy capture and large reference data off ordinary startup
   where their real consumers allow it. Preserve usable Save/export readiness.
   Inspect generated styles/fonts before changes; split optional output only at
   its existing producer and preserve all supported selected designs.
   Measure actual built initial JS/CSS and deferred chunks from Vite manifests.
   Extend existing import/size owners rather than adding another checking engine.

7. **Verify the real page and retain reports.**
   Use one resource-limited browser and focused interactions against 5194.
   Confirm root/forms/navigation, selected design/theme propagation, frame
   reload/update, normal editing, focus and scrolling. Capture timings through
   the installed recorder and read/save them through the existing command.
   Measure repeat visits and repeated actions separately; preserve conditions,
   incomplete observations, errors and outliers. Correct current regressions
   that prevent this handoff. Reuse existing proof for unchanged components.

8. **Protect and hand off the working system.**
   Register the affected focused fixtures and output check in the existing
   selector; update current frontend guidance and actual generator consumers.
   Connect the identified consumer preview through its real ready/error boundary.
   Keep 5194 running under systemd. Update this plan with actual results, report
   paths, changed source identities, check cost and any measured target misses.

## Code owners and boundaries

| Responsibility | Existing owner and intended change |
| --- | --- |
| Shared measurements and reports | `platform/contracts/src/frontend-performance/`, `platform/frontend/browser/`, `platform/observability/`; retain one recorder/statistics pipeline |
| Catalogue page integration | `apps/design-system-authoring/frontend/src/inspection/FrontendPerformance.tsx`, private coordinator, page layout and actual settings/actions |
| Frame startup and current settings | App `specimens/`, `pages/RegionSizingFrame.tsx`, `pages/ShellFrame.tsx`, product `frontend/main.tsx` and declared app exports |
| Data and style loading | Public `packages/design-catalogue/` entries and existing generated-output producers; no hand-edited generated CSS |
| Local HTTP/source identity | Existing product Vite plugin/source helper, public browser transport and Vite configuration |
| Permanent local service | Existing launcher and approved unit `kanbien-design-preview.service`; no database replacement or provisioning |
| Polling and output checks | Existing `scripts/03.product/frontend/performance/`, design ownership policy and check-selection catalogue |

Before changing a step, compare its expected inputs with the current source.
Record necessary discoveries here; keep unrelated cleanup as short follow-up
notes. Implement actual dependencies together. Do not add templates, worker
protocols, job definitions or new universal validation machinery.

## Measurements and acceptance

Performance reports are useful observations, not proof that every device or
scenario meets the targets. Existing v1 reports remain provisional, with
numerical medians/maxima/deltas and explicit missing evidence. Do not introduce
a new reporting version solely to label this work accepted.

The original Windows-browser baseline was never captured. It cannot be
recreated by changing a flag or presenting synthetic data as user observations.
Retain the current starting report for subsequent improvements. Any historical
comparison must run the same scenario against preserved source with identical
settings and conditions, clearly labelling the environment.

For this delivery, completion means the permanent root page is usable, the
selected design reaches its examples, the lightweight frames update correctly,
normal actions work, real observations reach the polling command, and the
affected checks pass. Record measured action/page target misses and correct
in-scope causes. Precision is application readiness plus a drawing opportunity,
not physical display measurement. Browser tests prove only exercised behavior.

More ambitious statistical claims need separate evidence for observer overhead,
normal variation, sample sufficiency and policy compatibility. They are not a
prerequisite for a useful saved starting report and must not silently expand
this delivery into a new statistics project.

## Verification and preservation

Use existing package compilers and focused tests for changed contracts/modules.
Use one browser at a time with tracing off and bounded resources. Polling reports
does not launch a browser. Run only source-invalidated proof again; do not repeat
unrelated browser, deployment, AWS or database suites.

Before restarting the approved permanent service, verify its account, worktree,
ports and persistent configuration; retain a private verified database backup.
Compare read-only saved revision/settings digests across restart. Never clear
browser storage or issue Save/Publish against user data for a performance test.

Keep no temporary-server URL as the final product handoff. The acceptance URL
is http://127.0.0.1:5194/.

## Current execution results

Delivered on 2026-11-29 at http://127.0.0.1:5194/. All eight implementation steps
above are complete for the stated delivery boundary. The retired planning
hierarchy is gone; this document is the current plan and completion record.

### What changed

- Region/shell examples use one checked parent connection and a small public
  specimen entry, without another editor/workspace/API bootstrap in each frame.
  Settings/theme updates acknowledge their exact version after content commits.
- Saved baselines no longer mount legacy catalogue defaults just to prepare an
  export. Typography calibration styles load with typography consumers instead
  of every page; the original full stylesheet remains available for compatibility.
- The permanent launcher serves prepared builds. `design:local:dev` retains source
  development. The existing persistent connection and API proxies are unchanged.
- The recorder now covers the authoring layouts, matching frames and separate
  Save/Publish feedback/completion. Cross-page context identities no longer
  collide. Both products reuse the checked public loopback transport.
- The existing command reports prepared JS/CSS sizes and checks output ceilings;
  the existing selector owns all three focused verification entries.

### Actual observations and limits

One headless Chromium at a time, 1440 × 1000, tracing off, in this WSL environment.
These are local observations, not the absent original Windows baseline or a
guarantee for every machine, design and route.

| Recorded operation | Completed samples | Median | Worst |
| --- | ---: | ---: | ---: |
| Root/layout page ready | 2 | 1,400ms | 1,669ms |
| Forms page ready | 3 | 897ms | 1,148ms |
| Navigation page ready | 1 | 820ms | 820ms |
| Surfaces page ready | 1 | 848ms | 848ms |
| Open settings, across exercised pages | 15 | Per-page: 50–138ms | 218ms |
| Text Field CSS selection | 1 | 122ms | 122ms |

All observed pages were below the two-second maximum; all observed actions were
below 400ms. Root visits and some Forms/settings observations missed the stricter
one-second/200ms targets. No universal performance acceptance is claimed.

The actual CSS edit changed preview padding immediately from 14px to 8px.
Root/forms/navigation/surfaces rendered without browser errors. Region reload
and theme propagation worked; shell theme changes preserved typed notes.
No Save/Publish or other business-data writes were issued. Design One remains
revision 1 with its original settings digest; the verified private backup is
recorded in the session log. The systemd service remains active on 5194/5196.

The consumer correctly reports that no published Design One version exists.
Its successful ready/recording path was verified with a browser-intercepted
publication fixture, not by publishing or altering user data.

Prepared static-entry output: JS 427,515 bytes (132,054 Brotli), CSS 504,057 bytes
(49,932 Brotli), compression quality 4. There are 79 deferred JS/CSS assets.
These counts follow static manifest imports, not all dynamically awaited route
downloads or fonts. They are regression ceilings, not proof of latency.

### Retained evidence and reuse

- Reports: `.cache/frontend-performance/2026-11-29-final/reference.json` and
  `permanent.json`; separate `consumer-fixture.json` contains controlled consumer
  evidence. These private ignored files survive this process, not checkout loss.
- The live permanent report contains 8 documents, 5 contexts and zero rejected
  batches after the identity fix. It also retains 29 dropped/unattributed
  observations, including early browser metrics without a selected context.
  Comparisons correctly remain inconclusive; losses are not removed to obtain
  an acceptance label. Individual completed timings and summaries remain visible.
- Saved-report reading/comparison and real collector polling work without a
  browser. Comparison output was checked at `/tmp/kanbien-performance-comparison.json`;
  it is a functionality proof, not evidence of an improvement between these runs.
- Both production builds pass. Registered `design-ownership`,
  `frontend-performance-local` and `frontend-performance-output` pass with zero
  findings: 28.86 seconds command execution, 60.01 seconds including selection.
  Exact proof is `.cache/test-runs/20261129T124032Z-1a1f69e31ffe4e40a169af1ed9e8d70f/report.json`.
  Diagnostic source coverage passes with zero findings; whitespace passes.

Poll with `bash scripts/03.product/frontend/performance/script.sh report --origin
http://127.0.0.1:5194`. Use `capture --origin ... --out /absolute/new-report.json`
to save a new report, and `compare --before /absolute/reference.json --after
/absolute/new-report.json` to inspect like-for-like evidence. Captures refuse
overwrites. The collector is in memory: capture before restarting the service.

After future code changes, build both product workspaces before restarting
`kanbien-design-preview.service`; `design:local` intentionally does not compile
on startup. Source/output changes invalidate old source-bound proof. Reuse the
existing command and checks; do not restore the retired planning framework.
