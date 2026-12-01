# Application-shell layouts

A workspace may need navigation, main content and supporting panels without
each app inventing its own width arithmetic. ApplicationShell renders these
regions from selected product configuration. It does not supply routes, menus,
permissions, modal behaviour or brand colours.

## Current three-panel ordering (v4)

The current lab offers Dashboard and Editorial version4, defaulting to Dashboard.
Workspace has left the current product choices; its older recipes remain usable.
Dashboard starts with three sixth-width squeezed panels in the end-side band.
Toolbars retain 1/24 and 1/32 widths and the same exact96 internal quarter-tracks.

V4 adds tertiary-panel (labelled Third panel in the lab), shellPanelSlots and
ShellPanelSlot. Its required panelOrder lists all three IDs exactly once, even
when a panel is hidden. The array is logical start-to-end order: left-to-right in
LTR, right-to-left in RTL. Each panel still selects its own side. Rails/navigation
stay outside the panels. Resolution changes the actual DOM order, so narrow
stacking and reading order follow the arrangement, not CSS-only visual ordering.

The panel band advances across every visible panel. Squeeze also reserves width
from main; overlay does not. An overlay defaults to overlayPlacement: in-order,
or can use over-previous to share its outer neighbour's starting edge. The outer
neighbour must be an enabled panel on that side. Inner overlaps paint above outer
ones. The combined visual extent of both bands must fit the parent, while squeeze
still leaves at least six main tracks. Overlapping overlay widths may sum to more
than24 when their actual shared extent fits; non-overlapping bands cannot.

For example, put all panels at start, use sixth widths and select this order:

```text
Primary (overlay) | Third (squeeze) | Secondary (overlay) | Main
0..4 tracks        4..8 tracks       8..12 tracks
```

Third separates the two overlays by four tracks. Main reserves four tracks for
squeeze and retains an allocation of20; the overlay band intentionally covers
part of that allocation. Main does not reserve the overlay widths implicitly.
Below stacking, squeeze panels enter the normal vertical flow in resolved order;
overlay offsets count only overlays. Over a squeezed neighbour falls back to
adjacent overlay placement because that neighbour becomes full width.

Product-source-v6 can select this checked recipe, for example:

```json
{"template":"dashboard","version":4,"overrides":{"panelOrder":["primary-panel","tertiary-panel","secondary-panel"]}}
```

The compiler emits the selected literal order/policy into runtime-registry-v3;
apps still supply all enabled labelled content slots. The lab's drag rows,
keyboard arrow buttons and left/right-of-previous shortcuts edit this same array.
Moving a panel retains its identity/content. Hiding/moving an outer neighbour may
reset an orphaned overlap; shared validation rejects invalid saved orders rather
than repairing them. Edits are not automatically saved to a product. This is
non-modal geometry, not a complete production drawer interaction.

## Earlier rails and primary-relative placement (v3)

Earlier version3 recipes remain available to explicit product selections. Toolbars offer twenty-fourth
(1/24) or thirty-second (1/32) of the full parent, not1/16. Shell-v3 uses96
internal quarter-tracks: these rails occupy four or three, respectively. The
public Grid remains24 tracks. Legacy v1/v2 configurations keep their meaning.

A secondary overlay can set overlayPlacement to shell-edge (default),
beside-primary or over-primary. The last two require a visible, same-side primary
in reflow/squeeze mode. Beside starts at the primary's inner edge, leaving it
visible; over starts at its outer edge, covering it. Both preserve outer toolbar
and navigation space. Logical edges mirror in RTL. Wide allocations that would
extend beyond the parent reject; below the stacking breakpoint the secondary
falls back to the shell edge instead of sitting beyond a full-width primary.

For example, a right toolbar of1/32, right navigation of1/8 and right primary
of1/4 occupy0.75+3+6=9.75 nominal tracks. A1/4 secondary beside it starts9.75
tracks from the right edge. Over-primary starts3.75 tracks from that edge.
Both leave main's allocation unchanged. The earlier v3 lab reset placement to shell-edge
if the primary is removed, moved or made an overlay; changing its width preserves
valid placement. This is geometry only, not a working progressive-disclosure UI.

The six-track main floor reserves at least25% of the parent after reflow slots.
It was an initial allocation guard, not a mobile viewport measurement or a WCAG
requirement. Readable rem minima independently determine when regions stack.

## Earlier expanded layouts (v2)

V2 adds optional toolbar-start/end slots outside the adjacent navigation. Their
widths are twenty-fourth or sixteenth of the full parent; they are styled as
compact tool rails, not ARIA toolbars with invented keyboard interactions.
The demo supplies named icon links; narrow layouts place them in horizontal rows.
Navigation keeps eighth/sixth/quarter widths. Panels additionally allow third,
half, two-thirds and three-quarters; the same choices work in reflow or overlay.

The public baseline remains24 tracks. V2 internally divides each into two, so a
sixteenth occupies three of48 half-tracks, exactly6.25% of the parent. No rounding
to one or two of24 tracks, and no change to the shared Grid. All remaining widths
use the same parent, including main. Reflow still reserves six main tracks;
overlays cannot request more than100% in total, and preferred minimum widths are
bounded by the other overlay's share. Invalid combinations reject, rather than
overlapping or hiding content. A3/4 reflow panel therefore requires other reflow
side slots to be off. Apps can instead choose overlay intentionally.

