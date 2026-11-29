// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.frontend.performance.input
//   version: 1
//   status: active
//   created_on: "2026-11-28"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: frontend.performance
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Read bounded local performance reports and reuse shared validation.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, network]
//   used_by:
//   - id: product.frontend.performance.command
//     path: scripts/03.product/frontend/performance/report.mjs
//   - id: product.plan.frontend-performance
//     path: commitLogs/2026/oct/31/2026-10-31-10-17-design-system-layout-plan/plans/frontend-performance/README.md
import { frontendPerformanceLimits } from "@kanbien/platform-contracts/frontend-performance";
import { validateSavedFrontendPerformanceReport } from "@kanbien/platform-observability";

export const reportByteLimit = frontendPerformanceLimits.savedReportBytes;

export async function readReportStream(stream) {
  const chunks = [];
  let size = 0;
  for await (const chunk of stream) {
    size += chunk.byteLength;
    if (size > reportByteLimit) throw new Error("Report exceeds the size limit.");
    chunks.push(Buffer.from(chunk));
  }
  const raw = JSON.parse(Buffer.concat(chunks, size).toString("utf8"));
  const result = validateSavedFrontendPerformanceReport(raw);
  if (!result.ok) throw new Error("Report validation failed.");
  return result.value;
}

export async function readLiveReport(origin) {
  const url = new URL(origin);
  if (url.protocol !== "http:"
    || !["127.0.0.1", "[::1]"].includes(url.hostname)
    || url.username || url.password || url.pathname !== "/"
    || url.search || url.hash) {
    throw new Error("A numeric loopback HTTP origin is required.");
  }
  url.pathname = "/__performance/report";
  const response = await fetch(url, {
    redirect: "error", signal: AbortSignal.timeout(5000),
    headers: { accept: "application/json" },
  });
  if (!response.ok || !response.body
    || !/^application\/json(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")
    || Number(response.headers.get("content-length")) > reportByteLimit) {
    await response.body?.cancel();
    throw new Error("Report response is unavailable or oversized.");
  }
  return readReportStream(response.body);
}
