# Browser performance recording

When a user saves a setting, the browser can measure an input or a paint, but
only the app knows when the requested result is usable. This package combines
those two sources of information without sending settings, page text or URLs.
It produces bounded performance batches for a receiver supplied by the app.
It does not install a receiver, integrate a React screen or decide that a feature
is fast enough to accept.

The public import is `@kanbien/platform-frontend-browser/observability`.
There is deliberately no package-root export: observability is one browser
responsibility. The browser workspace depends on Contracts and pinned
`web-vitals` 6.2.3; server observability has no browser dependency.

## Files and responsibilities

- [package.json](package.json) declares the workspace, dependency versions and
  public entry. [tsconfig.json](tsconfig.json) checks this browser source with
  DOM types independently of server compilation.
- [observability/index.ts](observability/index.ts) only exposes public functions
  and types. Their implementation is in
  [frontend-performance.ts](observability/frontend-performance.ts): checked
  construction, context registration, action handles, document ownership and
  standard Web Vitals subscription.
- [timing.ts](observability/timing.ts) owns the Event Timing observer and waits
  for drawing opportunities. [delivery.ts](observability/delivery.ts) owns the
  bounded queue, validated batches, serial sends and cumulative loss count.
- [transport.ts](observability/transport.ts) reads source metadata bound to the loaded document and sends bounded local batches. It checks numeric loopback origins, omits credentials, rejects redirects/stale identities and exposes the existing safe Results. Both products use these public helpers.
- [observability/tests](observability/tests/) contains controlled browser/clock
  tests and the package boundary check. These files are verification, not a
  browser implementation or an app integration.

Contracts owns the shared
[measurement types and limits](../../contracts/src/frontend-performance/measurements.ts),
[validators](../../contracts/src/frontend-performance/validation.ts) and safe
failure records. This package consumes those validators rather than defining
another wire format.

## Example app usage

The catalogue and published-design consumer now import the recorder. The app
supplies fixed operation definitions, a complete context record and a sender.
The context identifies approved logical scenarios and hashes, not their contents.
`sendBatch` and `context` below stand for those app-owned values.

```ts
import { createBrowserPerformanceRecorder } from
  "@kanbien/platform-frontend-browser/observability";

const created = createBrowserPerformanceRecorder({
  document,
  operations: [{
    name: "settings.apply",
    category: "action",
    precision: "app-ready-estimate",
  }],
  send: sendBatch,
  // Whole-page aggregates spanning settings are not a single-settings sample.
  selectVitalContext: () => ({
    contextId: context.id,
    eligibleForComparison: false,
  }),
});
const recorder = created.ok ? created.value : undefined;
const registered = recorder?.registerContext(context);

function onCapturedClick(event: MouseEvent) {
  const recording = registered?.ok
    ? recorder?.start("settings.apply", {
        startedAt: event.timeStamp,
        contextId: registered.value.id,
      })
    : undefined;
  applySettings().then(
    () => {
      // The app calls this after the correct state has committed.
      if (recording?.ok) recording.value.complete();
    },
    () => { if (recording?.ok) recording.value.fail(); },
  );
}

// On final owner cleanup:
recorder?.dispose();
```

`start` returns a separate handle for each action. For an action beginning at
100 ms and settling after an app-ready drawing opportunity at 175 ms, the timing
has `durationMs: 75`, `outcome: "complete"` and
`precision: "app-ready-estimate"`. Failed and cancelled actions instead have
null duration. Observation sequence numbers are assigned on settlement, so an
action that finishes first is sent first even if it started later.

An invalid operation/context returns `{ok: false, error}`. The error contains a
fixed safe code and diagnostic record; it contains no supplied value or native
exception text. Consuming that Result must never stop `applySettings` itself.
The app owns its action's success/failure handling; recording is optional.

## Public API

`createBrowserPerformanceRecorder(options)` validates and freezes operation
definitions before setup and returns a `PerformanceResult<BrowserPerformanceRecorder>`.
`BrowserPerformanceRecorderOptions` requires the current realm's `document`,
fixed `operations`, asynchronous `send` and `selectVitalContext`. The optional
`clock` supplies document-relative monotonic milliseconds for controlled tests;
the default is `document.defaultView.performance.now()`. Native crypto must
provide `randomUUID` for document identity.

`BrowserPerformanceRecorder` exposes:

- `registerContext(context)`: validates, copies and freezes the context. An
  identical ID/value registration is idempotent. Changed contents require a new
  ID. At most 128 identities remain reserved until final disposal.
