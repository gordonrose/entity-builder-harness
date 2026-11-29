#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.delivery-inventory
#   version: 5
#   status: active
#   created_on: "2026-10-26"
#   updated_on: "2026-11-27"
#   layer: 04.deploy
#   domain: deployment.declaration-coverage
#   disciplines: [architecture, sre]
#   kind: script
#   purpose: Exercise independent route discovery and pre-build blocking through real command interfaces and disposable targets.
#   portability: { class: reusable, targets: [entity-builder] }
#   effects: [read-only, writes-files]
#   used_by:
#   - id: deploy.script.inventory-deploy-control.smoke-test
#     path: scripts/04.deploy/inventory-deploy-control/smoke-test.sh
from pathlib import Path
import importlib.util
import json
import os
import re
import shutil
import subprocess
import unittest
import copy
from unittest.mock import patch
import yaml

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location('selector_fixture', ROOT / 'scripts/repo/check-selection/test_support.py')
fixture = importlib.util.module_from_spec(spec); spec.loader.exec_module(fixture)

class DirectProofCommands(unittest.TestCase):
    def test_closed_interpreters_keep_source_and_effect_checks(self):
        spec = importlib.util.spec_from_file_location('actual_delivery_inventory', ROOT / 'scripts/04.deploy/inventory-deploy-control/delivery_inventory.py')
        inventory = importlib.util.module_from_spec(spec); spec.loader.exec_module(inventory)
        for interpreter, suffix, marker in [('bash', '.sh', '#'), ('node', '.mjs', '//'), ('node', '.js', '//'), ('python3', '.py', '#')]:
            with self.subTest(interpreter=interpreter, suffix=suffix):
                path = 'scripts/proof' + suffix
                body = marker + '   effects: [read-only, writes-files]\n'
                check = {'argv': [interpreter, path, '--fixture'], 'stage': 'local', 'effects': ['read-only', 'writes-files']}
                found, errors = inventory.route_proof_members({'proof': check}, ['proof'], {path: body})
                self.assertEqual(errors, [])
                self.assertEqual(found, {'proof': check['argv']})
                _, errors = inventory.route_proof_members({'proof': {**check, 'effects': ['read-only']}}, ['proof'], {path: body})
                self.assertEqual(errors, [{'code': 'delivery-aggregate-member-boundary-invalid', 'check_id': 'proof'}])
        for argv in (['python3', 'scripts/proof.sh'], ['node', 'scripts/proof.py'], ['sh', 'scripts/proof.sh'],
                     ['python3', '-c', 'print(1)'], ['node', '../proof.mjs'], ['node', '/tmp/proof.mjs'],
                     ['node', 'scripts/proof.mjs', '$(aws)'], ['python3', 'scripts/proof.py', ';aws']):
            with self.subTest(argv=argv):
                check = {'argv': argv, 'stage': 'local', 'effects': ['read-only']}
                _, errors = inventory.route_proof_members({'proof': check}, ['proof'], {})
                self.assertEqual(errors, [{'code': 'delivery-proof-command-invalid', 'check_id': 'proof'}])

