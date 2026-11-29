import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  collectFrontendInputSnapshot, createFrontendPerformanceSource, fingerprintFrontendInputs,
  frontendInputNeedsRestart, frontendPerformanceSidecar, isFrontendInput,
  readFrontendBuildSource, serializeFrontendBuildSource,
} from "./frontend-performance-source";
import type { PerformanceResult } from "@kanbien/platform-contracts/frontend-performance";

function value<T>(result: PerformanceResult<T>): T { if (!result.ok) assert.fail(result.error.code); return result.value; }
function temporary(run: (root: string) => void): void {
  const root = mkdtempSync(join(tmpdir(), "frontend-source-fixture-"));
  try { run(root); } finally { rmSync(root, { recursive: true, force: true }); }
}
function write(root: string, path: string, bytes: string): void {
  const full = join(root, path); mkdirSync(join(full, ".."), { recursive: true }); writeFileSync(full, bytes);
}

test("fingerprints frame and sort real bytes, normalize paths and reject ambiguous identities", () => {
  const a = { path: "a.ts", bytes: Buffer.from("abc") }, b = { path: "b.ts", bytes: Buffer.from("def") };
  assert.equal(fingerprintFrontendInputs([a, b]), fingerprintFrontendInputs([b, a]));
  assert.equal(fingerprintFrontendInputs([a]), fingerprintFrontendInputs([{ ...a, path: "./a.ts" }]));
  assert.notEqual(fingerprintFrontendInputs([a]), fingerprintFrontendInputs([{ ...a, bytes: Buffer.from("abd") }]));
  assert.notEqual(fingerprintFrontendInputs([a]), fingerprintFrontendInputs([{ path: "a.t", bytes: Buffer.from("sabc") }]));
  for (const path of ["/private", "../private", "C:/private", "a\\b", ""]) {
    assert.throws(() => fingerprintFrontendInputs([{ ...a, path }]));
  }
  assert.throws(() => fingerprintFrontendInputs([a, { ...a, path: "./a.ts" }]));
});

test("Git enumeration includes current dirty/new/deleted inputs and excludes ignored/private/generated files", () => temporary(root => {
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")));
  const git = (...args: string[]) => execFileSync("git", ["-C", root, ...args], { env, stdio: "pipe" });
  // All Git effects belong to this fresh temporary directory, never the user's checkout.
  git("init", "--quiet");
  write(root, ".gitignore", "ignored.ts\n"); write(root, "frontend/a.ts", "one");
  git("add", "frontend/a.ts");
  const first = value(collectFrontendInputSnapshot(root, ["frontend"]));
  write(root, "frontend/a.ts", "two");
  const dirty = value(collectFrontendInputSnapshot(root, ["frontend"]));
  assert.notEqual(first.inputDigest, dirty.inputDigest);
  write(root, "frontend/new.ts", "new");
  const added = value(collectFrontendInputSnapshot(root, ["frontend"]));
  assert.notEqual(dirty.inputDigest, added.inputDigest);
  for (const path of ["frontend/ignored.ts", "frontend/.env", "frontend/.env.local", "frontend/dist/out.js", "frontend/node_modules/dep/index.js"]) write(root, path, "PRIVATE_CANARY");
  assert.deepEqual(value(collectFrontendInputSnapshot(root, ["frontend"])), added);
  rmSync(join(root, "frontend/a.ts"));
  const removed = value(collectFrontendInputSnapshot(root, ["frontend"]));
  assert.notEqual(added.inputDigest, removed.inputDigest);
  assert.deepEqual(removed.manifest.map(file => file.path), ["frontend/new.ts"]);
  symlinkSync(join(root, ".gitignore"), join(root, "frontend/link.ts"));
  const rejected = collectFrontendInputSnapshot(root, ["frontend"]);
  assert.equal(rejected.ok, false); assert.ok(!JSON.stringify(rejected).includes("PRIVATE_CANARY"));
}));

test("source metadata validates fixed identities and distinguishes mode/version without exposing paths", () => {
  const options = { appId: "fixture-app", mode: "development" as const, inputDigest: "a".repeat(64), measurementVersion: "v1" };
  const source = value(createFrontendPerformanceSource(options));
  assert.notEqual(source.sourceId, value(createFrontendPerformanceSource({ ...options, mode: "built-preview" })).sourceId);
  assert.notEqual(source.sourceId, value(createFrontendPerformanceSource({ ...options, measurementVersion: "v2" })).sourceId);
  assert.equal(createFrontendPerformanceSource({ ...options, inputDigest: "private/path" }).ok, false);
  assert.equal(createFrontendPerformanceSource({ ...options, appId: "Invalid app" }).ok, false);
});

test("built metadata verifies saved output rather than today's sources; missing/changed/extra output fails", () => temporary(root => {
  const options = { appId: "fixture-app", measurementVersion: "v1", inputDigest: "b".repeat(64) };
  const outputs = [{ path: "index.html", bytes: Buffer.from("<html>built</html>") }, { path: "assets/app.js", bytes: Buffer.from("export const built = 1;") }];
  for (const file of outputs) write(root, file.path, Buffer.from(file.bytes).toString());
  const sidecar = value(serializeFrontendBuildSource({ ...options, outputs }));
  write(root, frontendPerformanceSidecar, sidecar);
  const source = value(readFrontendBuildSource(root, options));
  assert.equal(source.mode, "built-preview");
  write(root, "assets/app.js", "tampered"); assert.equal(readFrontendBuildSource(root, options).ok, false);
  write(root, "assets/app.js", "export const built = 1;");
  assert.equal(value(readFrontendBuildSource(root, options)).sourceId, source.sourceId);
  write(root, "extra.js", "extra"); assert.equal(readFrontendBuildSource(root, options).ok, false); rmSync(join(root, "extra.js"));
  rmSync(join(root, "assets/app.js")); assert.equal(readFrontendBuildSource(root, options).ok, false);
  write(root, "assets/app.js", "export const built = 1;");
  write(root, frontendPerformanceSidecar, sidecar.replace('"v1"', '"v2"')); assert.equal(readFrontendBuildSource(root, options).ok, false);
  rmSync(join(root, frontendPerformanceSidecar)); assert.equal(readFrontendBuildSource(root, options).ok, false);
}));

test("watch selection includes new files and distinguishes mandatory host restart", () => {
  const root = "/fixture";
  assert.equal(isFrontendInput("/fixture/apps/entity-smoke/frontend/src/new.ts", root), true);
  assert.equal(isFrontendInput("/fixture/packages/colour-catalogue/new.json", root), true);
  assert.equal(isFrontendInput("/fixture/packages/design-system/dist/out.js", root), false);
  assert.equal(isFrontendInput("/fixture/commitLogs/report.json", root), false);
  assert.equal(frontendInputNeedsRestart("/fixture/package-lock.json", root), true);
  assert.equal(frontendInputNeedsRestart("/fixture/products/design-system-catalogue/frontend/vite.config.ts", root), true);
  assert.equal(frontendInputNeedsRestart("/fixture/packages/design-system/index.ts", root), false);
});
