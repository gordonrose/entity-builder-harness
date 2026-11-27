# Local panel authoring and consumer

Run `npm run design:local` from the repository root. It prints two loopback URLs:
the existing catalogue editor (normally port 5190) and the independent entity-smoke
consumer (normally 5192). A real, isolated PostgreSQL database backs the editor.
A cached Docker PostgreSQL image or installed PostgreSQL binaries are required.
The local command does not pull images or call AWS.

1. Open the editor's `/surfaces?section=panel` page and **Edit panel properties**.
2. Choose design `design-one` and target `app.entity-smoke`. Change panel width
   or side; **Save to design** creates a durable saved revision in PostgreSQL.
3. **Publish saved panel** creates that revision's immutable published version.
4. Open the consumer URL. It selects version 1 by default. After another save
   and publication, `/?version=2` selects version 2; the version-1 page is unchanged.

The consumer deliberately shows an error until its selected version exists. It
cannot call authoring operations. Draft changes and saved-but-unpublished revisions
do not appear there. The editor exposes server-supplied validation explanations;
stale saves keep the draft and require an explicit reload/reset.

## Composition and lifetime

`run-design-proof.ts` starts both existing Vite bootstraps and cleans up on Ctrl+C.
`design-proof.ts` connects public app/platform exports to the existing PostgreSQL
adapter, migration runner and shared disposable fixture. Separate randomly generated
local test credentials give the editor write/publication permissions and the
consumer read-only publication access. They are added by loopback development
proxies, not embedded in browser code. This is test composition, not production auth.

The database survives API/pool restarts **within this run**. Stopping the local
command removes its disposable database; it does not alter an existing database.
Restarting the whole command therefore starts clean. Long-lived local database
configuration and cloud deployment are not provided by this fixture command.

## Automated proof

`npm run design:panel:node` compiles and executes the public Node payload,
including real public diagnostic JSON assets without browser dependencies.
`npm run design:panel:test` checks contracts and service/loader behavior.
`npm run design:panel:postgresql` proves real transactions, rollback, concurrent
saves, permission rejection, immutable publication and API/pool restart durability.
`npm run design:panel:browser` runs Chromium against both actual pages and asserts
visible geometry and colours, draft isolation, selected versions and reload after restart.
It also checks real wheel/keyboard scrolling in all three panel modes and narrow
stacking, a reachable close/header, and the panel's minor scrollbar treatment.
Chromium must be installed with its native dependencies. No cloud resources,
production databases, broad release acceptance or unattended write retries are used.

The [authoring app guide](../../../../../apps/design-system-authoring/README.md) describes
the routes and feature files; [Platform designs](../../../../../platform/designs/README.md)
explains the reusable consumer connection.

The consumer uses the product’s existing selected tokens/fonts/palette as its
foundation. The shared Platform provider applies that binding and the published
panel policy; entity-smoke does not implement its own providers or colour resolver.
This is panel-only publication, not a new whole-design snapshot format.
