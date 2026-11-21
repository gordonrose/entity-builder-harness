<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.brochure.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-15"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the product-configured typography brochure and its limited local controls.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Design-system brochure app

**Design presets** imports the same named ZIPs exported by the preview and can
export the current appearance again. Required fonts load from the verified bundle;
the brochure has no catalogue dependency. Imported settings are local to this tab
session, with local theme/primary edits above the imported baseline where source
relationships are available. Resolved-only palettes retain theme switching but
disable the primary picker rather than inventing original relationships.
Reset to imported preset restores its baseline; Product defaults disables it.
Product configuration files are unchanged. See the
[shared bundle guide](../../packages/design-system/bundles/README.md).

The supplied runtime-design-registry-v2 now includes a product-selected hero
sizing policy. BrochureHero renders public LayoutRegion with region="hero";
no app-local height formula or catalogue import is used. Half-screen sizing has
a20rem floor and allows content growth. Old registries without regions retain
the natural-height header. Theme/design changes preserve the article and shared
wrapper. This does not implement modal/menu behaviour or a viewport simulator
in the brochure. See the [region guide](../../packages/design-system/05.primitives/LayoutRegion/README.md).

This is a consumer example, not a catalogue or another design system. Kanbien's
[browser bootstrap](../../products/kanbien-platform/frontend/brochure/main.tsx)
supplies its selected registry, compiled CSS, product name and licence URL.
The app never imports that product or the catalogues. The article consumes only
shared runtime code and the definitions supplied by its product.

## Colour editing lives in the preview

