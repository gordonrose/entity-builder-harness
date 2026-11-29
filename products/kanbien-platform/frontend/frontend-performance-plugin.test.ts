import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { test } from "node:test";
import { build, createServer, preview, type ViteDevServer } from "vite";
import { createFrontendPerformancePlugin, connectFrontendPerformanceHosts } from "./frontend-performance-plugin";
import { frontendPerformanceSidecar } from "./frontend-performance-source";

const timestamp = "2026-11-28T12:00:00.000Z";
const operation = { name: "fixture.ready", category: "page" as const, precision: "app-ready-estimate" as const };
const settings = { appId: "fixture-app", measurementVersion: "v1" };
const ordinaryOrigin = "https://allowed-fixture.invalid";
async function fixture(run: (repositoryRoot: string, root: string) => Promise<void>): Promise<void> {
  const repositoryRoot = mkdtempSync(join(tmpdir(), "frontend-vite-fixture-"));
  const root = join(repositoryRoot, "products/kanbien-platform/frontend");
  mkdirSync(root, { recursive: true });
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")));
  execFileSync("git", ["-C", repositoryRoot, "init", "--quiet"], { env, stdio: "pipe" });
  writeFileSync(join(root, "index.html"), '<html><body>fixture<script type="module" src="/main.js"></script></body></html>');
  writeFileSync(join(root, "main.js"), "document.body.dataset.fixture = 'one';");
  try { await run(repositoryRoot, root); }
  finally { rmSync(repositoryRoot, { recursive: true, force: true }); }
}
function origin(server: { httpServer: ViteDevServer["httpServer"] }): string {
  const address = server.httpServer?.address(); assert.ok(address && typeof address !== "string");
  return `http://127.0.0.1:${address.port}`;
}
function documentSource(html: string): unknown {
  const encoded = html.match(/<meta name="kanbien-frontend-performance-source" content="([^"]*)">/)?.[1];
  assert.ok(encoded, "development HTML carries its source identity");
  return JSON.parse(encoded.replaceAll("&quot;", '"').replaceAll("&amp;", "&"));
}
function submission(url: string, source: Record<string, unknown>) {
  const context = { ...source, schema: "kanbien.frontend-performance-context/v1", id: "context",
    environmentId: "fixture", scenarioId: "ready", settingsHash: "a".repeat(64), navigation: "first-visit" };
  return fetch(url + "/__performance/observations", { method: "POST", headers: { Origin: url, "Content-Type": "application/json" },
    body: JSON.stringify({ schema: "kanbien.frontend-performance-batch/v1", documentId: "document", batchSequence: 0,
      contexts: [context], droppedCount: 0, vitals: [], timings: [{ id: "document:0", documentId: "document",
        operation: operation.name, category: operation.category, precision: operation.precision, outcome: "complete",
        durationMs: 500, sequence: 0, observedAt: timestamp, contextId: "context" }] }) });
}
async function assertEndpointLocalCors(url: string): Promise<void> {
  for (const path of ["/", "/__performance/context?ordinary=1", "/__performance/context/"]) {
    const response = await fetch(url + path, { headers: { Origin: ordinaryOrigin } });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), ordinaryOrigin, path);
  }
  const ordinaryPreflight = await fetch(url + "/", { method: "OPTIONS",
    headers: { Origin: ordinaryOrigin, "Access-Control-Request-Method": "GET" } });
  assert.equal(ordinaryPreflight.status, 204);
  assert.equal(ordinaryPreflight.headers.get("access-control-allow-origin"), ordinaryOrigin);
  for (const path of ["/__performance/context", "/__performance/report", "/__performance/observations"]) {
    const preflight = await fetch(url + path, { method: "OPTIONS",
      headers: { Origin: url, "Access-Control-Request-Method": "GET" } });
    assert.equal(preflight.status, 405, path);
    assert.equal(preflight.headers.get("access-control-allow-origin"), null);
    const denied = await fetch(url + path, { headers: { Origin: ordinaryOrigin } });
    assert.equal(denied.status, 403, path);
    assert.equal(denied.headers.get("access-control-allow-origin"), null);
  }
}

test("Vite dev exposes metadata-only by default and configured collection through the shared adapter", { timeout: 15000 }, async () => fixture(async (repositoryRoot, root) => {
  const plugin = createFrontendPerformancePlugin({ ...settings, repositoryRoot });
  const server = await createServer({ configFile: false, root, plugins: [plugin], logLevel: "silent",
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { host: "127.0.0.1", port: 0, strictPort: true, cors: { origin: ordinaryOrigin } } });
  try {
    await server.listen(); const url = origin(server);
    const metadata = await fetch(url + "/__performance/context");
    assert.equal(metadata.status, 200); assert.equal(metadata.headers.get("cache-control"), "no-store");
    const source = await metadata.json(); assert.equal(source.appId, "fixture-app");
    assert.deepEqual(documentSource(await (await fetch(url + "/")).text()), source);
    assert.ok(!JSON.stringify(source).includes(repositoryRoot));
    assert.ok(plugin.api?.getInputManifest()?.manifest.some(file => file.path.endsWith("main.js")));
    assert.equal((await fetch(url + "/__performance/report")).status, 503);
    assert.equal((await submission(url, source)).status, 503);
    await assertEndpointLocalCors(url);
    assert.equal((await fetch(url + "/__performance/context", { headers: { Origin: url } })).headers.get("access-control-allow-origin"), null);
    const connected = connectFrontendPerformanceHosts([server], { operations: [operation], requiredOperations: [], now: () => Date.parse(timestamp) });
    assert.ok(connected.ok);
    assert.equal((await submission(url, source)).status, 200);
    const report = await (await fetch(url + "/__performance/report")).json();
    assert.equal(report.timings.length, 1); assert.equal(report.qualification, "provisional");
    assert.equal((await submission(url, { ...source, sourceId: "stale" })).status, 400);
    assert.equal((await fetch(url + "/__performance/context", { headers: { Origin: "https://unexpected.invalid" } })).status, 403);
    assert.match(await (await fetch(url + "/")).text(), /fixture/);
    connected.value(); assert.equal((await (await fetch(url + "/__performance/report")).json()).timings.length, 0);
  } finally { await server.close(); }
}));