- `start(operation, {startedAt, contextId})`: requires an installed operation,
  registered context and finite timestamp between zero and the current clock.
  Capture the original event timestamp before an expensive handler. Initial
  page recording uses navigation time origin, represented by `startedAt: 0`.
- `recordVital(metric, contextId, eligibleForComparison)`: accepts the small
  `VitalMeasurement` shape `{name, id, value}`. CLS uses score; the other closed
  metric names use milliseconds. A queued update replaces the same metric ID;
  subsequent batches retain that identity with a newer observation sequence.
- `flush()`: attempts one eligible batch, sharing an in-flight send if present.
  It resolves without rejecting. A throttled call can resolve before delivery;
  queued work remains scheduled. It is not a delivery acknowledgement.
- `dispose()`: releases this caller's lease. Calls through that lease are then
  unavailable. Final release cancels open operations and queued observations,
  accounts for their loss and removes recorder-owned listeners, timers and
  Event Timing observers. Already-started sender promises cannot be cancelled.

`PerformanceOperation` has `complete`, `fail` and `cancel`; the first settlement
request wins. `complete({completedAt})` accepts a finite already-observed endpoint
between the original start and now. For app readiness it skips another frame
wait, so delayed metadata does not inflate a fast observation. Invalid endpoints
are discarded and counted. Event precision still requires actual Event Timing
evidence, and reports that entry's duration rather than inventing precision from
the supplied endpoint.

`VitalContextSelection` is `{contextId, eligibleForComparison}`. The required
`selectVitalContext(metric)` callback receives only the three metric fields,
never raw browser entries. Return `undefined` when context is unknown; the
observation is counted as lost. A thrown callback or invalid selection also
loses the observation safely. Choose a context that actually describes the
metric; selecting the latest settings does not make a whole-page aggregate a
measurement of those settings.

## Lifecycle and evidence limits

One registration lives on each Document, including across module reloads.
Repeated construction shares it only when definitions and callback identities
match. Different configuration is rejected while it is active. Each caller
must release its lease. A new recorder remains unavailable while a disposed
recorder's sender is still pending; this preserves one send at a time.

The inspected `web-vitals` 6.2.3 `on*` functions return `void`, without an
unsubscribe API. Its observers and listeners intentionally last for the
Document. This package subscribes once and gates callback delivery when no
recorder is active; it cannot remove the library's private subscriptions.
Final disposal removes the resources this recorder owns. Reopening a screen
does not add another library subscription. A preview must load this package
inside its own realm; the parent cannot pass a foreign Document to measure it.

`event-to-next-paint` uses Event Timing entries with a 16 ms requested minimum
duration. The browser can omit fast events and rounds durations. Matching needs
exactly one retained entry within 1 ms of the captured timestamp; absent or
ambiguous evidence produces `unsupported` with null duration. It never switches
the operation to another precision. The 1 ms tolerance is a conservative
attribution limit, not a measured statement about every browser's resolution.

`app-ready-estimate` waits for two animation frames after the app's completion
signal. Hidden pages, missing APIs and a 1000 ms drawing timeout produce
unsupported observations. A drawing opportunity is not proof of physical
screen presentation. `app-completion` is reserved for remote work and ends at
the completion signal without a paint claim. UTC `observedAt` is derived from
the browser time origin and monotonic observation clock; the collector supplies
its own receipt time separately.

There are at most 256 open handles, 256 retained Event Timing entries and 256
queued/in-flight observations. Batches contain at most 32 observations and their
complete referenced contexts, additionally checked against 64 KiB encoded JSON.
A restarting collector can therefore validate the next batch independently.
Automatic sends are at most once per second; visibility changes can request an
immediate send. Only one batch is in flight. Failed sends discard that batch,
increase cumulative `droppedCount` and do not retry it. A later batch may report
the loss; final delivery is not guaranteed. Counters never wrap.

## Checks and remaining integration

[Controlled tests](observability/tests/frontend-performance.test.mjs) exercise
Result failures, privacy, lifecycle/remounts, overlapping actions, stored
endpoints, unavailable precision, context identity/capacity, vital updates,
serial bounded sending, receiver failure and cumulative loss.
[The boundary check](observability/tests/boundaries.test.mjs) verifies the public
entry and permitted browser imports. It is a static check, not a security
sandbox or proof of every possible computed dependency.

These checks do not measure actual drawing accuracy or recording overhead.
FP-04 owns actual-browser qualification and app integration. The injected sender
owns transport; a preview host must check message source/window and origin
before accepting a batch. No preview message listener is implemented here.
The governing [frontend performance standard](../../../.agentic/03.product/standards/frontend-performance.v1.md)
keeps initial evidence provisional until those later checks qualify it.