Use the [design-system preview](../design-system-preview/README.md#colour-composer)
to edit colours, browse named colours and save a tab-session palette. Its Showcase
combines that palette with typography and layout. The brochure remains a separate
Kanbien product consumer: preview saves do not change its compiled product designs
or synchronize across apps. Brochure primary/theme controls are local to this
mounted page, without session Save/Reset.

The separate colour-preview experiment stays retired; its recoverable sources
and the corrected migration destination are in the
[archive](../../docs/03.product/design/retired-colour-tools/README.md).

## Start and review

From the repository root, run npm run design:brochure:dev and open
[the brochure](http://127.0.0.1:5186/). Initial dependency preparation is npm run
build --workspace @kanbien/design-system, then npm run design:catalogue:build
and npm run design:product:tokens. Existing generated product files need not be
regenerated for ordinary page/chrome edits.

Use Design system to switch between the existing clear-product/editorial designs
and six complete looks: Minimalist, Authoritative, Historical, Futuristic, Playful
and Romantic. These choices come from the supplied product registry, not an
app-local list. The [product guide](../../products/kanbien-platform/design/README.md#six-complete-article-compositions)
explains their coordinated font/colour/layout selections.
Typography, spacing and selected compiled colours change; the text
and native components stay mounted. The whole main region, including its padding,
hero, article and footer, sits inside DesignProvider and the selected ColourScope.
Main opts into `.ds-colour`; its semantic defaults come from product-generated
CSS, not a catalogue import. This placement prevents shell-white strips around
a coloured design and keeps runtime primary overrides on the whole content canvas.
Hide settings/Show settings collapses the sidebar without resetting selection.
Primary colour now has a native picker, HEX readout and reset. The product passes
its selected `colourDefinitions` alongside the registry. The app validates their
product/design association and rejects duplicates. Shared `ColourScope` applies
validated engine output inside the existing DesignProvider; the app never writes
token styles or imports the catalogue in the article. Picks are remembered independently per
design for this mounted page; reset restores the saved baseline when present, otherwise that design's default. Reload
clears only page-local overrides. The picker retains the requested HEX while the adjacent resolved
readout shows the accepted primary/family. An explicit secondary request also maps
within that family. The product supplies only its permitted direction candidates.
Consumers supplying no colour definitions keep the primary control disabled.
The final article emphasis uses the shared subtle-accent pair. Product-selected
version4 relationship policies, including inverse, use the same ColourScope;
the app does not decide harmony rules or provide a catalogue pairing picker.
The original two designs still select neutral--same-hue v4 and
emotional--nearby-hue v4. The six additions each supply a same-direction registered
typography recipe, colour recipe and bounded layout. Each selected theme definition carries its direction's
three hue families and twelve approved compositions. The same original request
selects a composition only after nearest accepted-family selection. Changing
direction remains a product selection, not an app-side authoring override.
All eight designs now supply product-v5 sources with runtime-colour-v5 theme definitions.
Theme offers Default/Dark/Desert for every supplied design. Choices and original primary
requests are remembered independently per
design for this mounted page. The shared ColourScope applies the selected theme
to hero/article/footer together, retaining content, layout, fonts and focus.
Reload clears local choices; changing theme does not rewrite product source.
Select Desert for warm parchment/sand reading surfaces and the direction's
coloured hero. All eight supplied designs support it; older supplied two-theme
definitions would still offer only Default/Dark. No inspection CSS paints the
article's theme surfaces.
Direction and viewport simulation remain unsupported; no OS preference
or OS-derived theme is inferred. Theme selection is local to this mounted page.
Resize the browser normally to inspect narrow layout; that is not a simulator.

## Source map and public surface

| File | Responsibility |
| --- | --- |
| [src/app.manifest.ts](src/app.manifest.ts) | Metadata-only package root; declares a browser app, not server mounts/routes/jobs. |
| [src/DesignSystemBrochure.tsx](src/DesignSystemBrochure.tsx) | Public ./browser export DesignSystemBrochure/DesignSystemBrochureProps. Accepts registry, productName and fontLicensesUrl. Owns selection/collapse state, skip navigation and the measured header offset; renders the app-local article. |
| [src/BrochureHero.tsx](src/BrochureHero.tsx) | App-local full-width hero background with text aligned to the article's reading column. Public Heading's Banner role renders the page h1; the shared banner class applies its validated foreground/background. No local font, colour or token overrides. |
| [src/BrochureArticle.tsx](src/BrochureArticle.tsx) | App-local article content, not another package export. Uses shared reading-width layout; its readable Title is h2 and four sections are h3, following the hero h1. |
| [src/brochure.css](src/brochure.css) | Public ./styles.css: temporary shell/sidebar styling only. No specimen token or shared-class overrides. |
| [playwright.config.ts](playwright.config.ts) | Starts the production-built product consumer on5187 for focused browser proof. |
| [tests/brochure.spec.ts](tests/brochure.spec.ts) | Design change/native font hashes, retained content/focus, disabled controls and narrow containment. |
| [tests/accessibility.spec.ts](tests/accessibility.spec.ts) | Whole-page axe scans, keyboard/skip/focus checks, synthetic text enlargement, reflow/spacing and an intentionally failing scanner fixture. |
| [package.json](package.json) | Three public entry points and the existing workspace typecheck command; the axe adapter is a root development dependency, not an app runtime dependency. |
| [tsconfig.json](tsconfig.json) | Type-checks source, browser tests and Playwright configuration without emitting another runtime bundle. |

The sidebar is deliberately app-local React/CSS until shared controls exist.
It is not a parallel reusable component library; migrate controls as supported
shared equivalents arrive. There is no session colour storage, backend, hosting or deployment.

The hero reads “Make space for possibility” in the selected design's Banner font,
not its Title font. For example, Futuristic uses Stalinist One for that short
display line while the article retains Electrolize headings and Exo2 prose.
Hero and article both use PageContainer's reading width, so their text shares
the same left and right edges under every selected design. The hero background
spans the content frame and starts at its top edge, without an inset above it.
The existing Grid provides gaps between hero, article and footer. App shell CSS only arranges/fills
the wrapper boxes; the selected semantic classes paint the actual content.
The inspection header/sidebar stay outside those scopes and keep their stable
app-local appearance. Font notices now share the content canvas and validated
link/focus colours rather than sitting in a white strip beneath it.

## Bounded checks

npm run design:brochure:build type-checks the product browser entry and bundles
the actual consumer. npm run design:brochure:browser then discovers the existing
interaction cases and accessibility cases against that production bundle. The
owning [check wrapper](../../scripts/03.product/design/check-brochure/script.sh)
also runs the existing app typecheck, including the test code, before building.
Use the installed browser/library prerequisites from
the [catalogue app guide](../design-system-preview/README.md). No font-catalogue
assessment or full profile matrix is needed for sidebar changes.

## Accessibility baseline

On entering the page by keyboard, Tab reveals Skip to article. Enter follows the
native fragment link to the main region, which can receive focus without becoming
an extra ordinary tab stop. Subsequent Tab navigation reaches the font-notices
link. The settings toggle retains focus and selection across collapse/reopening.
The shell measures its header height so anchor/focus scrolling can leave clearance;
the header stops being sticky on narrow or short viewports. These are temporary
app-shell behaviours, not new shared typography or colour APIs.

After building, run only the accessibility cases when appropriate:

```bash
npm run design:brochure:browser -- tests/accessibility.spec.ts
```

The suite derives its eight current design selections from the compiled product
manifest. It scans the whole page at 1440px and 320px with settings open/closed;
the tests do not exclude the sidebar or disable scanner rules. Ignored Playwright
test-results attachments retain axe engine details, violations and needs-review
results. The isolated unnamed-button fixture must produce the expected violation;
that deliberate fixture is not a defect reported for the unchanged page.

Keyboard and layout assertions supplement scanning. The text-size check applies
a synthetic 200% computed-font override; the 320px geometry check is not actual
browser zoom. User spacing overrides test tolerance, not prescribed default
design values. Chromium forced-colour emulation is not a real OS-level review.

The [accessibility standard](../../.agentic/03.product/design/standards/accessibility.v1.md)
owns requirements. The [baseline tracker](../../.agentic/03.product/design/plans/implementation/accessibility-baseline-v1.md)
records actual results, incomplete findings and the manual keyboard/zoom,
screen-reader and forced-colour procedures still needed before a conformance
claim. Automated success is not WCAG certification or cross-browser approval.
