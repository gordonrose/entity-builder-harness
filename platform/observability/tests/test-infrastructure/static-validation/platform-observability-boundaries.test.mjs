import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const srcRoot = path.join(packageRoot, "src");
const packageJsonPath = path.join(packageRoot, "package.json");
const repositoryRoot = path.resolve(packageRoot, "../..");
const importSpecifierPatterns = [
  /\bimport\s+(?:type\s+)?(?:[^"'()]*?\s+from\s+)?["']([^"']+)["']/g,
  /\bexport\s+(?:type\s+)?[^"']*?\s+from\s+["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
];
const allowedSourceImportPattern = /^@kanbien\/(?:core(?:\/[a-z][a-z0-9-]*)?|platform-contracts)$/;
const forbiddenProviderWords = /\b(?:S3|Kafka|Redis|Prisma|DynamoDB|CloudWatch|SQS|EventBridge)\b/;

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
    `${relative} relative import must stay inside platform/observability, found ${specifier}`,
  );
}

const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));
assert.equal(packageJson.name, "@kanbien/platform-observability");
assert.equal(packageJson.exports?.["."], "./src/index.ts");
assert.equal(packageJson.dependencies?.["@kanbien/core"], "0.0.0");
assert.equal(packageJson.dependencies?.["@kanbien/platform-contracts"], "0.0.0");
assert.equal(packageJson.dependencies?.["@kanbien/platform-persistence"], undefined);

const sourceFiles = (await walk(srcRoot)).filter((file) => file.endsWith(".ts"));
assert.ok(sourceFiles.length > 0, "platform/observability should expose source files");

for (const file of sourceFiles) {
  const relative = path.relative(repositoryRoot, file);
  const text = await readFile(file, "utf8");

  for (const pattern of importSpecifierPatterns) {
    for (const match of text.matchAll(pattern)) {
      const specifier = match[1];
      assert.equal(/(?:^|\/)(?:apps|infra)(?:\/|$)/.test(specifier), false, `${relative} must not import app or infra layers`);
      if (specifier.startsWith(".")) {
        assertInsidePackage(specifier, path.resolve(path.dirname(file), specifier), relative);
        assert.equal(path.relative(srcRoot, path.resolve(path.dirname(file), specifier)).startsWith(".."), false,
          `${relative} source must not import files outside src`);
        continue;
      }
      assert.ok(allowedSourceImportPattern.test(specifier), `${relative} has disallowed import ${specifier}`);
    }
  }

  assert.equal(forbiddenProviderWords.test(text), false, `${relative} must not define provider implementation details`);
}

console.log(`platform/observability boundary check passed for ${sourceFiles.length} source file(s).`);
