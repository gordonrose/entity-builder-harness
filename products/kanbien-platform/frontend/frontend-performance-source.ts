import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { isAbsolute, join, posix, relative, resolve } from "node:path";
import {
  invalidPerformanceRecord, unavailablePerformanceRecord, validateFrontendPerformanceSource,
  type FrontendPerformanceSource, type PerformanceResult,
} from "@kanbien/platform-contracts/frontend-performance";

/** Product-selected dependency inventory, including browser imports outside the two products. */
export const frontendPerformanceInputRoots = Object.freeze([
  "products/design-system-catalogue/frontend", "products/design-system-catalogue/design",
  "products/design-system-catalogue/package.json", "products/design-system-catalogue/tsconfig.json",
  "products/kanbien-platform/frontend", "products/kanbien-platform/package.json",
  "products/kanbien-platform/tsconfig.json",
  "products/kanbien-platform/tests/test-infrastructure/local-design-proof",
  "apps/design-system-authoring/frontend", "apps/entity-smoke/frontend",
  "packages/design-system", "packages/design-catalogue", "packages/colour-catalogue",
  "packages/core", "platform/contracts", "platform/frontend/browser",
  "platform/designs", "platform/observability", "package.json", "package-lock.json",
  "tsconfig.json", "tsconfig.design.json",
]);
export const frontendPerformanceSidecar = "frontend-performance-source.json";
export interface FrontendInput { readonly path: string; readonly bytes: Uint8Array }
export interface FrontendInputSnapshot {
  readonly inputDigest: string;
  readonly manifest: readonly { readonly path: string; readonly sha256: string }[];
}
interface BuildSidecar {
  readonly schema: "kanbien.frontend-performance-build/v1";
  readonly appId: string;
  readonly measurementVersion: string;
  readonly inputDigest: string;
  readonly outputs: readonly { readonly path: string; readonly sha256: string }[];
}
const digestPattern = /^[a-f0-9]{64}$/;
const excludedSegments = /^(?:\.git|node_modules|dist|build|\.cache|cache|coverage|commitLogs|reports|\.aws|\.config|\.env(?:\..*)?)$/;
const ownedFailures = new WeakSet<object>();

function invalid(field: "identity" | "collection" | "root", condition: "invalid-format" | "duplicate-identity" | "inconsistent-fields" = "invalid-format") {
  const error = invalidPerformanceRecord("source", field, condition);
  ownedFailures.add(error); return error;
}
function readFailure(error: unknown) {
  return typeof error === "object" && error !== null && ownedFailures.has(error)
    ? error as ReturnType<typeof invalid>
    : unavailablePerformanceRecord("source", "setup", "dependency-failed");
}
function sourcePath(value: string): string {
  if (typeof value !== "string" || value.length === 0 || value.includes("\0") || value.includes("\\")
    || isAbsolute(value) || /^[A-Za-z]:/.test(value)) throw invalid("identity");
  const normalized = posix.normalize(value);
  if (normalized === "." || normalized === ".." || normalized.startsWith("../")) throw invalid("identity");
  return normalized;
}
function sha256(bytes: Uint8Array | string): string { return createHash("sha256").update(bytes).digest("hex"); }
function included(path: string): boolean { return !path.split("/").some(part => excludedSegments.test(part)); }

/** Stable framing distinguishes path/byte boundaries and rejects normalized duplicates. */
export function fingerprintFrontendInputs(inputs: readonly FrontendInput[]): string {
  const ordered = inputs.map(input => ({ path: sourcePath(input.path), bytes: input.bytes }))
    .sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  const hash = createHash("sha256");
  let previous: string | undefined;
  for (const input of ordered) {
    if (input.path === previous) throw invalid("identity", "duplicate-identity");
    previous = input.path;
    if (!(input.bytes instanceof Uint8Array)) throw invalid("root");
    for (const bytes of [Buffer.from(input.path, "utf8"), input.bytes]) {
      const length = Buffer.alloc(8); length.writeBigUInt64BE(BigInt(bytes.byteLength));
      hash.update(length); hash.update(bytes);
    }
  }
  return hash.digest("hex");
}

export function createFrontendPerformanceSource(options: {
  readonly appId: string; readonly mode: "development" | "built-preview";
  readonly inputDigest: string; readonly measurementVersion: string;
}): PerformanceResult<FrontendPerformanceSource> {
  try {
    if (!digestPattern.test(options.inputDigest)) return { ok: false, error: invalid("identity") };
    return validateFrontendPerformanceSource({ schema: "kanbien.frontend-performance-source/v1",
      appId: options.appId, mode: options.mode, measurementVersion: options.measurementVersion,
      sourceId: sha256(JSON.stringify([options.inputDigest, options.mode, options.measurementVersion])) });
  } catch { return { ok: false, error: unavailablePerformanceRecord("source", "setup", "dependency-failed") }; }
}

function readRegularFile(root: string, path: string): Uint8Array {
  const full = resolve(root, sourcePath(path));
  if (!lstatSync(full).isFile() || realpathSync(full) !== full) throw invalid("identity");
  return readFileSync(full);
}

