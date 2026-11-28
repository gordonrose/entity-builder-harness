#!/usr/bin/env python3
from __future__ import annotations
import argparse,json,re,sys,shlex
import yaml
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "package-custody-receipt"))
from workflow_guard import job_steps, protected_step, reserved_publication_binding, record_command, custody_tail, scan_step, CANDIDATE_BUILD_OPERATIONS, protected_candidate_build

EXPECTED = ".github/workflows/publish-kanbien-core-platform-core-server-persistence.yml"
REQUIRED = ("workflow_dispatch:", "environment: kanbien-core-platform", "id-token: write", "attestations: write", "aws-actions/configure-aws-credentials@v4", "aws-actions/amazon-ecr-login@v2", "actions/attest@v4", "actions/upload-artifact@v4", "package-custody-receipt/script.sh", "core-server-persistence-package-custody/validate-delivery-access/script.sh", "targets/kanbien-core-platform/verify-delivery-role-access/script.sh", "smoke-test-core-server-persistence-image/script.sh")
FORBIDDEN = ("aws cloudformation", "aws ecs", "aws lambda", "aws apprunner", "aws elasticbeanstalk", "aws route53", "terraform apply")

BUILD = "scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/script.sh"
SMOKE = "scripts/04.deploy/lifecycle/40-package/smoke-test-core-server-persistence-image/script.sh"
QUALIFICATION = [
 ["bash", "scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/core-server-persistence-package-custody/script.sh", "--json"],
 ["bash", "scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/core-server-persistence-package-custody/validate-delivery-access/script.sh", "--json"],
 ["bash", "scripts/repo/check-selection/script.sh", "--checks", "persistence-composition", "--task-paths", "infra/04.deploy/03.product/targets/kanbien-core-platform/20-scopes/core-server-persistence/00-declaration/declaration-contract.yml", "--record-preparation", "--json"],
 ["bash", BUILD, "--tag", "kanbien-core-server-persistence:qualification"],
 ["bash", SMOKE, "--tag", "kanbien-core-server-persistence:qualification", "--port", "39455"],
 ["python3", "scripts/04.deploy/lifecycle/40-package/smoke-test-core-server-persistence-image/capability-negative-test.py", "--image", "kanbien-core-server-persistence:qualification"],
 record_command("kanbien-core-server-persistence:qualification", ['infra/04.deploy/03.product/image/core-server-persistence/image-contract.yml', 'infra/04.deploy/03.product/image/core-server-persistence/Dockerfile.dockerignore', 'infra/04.deploy/03.product/image/core-server-persistence/Dockerfile', "scripts/04.deploy/lifecycle/40-package/build-candidate-image/operations.sh", 'scripts/04.deploy/lifecycle/40-package/prepare-runtime-payload/assemble.mjs', 'scripts/repo/workspace-build/declarations.mjs', 'scripts/repo/workspace-build/compile.mjs', 'scripts/repo/workspace-build/runtime-packages.mjs', 'scripts/04.deploy/lifecycle/20-build/runnable-program-contract/build-inputs.mjs', 'scripts/04.deploy/lifecycle/20-build/runnable-program-contract/compile.mjs', 'infra/04.deploy/03.product/entrypoints/runnable-program-index.yml', 'scripts/04.deploy/lifecycle/40-package/prepare-runtime-dependencies/prepare.mjs', 'scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-dependencies.mjs', 'scripts/04.deploy/lifecycle/40-package/smoke-test-core-server-persistence-image/script.sh', 'scripts/04.deploy/lifecycle/40-package/smoke-test-core-server-persistence-image/capability-negative-test.py', 'scripts/04.deploy/shared/postgresql-version.py', 'scripts/04.deploy/shared/provider-adapters/aws/cloudformation-template.py'], [('scripts/04.deploy/lifecycle/00-target-alignment/provider-adapters/aws/ecs-runtime-configuration.py', 'infra/04.deploy/03.product/targets/kanbien-core-platform/30-provider-realization/aws/cloudformation/core-server-persistence.yml', 'core-server-persistence,persistence-migration,persistence-administration,private-persistence-verifier,persistence-restoration-verifier')]),
]