V1 policies retain their original four side keys and three widths. Recipe
versions1,2 and3 coexist. Select version2 explicitly in product-source-v6 for the
expanded policy; selected runtime-registry-v3 and the renderer accept all three.
V2 requires six side keys, using null for omitted toolbars. shellSideSlots and
ShellSideSlot include the two new names; ShellWidth includes the new fractions.
The sections below describe the original contract unless marked otherwise.

## Files and exports

[ApplicationShell.tsx](ApplicationShell.tsx) implements the React renderer,
ApplicationShellProps and ShellContent. A slot contains an accessible `label`
and a React `content` node. Import through `@kanbien/design-system`. Pass the
registered `shell` role and `slots`; main and every enabled slot need content
and nonblank labels. Disabled slots may remain supplied for later reuse.
Raw style/children overrides, unknown roles/slots and positive tabindex reject
with a static `layout.shell` error, without rejected input values.

[ApplicationShell.css](ApplicationShell.css) supplies transparent structural CSS,
logical placement, stacking and local overflow. The product imports
`@kanbien/design-system/styles.css` once. Apps supply semantic colours and actual
navigation content; the lab's region colours are inspection styling.

[shell-layout.ts](../../contracts/src/design/shell-layout.ts) implements validateShellLayout,
resolveShellLayout, shellTracks, slot lists and their public types. Validation
returns a detached frozen policy. Resolution additionally returns logical DOM
order, track placements, mainTracks and a conservative container breakpoint.
shellLayoutFieldGuide explains the input families. The build-only
[schema facade](../../01.tokens/schema/shell-layout.schema.ts) forwards the same
validator through the compiler entry, rather than reimplementing it.

shellBarSlots lists title-bar, sub-navigation, bottom-navigation and footer;
ShellBarSlot is that name union and ShellBarPolicy permits content/minimum sizing.
shellSideSlots lists navigation-start, primary-panel, secondary-panel and
navigation-end; ShellSideSlot is that union and ShellSidePolicy describes side,
mode and ShellWidth. shellSlots/ShellSlot include all of these plus main.
ShellLayoutPolicy is one complete policy; ShellLayoutMap associates registered
role names with policies. shellTracks maps the three width names to6/4/3 tracks.

## From recipe to page

```text
catalogue shell source → validator/generator
product v6 selection  → compiler → selected registry-v3
product bootstrap    → DesignProvider → ApplicationShell + app content slots
```

The catalogue owns Workspace, Editorial and Dashboard starting points, not app
components. A product-source-v6 `shells.workspace` entry can select
`{"template":"workspace","version":1,"overrides":{}}`. The compiler validates
that recipe and emits only its literal policy, not the whole catalogue. Registry
v3 requires `regions` and `shells` maps on each design. V1/v2 registries and
product sources v1..v5 do not acquire shell fields implicitly.

Illustrative app code, after its product bootstrap supplies a registry with an
Editorial recipe selected as role `article`:

```tsx
import {ApplicationShell, DesignProvider} from "@kanbien/design-system";

<DesignProvider>
  <ApplicationShell shell="article" slots={{
    "title-bar": {label:"Article title", content:<h1>Field notes</h1>},
    main: {label:"Article content", content:<p>A place for the work.</p>},
    footer: {label:"Article footer", content:<p>Publication details</p>}
  }}/>
</DesignProvider>
```

The app must allocate a definite height to the provider and shell. Title/footer
grow with content; the middle receives the remaining height. A shared12rem body
floor (bounded by the allocated height) keeps content reachable if bars exhaust
a short viewport; the containing page can then scroll vertically. The shell
does not guess viewport height or subtract an assumed header size.

## Fractions and limits

Side widths quarter/sixth/eighth use6/4/3 of the same24 parent tracks. Two
sixth-width reflow panels leave16 tracks for main; making one an overlay leaves20.
Neither panel is a percentage of an already reduced main. At least six main
tracks must remain. Navigation stays at its named logical side in reflow mode;
primary/secondary panels independently select side and mode.

Main readable minimum is16..32rem, side minimum6..16rem. The resolver calculates
the parent width needed to meet each reflow slot's minimum at its track fraction,
then rounds up to40/48/64/80/96/128rem. Below that container threshold, reflow slots
stack in DOM order. Wide regions scroll locally; the stacked body can scroll.
Bars accept existing content/minimum region policies, not fixed clipping heights.

Overlays do not consume tracks. Their12rem preferred minimum is bounded by the
parent and number of overlays; same-side overlays sit adjacent. Apps own dismissal
and real interaction requirements. There is no focus trap, modal semantics or
production drawer claim. The lab demonstrates close buttons and focus return to
the sidebar toggle (or visible settings button), not a reusable drawer contract.

## Proof and reuse

The [standard](../../../../.agentic/03.product/design/standards/application-shell.v1.md)
owns requirements; the [tracker](../../../../.agentic/03.product/design/plans/implementation/application-shell-v1.md)
records evidence. Shared tests, selected compiler fixtures and the lab exercise
this API. Future apps supply selected product roles, allocated height, labelled
content and interactions. The Kanbien brochure does not consume the shell yet.
Browser geometry and automated scans do not establish screen-reader usability
or WCAG conformance.
