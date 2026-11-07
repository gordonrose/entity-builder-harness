<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.font-catalogue-v2
version: 3
status: active
created_on: "2026-11-04"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define pinned bundled font assets, capability validation and font-loading inspection.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Font catalogue v2

The [marketing extension](marketing-typography.v1.md) now owns catalogue v3,
80 bundled families and static-face support. This document retains the original
variable delivery contract and obligations extended there; its earlier counts
and v2-only source shapes describe the preceding slice.

## Scope and source ownership

Extend [v1](font-catalogue.v1.md) with explicit bundled delivery. Local fonts keep
their existing unknown-availability semantics. Retain the three local entries
and unprofiled design defaults. The initial six reviewed families are extended through the same explicit,
exact-version Fontsource/OFL review path. The five-position catalogue adds
seventeen stronger display/reading families (23 total); the source catalogue,
not a second prose whitelist, owns their exact identities. Preserve OFL notices, package
version, installed asset checksums and Latin-only coverage. Custom variation axes,
remote stylesheet/CDN loading, non-Latin subsets and persistence remain deferred.

Catalogue v2 owns permitted requests and bundled source descriptors; font-families
owns ordered fallback stacks. Profile pairing IDs remain explicit, with all
profile-permitted weights supported by every approved heading font. The current [profile contract](brand-profiles.v2.md) requires three recommended
bundled pairings per profile and explicitly changes the recommended defaults.
Retain labelled old choices for compatibility. No asset addition alone may
silently change a registered design or bypass a profile's weight/style limits. Do not infer capabilities from a familiar family name.
Validate bundled face requests in unprofiled designs as well; selecting a bundled
family outside a brand profile cannot bypass its supplied weights/styles. Keep
legacy local/generic typography flexibility when no bundled face is requested.

## Asset and generation contract

Bundled entries reference a pinned @fontsource-variable/<safe-id> dependency,
an exact version, Latin subset and installed normal/italic variable faces.
Only declared CSS/package paths within that package may be read. Validate package
identity/version/licence, metadata capabilities, CSS face family/style/weight
range, WOFF2 file existence/header and licence notices before any output writes.
Reject traversal, arbitrary URLs, unsupported styles/ranges, missing assets,
mismatched versions and stale hashes. Keep read/parse/validation errors distinct
and fixed; never echo rejected paths or native exceptions.
Record a reviewed copyright line and its reference for every bundled source.
Normally this is the exact first line of the package LICENSE. If a distributor
notice omits the upstream author, retain the complete original notice and append
the upstream copyright from an immutable google/fonts commit reference. References
are provenance text only, never fetch targets or CSS URLs. Review authenticity;
string/hash validation alone cannot establish legal provenance.

Copyright metadata may preserve literal angle-bracketed email addresses from
the original notice. Only the narrow email shape accepted by the schema is
allowed; other angle brackets/markup and control characters still reject.
This is plain provenance text, not HTML. Never edit the original LICENSE to
remove contact details merely to satisfy metadata validation.

The normal npm installation supplies font packages. Token check/write commands
must never fetch fonts or repair dependencies. Generate deterministic
font-faces.css, font-assets.ts and font-licenses.txt through the existing builder.
The public stylesheet imports the generated face declarations. CSS URLs resolve
through pinned dependencies so Vite bundles and serves assets from the app origin.
The public font-licenses.txt entry is consumed as an asset by the preview and linked
for readers; production consumers must preserve and deliver notices too.

Declare font-display: swap. Font declarations do not preload every family; only
used faces should be requested. Keep the system fallback order available while
loading or after failure. Generated metadata describes files and capabilities,
not a claim that a browser has loaded them.
Mount font catalogue sample text only when its inspection panel is open; a closed
details element alone must not be assumed to prevent browser font requests.

## Preview and proof

The preview owns a loading/ready/failed state for the active bundled pairing,
checked through actual FontFaceSet.load results for requested Latin text, normal
heading/body and emotional italic quote faces. Empty results, rejected loads or
unsupported browser APIs must not report ready. Cancel obsolete observations on
selection/unmount; a slow previous selection cannot overwrite the current state.
Use fixed explanatory messages, not raw network errors. No automatic source writes.

Prove catalogue/version/path/range/asset/licence rejection before writes; actual
public CSS and licence export resolution; matching locked dependency identities;
all approved profile choices and preserved original defaults. Chromium must show
same-origin WOFF2 responses, matching loaded faces, no Google/CDN requests, no
eager catalogue-wide font fetch, delayed loading and failed-load fallback,
selection-race isolation, RTL/narrow/zoom containment and production asset URLs.
Screenshot candidates are not human approval. The chat-scoped diagnostic exception
remains explicit; no newer record adoption claim.

Sources reviewed 2026-11-04:
[Fontsource installation](https://fontsource.org/docs/getting-started/install),
[variable fonts](https://fontsource.org/docs/getting-started/variable) and
[Google font metadata](https://github.com/google/fonts/tree/main/ofl).
Use the [tracker](../plans/implementation/bundled-font-pairings-v1.md).
