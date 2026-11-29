import type { IncomingMessage, ServerResponse } from "node:http";
import {
  frontendPerformanceLimits, validateFrontendPerformanceSource,
  type FrontendPerformanceSource,
} from "@kanbien/platform-contracts/frontend-performance";
import type { FrontendPerformanceCollector } from "../src/frontend-performance-collector";

export interface FrontendPerformanceHttpOptions {
  readonly collector: FrontendPerformanceCollector | null;
  readonly allowedOrigins: readonly string[];
  readonly getSource: () => FrontendPerformanceSource | null;
}
export type FrontendPerformanceHttpHandler = (request: IncomingMessage, response: ServerResponse) => boolean;

function permittedOrigin(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  try {
    const url = new URL(raw);
    const loopback = url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]";
    return url.protocol === "http:" && loopback && !url.username && !url.password
      && raw === url.origin ? url.origin : null;
  } catch { return null; }
}
function send(response: ServerResponse, status: number, value: unknown): void {
  if (response.destroyed || response.writableEnded) return;
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.end(JSON.stringify(value));
}
function failure(response: ServerResponse, status: number, message: string): void {
  send(response, status, { error: message });
}
function ownValue(object: object, key: string): unknown {
  const descriptor = Object.getOwnPropertyDescriptor(object, key);
  return descriptor?.enumerable && "value" in descriptor ? descriptor.value : undefined;
}
function loopbackPeer(address: string | undefined): boolean {
  return address === "127.0.0.1" || address === "::1" || address === "::ffff:127.0.0.1";
}
function configuration(options: FrontendPerformanceHttpOptions): { origins: ReadonlySet<string>;
  collector: FrontendPerformanceCollector | null; getSource: () => FrontendPerformanceSource | null } | null {
  try {
    if (options === null || typeof options !== "object") return null;
    const rawOrigins = ownValue(options, "allowedOrigins");
    const collector = ownValue(options, "collector");
    const getSource = ownValue(options, "getSource");
    if (!Array.isArray(rawOrigins) || Object.getPrototypeOf(rawOrigins) !== Array.prototype
      || typeof getSource !== "function") return null;
    const origins = new Set<string>();
    const length = Object.getOwnPropertyDescriptor(rawOrigins, "length")?.value;
    if (!Number.isSafeInteger(length) || length === 0 || Reflect.ownKeys(rawOrigins).length !== length + 1) return null;
    for (let index = 0; index < length; index += 1) {
      const origin = permittedOrigin(ownValue(rawOrigins, String(index)));
      if (origin === null) return null;
      origins.add(origin);
    }
    // Capture methods once; later configuration mutation cannot replace them.
    let acceptedCollector: FrontendPerformanceCollector | null = null;
    if (collector !== null) {
      if (typeof collector !== "object" || collector === undefined) return null;
      const accept = ownValue(collector, "accept");
      const report = ownValue(collector, "report");
      const clear = ownValue(collector, "clear");
      if (typeof accept !== "function" || typeof report !== "function" || typeof clear !== "function") return null;
      acceptedCollector = Object.freeze({ accept: accept.bind(collector), report: report.bind(collector), clear: clear.bind(collector) });
    }
    return { origins, collector: acceptedCollector, getSource: getSource as () => FrontendPerformanceSource | null };
  } catch { return null; }
}

/** Returns false synchronously for unrelated paths, allowing the host to continue. */
export function createFrontendPerformanceHttpHandler(options: FrontendPerformanceHttpOptions): FrontendPerformanceHttpHandler {
  const selected = configuration(options);
  return (request, response) => {
    const route = request.url;
    if (route !== "/__performance/observations" && route !== "/__performance/report" && route !== "/__performance/context") return false;
    if (selected === null) {
      failure(response, 503, "Performance collection is unavailable.");
      request.resume();
      return true;
    }
    // Neither forwarded headers nor a caller-selected destination grants access.
    const host = request.headers.host;
    const origin = host === undefined ? null : permittedOrigin(`http://${host}`);
    const suppliedOrigin = request.headers.origin;
    if (origin === null || !selected.origins.has(origin) || !loopbackPeer(request.socket.remoteAddress)
      || !loopbackPeer(request.socket.localAddress) || suppliedOrigin !== undefined && suppliedOrigin !== origin
      || request.headers["sec-fetch-site"] === "cross-site") {
      failure(response, 403, "Performance access is forbidden.");
      request.resume();
      return true;
    }
    const method = route === "/__performance/observations" ? "POST" : "GET";
    if (request.method !== method) {
      response.setHeader("Allow", method);
      failure(response, 405, "Performance method is not supported.");
      request.resume();
      return true;
    }
    if (method === "POST" && suppliedOrigin !== origin) {
      failure(response, 403, "Performance access is forbidden.");
      request.resume();
      return true;
    }
    if (route !== "/__performance/context" && selected.collector === null) {
      failure(response, 503, "Performance collection is unavailable.");
      request.resume();
      return true;
    }
    if (route === "/__performance/observations") {
      if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers["content-type"] ?? "")
        || request.headers["content-encoding"] !== undefined && request.headers["content-encoding"] !== "identity") {
        failure(response, 415, "Performance content type is not supported.");
        request.resume();
      } else receive(request, response, selected.collector!);
    } else {
      try {
        if (route === "/__performance/context") {
          const source = selected.getSource();
          const checked = source === null ? null : validateFrontendPerformanceSource(source);
          if (checked === null || !checked.ok) failure(response, 503, "Performance source is unavailable.");
          else send(response, 200, checked.value);
        } else {
          const result = selected.collector!.report();
          if (!result.ok) failure(response, 503, "Performance report is unavailable.");
          else send(response, 200, result.value);
        }
      } catch { failure(response, 503, "Performance evidence is unavailable."); }
    }
    return true;
  };
}

function receive(request: IncomingMessage, response: ServerResponse, collector: FrontendPerformanceCollector): void {
  const chunks: Buffer[] = [];
  let size = 0;
  let ended = false;
  const finish = (status: number, message: string) => {
    if (ended) return;
    ended = true;
    chunks.length = 0;
    failure(response, status, message);
  };
  request.on("error", () => finish(503, "Performance request is unavailable."));
  request.on("aborted", () => finish(503, "Performance request is unavailable."));
  const length = request.headers["content-length"];
  if (length !== undefined && (!/^\d+$/.test(length) || Number(length) > frontendPerformanceLimits.batchBytes)) {
    finish(413, "Performance request is too large.");
    request.resume();
    return;
  }
  request.on("data", (chunk: Buffer) => {
    if (ended) return;
    size += chunk.length;
    if (size > frontendPerformanceLimits.batchBytes) finish(413, "Performance request is too large.");
    else chunks.push(chunk);
  });
  request.on("end", () => {
    if (ended) return;
    ended = true;
    let raw: unknown;
    try { raw = JSON.parse(Buffer.concat(chunks, size).toString("utf8")); }
    catch { failure(response, 400, "Performance request is invalid."); return; }
    finally { chunks.length = 0; }
    try {
      const result = collector.accept(raw);
      if (result.ok) send(response, 200, result.value);
      else failure(response, result.error.code === "FRONTEND_PERFORMANCE_UNAVAILABLE" ? 503 : 400, "Performance request was not accepted.");
    } catch { failure(response, 503, "Performance collection is unavailable."); }
  });
}