# This provider-owned builder is deliberately a bounded shell contract. Require
# its executable preamble verbatim (comments/blank lines remain editorial), so
# a shell condition/function or failure suppression cannot hide a required gate.
BUILDER_PREAMBLE = r'''set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
source "$ROOT/scripts/04.deploy/shared/safe-command-diagnostics.sh"
source "$ROOT/scripts/04.deploy/lifecycle/40-package/build-candidate-image/operations.sh"
TAG="entity-builder-harness/04.deploy/kanbien-core-server-persistence:local"
if [[ $# -eq 2 && "$1" == "--tag" && -n "$2" ]]; then TAG="$2"; elif [[ $# -ne 0 ]]; then printf '%s\n' 'Usage: script.sh [--tag <tag>]' >&2; exit 2; fi
persistence_source="$(git rev-parse HEAD)"
candidate_image_prechecks infra/04.deploy/03.product/targets/kanbien-core-platform/20-scopes/core-server-persistence/00-declaration/declaration-contract.yml infra/04.deploy/03.product/targets/kanbien-core-platform/20-scopes PERSISTENCE_IMAGE_PROGRAM_CONTRACT_FAILED 'Runnable program validation failed.' 'Inspect the runnable program contract fixture.' python3
bash scripts/04.deploy/lifecycle/20-build/core-server-persistence-composition/postgresql-diagnostics-check.sh
bash scripts/04.deploy/lifecycle/20-build/core-server-persistence-composition/postgresql-integration-check.sh
bash scripts/04.deploy/lifecycle/20-build/core-server-persistence-composition/smoke-test.sh'''.splitlines()
DOCKER_BOUNDARY = "if ! command -v docker >/dev/null 2>&1 || ! docker info >/dev/null 2>&1; then printf '%s\\n' 'ERROR: Docker is required to qualify the persistence candidate image.' >&2; exit 1; fi"
BUILDER_POSTAMBLE = [
 "candidate_image_build PERSISTENCE_IMAGE_BUILD_FAILED 'Local image build failed.' 'Inspect the retained build operation without replaying publication.' infra/04.deploy/03.product/image/core-server-persistence/Dockerfile \"$TAG\" \"$persistence_source\" \"$persistence_source\" \"$ROOT\"",
 "printf 'Built local core-server persistence image: %s\\n' \"$TAG\"",
]

def qualification_route_valid(text):
 """The fixed publication owner delegates nested checks once, before credentials."""
 try:
  workflow=yaml.safe_load(text)
  job=workflow["jobs"]["qualify-and-publish"]
  # The governed route uses the platform's fail-stop shell and repository cwd.
  # Inherited custom run defaults can silently remove those guarantees.
  if any(owner.get("defaults", {}) != {} for owner in (workflow,job)): return False
  steps=job_steps(text, "qualify-and-publish")
  selected=[(i,step) for i,step in enumerate(steps) if step.get("name")=="Qualify declarations and actual candidate payload"]
  if len(selected)!=1: return False
  index,step=selected[0]
  script_index,_=protected_step(steps,"Install script dependencies",[["python3","-m","pip","install","PyYAML==6.0.2"]])
  gate_index,_=protected_step(steps,"Enforce approved source",[["python3","-B","scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/core-server-persistence-package-custody/publication.py","--operation","validate-source"]])
  dependency_index,_=protected_step(steps,"Install dependencies",[["npm","ci","--ignore-scripts"]])
  if not script_index < gate_index < dependency_index < index:return False
  if job.get("environment")!="kanbien-core-platform":return False
  if any(key in step for key in ("if","continue-on-error","shell","working-directory")): return False
  commands=[shlex.split(line) for line in step["run"].splitlines() if line.strip() and not line.lstrip().startswith("#")]
  if commands!=QUALIFICATION: return False
  reserved_publication_binding(steps,index,command="scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/core-server-persistence-package-custody/publication.py",stem="core-server-persistence",target="kanbien-core-platform",access_commands=[["bash","scripts/04.deploy/lifecycle/00-target-alignment/targets/kanbien-core-platform/verify-delivery-role-access/script.sh"]])
  provider_steps=[i for i,item in enumerate(steps) if str(item.get("uses","")).startswith("aws-actions/") or item.get("name")=="Publish immutable image"]
  if not provider_steps or min(provider_steps)<=index: return False
  if not custody_route_valid(steps,index): return False
  # These declarations and integration checks belong to the builder and must
  # remain unconditional, before its first Docker availability/build boundary.
  protected_candidate_build(Path(CANDIDATE_BUILD_OPERATIONS))
  builder=Path(BUILD).read_text(encoding="utf-8")
  executable=[line.strip() for line in builder.splitlines() if line.strip() and not line.lstrip().startswith("#")]
  return executable.count(DOCKER_BOUNDARY)==1 and executable[:executable.index(DOCKER_BOUNDARY)]==BUILDER_PREAMBLE and executable[executable.index(DOCKER_BOUNDARY)+1:]==BUILDER_POSTAMBLE
 except (OSError,UnicodeError,yaml.YAMLError,ValueError,TypeError,KeyError,AttributeError):
  return False

