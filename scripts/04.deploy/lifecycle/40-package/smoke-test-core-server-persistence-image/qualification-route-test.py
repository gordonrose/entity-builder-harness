#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.core-server-persistence-publication-qualification
#   version: 4
#   status: active
#   created_on: "2026-10-25"
#   updated_on: "2026-11-25"
#   layer: 04.deploy
#   domain: deployment.core-server-persistence
#   disciplines: [security, sre]
#   kind: script
#   purpose: Exercise both actual builders and the persistence publication shell with controlled boundaries to prove preserved arguments, single execution and fail-stop ordering.
#   portability: { class: internal, targets: [] }
#   effects: [read-only, writes-files]
#   used_by:
#   - id: deploy.test.core-server-persistence-image-payload-fixture
#     path: scripts/04.deploy/lifecycle/40-package/smoke-test-core-server-persistence-image/payload-fixture-test.sh
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[5]
BUILD = 'scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/script.sh'
OPERATIONS = 'scripts/04.deploy/lifecycle/40-package/build-candidate-image/operations.sh'

with tempfile.TemporaryDirectory(prefix='publication qualification-') as directory:
    fixture = Path(directory)
    builder = fixture / BUILD
    builder.parent.mkdir(parents=True)
    shutil.copyfile(ROOT / BUILD, builder)
    operations = fixture / OPERATIONS
    operations.parent.mkdir(parents=True)
    shutil.copyfile(ROOT / OPERATIONS, operations)
    helper = Path('scripts/04.deploy/shared/safe-command-diagnostics.sh')
    (fixture / helper).parent.mkdir(parents=True)
    shutil.copyfile(ROOT / helper, fixture / helper)
    binaries = fixture / 'bin'
    binaries.mkdir()
    (binaries / 'git').write_text('''#!/bin/bash
if [[ "$*" == 'rev-parse --show-toplevel' ]]; then printf '%s\\n' "$QUAL_ROOT"
elif [[ "$*" == 'rev-parse HEAD' ]]; then
  count=0; [[ ! -f "$QUAL_HEAD_COUNT" ]] || read -r count < "$QUAL_HEAD_COUNT"
  count=$((count+1)); printf '%s\\n' "$count" > "$QUAL_HEAD_COUNT"
  if [[ -n "${QUAL_BAD_SOURCE:-}" ]]; then printf '%s\\n' invalid-source
  elif [[ "$count" == 1 ]]; then printf '%040d\\n' 1; else printf '%040d\\n' 2; fi
elif [[ "$1" == status ]]; then printf '%s' "${QUAL_DIRTY:-}"
else exit 2; fi
''')
    (binaries / 'bash').write_text('''#!/bin/bash
set -e
command_path="$1"
shift
printf '%s\\n' "$command_path" >> "$QUAL_CALLS"
if [[ "$command_path" == "$QUAL_FAIL" ]]; then exit 23; fi
if [[ "$command_path" == "$QUAL_BUILDER" ]]; then exec /bin/bash "$command_path" "$@"; fi
''')
    (binaries / 'npm').write_text('#!/bin/bash\nprintf "npm:%s\\n" "$*" >> "$QUAL_CALLS"\nif [[ "npm:$*" == "$QUAL_FAIL" ]]; then exit 23; fi\n')
    (binaries / 'python3').write_text('#!/bin/bash\n[[ "$1" != -B ]] || shift\nprintf "%s\\n" "$1" >> "$QUAL_CALLS"\n[[ "$1" != "$QUAL_FAIL" ]]\n')
    (binaries / 'docker').write_text('''#!/bin/bash
printf 'docker:%s\\n' "$1" >> "$QUAL_CALLS"
if [[ "docker:$1" == "$QUAL_FAIL" ]]; then printf 'build-provider-canary\\n' >&2; exit 23; fi
[[ "$1" != build ]] || printf '%s\\0' "$@" > "$QUAL_DOCKER_ARGS"
''')
    (binaries / 'timeout').write_text('#!/bin/bash\nprintf "timeout:%s\\n" "$1" >> "$QUAL_CALLS"\nshift\nexec "$@"\n')
    for binary in binaries.iterdir():
        binary.chmod(0o755)
    calls = fixture / 'calls'
    boundary = fixture / 'qualification-complete'
    head_count, docker_args = fixture / 'head-count', fixture / 'docker-args'
    environment = {**os.environ, 'PATH': str(binaries) + os.pathsep + os.environ['PATH'], 'QUAL_ROOT': str(fixture), 'QUAL_CALLS': str(calls), 'QUAL_BUILDER': BUILD, 'QUAL_HEAD_COUNT': str(head_count), 'QUAL_DOCKER_ARGS': str(docker_args)}
    required = [
        'scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/script.sh',
        'scripts/04.deploy/lifecycle/60-run/validate-active-workload-health-recovery/script.sh',
        'scripts/04.deploy/lifecycle/20-build/runnable-program-contract/script.sh',
        'scripts/04.deploy/lifecycle/20-build/core-server-persistence-composition/smoke-test.sh',
        'scripts/04.deploy/lifecycle/20-build/core-server-persistence-composition/postgresql-diagnostics-check.sh',
        'scripts/04.deploy/lifecycle/20-build/core-server-persistence-composition/postgresql-integration-check.sh',
    ]
    for rejected in ('', *required):
        calls.write_text('')
        head_count.unlink(missing_ok=True)
        boundary.unlink(missing_ok=True)
        result = subprocess.run(['/bin/bash', '-e', '-c', 'bash ' + BUILD + ' --tag kanbien-core-server-persistence:qualification\ntouch qualification-complete\n'], cwd=fixture, env={**environment, 'QUAL_FAIL': rejected}, capture_output=True, text=True)
        executed = calls.read_text().splitlines()
        if not rejected:
            assert result.returncode == 0 and boundary.exists(), result.stderr
            assert all(executed.count(path) == 1 for path in required), executed
            assert executed.count('docker:build') == 1
            assert docker_args.read_bytes().decode().split('\0')[:-1] == [
                'build', '--file', 'infra/04.deploy/03.product/image/core-server-persistence/Dockerfile',
                '--tag', 'kanbien-core-server-persistence:qualification', '--label', 'org.opencontainers.image.revision=' + '1'.zfill(40),
                '--label', 'org.opencontainers.image.source=entity-builder-harness', '--build-arg', 'SOURCE_COMMIT_SHA=' + '1'.zfill(40), str(fixture)]
            assert head_count.read_text().strip() == '1' and 'timeout:30' not in executed
        else:
            assert result.returncode != 0 and not boundary.exists(), rejected
            assert executed.count(rejected) == 1, executed
            assert 'docker:build' not in executed, executed
    for rejected in ('docker:info', 'docker:build'):
        calls.write_text(''); head_count.unlink(missing_ok=True)
        result = subprocess.run(['/bin/bash', str(builder)], cwd=fixture, env={**environment, 'QUAL_FAIL': rejected}, capture_output=True, text=True)
        assert result.returncode != 0 and calls.read_text().splitlines()[-1] == rejected
        if rejected == 'docker:build':
            assert result.returncode == 23 and 'DIAGNOSTIC_CODE=PERSISTENCE_IMAGE_BUILD_FAILED' in result.stderr
            assert 'build-provider-canary' not in result.stderr and 'Built local' not in result.stdout

    # Exercise the actual feature caller too, with independent argv/order
    # expectations. These doubles never start Docker or observe a provider.
    feature_path = 'scripts/04.deploy/lifecycle/40-package/build-entity-smoke-image/script.sh'
    feature = fixture / feature_path
    feature.parent.mkdir(parents=True)
    shutil.copyfile(ROOT / feature_path, feature)
    shared = [
        'scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/script.sh',
        'scripts/04.deploy/lifecycle/60-run/validate-active-workload-health-recovery/script.sh',
        'scripts/04.deploy/lifecycle/20-build/runnable-program-contract/script.sh',
    ]
    feature_checks = shared + ['npm:run app:entity-smoke:test', 'scripts/04.deploy/lifecycle/20-build/entity-smoke-composition/smoke-test.sh']
    for rejected in ('', *feature_checks, 'docker:info', 'docker:build'):
        calls.write_text(''); head_count.unlink(missing_ok=True); docker_args.unlink(missing_ok=True)
        result = subprocess.run(['/bin/bash', str(feature), '--tag', 'kanbien-entity-smoke:fixture'], cwd=fixture,
                                env={**environment, 'QUAL_FAIL': rejected}, capture_output=True, text=True)
        executed = calls.read_text().splitlines()
        if not rejected:
            assert result.returncode == 0, result.stderr
            assert executed == feature_checks + ['timeout:30', 'docker:info', 'docker:build'], executed
            assert head_count.read_text().strip() == '1'
            assert result.stdout.strip() == 'ENTITY_SMOKE_LOCAL_IMAGE_BUILT_NOT_QUALIFIED'
            assert docker_args.read_bytes().decode().split('\0')[:-1] == [
                'build', '--load', '--platform', 'linux/amd64', '--provenance=false', '--file',
                'infra/04.deploy/03.product/image/entity-smoke/Dockerfile', '--tag', 'kanbien-entity-smoke:fixture',
                '--label', 'org.opencontainers.image.revision=' + '1'.zfill(40), '--label', 'org.opencontainers.image.source=entity-builder-harness',
                '--build-arg', 'SOURCE_COMMIT_SHA=' + '1'.zfill(40), str(fixture)]
        else:
            assert result.returncode != 0 and executed[-1] == rejected, (rejected, executed)
            assert not docker_args.exists() and 'BUILT_NOT_QUALIFIED' not in result.stdout
            if rejected == 'docker:build':
                assert 'DIAGNOSTIC_CODE=ENTITY_SMOKE_IMAGE_BUILD_FAILED' in result.stderr and 'build-provider-canary' not in result.stderr
    for args, extra, code in (
        (['--tag', 'other:fixture'], {}, 'ENTITY_SMOKE_IMAGE_ARGUMENTS_INVALID'),
        ([], {'QUAL_DIRTY': ' M source.ts'}, 'ENTITY_SMOKE_IMAGE_COMMITTED_SOURCE_REQUIRED'),
        ([], {'QUAL_BAD_SOURCE': 'yes'}, 'ENTITY_SMOKE_IMAGE_SOURCE_INVALID'),
    ):
        calls.write_text('')
        result = subprocess.run(['/bin/bash', str(feature), *args], cwd=fixture, env={**environment, 'QUAL_FAIL': '', **extra}, capture_output=True, text=True)
        assert result.returncode != 0 and result.stderr.strip() == code and calls.read_text() == ''

    calls.write_text('')
    renamed = '''set -euo pipefail
source scripts/04.deploy/shared/safe-command-diagnostics.sh
source scripts/04.deploy/lifecycle/40-package/build-candidate-image/operations.sh
candidate_image_prechecks fixtures/renamed/declaration.yml fixtures/renamed/scopes RENAMED_PROGRAM_INVALID 'Fixture program.' 'Inspect fixture.'
candidate_image_build RENAMED_BUILD_FAILED 'Fixture build.' 'Inspect fixture.' fixtures/renamed/Dockerfile 'renamed:fixture' fixture-revision fixture-source "$QUAL_ROOT" --load
'''
    result = subprocess.run(['/bin/bash', '-c', renamed], cwd=fixture, env={**environment, 'QUAL_FAIL': ''}, capture_output=True, text=True)
    assert result.returncode == 0 and calls.read_text().splitlines() == shared + ['docker:build'], result.stderr
    assert docker_args.read_bytes().decode().split('\0')[:-1] == ['build', '--load', '--file', 'fixtures/renamed/Dockerfile', '--tag', 'renamed:fixture', '--label', 'org.opencontainers.image.revision=fixture-revision', '--label', 'org.opencontainers.image.source=entity-builder-harness', '--build-arg', 'SOURCE_COMMIT_SHA=fixture-source', str(fixture)]
print('Publication qualification passed: both actual builders retain ordered gates, source policy, diagnostic status and exact Docker arguments; renamed controlled binding uses the same operations; omitted or substituted helpers fail closed; no provider or Docker engine invoked.')
