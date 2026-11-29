<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.migration.font-history-removal
version: 1
status: active
created_on: "2026-11-29"
updated_on: "2026-11-29"
layer: 03.product
domain: design.typography
disciplines: [frontend]
kind: migration-plan
purpose: Remove duplicate font-history snapshots while preserving current evidence and validation.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.review.font-personality.readme
  path: docs/03.product/design/font-personality/README.md
-->
# Remove duplicate font-history snapshots

retain: yes

User approved deleting the 24 files under the font-personality history folder.
They occupy about 15MB and are all committed; Git retains their original bytes.
Recovery commit: `1f77d2397f4bac06b3089aff35bb513e9d82d8b3`.

Reference inventory: `/tmp/kanbien-font-history-references.txt`, supplemented by
relative report links. Six tests use the old data; remove snapshot-only parity
assertions, retain current validation and explicit rejected-old-format cases.
Remove the unused test projection. Reports point readers to Git history;
the current font-personality README owns recovery instructions. No runtime alias.

Keep current ratings, assets, evidence, generated tokens and staged work intact.
Check the six affected test files, current token freshness, missing references
and unchanged staged tree. No browser, deployment, database or new checker.
No durable public namespace or architecture change; no new ADR is needed.

## Completed

Removed six JSON snapshots and eighteen PNGs: 15,362,344 bytes. Verified every
deleted blob exists at the recovery commit. Removed the unused test projection;
updated report links and the assessment workflow to use Git history instead.
Current ratings, assets, captures and generated tokens are unchanged.

Token freshness passes with zero outputs updated. Path retirement reports no
active old references; metadata and whitespace checks pass. The initial six-file
run passed41/47 cases; four failures used the wrong JSX test configuration and
two replacement assertions needed correction (19 records contain95 pairings;
old registry data changes typography version, not the envelope schema).
Only those six cases were rerun with the catalogue's actual configuration:
6/6pass in4.5s. The first41passes were reused; no browser or deployment suite.

The existing164-file staged candidate is unchanged. This cleanup remains
unstaged; the earlier commit coverage blocker is not repaired or bypassed here.