def custody_route_valid(steps, qualification_index):
 published_index,published=protected_step(steps,"Publish immutable image")
 if published.get("id")!="image":raise ValueError("publication-outcome-substituted")
 _,qualification=protected_step(steps,"Qualify declarations and actual candidate payload")
 access_index,access=protected_step(steps,"Prove fixed delivery read access")
 if qualification.get("id")!="qualification" or access.get("id")!="access" or not qualification_index < access_index < published_index:raise ValueError("qualification-access-outcome-invalid")
 scan_index=scan_step(steps,["python3","scripts/04.deploy/shared/provider-adapters/aws/ecr-scan.py","--repository","$ECR_REPOSITORY","--image-digest","${{ steps.image.outputs.digest }}","--report","$RUNNER_TEMP/ecr-scan.json"],"Require clean ECR scan")
 if scan_index<=published_index:raise ValueError("scan-precedes-publication")
 return custody_tail(steps,published_index=scan_index,target="kanbien-core-platform",environment="private-persistence-candidate",region="aws-eu-west-1",candidate="kanbien-core-server-persistence-candidate",contract="kanbien-core-server-persistence-image",program="kanbien-core-server-persistence",stem="core-server-persistence",artifact_name="kanbien-core-platform-persistence-package-custody-${{ github.run_id }}",qualification_outcome="${{ steps.qualification.outcome }}",scan_outcome="${{ steps.scan.outcome }}",scan_check="ecr_scan",provenance_name="Attest image provenance",attestation_name="Attest image SBOM",capture_name="Write and validate safe package-custody receipt",upload_name="Upload safe package-custody evidence",receipt_filename="package-custody-receipt.json",extra_artifacts=["${{ runner.temp }}/qualified-image.json","${{ runner.temp }}/ecr-scan.json"],registry_expression="${{ env.ECR_URI }}")

def main():
 p=argparse.ArgumentParser(add_help=False); p.error=lambda _message:p.exit(2,"DIAGNOSTIC_CODE=PACKAGE_WORKFLOW_ARGUMENTS_INVALID\n"); p.add_argument("--workflow",default=EXPECTED); p.add_argument("--json",action="store_true"); a,x=p.parse_known_args()
 if x or a.workflow != EXPECTED: codes=("workflow-path-invalid",)
 else:
  try: text=Path(a.workflow).read_text(encoding="utf-8")
  except (OSError, UnicodeError): text=""; codes=("workflow-missing",)
  else: codes=tuple(code for code,ok in (("workflow-requirement-missing",all(value in text for value in REQUIRED)),("workflow-qualification-route-invalid",qualification_route_valid(text)),("workflow-trigger-not-manual",not re.search(r"^\s*(push|pull_request|schedule):",text,re.M)),("workflow-target-mutation-present",not any(value in text.lower() for value in FORBIDDEN))) if not ok)
 result={"schema":"deploy/package-workflow-validation/v1","target":"kanbien-core-platform","verdict":"passed" if not codes else "failed","findings":[{"code":code} for code in codes]}
 print(json.dumps(result,sort_keys=True)); return 0 if not codes else 1
if __name__ == "__main__": sys.exit(main())
