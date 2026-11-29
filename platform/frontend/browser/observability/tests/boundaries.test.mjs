import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const sourceRoot = path.join(root, "observability");
const manifest = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
assert.equal(manifest.name, "@kanbien/platform-frontend-browser");
assert.deepEqual(manifest.exports, { "./observability": "./observability/index.ts" });
assert.deepEqual(manifest.dependencies, { "@kanbien/platform-contracts": "0.0.0", "web-vitals": "6.2.3" });
const compiler = JSON.parse(await readFile(path.join(root, "tsconfig.json"), "utf8"));
assert.equal(compiler.compilerOptions.noEmit, true);
assert.equal(compiler.compilerOptions.moduleResolution, "Bundler");
assert.deepEqual(compiler.compilerOptions.types, []);
assert.ok(compiler.compilerOptions.lib.includes("DOM"));
const allowed = new Set(["web-vitals", "@kanbien/platform-contracts/frontend-performance"]);
const importPatterns = [
  /\bimport\s+(?:type\s+)?(?:[^"'()]*?\s+from\s+)?["']([^"']+)["']/g,
  /\bexport\s+(?:type\s+)?[^"']*?\s+from\s+["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
];
let files = 0;
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === "tests") continue;
    assert.equal(entry.isSymbolicLink(), false, "Browser runtime source must not traverse symlinks.");
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) { await inspect(file); continue; }
    if (!entry.name.endsWith(".ts")) continue;
    files += 1;
    const source = await readFile(file, "utf8");
    for (const pattern of importPatterns) {
      for (const [, specifier] of source.matchAll(pattern)) {
        if (specifier.startsWith(".")) {
          const relative = path.relative(sourceRoot, path.resolve(directory, specifier));
          assert.equal(relative.startsWith("..") || path.isAbsolute(relative), false, "Relative runtime imports remain inside observability.");
        } else assert.ok(allowed.has(specifier), `Unsupported browser dependency: ${specifier}`);
      }
    }
    assert.equal(/\b(?:require\s*\(|process\.|Buffer\.|eval\s*\()/.test(source), false, "Browser source must not load Node or computed code.");
  }
}
await inspect(sourceRoot);
assert.ok(files >= 2);
const index = await readFile(path.join(sourceRoot, "index.ts"), "utf8");
assert.equal(index.replace(/export\s+(?:type\s+)?\{[^}]*\}\s+from\s+["'][^"']+["'];?/gs, "").trim(), "", "Public browser index only re-exports its owned API.");
console.log(`Frontend browser boundary passed for ${files} source files.`);