test("dev input changes clear coverage and require document reload; configuration change stays unavailable", { timeout: 15000 }, async () => fixture(async (repositoryRoot, root) => {
  const plugin = createFrontendPerformancePlugin({ ...settings, repositoryRoot });
  const server = await createServer({ configFile: false, root, plugins: [plugin], logLevel: "silent",
    optimizeDeps: { noDiscovery: true, include: [] }, server: { host: "127.0.0.1", port: 0, strictPort: true } });
  try {
    await server.listen(); const url = origin(server);
    const before = await (await fetch(url + "/__performance/context")).json();
    const beforeDocument = documentSource(await (await fetch(url + "/")).text());
    assert.deepEqual(beforeDocument, before);
    assert.ok(connectFrontendPerformanceHosts([server], { operations: [operation], requiredOperations: [], now: () => Date.parse(timestamp) }).ok);
    assert.equal((await submission(url, before)).status, 200);
    let reloads = 0;
    const send = server.environments.client!.hot.send.bind(server.environments.client!.hot);
    server.environments.client!.hot.send = ((payload: unknown) => {
      if (typeof payload === "object" && payload !== null && "type" in payload && payload.type === "full-reload") reloads += 1;
      return send(payload as Parameters<typeof send>[0]);
    }) as typeof send;
    writeFileSync(join(root, "main.js"), "document.body.dataset.fixture = 'two';");
    // Exercise Vite's registered watcher callback deterministically, independent of OS event delay.
    server.watcher.emit("all", "change", join(root, "main.js"));
    assert.equal((await fetch(url + "/__performance/context")).status, 503);
    await delay(150); assert.ok(reloads > 0);
    assert.equal((await fetch(url + "/__performance/context")).status, 503, "a digest alone does not activate the new document");
    const afterDocument = documentSource(await (await fetch(url + "/")).text());
    const afterResponse = await fetch(url + "/__performance/context"); assert.equal(afterResponse.status, 200);
    const after = await afterResponse.json(); assert.notEqual(after.sourceId, before.sourceId);
    assert.deepEqual(afterDocument, after);
    assert.notDeepEqual(beforeDocument, afterDocument, "the old document retains its earlier identity");
    assert.equal((await submission(url, before)).status, 400);
    assert.equal((await (await fetch(url + "/__performance/report")).json()).timings.length, 0);
    server.watcher.emit("all", "change", join(repositoryRoot, "package-lock.json"));
    await delay(100);
    assert.doesNotMatch(await (await fetch(url + "/")).text(), /kanbien-frontend-performance-source/);
    assert.equal((await fetch(url + "/__performance/context")).status, 503);
  } finally { await server.close(); }
}));

test("Vite build emits verified output identity; preview detects modified output and changed sidecar", { timeout: 20000 }, async () => fixture(async (repositoryRoot, root) => {
  const config = { configFile: false as const, root, logLevel: "silent" as const,
    plugins: [createFrontendPerformancePlugin({ ...settings, repositoryRoot })],
    build: { outDir: "dist" }, preview: { host: "127.0.0.1", port: 0, strictPort: true, cors: { origin: ordinaryOrigin } } };
  await build(config);
  const output = join(root, "dist");
  const original = readFileSync(join(output, frontendPerformanceSidecar), "utf8");
  const sidecar = JSON.parse(original);
  assert.ok(sidecar.outputs.some((entry: { path: string }) => entry.path === "index.html"));
  const host = await preview({ ...config, plugins: [createFrontendPerformancePlugin({ ...settings, repositoryRoot })] });
  try {
    const url = origin(host);
    const before = await fetch(url + "/__performance/context"); assert.equal(before.status, 200);
    const source = await before.json(); assert.equal(source.mode, "built-preview");
    assert.deepEqual(documentSource(await (await fetch(url+'/forms')).text()),source,'served HTML binds the verified built output without circular metadata');
    await assertEndpointLocalCors(url);
    writeFileSync(join(root, "main.js"), "source changed after build");
    assert.equal((await (await fetch(url + "/__performance/context")).json()).sourceId, source.sourceId);
    const html = readFileSync(join(output, "index.html"), "utf8");
    assert.doesNotMatch(html, /kanbien-frontend-performance-source/, "built HTML cannot embed its own output identity");
    writeFileSync(join(output, "index.html"), html + "changed");
    assert.equal((await fetch(url + "/__performance/context")).status, 503);
    writeFileSync(join(output, "index.html"), html);
    writeFileSync(join(output, frontendPerformanceSidecar), original.replace(sidecar.inputDigest, "c".repeat(64)));
    assert.equal((await fetch(url + "/__performance/context")).status, 503);
  } finally { await host.close(); }
}));
