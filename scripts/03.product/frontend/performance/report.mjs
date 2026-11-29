// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.frontend.performance.command
//   version: 1
//   status: active
//   created_on: "2026-11-28"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: frontend.performance
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Route report, capture and compare arguments to existing owners.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files, network]
//   used_by:
//   - id: product.frontend.performance.entry
//     path: scripts/03.product/frontend/performance/script.sh
//   - id: product.plan.frontend-performance
//     path: commitLogs/2026/oct/31/2026-10-31-10-17-design-system-layout-plan/plans/frontend-performance/README.md
import { parseArgs } from "node:util";
import { compareFrontendPerformance } from "@kanbien/platform-observability";
import { readLiveReport } from "./report-input.mjs";
import { readSavedReport, saveReport } from "./report-files.mjs";
import { formatReport } from "./format-report.mjs";
import {readBuildOutput} from './build-output.mjs';

try {
  const { positionals, values, tokens } = parseArgs({
    allowPositionals: true, tokens: true,
    options: {
      origin: { type: "string" }, out: { type: "string" },
      before: { type: "string" }, after: { type: "string" },
      json: { type: "boolean" }, accept: { type: "boolean" },
      directory: {type:"string"},
      'max-javascript':{type:'string'},'max-css':{type:'string'},
    },
  });
  const required = new Map([
    ["report", ["origin"]], ["capture", ["origin", "out"]],
    ["compare", ["before", "after"]],
    ["output", ["directory"]],
  ]).get(positionals[0]);
  const names = tokens.filter(token => token.kind === "option").map(token => token.name);
  if (positionals.length !== 1 || !required
    || required.some(name => !values[name])
    || names.some(name => ![...required, "json", "accept",...(positionals[0]==='output'?['max-javascript','max-css']:[])].includes(name))
    || new Set(names).size !== names.length) {
    throw new Error("Invalid command options.");
  }
  if (values.accept) {
    process.stderr.write("Performance acceptance is unavailable: reports are provisional.\n");
    process.exitCode = 2;
  } else {
    let report;
    if(positionals[0]==='output'){
      report=readBuildOutput(values.directory);
      for(const kind of ['javascript','css'])if(values['max-'+kind]!==undefined){
        const limit=values['max-'+kind];if(!/^\d+$/.test(limit)||!Number.isSafeInteger(Number(limit)))throw Error('Invalid output limit.');
        if(report.initial[kind].bytes>Number(limit)){process.stderr.write('Initial '+kind+' exceeds the configured byte limit.\n');process.exitCode=1;}
      }
    } else if (positionals[0] === "compare") {
      const result = compareFrontendPerformance(
        await readSavedReport(values.before), await readSavedReport(values.after),
      );
      if (!result.ok) throw new Error("Comparison unavailable.");
      report = result.value;
    } else {
      report = await readLiveReport(values.origin);
      if (positionals[0] === "capture") await saveReport(values.out, report);
    }
    process.stdout.write((values.json||positionals[0]==='output' ? JSON.stringify(report) : formatReport(report)) + "\n");
  }
} catch {
  process.stderr.write("Performance command failed: check options, input size and availability. Existing reports were not overwritten; a failed new capture may be incomplete.\n");
  process.exitCode = 2;
}