class DeliveryInventoryCLI(unittest.TestCase):
    def setUp(self):
        self.fixture = fixture.FixtureSupport()
        self.fixture.setUp(); self.addCleanup(self.fixture.doCleanups)
        self.root = self.fixture.root
        self.bin = self.root / 'bin'; self.bin.mkdir()
        git = shutil.which('git')
        (self.bin / 'git').write_text('#!/bin/bash\ncase "$*" in *"rev-parse HEAD"*) printf "%040d\\n" 1;; *) exec "' + git + '" "$@";; esac\n')
        (self.bin / 'git').chmod(0o755)
        self.env = {**os.environ, 'PATH': str(self.bin) + os.pathsep + os.environ['PATH'], 'PYTHONDONTWRITEBYTECODE': '1'}

    def invoke(self):
        result = subprocess.run(['python3', str(ROOT / 'scripts/04.deploy/inventory-deploy-control/script.py'), '--root', str(self.root), '--delivery', '--check', '--json'], cwd=self.root, env=self.env, text=True, capture_output=True)
        self.assertTrue(result.stdout, result.stderr)
        return result.returncode, json.loads(result.stdout)

    def invoke_topology(self):
        header_discovery = 'scripts/01.harness/artifact-metadata/header_discovery.py'
        destination = self.root / header_discovery
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / header_discovery, destination)
        result = subprocess.run(['python3', str(ROOT / 'scripts/04.deploy/inventory-deploy-control/script.py'), '--root', str(self.root), '--topology', '--json'], cwd=self.root, env=self.env, text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertTrue(result.stdout, result.stderr)
        return json.loads(result.stdout)

    def topology_source(self, relative, body=''):
        path = self.root / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        identity = 'fixture.' + re.sub(r'[^a-z0-9]+', '-', relative.lower()).strip('-')
        path.write_text('# agentic-artifact:\n#   schema: agentic-artifact/v3\n#   id: ' + identity + '\n#   version: 1\n#   status: active\n#   created_on: "2026-11-21"\n#   updated_on: "2026-11-21"\n#   layer: 04.deploy\n#   domain: deployment.fixture\n#   disciplines: [architecture]\n#   kind: script\n#   purpose: Disposable topology classification fixture.\n#   portability: { class: reusable, targets: [entity-builder] }\n#   effects: [read-only]\n' + body)

    def test_script_topology_classifies_roles_and_preserves_caller_evidence(self):
        command = 'scripts/04.deploy/run-synthetic/script.sh'
        adapter = 'scripts/04.deploy/shared/provider-adapters/aws/synthetic/request.py'
        binding = 'scripts/04.deploy/lifecycle/60-run/targets/synthetic/worker/script.py'
        test = 'scripts/04.deploy/lifecycle/60-run/targets/synthetic/worker/route-test.py'
        fixture_path = 'scripts/04.deploy/lifecycle/60-run/targets/synthetic/worker/fixtures/route-fixture.py'
        transition = 'scripts/04.deploy/lifecycle/60-run/targets/synthetic/worker/source-transition.py'
        self.topology_source(command, '#!/usr/bin/env bash\npython3 ' + adapter + '\n')
        self.topology_source(adapter, 'print("adapter")\n')
        self.topology_source(binding, 'print("binding")\n')
        self.topology_source(test, 'print("test")\n')
        self.topology_source(fixture_path, 'print("fixture")\n')
        self.topology_source(transition, 'print("transition")\n')
        units = {item['current_path']: item for item in self.invoke_topology()['units']}
        self.assertTrue({'current_path', 'owner', 'role', 'current_callers', 'effects', 'scope', 'overlap_candidates', 'proposed_destination', 'disposition', 'migration_dependencies'} <= set(units[command]))
        self.assertEqual(units[command]['role'], 'public command')
        self.assertEqual(units[adapter]['role'], 'provider adapter')
        self.assertEqual(units[binding]['role'], 'target/workload binding')
        self.assertEqual(units[binding]['disposition'], 'merge')
        self.assertEqual(units[test]['role'], 'test')
        self.assertEqual(units[fixture_path]['role'], 'fixture')
        self.assertEqual(units[transition]['disposition'], 'remove')
        self.assertIn(command, units[adapter]['current_callers'])

    def test_valid_second_target_has_bound_report(self):
        code, report = self.invoke()
        self.assertEqual(code, 0, report['findings'])
        self.assertEqual(report['source_revision'], '0' * 39 + '1')
        self.assertEqual(report['routes'][0]['target'], 'synthetic')
        self.assertTrue(report['inputs']); self.assertTrue(report['routes'][0]['chain'])

    def publication_adapter_edge(self, workload):
        adapter = 'scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/' + workload + '-package-custody/publication.py'
        shared = 'scripts/04.deploy/shared/provider-adapters/aws/ecr_publication.py'
        for relative in (adapter, shared):
            destination = self.root / relative
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / relative, destination)
        # The actual binding is reached through this disposable route. The
        # catalog registers the provider, but must not itself create a route.
        self.fixture.check_script('local', ['read-only', 'writes-files'], 'python3 ' + adapter + '\n')
        self.fixture.catalog['checks']['local']['inputs'].append(shared)
        self.fixture.save()
        code, report = self.invoke()
        self.assertEqual(code, 0, report['findings'])
        self.assertIn(shared, report['routes'][0]['trace_inputs'])
        self.assertTrue(next(item for item in report['entrypoints'] if item['path'] == shared)['routes'])
        source = (self.root / adapter).read_text()
        exact = 'str((ROOT / "' + shared + '").parent)'
        self.assertIn(exact, source)
        (self.root / adapter).write_text(source.replace(exact, 'str(ROOT / "scripts/04.deploy/shared/provider-adapters/aws")'))
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn(('delivery-consumer-unbound', shared), {(item['code'], item['path']) for item in report['findings']})
        self.assertNotIn(shared, report['routes'][0]['trace_inputs'])

    def test_actual_feature_publication_import_binds_shared_provider(self):
        self.publication_adapter_edge('entity-smoke')

    def test_actual_persistence_publication_import_binds_shared_provider(self):
        self.publication_adapter_edge('core-server-persistence')

    def extracted_policy(self):
        source = self.root / 'platform/workers/src/main.ts'
        source.parent.mkdir(parents=True, exist_ok=True)
        source.write_text('export const worker = true;\n')
        self.fixture.check_script('local', ['read-only', 'writes-files'], 'exec bash scripts/repo/check-selection/script.sh --aggregate-members local\n')
        self.fixture.check_script('middle', ['read-only', 'writes-files'], 'exec bash scripts/repo/check-selection/script.sh --aggregate-members middle\n')
        self.fixture.check_script('policy', ['read-only', 'writes-files'], 'printf "%s\\n" platform/workers/src/main.ts\ntouch census-must-not-execute\n')
        for identity in ('middle', 'policy'):
            self.fixture.catalog['checks'][identity] = copy.deepcopy(self.fixture.catalog['checks']['local'])
            self.fixture.catalog['checks'][identity].update(argv=['bash', 'scripts/' + identity + '.sh'], inputs=['scripts/' + identity + '.sh'])
        self.fixture.catalog['checks']['local']['members'] = ['middle']
        self.fixture.catalog['checks']['middle']['members'] = ['policy']
        self.fixture.save()

    def test_policy_extraction_preserves_full_census_through_reachable_nested_members(self):
        source = self.root / 'platform/workers/src/main.ts'
        source.parent.mkdir(parents=True, exist_ok=True); source.write_text('export const worker = true;\n')
        self.fixture.check_script('local', ['read-only', 'writes-files'], 'printf "%s\\n" platform/workers/src/main.ts\n')
        code, before = self.invoke()
        self.assertEqual(code, 0, before['findings'])
        self.extracted_policy()
        code, report = self.invoke()
        self.assertEqual(code, 0, report['findings'])
        self.assertTrue({'scripts/middle.sh', 'scripts/policy.sh', 'platform/workers/src/main.ts'} <= set(report['routes'][0]['trace_inputs']))
        self.assertFalse((self.root / 'census-must-not-execute').exists())

    def test_unrelated_catalog_inputs_and_focused_prerequisites_do_not_bind_delivery(self):
        self.extracted_policy()
        source = self.root / 'platform/unrelated/src/main.ts'
        source.parent.mkdir(parents=True); source.write_text('export const unrelated = true;\n')
        self.fixture.check_script('unrelated', ['read-only', 'writes-files'], 'printf "%s\\n" platform/unrelated/src/main.ts\n')
        self.fixture.catalog['checks']['unrelated'] = copy.deepcopy(self.fixture.catalog['checks']['policy'])
        self.fixture.catalog['checks']['unrelated']['argv'] = ['bash', 'scripts/unrelated.sh']
        self.fixture.catalog['checks']['local'].update(inputs=['platform'], focused_prerequisites=[{'inputs': ['platform'], 'checks': ['unrelated']}])
        self.fixture.save()
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn(('delivery-consumer-unbound', 'platform/unrelated/src/main.ts'), {(item['code'], item['path']) for item in report['findings']})
        self.assertNotIn('platform/unrelated/src/main.ts', report['routes'][0]['trace_inputs'])

    def test_reachable_member_dag_rejects_malformed_unknown_cycles_and_boundary_laundering(self):
        self.extracted_policy()
        pristine = copy.deepcopy(self.fixture.catalog)
        cases = [
            ('string', 'local', 'members', 'policy', 'delivery-aggregate-members-invalid'),
            ('empty', 'local', 'members', [], 'delivery-aggregate-members-invalid'),
            ('duplicate', 'local', 'members', ['middle', 'middle'], 'delivery-aggregate-members-invalid'),
            ('malformed', 'local', 'members', [{}], 'delivery-aggregate-members-invalid'),
            ('empty-identity', 'local', 'members', [''], 'delivery-aggregate-members-invalid'),
            ('unknown', 'local', 'members', ['unknown'], 'delivery-aggregate-member-unknown'),
            ('cycle', 'policy', 'members', ['local'], 'delivery-aggregate-member-cycle'),
            ('missing-command', 'policy', 'argv', ['bash', 'scripts/missing.sh'], 'delivery-proof-command-missing'),
            ('malformed-command', 'policy', 'argv', ['bash', {}], 'delivery-proof-command-invalid'),
            ('shell-command', 'policy', 'argv', ['bash', 'scripts/policy.sh', ';aws'], 'delivery-proof-command-invalid'),
            ('later-stage', 'policy', 'stage', 'package', 'delivery-aggregate-member-boundary-invalid'),
            ('provider-effects', 'policy', 'effects', ['aws-mutation'], 'delivery-aggregate-member-boundary-invalid'),
            ('undeclared-write', 'middle', 'effects', ['read-only'], 'delivery-aggregate-member-boundary-invalid'),
            ('dishonest-effects', 'policy', 'effects', ['read-only'], 'delivery-aggregate-member-boundary-invalid'),
        ]
        for name, identity, key, value, expected in cases:
            with self.subTest(name=name):
                self.fixture.catalog = copy.deepcopy(pristine)
                self.fixture.catalog['checks'][identity][key] = value
                self.fixture.save()
                code, report = self.invoke()
                self.assertEqual(code, 1, report['findings'])
                self.assertIn(expected, {item['code'] for item in report['findings']})
                self.assertFalse((self.root / 'census-must-not-execute').exists())

    def test_catalog_member_edit_requires_explicit_census_selection_owner(self):
        compiler = self.root / 'scripts/04.deploy/inventory-deploy-control/delivery_inventory.py'
        compiler.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / compiler.relative_to(self.root), compiler)
        self.fixture.check_script('inventory-proof', ['read-only', 'writes-files'], 'touch census-must-not-execute\n')
        catalog_ref = 'scripts/repo/check-selection/checks.yml'
        inventory_ref = 'scripts/04.deploy/inventory-deploy-control'
        self.fixture.catalog['checks']['delivery-inventory-regression'] = copy.deepcopy(self.fixture.catalog['checks']['local'])
        self.fixture.catalog['checks']['delivery-inventory-regression'].update(argv=['bash', 'scripts/inventory-proof.sh'], inputs=[inventory_ref, catalog_ref])
        catalog = (ROOT / catalog_ref).read_text()
        header = catalog[:catalog.index('schema: repo/check-catalog/v1')]
        for explicit_owner in (True, False):
            refs = [inventory_ref, catalog_ref] if explicit_owner else [inventory_ref]
            self.fixture.catalog['repository_inputs'] = [{'inputs': refs, 'checks': ['delivery-inventory-regression']}]
            self.fixture.save()
            original = self.fixture.catalog_path.read_text()
            for consumer_edge in (True, False):
                with self.subTest(explicit_owner=explicit_owner, consumer_edge=consumer_edge):
                    prefix = header if consumer_edge else header.replace('#   - id: deploy.compiler.delivery-inventory\n#     path: scripts/04.deploy/inventory-deploy-control/delivery_inventory.py\n', '')
                    self.fixture.catalog_path.write_text(prefix + original)
                    with patch.object(fixture.selection, 'changed_catalog_checks', return_value=set()):
                        report = self.fixture.run_plan(paths=[catalog_ref])
                    selected = {item['check_id'] for item in report['checks']}
                    self.assertEqual('delivery-inventory-regression' in selected, explicit_owner, report['findings'])
                    expected = [] if explicit_owner else [{'code': 'changed-input-uncovered', 'path': catalog_ref, 'state': 'present'}]
                    self.assertEqual(report['findings'], expected)
                    self.assertFalse((self.root / 'census-must-not-execute').exists())
                    self.assertFalse((self.root / 'operations').exists())
                    self.assertFalse((self.root / 'counts').exists())

    def test_catalogued_dormant_root_does_not_block_active_delivery_inventory(self):
        dormant = self.root / 'dormant-rag'
        dormant.mkdir()
        (dormant / 'unregistered-deploy.sh').write_text('#!/bin/bash\naws cloudformation deploy --stack-name dormant\n')
        self.fixture.catalog['dormant_impact_roots'] = ['dormant-rag']
        self.fixture.save()
        code, report = self.invoke()
        self.assertEqual(code, 0, report['findings'])
        self.assertNotIn('dormant-rag/unregistered-deploy.sh', {item['path'] for item in report['inputs']})

    def test_dormant_package_command_requires_exact_governed_action_under_dormant_root(self):
        dormant = self.root / 'dormant-rag'; dormant.mkdir()
        action = dormant / 'script.sh'; action.write_text('#!/bin/bash\nprintf dormant\n')
        package = self.root / 'package.json'
        package.write_text(json.dumps({'scripts': {'rag:fixture': 'bash scripts/01.harness/run-governed-script.sh --approved-action dormant-rag/script.sh'}}))
        wrapper = self.root / 'scripts/01.harness/run-governed-script.sh'; wrapper.parent.mkdir(parents=True, exist_ok=True); wrapper.write_text('#!/bin/bash\n')
        self.fixture.catalog['dormant_impact_roots'] = ['dormant-rag']
        self.fixture.catalog['dormant_package_commands'] = ['package.json#scripts.rag:fixture']
        self.fixture.save()
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        entry = next(item for item in report['entrypoints'] if item['path'] == 'package.json#scripts.rag:fixture')
        self.assertEqual(entry['classification'], 'dormant')
        package.write_text(json.dumps({'scripts': {'rag:fixture': 'bash scripts/01.harness/run-governed-script.sh --approved-action scripts/automation/active.sh'}}))
        code, report = self.invoke(); self.assertEqual(code, 1)
        self.assertIn(('delivery-dormant-package-command-invalid', 'package.json#scripts.rag:fixture'), {(item['code'], item['path']) for item in report['findings']})

    def test_effective_image_context_inputs_are_bound_without_becoming_images(self):
        ignore = self.root / 'Dockerfile.dockerignore'
        ignore.write_text('**\n!src/**\n')
        code, before = self.invoke(); self.assertEqual(code, 0, before['findings'])
        self.assertIn('Dockerfile.dockerignore', {item['path'] for item in before['inputs']})
        self.assertNotIn('Dockerfile.dockerignore', {item['path'] for item in before['entrypoints']})
        ignore.write_text('**\n!src/**\n!config/**\n')
        code, after = self.invoke(); self.assertEqual(code, 0, after['findings'])
        self.assertNotEqual(before['input_digest'], after['input_digest'])

    def test_scope_without_any_index_is_detected(self):
        (self.fixture.target / 'scope-index.yml').unlink()
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn('scope-inventory-missing', {f['code'] for f in report['findings']})

    def test_new_workflow_image_and_alternative_command_are_not_implicitly_registered(self):
        for path, content in {
            '.github/workflows/unregistered.yml': 'jobs:\n  publish:\n    steps:\n      - run: docker push example\n',
            'infra/04.deploy/second/image/Dockerfile': 'FROM scratch\n',
            'scripts/04.deploy/alternative-deploy/script.py': 'if __name__ == "__main__":\n    print("mutation")\n',
        }.items():
            file = self.root / path; file.parent.mkdir(parents=True, exist_ok=True); file.write_text(content)
        code, report = self.invoke()
        self.assertEqual(code, 1)
        gaps = {f['path'] for f in report['findings'] if f['code'] == 'delivery-entrypoint-unregistered'}
        self.assertEqual(len(gaps), 3, gaps)

    def test_governance_reference_does_not_substitute_for_a_requirement_chain(self):
        command = self.root / 'scripts/04.deploy/orphan/script.sh'
        command.parent.mkdir(parents=True)
        command.write_text('#!/bin/bash\naws cloudformation deploy --stack-name orphan\n')
        owner = self.root / '.agentic/workflow.md'; owner.parent.mkdir(exist_ok=True)
        owner.write_text('Call scripts/04.deploy/orphan/script.sh only when approved.\n')
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn(('delivery-consumer-unbound', 'scripts/04.deploy/orphan/script.sh'), {(f['code'], f['path']) for f in report['findings']})

    def test_test_like_filename_does_not_exempt_a_provider_command(self):
        command = self.root / 'scripts/04.deploy/orphan/publish-test.sh'
        command.parent.mkdir(parents=True)
        command.write_text('#!/bin/bash\naws cloudformation deploy --stack-name orphan\n')
        owner = self.root / '.agentic/workflow.md'; owner.parent.mkdir(exist_ok=True)
        owner.write_text('Use scripts/04.deploy/orphan/publish-test.sh when approved.\n')
        for declared in ('', '#   effects: [network]\n', '#   effects: [aws-mutation]\n'):
            command.write_text('#!/bin/bash\n' + declared + 'aws cloudformation deploy --stack-name orphan\n')
            code, report = self.invoke()
            self.assertEqual(code, 1)
            self.assertIn('delivery-consumer-unbound', {f['code'] for f in report['findings']})

    def invoke_selector(self, path):
        result = subprocess.run(['python3', str(ROOT / 'scripts/repo/check-selection/script.py'), '--root', str(self.root), '--paths', path, '--json'], cwd=self.root, env=self.env, text=True, capture_output=True)
        self.assertTrue(result.stdout, result.stderr)
        return result.returncode, json.loads(result.stdout)

    def automation(self, name='publish-test.sh', declared='[network, aws-mutation]'):
        relative = 'scripts/automation/' + name
        target = self.root / relative; target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text('#!/bin/bash\n#   effects: ' + declared + '\nprintf "disposable fixture only\\n"\n')
        return relative

    def test_consequential_effects_override_filename_in_both_actual_clis(self):
        for name in ('publish.sh', 'publish-test.sh', 'publish-regression.sh'):
            with self.subTest(name=name):
                path = self.automation(name)
                code, report = self.invoke()
                self.assertEqual(code, 1)
                self.assertIn(('delivery-entrypoint-unregistered', path), {(f['code'], f.get('path')) for f in report['findings']})
                # The independent census discovers undeclared operations; focused
                # selection separately rejects changed source with no proof owner.
                code, report = self.invoke_selector(path)
                self.assertEqual(code, 1, report['findings'])
                self.assertIn({'code': 'changed-input-uncovered', 'path': path, 'state': 'present'}, report['findings'])
                self.assertFalse((self.root / 'operations').exists())
                self.assertFalse((self.root / 'counts').exists())
                (self.root / path).unlink()

    def test_supported_javascript_effect_headers_override_fixture_names(self):
        for extension in ('mjs', 'js', 'cjs'):
            for header in ('//   effects: [network, aws-mutation]\n', '//   effects:\n//   - network\n//   - aws-mutation\n'):
                with self.subTest(extension=extension, header=header):
                    path = 'scripts/automation/publish-test.' + extension
                    target = self.root / path; target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_text('// agentic-artifact:\n' + header + 'console.log("fixture only");\n')
                    code, report = self.invoke()
                    self.assertEqual(code, 1)
                    self.assertIn(('delivery-entrypoint-unregistered', path), {(f['code'], f.get('path')) for f in report['findings']})
                    code, report = self.invoke_selector(path)
                    self.assertEqual(code, 1, report['findings'])
                    self.assertIn({'code': 'changed-input-uncovered', 'path': path, 'state': 'present'}, report['findings'])
                    self.assertFalse((self.root / 'operations').exists())
                    self.assertFalse((self.root / 'counts').exists())
                    target.unlink()

    def test_bash_wrapper_and_npm_alias_require_each_consequential_implementation(self):
        path = self.automation()
        package = self.root / 'package.json'
        # A legitimate impact mapping must not mask missing delivery registration.
        self.fixture.catalog['repository_inputs'] = [{'inputs': ['package.json'], 'checks': ['local']}]
        self.fixture.save()
        for commands in ({'publish:fixture': 'bash ' + path},
                         {'invoke': 'bash ' + path, 'publish:fixture': 'npm run invoke'},
                         {'invoke': 'bash ' + path, 'publish:fixture': 'npm run-script invoke'},
                         {'publish:fixture': 'env MODE=fixture bash ./' + path},
                         {'publish:fixture': 'bash -c "bash ' + path + '"'}):
            with self.subTest(commands=commands):
                package.write_text(json.dumps({'scripts': commands}))
                code, report = self.invoke()
                self.assertEqual(code, 1)
                self.assertIn(('delivery-command-unbound', 'package.json#scripts.publish:fixture'), {(f['code'], f.get('path')) for f in report['findings']})
                code, report = self.invoke_selector('package.json')
                self.assertEqual(code, 0, report['findings'])
        self.fixture.requirement['required_by'].append(path); self.fixture.save()
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        wrapped = next(x for x in report['entrypoints'] if x['path'] == 'package.json#scripts.publish:fixture')
        self.assertTrue(wrapped['routes']); self.assertIn(path, wrapped['implementation'])
        code, report = self.invoke_selector('package.json'); self.assertEqual(code, 0, report['findings'])
        package.write_text(json.dumps({'scripts': {'publish:fixture': 'bash ' + path + ' && aws cloudformation deploy --stack-name orphan'}}))
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn(('delivery-command-relationship-unsupported', 'package.json#scripts.publish:fixture'), {(f['code'], f.get('path')) for f in report['findings']})
        code, report = self.invoke_selector('package.json')
        self.assertEqual(code, 0, report['findings'])
        second = self.automation('second-test.sh')
        package.write_text(json.dumps({'scripts': {'publish:fixture': 'bash ' + path + ' && bash ' + second}}))
        code, report = self.invoke(); self.assertEqual(code, 1)
        self.assertIn(('delivery-command-unbound', 'package.json#scripts.publish:fixture'), {(f['code'], f.get('path')) for f in report['findings']})

    def test_governed_wrapper_resolves_action_with_and_without_interpreter(self):
        path = self.automation()
        self.fixture.requirement['required_by'].append(path); self.fixture.save()
        wrapper = 'scripts/01.harness/run-governed-script.sh'
        target = self.root / wrapper; target.parent.mkdir(parents=True)
        target.write_text('#!/bin/bash\n#   effects: [read-only]\n')
        for prefix in ('bash ', './'):
            (self.root / 'package.json').write_text(json.dumps({'scripts': {'publish:fixture': prefix + wrapper + ' --approved-action ' + path}}))
            code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
            entry = next(x for x in report['entrypoints'] if x['kind'] == 'package-command')
            self.assertIn(path, entry['implementation']); self.assertTrue(entry['routes'])

    def test_unknown_and_cyclic_delivery_aliases_are_not_success(self):
        # Existing rejection cases below remain distinct from supported local tooling.
        package = self.root / 'package.json'
        for commands in ({'publish:fixture': 'npm run absent'},
                         {'publish:fixture': 'npm run loop', 'loop': 'npm run publish:fixture'},
                         {'publish:fixture': 'bash -c "$PUBLICATION_COMMAND"'},
                         {'publish:fixture': 'unknown-wrapper scripts/missing.sh'}):
            with self.subTest(commands=commands):
                package.write_text(json.dumps({'scripts': commands}))
                code, report = self.invoke(); self.assertEqual(code, 1)
                self.assertIn('delivery-command-relationship-unsupported', {f['code'] for f in report['findings']})

    def test_local_vite_build_and_explicit_workspace_alias_bind_config_without_delivery(self):
        package = self.root / 'apps/preview/package.json'
        package.parent.mkdir(parents=True)
        package.write_text(json.dumps({'name': '@fixture/preview', 'scripts': {'build': 'tsc -p tsconfig.json && vite build'}}))
        config = self.root / 'apps/preview/vite.config.ts'
        config.write_text('export default {};\n')
        for option in ('--workspace @fixture/preview', '--workspace=@fixture/preview', '-w apps/preview'):
            with self.subTest(option=option):
                (self.root / 'package.json').write_text(json.dumps({'scripts': {'build:preview': 'npm run build ' + option}}))
                code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
                entries = [entry for entry in report['entrypoints'] if entry['kind'] == 'package-command']
                self.assertEqual(len(entries), 2)
                for entry in entries:
                    self.assertIn('apps/preview/vite.config.ts', entry['implementation'])
                    self.assertFalse(entry['requires_delivery_chain'])
        config.write_text('//   effects: [aws-mutation]\nexport default {};\n')
        code, report = self.invoke(); self.assertEqual(code, 1)
        self.assertIn('delivery-command-unbound', {f['code'] for f in report['findings']})

    def test_vite_config_variants_remain_physical_fingerprinted_sources(self):
        package = self.root / 'apps/preview/package.json'; package.parent.mkdir(parents=True)
        package.write_text(json.dumps({'name': '@fixture/preview', 'scripts': {'build': 'vite build'}}))
        for suffix in ('js', 'ts', 'mjs', 'mts', 'cjs', 'cts'):
            with self.subTest(suffix=suffix):
                relative = 'apps/preview/vite.config.' + suffix
                config = self.root / relative; config.write_text('export default {};\n')
                code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
                entry = next(item for item in report['entrypoints'] if item['kind'] == 'package-command')
                self.assertIn(relative, entry['implementation'])
                self.assertIn(relative, {item['path'] for item in report['inputs']})
                config.unlink()

    def test_explicit_product_vite_config_is_confined_bound_and_not_delivery_authority(self):
        package = self.root / 'apps/preview/package.json'; package.parent.mkdir(parents=True)
        config = self.root / 'products/catalogue/frontend/vite.config.ts'; config.parent.mkdir(parents=True)
        config.write_text('export default {};\n')
        package.write_text(json.dumps({'name': '@fixture/preview', 'scripts': {'build': 'vite build --config ../../products/catalogue/frontend/vite.config.ts'}}))
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        entry = next(item for item in report['entrypoints'] if item['kind'] == 'package-command')
        self.assertIn('products/catalogue/frontend/vite.config.ts', entry['implementation'])
        self.assertFalse(entry['requires_delivery_chain'])
        config.write_text('//   effects: [aws-mutation]\nexport default {};\n')
        code, report = self.invoke(); self.assertEqual(code, 1)
        config.write_text('export default {};\n')
        for command in ('vite build --config ../../../outside/vite.config.ts', 'vite build --config missing/vite.config.ts', 'vite build --config $CONFIG', 'vite build --config ../../products/catalogue/frontend/vite.config.ts --mode production'):
            package.write_text(json.dumps({'scripts': {'build': command}}))
            code, report = self.invoke(); self.assertEqual(code, 1, command)

    def test_vite_and_workspace_tracing_reject_unknown_ambiguous_and_cyclic_forms(self):
        package = self.root / 'apps/preview/package.json'; package.parent.mkdir(parents=True)
        config = package.parent / 'vite.config.ts'; config.write_text('export default {};\n')
        (self.root / 'package.json').write_text(json.dumps({'name': 'root', 'scripts': {'build:preview': 'npm run build --workspace @fixture/preview'}}))
        for command in ('vite deploy', 'vite build --config ../../outside.ts', 'vite build $OPTIONS', 'npm run build:preview --workspace root'):
            with self.subTest(command=command):
                package.write_text(json.dumps({'name': '@fixture/preview', 'scripts': {'build': command}}))
                code, report = self.invoke(); self.assertEqual(code, 1)
                self.assertIn('delivery-command-relationship-unsupported', {f['code'] for f in report['findings']})
        package.write_text(json.dumps({'name': '@fixture/preview', 'scripts': {'build': 'vite build'}}))
        second = package.parent / 'vite.config.js'; second.write_text('export default {};\n')
        code, report = self.invoke(); self.assertEqual(code, 1)
        second.unlink()
        (self.root / 'package.json').write_text(json.dumps({'scripts': {'build:preview': 'npm run build --workspace absent'}}))
        code, report = self.invoke(); self.assertEqual(code, 1)
        duplicate = self.root / 'apps/duplicate/package.json'; duplicate.parent.mkdir(parents=True)
        duplicate.write_text(package.read_text())
        (self.root / 'package.json').write_text(json.dumps({'scripts': {'build:preview': 'npm run build --workspace @fixture/preview'}}))
        code, report = self.invoke(); self.assertEqual(code, 1)

    def test_genuine_nonoperational_test_does_not_acquire_mutation_effects(self):
        path = self.automation(declared='[read-only, writes-files]')
        (self.root / path).write_text((self.root / path).read_text() + '# aws cloudformation deploy is inert fixture data\n')
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        self.assertNotIn(path, {x['path'] for x in report['entrypoints']})
        package = self.root / 'package.json'; package.write_text(json.dumps({'scripts': {'publish:fixture:check': 'bash ' + path}}))
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        entry = next(x for x in report['entrypoints'] if x['kind'] == 'package-command')
        self.assertFalse(entry['requires_delivery_chain'])

    def test_runtime_input_existing_file_cannot_hide_missing_delivery(self):
        binding_path = self.fixture.scope / '10-workload-binding/workload-binding.yml'
        binding = yaml.safe_load(binding_path.read_text())
        for item in binding['runtime_requirements']:
            item['runtime_inputs'] = {'CATALOG_ENDPOINT': {'source': 'src/main.ts'}}
        fixture.write(binding_path, binding)
        template_path = self.root / 'infra/04.deploy/03.product/targets/synthetic/30-provider-realization/fixture.yml'
        template = yaml.safe_load(template_path.read_text())
        for resource in template['Resources'].values(): resource['Properties']['ContainerDefinitions'][0]['Environment'] = []
        fixture.write(template_path, template)
        code, report = self.invoke()
        self.assertEqual(code, 1)
        codes = {f['code'] for f in report['findings']}
        self.assertIn('runtime-input-producer-unbound', codes)
        self.assertIn('runtime-required-configuration-missing', codes)

    def test_repeated_command_arguments_are_valid_when_delivered_exactly(self):
        binding_path = self.fixture.scope / '10-workload-binding/workload-binding.yml'
        binding = yaml.safe_load(binding_path.read_text())
        command = ['artifacts/generic-server.main.js', '--include', 'one', '--include', 'two']
        for item in binding['runtime_requirements']: item['command'] = command
        fixture.write(binding_path, binding)
        template_path = self.root / 'infra/04.deploy/03.product/targets/synthetic/30-provider-realization/fixture.yml'
        template = yaml.safe_load(template_path.read_text())
        for resource in template['Resources'].values(): resource['Properties']['ContainerDefinitions'][0]['Command'] = command
        fixture.write(template_path, template)
        code, report = self.invoke()
        self.assertEqual(code, 0, report['findings'])

    def test_named_service_and_its_nonstandard_executable_require_a_chain(self):
        service = self.root / 'packages/orphan/server.js'
        service.parent.mkdir(parents=True)
        service.write_text("import http from 'node:http'; http.createServer().listen(8080);\n")
        package = self.root / 'package.json'
        package.write_text(json.dumps({'scripts': {'serve:orphan': 'node packages/orphan/server.js'}}))
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn(('delivery-command-unbound', 'package.json#scripts.serve:orphan'), {(f['code'], f['path']) for f in report['findings']})
        self.assertIn('packages/orphan/server.js', {item['path'] for item in report['entrypoints'] if item['kind'] == 'runnable-program'})

    def test_root_images_and_direct_package_publication_are_discovered(self):
        for path in ('Dockerfile', 'Containerfile.alternate'):
            (self.root / path).write_text('FROM scratch\n')
        package = self.root / 'package.json'
        package.write_text(json.dumps({'scripts': {'publish:outside': 'docker build -f Dockerfile .'}}))
        code, report = self.invoke()
        self.assertEqual(code, 1)
        gaps = {(f['code'], f['path']) for f in report['findings']}
        self.assertIn(('delivery-entrypoint-unregistered', 'Dockerfile'), gaps)
        self.assertIn(('delivery-entrypoint-unregistered', 'Containerfile.alternate'), gaps)
        self.assertIn(('delivery-command-unbound', 'package.json#scripts.publish:outside'), gaps)

    def test_malformed_existing_declaration_is_not_silently_ignored(self):
        self.fixture.contract_path.write_text('schema: [unterminated\n')
        code, report = self.invoke()
        self.assertEqual(code, 1)
        self.assertIn('delivery-declaration-invalid', {f['code'] for f in report['findings']})

    def test_default_cli_has_the_same_failure_semantics(self):
        (self.fixture.target / 'scope-index.yml').unlink()
        result = subprocess.run(['python3', str(ROOT / 'scripts/04.deploy/inventory-deploy-control/script.py'), '--root', str(self.root), '--check', '--json'], cwd=self.root, env=self.env, text=True, capture_output=True)
        self.assertEqual(result.returncode, 1, result.stderr)
        self.assertIn('scope-inventory-missing', {f['code'] for f in json.loads(result.stdout)['findings']})

    def old_declaration(self):
        profile = 'infra/04.deploy/old/target-profile.yml'
        self.old_path = self.root / 'infra/04.deploy/old/declaration-contract.yml'
        self.old_path.parent.mkdir(parents=True)
        fixture.write(self.root / profile, {'schema': 'deploy/platform-shell-target-profile/v1', 'id': 'old-target'})
        req = {'id': 'old-runtime', 'purpose': 'An existing declaration format retains executable proof.', 'owner': 'fixture', 'expectation': 'Configured worker succeeds.', 'required_by': ['consumer.ts'], 'declarations': [{'path': 'src/main.ts', 'expectation': 'Real executable source exists.'}], 'not_applicable': {}}
        for field, identity in [('local_proofs','local'), ('package_proofs','package'), ('target_proofs','live'), ('run_proofs','acceptance')]:
            proof = 'old-' + identity
            req[field] = [proof]
            self.fixture.catalog['checks'][proof] = copy.deepcopy(self.fixture.catalog['checks'][identity])
            self.fixture.catalog['checks'][proof]['applicability'] = {'kind': 'profile', 'target_profile': profile}
        self.old = {'schema': 'deploy/declaration-contract/v1', 'id': 'older-supported-route', 'target': {'profile': profile}, 'scope': {'covers': ['worker'], 'excludes': []}, 'requirements': [req]}
        self.fixture.save(); fixture.write(self.old_path, self.old)

    def test_existing_format_rejects_empty_chain_and_wrong_stage_or_target(self):
        self.old_declaration()
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        for mutation, expected in [('empty','requirement-chain-missing'), ('stage','requirement-proof-stage-invalid'), ('subject','requirement-check-subject-mismatch')]:
            with self.subTest(mutation=mutation):
                value = copy.deepcopy(self.old)
                if mutation == 'empty': value['requirements'] = []
                if mutation == 'stage': value['requirements'][0]['target_proofs'] = ['old-local']
                if mutation == 'subject': value['requirements'][0]['target_proofs'] = ['live']
                fixture.write(self.old_path, value)
                code, report = self.invoke()
                self.assertEqual(code, 1)
                self.assertIn(expected, {f['code'] for f in report['findings']})

    def test_existing_format_is_selected_by_actual_generic_cli(self):
        self.old_declaration()
        result = subprocess.run(['python3', str(ROOT / 'scripts/repo/check-selection/script.py'), '--root', str(self.root), '--paths', self.old_path.relative_to(self.root).as_posix(), '--json'], cwd=self.root, env=self.env, capture_output=True, text=True)
        report = json.loads(result.stdout)
        self.assertEqual(result.returncode, 0, report.get('findings'))
        self.assertIn('older-supported-route', {item['scope'] for item in report['scopes']})
        self.assertTrue({'old-local','old-package','old-live','old-acceptance'} <= {item['check_id'] for item in report['checks']})

    def test_ci_qualification_cannot_be_omitted_reordered_suppressed_or_substituted(self):
        path = '.github/workflows/delivery-coverage.yml'
        target = self.root / path; target.parent.mkdir(parents=True)
        source = yaml.safe_load((ROOT / path).read_text())
        self.fixture.catalog['repository_inputs'] = [{'inputs': [path], 'checks': ['local']}]
        self.fixture.save()
        fixture.write(target, source)
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        for mutation in ('omitted','conditional','suppressed','reordered','substituted','wrong-diff','missing-workflow'):
            with self.subTest(mutation=mutation):
                value = copy.deepcopy(source); steps = value['jobs']['source-and-local-proof']['steps']
                guard = next(item for item in steps if item.get('name') == 'Reconcile independent delivery census')
                if mutation == 'omitted': steps.remove(guard)
                if mutation == 'conditional': guard['if'] = '${{ false }}'
                if mutation == 'suppressed': guard['run'] += ' || true'
                if mutation == 'reordered': steps.remove(guard); steps.append(guard)
                if mutation == 'substituted': guard['run'] = 'echo qualified'
                if mutation == 'wrong-diff': steps[-1]['env']['BASE_SHA'] = 'accepted-old-revision'
                fixture.write(target, value)
                if mutation == 'missing-workflow': target.unlink()
                code, report = self.invoke()
                self.assertEqual(code, 1)
                self.assertTrue({'delivery-ci-enforcement-invalid','delivery-ci-workflow-missing'} & {f['code'] for f in report['findings']}, report)

    def test_ci_trigger_restrictions_cannot_disable_automatic_delivery_checks(self):
        path = '.github/workflows/delivery-coverage.yml'
        target = self.root / path; target.parent.mkdir(parents=True)
        source = yaml.safe_load((ROOT / path).read_text())
        event_key = 'on' if 'on' in source else True
        self.fixture.catalog['repository_inputs'] = [{'inputs': [path], 'checks': ['local']}]
        self.fixture.save()
        for trigger in (None, {}):
            source[event_key]['pull_request'] = trigger; fixture.write(target, source)
            code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        for trigger in ({'paths': ['unrelated/**']}, {'paths': ['**', '!scripts/**']},
                        {'paths-ignore': ['infra/**', 'scripts/**']}, {'branches': ['unrelated']},
                        {'branches': ['**', '!main']}, {'branches-ignore': ['main']},
                        {'types': ['closed']}, {'paths': ['**']}, [], 'main'):
            with self.subTest(trigger=trigger):
                source[event_key]['pull_request'] = trigger; fixture.write(target, source)
                for code, report in (self.invoke(), self.invoke_selector(path)):
                    self.assertEqual(code, 1)
                    self.assertIn(('delivery-ci-enforcement-invalid', 'ci-pull-request-restrictions-unsupported'), {(f['code'], f.get('reference')) for f in report['findings']})

    def test_actual_builder_blocks_before_compilation_or_docker(self):
        # Full census remains the boundary before any build or provider operation.
        for path in ('scripts/04.deploy/inventory-deploy-control/script.py', 'scripts/04.deploy/inventory-deploy-control/delivery_inventory.py', 'scripts/04.deploy/inventory-deploy-control/script_topology.py', 'scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/script.py', 'scripts/04.deploy/shared/safe-command-diagnostics.sh'):
            target = self.root / path; target.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(ROOT / path, target)
        (self.root / 'package.json').write_text(json.dumps({'scripts': {'inventory': 'python3 scripts/04.deploy/inventory-deploy-control/script.py', 'coverage': 'python3 scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/script.py'}}))
        (self.fixture.target / 'scope-index.yml').unlink()
        marker = self.root / 'consequential-work'
        for command in ('docker', 'npm', 'tsc'):
            shim = self.bin / command; shim.write_text('#!/bin/bash\ntouch "' + str(marker) + '"\nexit 97\n'); shim.chmod(0o755)
        result = subprocess.run(['bash', str(ROOT / 'scripts/04.deploy/lifecycle/40-package/build-core-server-image/script.sh')], cwd=self.root, env=self.env, capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('scope-inventory-missing', result.stdout + result.stderr)
        self.assertFalse(marker.exists())

    def test_design_ci_prepares_compiled_dependencies_before_proof(self):
        path = '.github/workflows/delivery-coverage.yml'
        target = self.root / path; target.parent.mkdir(parents=True)
        for relative, name in [('packages/design-system/package.json', '@kanbien/design-system'), ('packages/design-catalogue/package.json', '@kanbien/design-catalogue')]:
            package = self.root / relative; package.parent.mkdir(parents=True)
            package.write_text(json.dumps({'name': name, 'private': True}))
        self.fixture.catalog['repository_inputs'] = [{'inputs': [path], 'checks': ['local']}]
        self.fixture.save()
        source = yaml.safe_load((ROOT / path).read_text()); fixture.write(target, source)
        code, report = self.invoke(); self.assertEqual(code, 0, report['findings'])
        for name in ('Compile design-system dependency', 'Compile design-catalogue dependency'):
            for mutation in ('remove', 'substitute', 'move-before-install'):
                with self.subTest(name=name, mutation=mutation):
                    changed = copy.deepcopy(source); steps = changed['jobs']['source-and-local-proof']['steps']
                    selected = next(item for item in steps if item.get('name') == name)
                    if mutation == 'remove': steps.remove(selected)
                    elif mutation == 'substitute': selected['run'] = 'true'
                    else: steps.remove(selected); steps.insert(0, selected)
                    fixture.write(target, changed)
                    code, report = self.invoke(); self.assertEqual(code, 1)
                    self.assertIn('delivery-ci-enforcement-invalid', {f['code'] for f in report['findings']})

if __name__ == '__main__': unittest.main(verbosity=2)