/** Reads current tracked and nonignored untracked bytes; no Git or worktree mutation. */
export function collectFrontendInputSnapshot(repositoryRoot: string,
  roots: readonly string[] = frontendPerformanceInputRoots): PerformanceResult<FrontendInputSnapshot> {
  try {
    const root = realpathSync(repositoryRoot);
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")));
    const git = (args: string[]) => execFileSync("git", ["-C", root, ...args],
      { encoding: "utf8", env, maxBuffer: 16 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
    if (realpathSync(git(["rev-parse", "--show-toplevel"]).trim()) !== root) throw invalid("identity");
    const selected = roots.map(sourcePath);
    const paths = [...new Set(git(["ls-files", "--cached", "--others", "--exclude-standard", "-z", "--", ...selected])
      .split("\0").filter(Boolean))].filter(included).sort();
    const inputs: FrontendInput[] = [];
    for (const path of paths) {
      try { inputs.push({ path, bytes: readRegularFile(root, path) }); }
      catch (error) {
        // A tracked deletion is represented by absence in the new digest.
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      }
    }
    if (inputs.length === 0) return { ok: false, error: invalid("collection") };
    return { ok: true, value: Object.freeze({ inputDigest: fingerprintFrontendInputs(inputs),
      manifest: Object.freeze(inputs.map(input => Object.freeze({ path: input.path, sha256: sha256(input.bytes) }))) }) };
  } catch (error) {
    return { ok: false, error: readFailure(error) };
  }
}

export function isFrontendInput(path: string, repositoryRoot: string): boolean {
  const local = relative(resolve(repositoryRoot), resolve(path)).split("\\").join("/");
  return included(local) && frontendPerformanceInputRoots.some(root => local === root || local.startsWith(root + "/"));
}
export function frontendInputNeedsRestart(path: string, repositoryRoot: string): boolean {
  const local = relative(resolve(repositoryRoot), resolve(path)).split("\\").join("/");
  return /(?:^|\/)(?:package(?:-lock)?\.json|tsconfig[^/]*\.json|vite\.config\.[^/]+)$/.test(local)
    || local.startsWith("products/kanbien-platform/tests/test-infrastructure/local-design-proof/")
    || local.startsWith("platform/observability/");
}

/** Private build metadata; source paths stay in local evidence and out of the sidecar. */
export function serializeFrontendBuildSource(options: {
  readonly appId: string; readonly measurementVersion: string; readonly inputDigest: string;
  readonly outputs: readonly FrontendInput[];
}): PerformanceResult<string> {
  const source = createFrontendPerformanceSource({ ...options, mode: "built-preview" });
  if (!source.ok) return source;
  try {
    fingerprintFrontendInputs(options.outputs);
    const outputs = options.outputs.map(output => ({ path: sourcePath(output.path), sha256: sha256(output.bytes) }))
      .sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
    if (outputs.some(output => output.path === frontendPerformanceSidecar)) throw invalid("identity");
    return { ok: true, value: JSON.stringify({ schema: "kanbien.frontend-performance-build/v1",
      appId: source.value.appId, measurementVersion: source.value.measurementVersion,
      inputDigest: options.inputDigest, outputs }) };
  } catch { return { ok: false, error: invalid("collection") }; }
}

export function readFrontendOutputFiles(outputRoot: string): readonly FrontendInput[] {
  const root = realpathSync(outputRoot);
  const files: FrontendInput[] = [];
  function visit(folder: string): void {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const full = join(folder, entry.name);
      if (entry.isSymbolicLink()) throw invalid("identity");
      if (entry.isDirectory()) visit(full);
      else if (entry.isFile()) {
        const path = relative(root, full).split("\\").join("/");
        if (path !== frontendPerformanceSidecar) files.push({ path, bytes: readRegularFile(root, path) });
      } else throw invalid("identity");
    }
  }
  visit(root); return files;
}

/** Verifies build bytes every time; never labels old output with current source. */
export function readFrontendBuildSource(outputRoot: string, expected: {
  readonly appId: string; readonly measurementVersion: string;
}): PerformanceResult<FrontendPerformanceSource> {
  try {
    const root = realpathSync(outputRoot);
    if (lstatSync(resolve(root, frontendPerformanceSidecar)).size > 1024 * 1024) return { ok: false, error: invalid("collection") };
    const bytes = readRegularFile(root, frontendPerformanceSidecar);
    if (bytes.byteLength > 1024 * 1024) return { ok: false, error: invalid("collection") };
    let sidecar: BuildSidecar;
    try { sidecar = JSON.parse(Buffer.from(bytes).toString("utf8")) as BuildSidecar; }
    catch { return { ok: false, error: invalid("root") }; }
    if (sidecar === null || typeof sidecar !== "object" || Array.isArray(sidecar)
      || Object.keys(sidecar).sort().join() !== "appId,inputDigest,measurementVersion,outputs,schema"
      || sidecar.schema !== "kanbien.frontend-performance-build/v1"
      || sidecar.appId !== expected.appId || sidecar.measurementVersion !== expected.measurementVersion
      || !digestPattern.test(sidecar.inputDigest) || !Array.isArray(sidecar.outputs)) {
      return { ok: false, error: invalid("root") };
    }
    const actual = readFrontendOutputFiles(root).map(file => ({ path: file.path, sha256: sha256(file.bytes) }))
      .sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
    if (JSON.stringify(sidecar.outputs) !== JSON.stringify(actual)) {
      return { ok: false, error: invalid("collection", "inconsistent-fields") };
    }
    const outputDigest = fingerprintFrontendInputs(actual.map(file => ({ path: file.path, bytes: Buffer.from(file.sha256) })));
    return createFrontendPerformanceSource({ appId: expected.appId, mode: "built-preview",
      measurementVersion: expected.measurementVersion,
      inputDigest: sha256(JSON.stringify([sidecar.inputDigest, outputDigest])) });
  } catch (error) { return { ok: false, error: readFailure(error) }; }
}
