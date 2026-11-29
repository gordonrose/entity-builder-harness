# Applying a published design

An app selects a published design, but should not implement its own fetching,
version checking and provider setup. This Platform module does that connection.
It does not edit settings or decide panel rules.

The current consumer is [entity-smoke's frontend](../../apps/entity-smoke/frontend/src/App.tsx).
Its `design-selection.ts` declares `app.entity-smoke / design-one / version 1`.
The app provides ordinary content/open state inside `PublishedDesignRoot`; the
module loads exactly that publication and supplies checked panel settings to
the existing design-system providers and shared panel renderer. The product
bootstrap also supplies its existing compiled foundation (registry, selected base
design and colour definition); Platform owns applying that foundation, not the app.

## Files and public exports

`src/index.ts` only forwards the browser-free workspace's public names:

- `PublishedDesignSource` (`contract/published-source.ts`) is the injected
  `read(selection)` interface. Composition connects it to published storage.
- `loadPublishedDesign` (`domain/load-published-design.ts`) checks the selection,
  reads, validates identity/schema/versions and resolves settings using shared
  contracts. It returns a Core result: success has the document and panel policy;
  failure distinguishes invalid selection, missing version, incompatible data
  and failed read. No other design is silently substituted.
- `createPublishedDesignApp` (`transport/http.ts`) mounts the authenticated
  `GET /designs/published/:scope/:designId/:version` route.
  `publishedDesignReadPermission` is the registered permission it requires.
- `platformDesignDiagnosticCatalog` (`contract/errors.ts`) defines safe load
  observations and is registered by that mount. Raw source exceptions and
  submitted identifiers are not returned as diagnostic detail. The existing exporter
  generates adjacent `src/contract/diagnostics.v1.json`, available publicly as
  `@kanbien/platform-designs/diagnostics.v1.json`.

`browser/` is a separate workspace, `@kanbien/platform-designs-browser`.
Its `index.ts` forwards `PublishedDesignRoot` from `PublishedDesignRoot.tsx`.
This component handles loading/error state and rendering scope, using the same
loader. Its required `foundation` input has type `PublishedDesignFoundation`,
defined in `browser/foundation.ts`: a shared `DesignRegistry`, selected base
`design` ID, and checked runtime `colours` definition. It applies `DesignProvider`
and `ColourScope` before `SurfacesScope`, so roles/tone steps have real palette
values and contrast resolution rather than unresolved CSS variables. It never imports authoring code or reads draft storage. React is confined
to this workspace. Missing/incompatible versions render a safe error, not content
styled with unapproved fallback settings.

The whole-design `PublishedDesignSystemRoot` also exposes optional `onReady(settings)` and `onError(error)` callbacks after its matching load result commits. The consumer product uses these to record readiness; callbacks do not trigger requests or publication and existing consumers may omit them.

## Worked selection

```tsx
import {PublishedDesignRoot} from '@kanbien/platform-designs-browser';
<PublishedDesignRoot foundation={productFoundation} selection={{scope:'app.entity-smoke',designId:'design-one',version:1}}>
  {/* App content uses normal shared design-system components here. */}
</PublishedDesignRoot>
```

Here `productFoundation` is an illustrative bootstrap-supplied value; the actual
checked binding and public stylesheet imports are in
[the product bootstrap](../../products/kanbien-platform/frontend/main.tsx).
The publication currently changes panel settings only. Existing product fonts,
tokens and palette remain selected by that bootstrap, not copied into the panel
document. Roles resolve against that app palette; whole-foundation publication
is not implemented by this slice.

Publishing version 2 does not change this declaration. Selecting version 2 is an
explicit app/product choice. Unsaved or saved-but-unpublished drafts cannot satisfy
the reader. The document stores authored overrides and a versioned baseline;
the shared contracts resolve their meaning, rather than this module inventing it.

[Loader tests](tests/published-design.test.ts) reject mismatched identities and
source failures. [The local browser proof](../../products/kanbien-platform/tests/design-authoring/panel-browser.test.ts)
asserts actual panel width/side and colour changes, unpublished isolation, pinned versions and server
restart durability. The current contract covers panels, not whole-site publication,
fonts, arbitrary component code, production auth provisioning or deployment.
