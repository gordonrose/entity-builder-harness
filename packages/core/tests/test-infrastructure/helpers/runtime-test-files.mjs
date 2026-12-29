import { accessSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

export function selectRuntimeTestFiles(sourceDirectory, compiledRoot, args = process.argv.slice(2)) {
  const { values } = parseArgs({ args, options: { smoke: { type: "boolean" } } });

  function runtimeSources(relativeDirectory = "") {
    const directory = join(sourceDirectory, relativeDirectory);
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
      if (values.smoke && relativeDirectory === "" && entry.name !== "smoke") return [];
      const relativePath = join(relativeDirectory, entry.name);
      if (entry.isSymbolicLink()) throw new Error(`Runtime test discovery does not support symlinks: ${relativePath}`);
      if (entry.isDirectory()) return runtimeSources(relativePath);
      return entry.isFile() && entry.name.endsWith("-runtime.test.ts") ? [relativePath] : [];
    });
  }

  const sources = runtimeSources().sort();
  if (sources.length === 0) {
    if (values.smoke) throw new Error(`No smoke tests found in ${sourceDirectory}/smoke.`);
    throw new Error(`No runtime tests found in ${sourceDirectory}.`);
  }

  return sources.map((source) => {
    const testFile = source.replace(/\.ts$/, ".js");
    const path = join(compiledRoot, sourceDirectory, testFile);
    try { accessSync(path); }
    catch { throw new Error(`Compiled runtime test unavailable: ${testFile}`); }
    return path;
  });
}
