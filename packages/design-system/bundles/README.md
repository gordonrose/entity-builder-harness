<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.bundles.readme
version: 3
status: active
created_on: "2026-11-15"
updated_on: "2026-11-27"
layer: 03.product
domain: design-settings-portability
disciplines: [frontend, architecture]
kind: readme
purpose: Explain named design ZIPs, validated settings, font assets and browser-session application.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->
# Named design presets

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

Use a design ZIP to move an appearance from the catalogue preview to the brochure
without making the brochure depend on the catalogue. Both apps expose **Design
presets**. Enter a name and optional description, then Export ZIP. For example,
`Harbour Editorial` downloads as `harbour-editorial.zip`; its name is stored
inside the archive independently of its stable preset ID.

In the other app, open the same menu, choose the ZIP, review its name/source/font
count, then Apply imported preset. Imported names appear in Active design preset.
Matching IDs require a choice between replacing the local preset and making a
copy. Matching names alone never replace anything. Export can rename a preset
without changing its identity. Copy creates a new ID and preserves provenance.

## What travels

The v1 ZIP contains `manifest.json`, `settings.json`, required `fonts/font-N.woff2`
files and their `licences/font-N.txt` notices. Authoring references are embedded
in settings.json. It includes resolved typography and layout variables, selected
colour definitions/theme, action and shadow policies, optional field appearance, registered regions/shells
and a page-layout policy when present. It does not contain executable scripts,
stylesheets, the catalogue, article content or application behaviour.

Optional settings.fields is a validated FieldPolicy; old ZIPs without it stay
valid and use default fields. New readers reject invalid fields rather than
partially applying a preset. Field capture uses the saved baseline, including
from preview layout frames, never live field drafts, entered text or errors.
The brochure preserves imported field settings for re-export; it does not yet
have a form specimen. Older readers need this additive extension to read new
ZIPs containing fields. See the [field guide](../07.components/Fields/README.md).

Capture takes a saved configuration supplied by the app, not a reconstruction
of the visible screen. Save a green field border, preview a blue draft, then
export: the ZIP contains green. Changing pages, opening properties or inspecting
a narrow viewport does not change that saved snapshot.

The catalogue's PreviewExportSource (retired app example)
assembles existing successful session saves over imported/product defaults.
The brochure's BrochureExportSource (retired app example)
supplies its selected/imported configuration; its page-local primary/theme
changes are not saves and are excluded. Both register their reader explicitly.
Shared code does not search for app classes, inspect an arbitrary iframe or watch
DOM mutations. A missing reader fails export instead of inventing settings.

For compiled defaults not available as structured settings, the app may own an
isolated, hidden provider scope and pass its element to readDesignTokens. The
helper reads only the closed token names from that element. It never chooses the
element or measures the active viewport. Imported tokens already have their
original font names; temporary loaded-font aliases are not captured.

Existing Save buttons remain tab-session operations, not product writes.
Exports preserve requested role/step relationships and responsive maps, not
theme-dependent contrast repairs or current pixel geometry.
Legacy region/shell lab experiments have no Save operation; exports retain their
registered/imported maps, not those unsaved experiments.
Imported-preset colour/typography saves use separate scopes from product saves.
Per-preset reset
revisions persist in the existing workspace cache, so reload and switching retain
saved overrides; explicit reset/replacement restores that preset's baseline.
Old automatic draft-cache records remain untouched but are not read as saved
configuration. The new export cache preserves validated snapshot identity/name;
each export refreshes configuration from the explicit reader.
Resolved palettes without composer source anchors can render and change supported
themes, but cannot promise an editable original relationship. The brochure
disables its primary picker in that case; the composer can establish a new source.

## Files and public entry points

- [archive.ts](archive.ts): `readDesignBundle(bytes)` returns a `DesignBundle`
  containing validated settings, `BundleFont` metadata and bounded file bytes.
  `writeDesignBundle(bundle)` returns ZIP bytes after validating its own output.
  `bundleFilename(name)` creates a safe default download name. `bundleLimits`
  exposes the format's admitted resource limits.
- [validate.ts](validate.ts): `validateDesignSettings(raw)` validates the complete
  portable record, delegating existing colour, action, shadow and layout checks
  to their owners. It is the archive/authoring admission function.
- [capture.ts](capture.ts): `captureDesignSettings(snapshot, previous)` validates
  an explicit DesignCaptureSnapshot (settings without ID/name/description),
  retaining those identity/label fields from previous, or creating an ID and
  Untitled design label on first capture. No page discovery occurs.
  `readDesignTokens(scope)` returns the validated closed token map from the
  caller-owned Element; detached/unconfigured scopes fail rather than supplying
  placeholder values.
  `collectDesignBundle(settings, licenceUrl, existing)` fetches only the needed
  same-origin font faces and notices, or reuses verified imported files. It
  returns a bundle ready for writing; failure does not substitute system fonts.
- [browserStore.ts](browserStore.ts): internal session namespace, IndexedDB
  transactions, saved-export caching and staged FontFace decoding. It is not a
  public application persistence API or a server client.
