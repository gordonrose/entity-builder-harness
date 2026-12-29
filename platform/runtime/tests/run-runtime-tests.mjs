import { spawnSync } from "node:child_process";
import { selectRuntimeTestFiles } from "../../../packages/core/tests/test-infrastructure/helpers/runtime-test-files.mjs";
import { loadWorkspaceGraph, selectWorkspaceProject } from "../../../scripts/repo/workspace-build/declarations.mjs";
import { prepareWorkspaceRuntime } from "../../../scripts/repo/workspace-build/runtime-packages.mjs";

const runtimeRoot = ".cache/platform-runtime-runtime";
const repository = process.cwd();
const selection = { roots: [selectWorkspaceProject(loadWorkspaceGraph(repository), "platform/runtime/tsconfig.runtime-test.json")], includeRootDevDependencies: true };
prepareWorkspaceRuntime({ repository, compiledRoot: runtimeRoot, selection });

const testFiles = selectRuntimeTestFiles("platform/runtime/tests", runtimeRoot);
for (const testFile of testFiles) {
  const result = spawnSync(process.execPath, [testFile], {
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    break;
  }
}
