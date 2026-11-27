import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const srcRoot = path.join(packageRoot, "src");
const packageJsonPath = path.join(packageRoot, "package.json");
const disposableIntegrationRunnerPath = path.join(packageRoot, "tests", "run-disposable-integration.mjs");
const repositoryRoot = path.resolve(packageRoot, "../../../../..");
const allowedSourceImportPattern = /^(?:node:crypto|node:async_hooks|pg|@aws-sdk\/rds-signer|@kanbien\/core(?:\/[^"']+)?|@kanbien\/platform-contracts|@kanbien\/platform-persistence|@kanbien\/platform-security|\.\.?\/[^"']+)$/;

async function walk(dir) {
  const entries = await readdir(dir);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const details = await stat(fullPath);
    if (details.isDirectory()) files.push(...await walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));
assert.equal(packageJson.name, "@kanbien/platform-adapter-aws-persistence-postgresql");
assert.equal(packageJson.dependencies?.pg, "^8.23.0");
assert.equal(packageJson.dependencies?.["@kanbien/platform-persistence"], "0.0.0");
assert.equal(packageJson.dependencies?.["@kanbien/platform-contracts"], "0.0.0", "schedule jobs use the shared branded job name");
assert.equal(packageJson.dependencies?.["@kanbien/platform-security"], "0.0.0", "adapter translates evidence into shared security definitions");

assert.deepEqual(Object.keys(packageJson.exports), ["."], "the supported package entry remains the root");
assert.equal(existsSync(path.join(srcRoot, "config.ts")), false, "retired sibling configuration bridge must not return");
const sourceFiles = (await walk(srcRoot)).filter((file) => file.endsWith(".ts"));
assert.ok(sourceFiles.length >= 10, "PostgreSQL persistence adapter should expose semantic source modules");

for (const file of sourceFiles) {
  const relative = path.relative(repositoryRoot, file);
  const text = await readFile(file, "utf8");
  assert.equal(/(?:^|\/)(?:apps|infra)(?:\/|$)/m.test(text), false, relative + " must not import app or infra layers");
  for (const reference of text.matchAll(/\bfrom\s+["'](\.\.?\/[^"']+)["']/g)) {
    const target = path.resolve(path.dirname(file), reference[1]);
    assert.ok(existsSync(`${target}.ts`) || existsSync(path.join(target, "index.ts")), relative + " has unresolved source import/export " + reference[1]);
  }
  for (const match of text.matchAll(/\bimport\s+(?:type\s+)?(?:[^"'()]*?\s+from\s+)?["']([^"']+)["']/g)) {
    assert.ok(allowedSourceImportPattern.test(match[1]), relative + " has disallowed import " + match[1]);
  }
}

const disposableIntegrationRunner = await readFile(disposableIntegrationRunnerPath, "utf8");
assert.match(disposableIntegrationRunner, /@kanbien\/platform-testing\/postgresql-fixture/, "The runner must consume the shared fixture through its public entry.");
const disposableFixture=await readFile(path.join(repositoryRoot,'platform/testing/src/fixtures/postgresql.ts'),'utf8');
assert.match(disposableFixture, /startDockerFixture/, "The real-engine proof must retain its Docker fixture.");
assert.match(disposableFixture, /startLocalFixture/, "The real-engine proof must have an isolated local-engine fallback.");
assert.match(disposableFixture, /127\.0\.0\.1/, "Every disposable engine must bind only to loopback.");
assert.match(disposableFixture, /socketDirectory/, "The local fixture must own its Unix-socket directory rather than use host-wide state.");
assert.match(disposableFixture, /rmSync\(fixtureDirectory,\{recursive:true,force:true\}\)/, "The disposable fixture must remove its generated directory.");
assert.match(disposableFixture, /AWS_ACCESS_KEY_ID/, "The disposable fixture must remove cloud credentials from child environments.");

console.log("PostgreSQL persistence adapter boundary check passed for " + sourceFiles.length + " source file(s).");
