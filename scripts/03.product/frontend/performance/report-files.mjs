// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.frontend.performance.files
//   version: 1
//   status: active
//   created_on: "2026-11-28"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: frontend.performance
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Read regular saved reports and exclusively create new captures.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files]
//   used_by:
//   - id: product.frontend.performance.command
//     path: scripts/03.product/frontend/performance/report.mjs
//   - id: product.plan.frontend-performance
//     path: commitLogs/2026/oct/31/2026-10-31-10-17-design-system-layout-plan/plans/frontend-performance/README.md
import { constants } from "node:fs";
import { open, writeFile } from "node:fs/promises";
import { isAbsolute } from "node:path";
import { readReportStream, reportByteLimit } from "./report-input.mjs";

export async function readSavedReport(filename) {
  if (!isAbsolute(filename)) throw new Error("An absolute report path is required.");
  const file = await open(filename, constants.O_RDONLY | constants.O_NONBLOCK);
  try {
    const details = await file.stat();
    if (!details.isFile() || details.size > reportByteLimit) {
      throw new Error("A bounded regular report file is required.");
    }
    const stream = file.createReadStream({
      autoClose: false, start: 0, end: reportByteLimit,
    });
    return await readReportStream(stream);
  } finally {
    await file.close();
  }
}

export async function saveReport(filename, report) {
  if (!isAbsolute(filename)) throw new Error("An absolute output path is required.");
  const content = JSON.stringify(report) + "\n";
  if (Buffer.byteLength(content) > reportByteLimit) {
    throw new Error("Serialized report exceeds the size limit.");
  }
  await writeFile(filename, content, { flag: "wx", mode: 0o600 });
}
