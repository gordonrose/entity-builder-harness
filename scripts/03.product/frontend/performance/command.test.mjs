// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.frontend.performance.test
//   version: 1
//   status: active
//   created_on: "2026-11-28"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: frontend.performance
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Prove command wiring and local report input and capture safety.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files, loopback-network]
//   used_by:
//   - id: product.frontend.performance.smoke
//     path: scripts/03.product/frontend/performance/smoke-test.sh
//   - id: product.plan.frontend-performance
//     path: commitLogs/2026/oct/31/2026-10-31-10-17-design-system-layout-plan/plans/frontend-performance/README.md
import assert from "node:assert/strict";
import { test } from "node:test";
import { createServer } from "node:http";
import { once } from "node:events";
import { mkdtemp, mkdir, open, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createFrontendPerformanceCollector } from "@kanbien/platform-observability";
import { readLiveReport, readReportStream, reportByteLimit } from "./report-input.mjs";
import { readSavedReport } from "./report-files.mjs";
import {readBuildOutput} from './build-output.mjs';

const root = fileURLToPath(new URL("../../../../", import.meta.url));
const command = fileURLToPath(new URL("./report.mjs", import.meta.url));
async function run(args) {
  try {
    const result = await promisify(execFile)(process.execPath, ["--import", "tsx", command, ...args], {
      cwd: root, timeout: 10000, maxBuffer: 1024 * 1024,
    });
    return { code: 0, ...result };
  } catch (error) {
    return { code: error.code, stdout: error.stdout, stderr: error.stderr };
  }
}

test('build output counts each static asset once, separates deferred chunks and confines reads',async t=>{
 const directory=await mkdtemp(join(tmpdir(),'frontend-output-'));t.after(()=>rm(directory,{recursive:true,force:true}));
 await mkdir(join(directory,'.vite'));
 const manifest={entry:{file:'main.js',isEntry:true,imports:['shared'],dynamicImports:['lazy'],css:['shared.css']},shared:{file:'shared.js',css:['shared.css']},lazy:{file:'lazy.js'}};
 for(const [name,text]of Object.entries({'main.js':'main','shared.js':'shared','lazy.js':'deferred','shared.css':'css'}))await writeFile(join(directory,name),text);
 const path=join(directory,'.vite/manifest.json');await writeFile(path,JSON.stringify(manifest));
 const result=readBuildOutput(directory);assert.equal(result.initial.javascript.bytes,10);assert.equal(result.initial.css.bytes,3);
 assert.equal(result.assets.find(asset=>asset.file==='lazy.js').initial,false);assert.equal(result.assets.length,4);
 const cli=await run(['output','--directory',directory,'--json']);assert.equal(cli.code,0);assert.deepEqual(JSON.parse(cli.stdout),result);
 assert.equal((await run(['output','--directory',directory,'--max-javascript','10','--max-css','3'])).code,0);
 assert.equal((await run(['output','--directory',directory,'--max-javascript','9'])).code,1);
 assert.equal((await run(['output','--directory',directory,'--max-css','NaN'])).code,2);
 await writeFile(path,JSON.stringify({entry:{file:'../../outside.js',isEntry:true}}));assert.throws(()=>readBuildOutput(directory));
 await writeFile(path,'{}');assert.throws(()=>readBuildOutput(directory));
});

