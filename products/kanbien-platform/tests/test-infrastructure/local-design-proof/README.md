# Local panel authoring and consumer

Use `npm run design:local` when you want saved designs to survive closing the
preview. It connects to an existing local PostgreSQL database and prints two
loopback URLs: the catalogue editor (normally5194) and the independent
entity-smoke consumer (normally5196). It does not create a database or call AWS.
Stopping this persistent mode closes the API and pages, not the database.

The [permanent-storage workflow](../../../../../.agentic/03.product/design/workflows/implement-design-system.md#permanent-local-authoring-storage)
governs setup, backup and recovery. A UI-only `design:dev` process does not start
this API; a rendered page alone does not prove that saving is connected.

## One-time persistent setup

Use a dedicated database, not another application's database. On a WSL/Linux
PostgreSQL service with normal local peer authentication, a database role with
the same name as your OS user connects over the local Unix socket without a
password. An administrator creates that non-superuser LOGIN role if absent,
then a dedicated database owned by it. For OS user `owner`, after confirming
neither target exists, the bounded administrator commands are:

```bash
sudo -u postgres createuser --login --no-superuser --no-createdb --no-createrole owner
sudo -u postgres createdb --owner=owner kanbien_design_authoring
```

If a target already exists or authentication differs, stop and inspect it; do
not drop it, change authentication rules or reset a credential to force startup.
These commands add only the named role/database; they do not touch
`service_platform`. Administrator authentication is performed in your terminal,
never pasted into chat. The launcher cannot provision these objects for you.

Create `~/.config/kanbien/design-authoring/database.json` outside temporary
directories and the worktree, selecting that connection:

```json
{
  "host": "127.0.0.1",
  "port": 5432,
  "database": "kanbien_design_authoring",
  "username": "owner",
  "socketDirectory": "/var/run/postgresql"
}
```

Use your actual OS/role name. `socketDirectory` selects the local socket;
`host` remains the required loopback selection. For local TCP password auth,
replace `socketDirectory` with `passwordFile`: a path to a private file holding
the existing password (or the existing fixture's `POSTGRES_PASSWORD=...` line).
Relative password paths resolve beside the connection JSON. Never put a password
inside the JSON, command line, source control or a diagnostic. This guide does
not create or rotate password credentials. Keep connection/credential files private.

Before first connecting an existing nonempty authoring store or changing its
migrations, take a private custom-format `pg_dump` backup to a new explicit path
outside the worktree and `/tmp`, then check its archive with `pg_restore --list`.
Do not overwrite an existing backup. Starting with a new empty database needs
no pre-migration data backup. A source ZIP is not a database backup.

```bash
npm run design:local
# Or select another connection file / explicit unoccupied ports:
npm run design:local -- --database-config /absolute/database.json --author-port 5294 --consumer-port 5296
```

Startup validates the connection file before opening the database, then uses
the existing app migrations, API and proxies. Missing or invalid configuration
fails without falling back to disposable storage. Occupied ports fail rather
than silently switching origins (browser session storage is origin-specific).
Keep unrelated servers running; explicitly stop only a verified owned preview
or choose other ports. `--help` prints the supported arguments without startup.

## Keep the preview running without a terminal

The optional `kanbien-design-preview.service` runs `npm run design:local:dev`
(live mode: screen changes appear without a restart) from its own checkout of
`main`, under WSL's systemd manager, as your normal OS account. It is a system service so
it can wait for the PostgreSQL cluster service before startup; the app itself
does not run as root. It uses the permanent database configuration above, not
the temporary fixture. Closing this chat or terminal does not own its lifetime.

The [background-service workflow](../../../../../.agentic/03.product/design/workflows/implement-design-system.md#background-preview-service-in-wsl)
governs installation. Its reviewed, machine-specific file is staged at
`~/.config/kanbien/design-authoring/kanbien-design-preview.service`. That file
names your account, installed npm, current checkout and PostgreSQL cluster unit;
it is not a portable unit to copy to another machine without updating those
bindings. Validate it with `systemd-analyze verify` first. For the reviewed
`owner` setup, after confirming no destination unit exists and stopping only
the owned foreground preview to release5194/5196, the operator installs it:

```bash
sudo install -m 0644 /home/owner/.config/kanbien/design-authoring/kanbien-design-preview.service /etc/systemd/system/kanbien-design-preview.service
sudo systemctl daemon-reload
sudo systemctl enable --now kanbien-design-preview.service
```

Do not overwrite an existing unit without reviewing/preserving it. Administrator
authentication stays in your terminal. No `loginctl enable-linger` is needed for
this system service. After installation the controls are:

```bash
systemctl status kanbien-design-preview.service --no-pager
journalctl -u kanbien-design-preview.service -n 80 --no-pager
sudo systemctl restart kanbien-design-preview.service
sudo systemctl stop kanbien-design-preview.service
sudo systemctl start kanbien-design-preview.service
```

Logs use the existing journal outside the worktree; its retention policy is
unchanged. CPU is capped at one core, memory at1536MiB plus512MiB swap. The
service stops its own process group, not PostgreSQL. Automatic startup occurs
when WSL starts systemd; it cannot serve pages while WSL is shut down. Startup
errors remain failed for inspection instead of automatically retrying potentially
uncertain migrations. `systemctl start` after fixing a failure is explicit.
This is automatic boot startup, not an application-crash retry policy.

To bring the preview up to date with `main`, update its checkout and rebuild the
shared packages; the open page refreshes itself:

```bash
git fetch && git checkout --detach origin/main
npm ci && npm run build --workspace @kanbien/design-system && npm run design:catalogue:build
```

Restart the service only when the API/server code itself changes.

The unit's working directory is `/home/owner/projects/.chat-worktrees/design-preview-main`.
Before moving or deleting it, stop the service, explicitly update/review that
path, reload systemd and restart. Do not run the foreground launcher at the same
time: both use strict ports. Verify the page and authoring JSON after startup;
an active unit does not by itself mean the API is ready or data is preserved.

## Prepared frontend assets

`npm run design:local` serves the catalogue and consumer's prepared Vite builds
with the existing API and persistent connection. Before a source-update restart,
run `npm run design:preview:build` and
`npm run build --workspace @kanbien/product-kanbien-platform-frontend`.
The service does not build/install in the background. Verified build metadata is
bound to each served HTML response and remains readable by the existing report
command. A missing build stops startup; it does not create another database.

For source editing use `npm run design:local:dev`, after stopping only the owned
service to free its strict ports. Do not run both launchers simultaneously.
Neither serving mode changes saved/published settings.

## Temporary proof only

```bash
npm run design:local -- --disposable
```

This explicit mode uses the existing shared isolated PostgreSQL fixture. It
requires a cached Docker PostgreSQL image or installed PostgreSQL binaries;
it does not pull images. Stopping it removes its database and saved designs.
Do not use it for configurations you want to keep.

## Editing and recovery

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

`local-design-options.ts` reads a bounded, closed connection JSON and selects
persistent or explicit disposable mode before database effects. It owns safe
configuration messages, not PostgreSQL authentication policy.
`run-design-proof.ts` starts both existing Vite bootstraps and closes them on Ctrl+C.
It connects the [frontend-owned performance plugin](../../../frontend/frontend-performance-plugin.ts)
through `@kanbien/product-kanbien-platform-frontend/frontend-performance-plugin`.
That development export stays outside the backend product payload. The two hosts
currently expose source metadata only; application operation recording is not yet wired.
`design-proof.ts` connects public app/platform exports to the existing PostgreSQL
adapter, migration runner and shared disposable fixture. Separate randomly generated
local test credentials give the editor write/publication permissions and the
consumer read-only publication access. They are added by loopback development
proxies, not embedded in browser code. This is test composition, not production auth.

In persistent mode the supplied database is externally owned: closing/recreating
the API or restarting the whole command leaves its data intact. In explicit
disposable mode the command owns and removes its fixture. Neither mode deploys
to the cloud or provides production identity provisioning/authentication.

A recovered settings file is not a recovered revision history. Validate it,
read the design through `/authoring/design-systems/:id`, and import only into an
empty design with an explicit conditional save (`expectedRevision: 0`). Verify
the returned revision/settings by readback. Never overwrite an occupied design
or automatically retry an uncertain save. Recovery starts new history at1; it
does not fabricate missing revision42 or published versions. Preserve the browser
working-copy backup before explicitly clearing only that design's stale local
revision after successful readback. Publishing remains a separate user action.

## Automated proof

`npm run design:panel:node` compiles and executes the public Node payload,
including real public diagnostic JSON assets without browser dependencies.
`npm run design:panel:test` checks contracts and service/loader behavior.
`npm run design:panel:postgresql` proves real transactions, rollback, concurrent
saves, permission rejection, immutable publication, launcher rejection before
startup, and external database survival across full API close/recreation. Its
owned disposable test database is separate from your persistent store. The
local-engine case also exercises the socket transport; Docker still proves TCP
lifetime. This is not proof of your machine's peer authentication configuration.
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
