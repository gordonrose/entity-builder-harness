<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.bundles.readme
version: 4
status: active
created_on: "2026-11-15"
updated_on: "2026-11-27"
layer: 03.product
domain: design-settings-portability
disciplines: [frontend, architecture]
kind: readme
purpose: Explain retained portable design archives, explicit capture and validation without retired browser consumers.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->

# Portable design ZIPs

This module lets an application read or write a bounded ZIP containing a design's
appearance and required font files. The application supplies saved settings;
shared code does not discover a page, save a draft, or publish a design system.

The former brochure/preset menu, React workspace and browser cache are retired.
They are not part of the current authoring application. The retained library
functions and package-level contracts below remain available; they do not imply
that import/export controls exist in the catalogue UI.

## Files and public entry points

Import the following from `@kanbien/design-system/bundles`:

- [archive.ts](archive.ts) implements `readDesignBundle(bytes)`, which returns
  validated `DesignBundle` settings, `BundleFont` metadata and bounded file bytes.
  `writeDesignBundle(bundle)` returns ZIP bytes after checking its own output.
  `bundleFilename(name)` makes a safe suggested download name; `bundleLimits`
  exposes the admitted archive, entry and font limits. `DesignBundle` and
  `BundleFont` are TypeScript descriptions, not extra runtime operations.
- [validate.ts](validate.ts) forwards `validateDesignSettings(raw)` to the
  neutral contract owner. It validates the complete portable settings record,
  including the existing colour, action, shadow, field and layout contracts.
- [capture.ts](capture.ts) implements `captureDesignSettings(snapshot, previous)`.
  A `DesignCaptureSnapshot` is settings without ID, name or description. Capture
  validates that explicit object, keeping the previous identity/labels or making
  a new ID and an `Untitled design` label. It does not inspect application state.
  `readDesignTokens(scope)` reads the closed token set from the caller-supplied
  element's owning document; it never chooses a specimen or viewport.
  `collectDesignBundle(settings, licenceUrl, existing)` collects required
  same-origin font faces/notices, or reuses imported file bytes. Missing or
  ambiguous faces reject rather than silently substituting a system font.
- [index.ts](index.ts) re-exports those functions and types; it is not another
  implementation. Internal hash/ZIP helpers are not additional supported APIs.

There is no retained `bundles/react` or `bundles/styles.css` entry. Applications
own their controls, file download/import, storage, font activation and failure UI.
The ordinary design-system renderer does not acquire an archive or browser-store
dependency merely because this optional entry exists.

## What travels

A v1 ZIP contains `manifest.json`, `settings.json`, required
`fonts/font-N.woff2` files and their `licences/font-N.txt` notices. Settings include
resolved typography/layout variables and admitted optional appearance policies.
They do not include scripts, stylesheets, article content, a catalogue or app
behaviour. Old records without optional field settings remain valid; malformed
supplied settings reject instead of being partly applied.

Capture the application's saved configuration explicitly. A green saved border
and a blue unsaved preview should produce a ZIP containing green: the application
must pass the saved object, not reconstruct it from the displayed DOM. Viewport
inspection and page-local state are not automatically saved or captured.

## Example: prepare bytes from an app-owned saved value

This is an illustrative integration, not an existing route or download button:

```ts
import {captureDesignSettings, collectDesignBundle, writeDesignBundle,
  bundleFilename, type DesignBundle} from '@kanbien/design-system/bundles';
import type {DesignSettings} from '@kanbien/design-system';

async function exportSaved(saved: DesignSettings, previous: DesignBundle | null) {
  const {id, name, description, ...snapshot} = saved;
  const settings = captureDesignSettings(snapshot, saved);
  const bundle = await collectDesignBundle(settings, '/font-licences.txt', previous);
  return {filename: bundleFilename(settings.name), bytes: await writeDesignBundle(bundle)};
}
```

The application supplies a validated saved value and a same-origin licence URL.
It decides how to download the returned bytes. Font collection needs the owning
browser document and readable font rules; it is not a Node-side catalogue lookup.
For import, use `readDesignBundle(bytes)` before any application-owned activation.
A returned archive does not itself replace the current design or write storage.

## Admission and limits

V1 uses stored ZIP entries: WOFF2 is already compressed. Readers reject deflated
or repacked archives, ZIP64, encryption, comments, unsafe/duplicate paths,
unexpected files, invalid settings, missing/unreferenced font files and SHA-256
mismatches. Limits are 20 MiB per archive, 24 MiB total entry data, 2 MiB per
entry, 128 KiB per JSON file, 64 files and 30 font faces. Offsets and sizes are
checked before output allocation. Digests detect changed bytes; they do not
establish an untrusted sender's identity or the truth of a licence claim.

Appearance-only validation is not full archive admission. Do not apply untrusted
archive JSON using only `validateSettingsAppearance`; the portable reader must
validate the complete record and file set first. Browser font decoding, safe
activation and persistence remain responsibilities of a concrete consumer.

## Proof and governance

Run `npm run design:bundles:check` for the retained shared contract/ZIP tests.
Build the shared and catalogue packages before freezing their compiled inputs.
The obsolete two-app brochure browser command/configuration is removed under the
[application retirement plan](../../../.agentic/03.product/design/plans/migration/retire-brochure-and-preview-apps.md).
No replacement browser import/export UI or browser-font/accessibility proof is
claimed by the remaining contract suite.

The [product-owned standard](../../../.agentic/03.product/design/standards/product-owned-designs.v1.md)
owns the portability boundary. The
[tracker](../../../.agentic/03.product/design/plans/migration/product-design-catalogue.md)
retains historical outcomes and remaining limits. Current persistent authoring
Save/Publish behaviour is separate from this archive format and has its own
isolated service, PostgreSQL and browser tests.