test("performance command boundaries", async t => {
  const temporary = await mkdtemp(join(tmpdir(), "frontend-performance-command-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  const created = createFrontendPerformanceCollector({
    operations: [{ name: "page.ready", category: "page", precision: "app-ready-estimate" }],
    requiredOperations: [], now: () => Date.parse("2026-11-28T12:00:00.000Z"),
  });
  assert.equal(created.ok, true);
  assert.equal(created.value.accept({
    schema: "kanbien.frontend-performance-batch/v1", documentId: "document",
    batchSequence: 0, droppedCount: 0, vitals: [],
    contexts: [{
      schema: "kanbien.frontend-performance-context/v1", id: "context",
      appId: "catalogue", sourceId: "a".repeat(64), measurementVersion: "v1",
      mode: "development", environmentId: "local", scenarioId: "first-visit",
      settingsHash: "b".repeat(64), navigation: "first-visit",
    }],
    timings: [{
      id: "document:0", documentId: "document", operation: "page.ready",
      category: "page", outcome: "complete", durationMs: 1200,
      precision: "app-ready-estimate", sequence: 0,
      observedAt: "2026-11-28T12:00:00.000Z", contextId: "context",
    }],
  }).ok, true);
  const measured = created.value.report();
  assert.equal(measured.ok, true);
  const report = measured.value;
  let body = JSON.stringify(report);
  const server = createServer((_request, response) => {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(body);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = "http://127.0.0.1:" + server.address().port;
  const before = join(temporary, "before.json");
  const after = join(temporary, "after.json");

  await t.test("report supports JSON and readable provisional output", async () => {
    const json = await run(["report", "--origin", origin, "--json"]);
    assert.equal(json.code, 0);
    assert.deepEqual(JSON.parse(json.stdout), report);
    const text = await run(["report", "--origin", origin]);
    assert.equal(text.code, 0);
    assert.match(text.stdout, /Provisional evidence/);
    assert.match(text.stdout, /completed=1; failed=0; cancelled=0; unsupported=0/);
    assert.match(text.stdout, /median=1200ms; worst=1200ms; p95=unqualified/);
    assert.match(text.stdout, /above target=1; above maximum=0/);
  });
  await t.test("capture creates once; comparison reuses saved reports", async () => {
    const args = ["capture", "--origin", origin, "--out", before, "--json"];
    assert.equal((await run(args)).code, 0);
    const saved = await readFile(before, "utf8");
    assert.deepEqual(JSON.parse(saved), report);
    assert.equal((await run(args)).code, 2);
    assert.equal(await readFile(before, "utf8"), saved);
    await writeFile(after, JSON.stringify({ ...report, reportId: "after" }));
    const comparison = await run(["compare", "--before", before, "--after", after, "--json"]);
    assert.equal(comparison.code, 0);
    assert.equal(JSON.parse(comparison.stdout).qualification, "provisional");
    const readable = await run(["compare", "--before", before, "--after", after]);
    assert.equal(readable.code, 0);
    assert.match(readable.stdout, /Before: page.ready:/);
    assert.match(readable.stdout, /After: page.ready:/);
    assert.equal(await readFile(before, "utf8"), saved);
  });
  await t.test("invalid evidence cannot create a capture or leak its content", async () => {
    body = '{"private":"private-canary"}';
    const target = join(temporary, "invalid.json");
    const result = await run(["capture", "--origin", origin, "--out", target]);
    assert.equal(result.code, 2);
    assert.doesNotMatch(result.stderr, /private-canary/);
    await assert.rejects(readFile(target), { code: "ENOENT" });
    body = JSON.stringify(report);
  });
  await t.test("invalid arguments and acceptance requests fail before effects", async () => {
    for (const args of [
      ["report"], ["report", "--origin", origin, "--out", before],
      ["report", "--origin", origin, "--origin", origin],
      ["capture", "--origin", origin, "--out", before, "--accept"],
    ]) assert.equal((await run(args)).code, 2);
  });
  await t.test("oversized streams and saved files are rejected", async () => {
    async function* oversized() {
      yield Buffer.alloc(reportByteLimit);
      yield Buffer.from("x");
    }
    await assert.rejects(readReportStream(oversized()), /size limit/);
    const file = await open(join(temporary, "oversized.json"), "wx");
    await file.truncate(reportByteLimit + 1);
    await file.close();
    await assert.rejects(readSavedReport(join(temporary, "oversized.json")), /bounded/);
  });
  await t.test("unsafe origins fail without making a request", async context => {
    const fetch = context.mock.method(globalThis, "fetch", () => assert.fail("Unexpected network access"));
    for (const address of [
      "https://127.0.0.1", "http://example.invalid", "http://localhost",
      "http://user:secret@127.0.0.1", "http://127.0.0.1/path", "http://127.0.0.1?private=x",
    ]) await assert.rejects(readLiveReport(address), /loopback HTTP origin/);
    assert.equal(fetch.mock.callCount(), 0);
  });
  await t.test("requests forbid redirects and abort after the declared timeout", async context => {
    const timeout = AbortSignal.timeout.bind(AbortSignal);
    context.mock.method(AbortSignal, "timeout", ms => {
      assert.equal(ms, 5000);
      return timeout(1);
    });
    context.mock.method(globalThis, "fetch", (_url, options) => {
      assert.equal(options.redirect, "error");
      return new Promise((_resolve, reject) => {
        options.signal.addEventListener("abort", () => reject(options.signal.reason), { once: true });
      });
    });
    await assert.rejects(readLiveReport(origin), { name: "TimeoutError" });
  });
});
