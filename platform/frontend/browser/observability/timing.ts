import type { TimingPrecision } from "@kanbien/platform-contracts/frontend-performance";
import { recorderCapacity } from "./delivery";

interface EventObservation { readonly startedAt: number; readonly duration: number }
export interface BrowserTiming {
  complete(precision: TimingPrecision, startedAt: number, observed: number | undefined,
    settle: (duration: number | null) => void): () => void;
  dispose(): void;
}

/** Browser evidence is deliberately separate from app-owned readiness signals. */
export function createBrowserTiming(document: Document, now: () => number | undefined): BrowserTiming {
  const view = document.defaultView!;
  const events: EventObservation[] = [];
  const waits = new Set<() => void>();
  let observer: PerformanceObserver | undefined;
  let disposed = false;
  function capture(entries: readonly PerformanceEntry[]): void {
    for (const entry of entries.slice(-recorderCapacity)) {
      if (entry.entryType !== "event" || !Number.isFinite(entry.startTime) || entry.startTime < 0
        || !Number.isFinite(entry.duration) || entry.duration < 0) continue;
      events.push({ startedAt: entry.startTime, duration: entry.duration });
      if (events.length > recorderCapacity) events.shift();
    }
  }
  try {
    const Constructor = (view as Window & { PerformanceObserver?: typeof PerformanceObserver }).PerformanceObserver;
    if (Constructor?.supportedEntryTypes.includes("event")) {
      observer = new Constructor(list => { if (!disposed) { try { capture(list.getEntries()); } catch { events.length = 0; } } });
      observer.observe({ type: "event", buffered: true, durationThreshold: 16 } as PerformanceObserverInit);
    }
  } catch { try { observer?.disconnect(); } catch { /* Unsupported observer remains unavailable. */ } observer = undefined; }

  function eventDuration(startedAt: number): number | null {
    if (!observer) return null;
    try { capture(observer.takeRecords()); } catch { return null; }
    // Event timestamps may be rounded; multiple candidates cannot establish attribution.
    const matches = events.filter(entry => Math.abs(entry.startedAt - startedAt) <= 1);
    return matches.length === 1 ? matches[0]!.duration : null;
  }
  return {
    complete(precision, startedAt, observed, settle) {
      if (disposed) { settle(null); return () => {}; }
      if (precision === "app-completion" || observed !== undefined) {
        const endpoint = observed ?? now();
        settle(precision === "event-to-next-paint" ? eventDuration(startedAt)
          : endpoint === undefined ? null : endpoint - startedAt);
        return () => {};
      }
      if (document.visibilityState === "hidden" || typeof view.requestAnimationFrame !== "function"
        || precision === "event-to-next-paint" && !observer) {
        settle(null); return () => {};
      }
      let frame: number | undefined;
      let timer: number | undefined;
      let finished = false;
      function clear(): void {
        if (frame !== undefined) { try { view.cancelAnimationFrame(frame); } catch { /* Finished flag gates a late callback. */ } }
        if (timer !== undefined) { try { view.clearTimeout(timer); } catch { /* Finished flag gates a late callback. */ } }
        waits.delete(cancel);
      }
      function cancel(): void { if (!finished) { finished = true; clear(); } }
      function finish(): void {
        if (finished) return;
        finished = true; clear();
        try {
          const endpoint = now();
          settle(document.visibilityState === "hidden" ? null
            : precision === "event-to-next-paint" ? eventDuration(startedAt)
              : endpoint === undefined ? null : endpoint - startedAt);
        } catch { settle(null); }
      }
      waits.add(cancel);
      try {
        timer = view.setTimeout(() => { if (!finished) { cancel(); settle(null); } }, 1000);
        frame = view.requestAnimationFrame(() => {
          try { frame = view.requestAnimationFrame(finish); } catch { cancel(); settle(null); }
        });
      } catch { cancel(); settle(null); }
      return cancel;
    },
    dispose() {
      disposed = true;
      for (const cancel of waits) { try { cancel(); } catch { /* Callback delivery is already disabled. */ } }
      waits.clear(); events.length = 0;
      try { observer?.disconnect(); } catch { /* No callbacks can settle a disposed recorder. */ }
    },
  };
}