- [Workspace.tsx](Workspace.tsx): `DesignBundleWorkspace` loads local presets,
  stages assets and applies the selected settings through the shared runtime
  context. Its source prop explicitly names the host product/design.
  `useDesignBundleCapture(source, read)` registers one saved-settings reader;
  read receives the previous snapshot for identity/labels and returns validated
  settings. Cleanup unregisters it. Multiple readers fail rather than silently
  competing. This hook belongs in an app-owned adapter, not each specimen.
  `DesignBundleControls` supplies the native dialog, naming, download,
  review and collision controls. These are tooling chrome, not product components.
- [bundles.css](bundles.css): isolated tooling-dialog styles.
- [index.ts](index.ts): re-exports the non-React public functions above; no second
  implementation. Internal archive/hash/storage helpers are intentionally not an
  additional supported API.

Import tools from `@kanbien/design-system/bundles`, React tooling from
`@kanbien/design-system/bundles/react`, and its stylesheet from
`@kanbien/design-system/bundles/styles.css`. The ordinary package entry contains
no ZIP library, asset fetching, catalogue or browser-storage dependency.

Migration: the former implicit captureDesignSettings(source, previous, aliases)
call is replaced by an explicit snapshot. The two repo consumers now register
their readers; the old page-discovery fallback is intentionally not retained.

The ordinary entry exposes `DesignSettings`, `validateSettingsAppearance`,
`settingsVariables`, `DesignSettingsScope` and `useDesignSettings`. Their
implementations are [settings.ts](../settings.ts) and
[DesignSettingsScope.tsx](../04.providers/DesignSettingsScope.tsx).
Appearance validation checks the values the ordinary renderer consumes. Colour
data remains owned by the separate colour entry and is validated there before
painting. It is **not** a replacement for full bundle admission. Do not apply
untrusted archive JSON using only appearance validation.

## Another consumer

Illustrative app integration, not an additional existing app:

```tsx
import {DesignBundleWorkspace, DesignBundleControls, useDesignBundleCapture}
  from '@kanbien/design-system/bundles/react';
import {captureDesignSettings} from '@kanbien/design-system/bundles';
import type {DesignSettings} from '@kanbien/design-system';
import '@kanbien/design-system/bundles/styles.css';

const host = {productId: 'my-product', designId: 'default'};
function SavedExportSource({saved}: {saved: DesignSettings}) {
  useDesignBundleCapture(host, previous => {
    const {id, name, description, ...snapshot} = saved;
    return captureDesignSettings(snapshot, previous ?? saved);
  });
  return null;
}

<DesignBundleWorkspace source={{productId: 'my-product', designId: 'default'}}>
  <SavedExportSource saved={savedDesignSettings}/>
  <DesignBundleControls licenceUrl={fontLicencesUrl}/>
  <ExistingProductApp/>
</DesignBundleWorkspace>
```

The illustrative savedDesignSettings value is the app's validated saved snapshot,
not its live draft. Existing consumers above show how defaults and saves are
assembled without a new global store. The app supplies its ordinary registry,
styles and font notices. Existing
providers apply imported typography/layout, colours, actions and lighting; local
policy changes override the imported baseline. Native product/design IDs remain
the host identities. The bundle's source IDs are provenance only. The brochure
does not look up font ratings or catalogue recipes to render an imported preset.

## Admission, storage and limits

V1 deliberately uses stored ZIP entries: WOFF2 is already compressed. It rejects
deflated/repacked archives, ZIP64, encryption, comments, unsafe/duplicate paths,
unexpected files, invalid settings, missing/unreferenced font files and SHA-256
digest mismatches. Maximums: 20 MiB archive, 24 MiB total entry data, 2 MiB per
entry, 128 KiB per JSON file, 64 files, 30 font faces. Stored/local offsets and
sizes are checked before the ZIP library allocates output. Digests detect changes;
they do not establish that an untrusted sender or licence claim is authentic.

All required fonts decode before activation. Font families receive stable local
aliases to avoid collisions with a product's installed fonts. Neither decoding
nor a failed IndexedDB transaction replaces the active design. JSON settings
fail with fixed design.settings; malformed archives fail with design.bundle;
the UI displays fixed messages rather than rejected values or raw errors.

Selection is tab-session scoped. ZIP/font bytes and reset revisions are cached
in IndexedDB under a session namespace; saved export JSON uses sessionStorage.
Old workspaces without reset revisions load at revision zero. Cached bytes may outlive a
closed tab, but a new session does not automatically select them. Browser site
data clearing removes that cache. File export is the durable sharing mechanism.
There is no cross-origin automatic save/sync, backend or repository write.

## Proof and governance

Run `npm run design:bundles:check` for contract/ZIP tests and
`npm run design:bundles:browser` for the isolated two-app browser proof (ports
5193/5194). Build the changed shared/catalogue packages first. The normal single-
app browser configuration excludes this two-server test; the selector registers
its separate command. Ownership guards reject archive/catalogue back-edges.

The [product-owned standard](../../../.agentic/03.product/design/standards/product-owned-designs.v1.md)
owns the portability boundary; the
[tracker](../../../.agentic/03.product/design/plans/migration/product-design-catalogue.md)
records actual proof, failures and remaining limits. Scanner success is not
accessibility conformance; arbitrary font licensing, human usability and other
browsers are not established by these software checks.
