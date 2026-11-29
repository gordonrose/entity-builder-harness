import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const srcRoot = path.join(packageRoot, "src");
const packageJsonPath = path.join(packageRoot, "package.json");
const repositoryRoot = path.resolve(packageRoot, "../..");

const importSpecifierPatterns = [
  /\bimport\s+(?:type\s+)?(?:[^"'()]*?\s+from\s+)?["']([^"']+)["']/g,
  /\bexport\s+(?:type\s+)?[^"']*?\s+from\s+["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
];
const allowedCoreImportPattern = /^@kanbien\/core(?:\/[a-z][a-z0-9-]*)?$/;
const forbiddenRuntimeWords = /\b(?:S3|Kafka|Redis|Fastify|Prisma|DynamoDB|CloudWatch)\b/;

async function walk(dir) {
  const entries = await readdir(dir);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const details = await stat(fullPath);
    if (details.isDirectory()) {
      files.push(...await walk(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

function assertInsidePackage(specifier, resolvedPath, relative) {
  const relativeToPackage = path.relative(packageRoot, resolvedPath);
  assert.equal(
    relativeToPackage.startsWith("..") || path.isAbsolute(relativeToPackage),
    false,
    `${relative} relative import must stay inside platform/contracts, found ${specifier}`,
  );
}

function assertNoForbiddenLayerImport(specifier, relative) {
  assert.equal(
    /(?:^|\/)(?:apps|infra)(?:\/|$)/.test(specifier),
    false,
    `${relative} must not import app or infra layers, found ${specifier}`,
  );
}

const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));
assert.equal(packageJson.name, "@kanbien/platform-contracts");
assert.equal(packageJson.exports?.["."], "./src/index.ts", "root package export must point to src/index.ts");
assert.equal(packageJson.exports?.["./frontend"], "./src/frontend-app.ts", "existing browser metadata export is unchanged");
assert.equal(packageJson.exports?.["./frontend-performance"], "./src/frontend-performance/index.ts");
assert.equal(packageJson.exports?.["./frontend-performance/diagnostics.v1.json"], "./src/frontend-performance/diagnostics.v1.json");
assert.ok(packageJson.files.includes("src"), "the module's public diagnostic asset is packaged");
assert.equal(packageJson.dependencies?.["@kanbien/core"], "0.0.0", "platform/contracts must depend on the core workspace package");

const sourceFiles = (await walk(srcRoot)).filter((file) => file.endsWith(".ts"));
assert.ok(sourceFiles.length > 0, "platform/contracts should expose source files");

for (const file of sourceFiles) {
  const relative = path.relative(repositoryRoot, file);
  const text = await readFile(file, "utf8");

  for (const pattern of importSpecifierPatterns) {
    for (const match of text.matchAll(pattern)) {
      const specifier = match[1];
      assertNoForbiddenLayerImport(specifier, relative);

      if (specifier.startsWith(".")) {
        assertInsidePackage(specifier, path.resolve(path.dirname(file), specifier), relative);
        continue;
      }

      assert.ok(
        allowedCoreImportPattern.test(specifier),
        `${relative} may only import relative modules or @kanbien/core exports, found ${specifier}`,
      );
    }
  }

  assert.equal(forbiddenRuntimeWords.test(text), false, `${relative} must not define runtime provider implementation details`);
}

// Follow emitted value edges, including Core's public re-exports. Type-only
// declarations are erased before this graph is inspected; regexes above only
// enforce the existing package-wide direct-import rule.
const runtimeGlobals = new Set([
  "window", "document", "navigator", "location", "localStorage", "sessionStorage", "performance",
  "globalThis", "self", "fetch", "XMLHttpRequest", "WebSocket", "EventSource", "requestAnimationFrame",
  "process", "Buffer", "require", "__dirname", "__filename",
]);
function valueEdges(text, fileName) {
  const emitted = ts.transpileModule(text, {
    fileName, compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const tree = ts.createSourceFile(fileName + ".js", emitted, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
  // Bind this emitted module without loading dependencies or ambient browser
  // libraries, so a local parameter named document is not a global access.
  const bindingOptions = { allowJs: true, noLib: true, noResolve: true };
  const host = ts.createCompilerHost(bindingOptions);
  host.getSourceFile = name => name === tree.fileName ? tree : undefined;
  const checker = ts.createProgram([tree.fileName], bindingOptions, host).getTypeChecker();
  const edges = [];
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      assert.ok(ts.isStringLiteral(node.moduleSpecifier), `${fileName} has a nonliteral module edge`);
      edges.push(node.moduleSpecifier.text);
    }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      assert.equal(node.arguments.length, 1, `${fileName} has an unsupported dynamic import`);
      assert.ok(ts.isStringLiteral(node.arguments[0]), `${fileName} has an unresolved dynamic import`);
      edges.push(node.arguments[0].text);
    }
    if (ts.isIdentifier(node) && runtimeGlobals.has(node.text)) {
      const parent = node.parent;
      const propertyName = (ts.isPropertyAccessExpression(parent) && parent.name === node)
        || ((ts.isPropertyAssignment(parent) || ts.isMethodDeclaration(parent)) && parent.name === node);
      const symbol = ts.isShorthandPropertyAssignment(parent)
        ? checker.getShorthandAssignmentValueSymbol(parent) : checker.getSymbolAtLocation(node);
      const locallyBound = symbol?.declarations?.some(declaration => declaration.getSourceFile() === tree);
      assert.ok(propertyName || locallyBound, `${fileName} accesses forbidden runtime global ${node.text}`);
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return edges;
}
assert.deepEqual(valueEdges('import type { Stats } from "node:fs"; export type { Stats };', "type-only.ts"), []);
assert.deepEqual(valueEdges('export { readFile } from "node:fs";', "value.ts"), ["node:fs"]);
assert.deepEqual(valueEdges('export const label = "window.document";', "literal.ts"), []);
assert.deepEqual(valueEdges('export function id(document: { id: string }) { return { document }; }', "local.ts"), []);
assert.throws(() => valueEdges('export const clock = performance.now();', "clock.ts"), /forbidden runtime global performance/);
assert.throws(() => valueEdges('export const value = { document };', "shorthand.ts"), /forbidden runtime global document/);
assert.throws(() => valueEdges('export const storage = globalThis["localStorage"];', "storage.ts"), /forbidden runtime global globalThis/);

const moduleRoot = path.join(srcRoot, "frontend-performance");
const coreRoot = path.join(repositoryRoot, "packages/core/src");
const visited = new Set();
const pending = [path.join(moduleRoot, "index.ts")];
const resolverOptions = { module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2022 };
const containedBy = (root, file) => { const relative = path.relative(root, file); return !relative.startsWith("..") && !path.isAbsolute(relative); };
while (pending.length) {
  const file = ts.sys.realpath(pending.pop());
  if (visited.has(file)) continue;
  assert.ok(containedBy(moduleRoot, file) || containedBy(coreRoot, file), `performance value graph escaped its owners: ${file}`);
  assert.ok(file.endsWith(".ts") && !file.endsWith(".d.ts"), `performance value graph requires executable source: ${file}`);
  visited.add(file);
  for (const specifier of valueEdges(await readFile(file, "utf8"), file)) {
    assert.ok(specifier.startsWith(".") || allowedCoreImportPattern.test(specifier), `${file} has a forbidden runtime edge: ${specifier}`);
    const resolved = ts.resolveModuleName(specifier, file, resolverOptions, ts.sys).resolvedModule;
    assert.ok(resolved, `${file} has an unresolved runtime edge: ${specifier}`);
    pending.push(resolved.resolvedFileName);
  }
}
assert.ok(visited.has(path.join(coreRoot, "diagnostics/index.ts")), "the public Core diagnostic runtime is included in the inspected graph");
const rootEntry = await readFile(path.join(srcRoot, "index.ts"), "utf8");
assert.ok(!valueEdges(rootEntry, "contracts-index.ts").some(edge => edge.includes("frontend-performance")), "performance must keep its separate public entry");

console.log(`platform/contracts boundary check passed for ${sourceFiles.length} source file(s), including ${visited.size} reachable performance value modules.`);
