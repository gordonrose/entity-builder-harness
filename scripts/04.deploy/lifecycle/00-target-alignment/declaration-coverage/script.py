#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.compiler.declaration-coverage
#   version: 3
#   status: active
#   created_on: "2026-10-24"
#   updated_on: "2026-11-27"
#   layer: 04.deploy
#   domain: deployment.declaration-coverage
#   disciplines: [agentic, architecture, sre]
#   kind: script
#   purpose: Validate existing target scope requirement chains and referenced implementation and proof paths offline.
#   portability: { class: reusable, targets: [entity-builder] }
#   effects: [read-only]
#   used_by:
#   - id: deploy.command.declaration-coverage
#     path: scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/script.sh
from __future__ import annotations

import argparse
import importlib.util
import json
import re
from pathlib import Path, PurePosixPath
from typing import Any
import yaml

ROOT = Path(__file__).resolve().parents[5]
MANDATORY_LOCAL_PROOFS = frozenset({"scope-inventory", "runnable-program"})
PROOF_STAGES = {"local_proofs": "local", "package_proofs": "package", "target_proofs": "deploy", "run_proofs": "acceptance"}


def document(path: Path) -> dict[str, Any]:
    try:
        value = yaml.load(path.read_text(encoding="utf-8"), Loader=getattr(yaml, "CSafeLoader", yaml.SafeLoader))
    except (OSError, UnicodeError, yaml.YAMLError):
        return {}
    return value if isinstance(value, dict) else {}


def safe_path(value: Any) -> bool:
    return isinstance(value, str) and bool(re.fullmatch(r"[A-Za-z0-9._/-]+", value)) and not value.startswith(("/", "-")) and all(part not in {"..", "."} for part in PurePosixPath(value).parts) and "\\" not in value and not any(c in value for c in "\n\r\0*?[]")


def within(root: Path, value: str) -> Path | None:
    if not safe_path(value):
        return None
    path = root / value
    try:
        path.resolve().relative_to(root.resolve())
    except ValueError:
        return None
    if any(part.is_symlink() for part in (path, *path.parents) if part != root.parent):
        return None
    return path


def strings(value: Any, *, empty: bool = False) -> bool:
    return isinstance(value, list) and (empty or bool(value)) and all(isinstance(item, str) and bool(item.strip()) for item in value) and len(value) == len(set(value))


def report_identity(value: Any, fallback: str) -> str:
    # Projection only: do not impose a new declaration/admission constraint.
    return value if isinstance(value, str) and re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_.-]*', value) else fallback


def check_applicability(check: dict[str, Any], contract: dict[str, Any], image: dict[str, Any], root: Path) -> str | None:
    """A proof must name its subject or consume a declared generic contract."""
    binding = check.get("applicability")
    if not isinstance(binding, dict): return "requirement-check-applicability-missing"
    if binding.get("kind") == "generic":
        parameters = binding.get("context_parameters")
        schemas = {"scope_contract": "deploy/target-scope-contract/v1", "target_root": "deploy/target-scope-contract/v1", "program_contract": "deploy/runnable-program-contract/v1", "workload_binding": "deploy/target-scope-contract/v1"}
        argv = check.get("argv", [])
        if not strings(parameters) or not isinstance(argv, list) or len(argv) < 2 or not all(isinstance(arg, str) for arg in argv) or any(parameter not in schemas or "{" + parameter + "}" not in argv or schemas[parameter] != binding.get("contract_schema") for parameter in parameters):
            return "requirement-check-generic-contract-invalid"
        capability_path = within(root, check.get("capability"))
        if capability_path is None or capability_path.parent != (root / argv[1]).parent:
            return "requirement-check-generic-capability-missing"
        capability = document(capability_path)
        if capability.get("schema") != "repo/check-capability/v1" or capability.get("owner") != check.get("owner") or capability.get("command") != argv[1] or capability.get("argv") != argv or capability.get("contract_schema") != binding.get("contract_schema") or capability.get("context_parameters") != parameters:
            return "requirement-check-generic-capability-mismatch"
        return None
    if binding.get("kind") != "bound": return "requirement-check-applicability-unsupported"
    program = contract.get("program")
    program = program if isinstance(program, dict) else {}
    values = {"program_id": program.get("id"), "image_id": image.get("id"), "target": contract.get("target"), "scope": contract.get("scope")}
    required = {"program_id"}
    if check.get("stage") != "local": required.add("image_id")
    if check.get("stage") in {"deploy", "acceptance"}: required.update({"target", "scope"})
    for field, actual in values.items():
        declared = binding.get(field, binding.get(field + "s"))
        if field not in required and declared is None: continue
        if isinstance(declared, str): declared = [declared]
        if not strings(declared) or not isinstance(actual, str) or actual not in declared:
            return "requirement-check-subject-mismatch"
    if set(binding) - {"kind", *values, *(field + "s" for field in values)}: return "requirement-check-applicability-unsupported"
    return None



def requirement_subjects(requirement: dict[str, Any], contract: dict[str, Any], image: dict[str, Any],
                         program_index: dict[str, Any], root: Path, reference, gap):
    """Resolve explicit subjects from the existing index; never retarget a proof."""
    if "subjects" not in requirement:
        return [(contract, image)]
    rows = requirement["subjects"]
    if not isinstance(rows, list) or not rows:
        gap("requirement-subjects-invalid")
        return []
    selected, identities = [], set()
    program_contract = contract.get("program", {}).get("contract")
    declared_programs, declared_images = program_index.get("runnable_programs"), program_index.get("image_contracts")
    if not isinstance(declared_programs, list) or not isinstance(declared_images, list):
        gap("requirement-subject-index-mismatch")
        return []
    for row in rows:
        if (not isinstance(row, dict) or set(row) != {"program_id", "image_id", "image_contract"}
                or any(not isinstance(row.get(key), str) or re.fullmatch(r"[a-z][a-z0-9-]{1,95}", row[key]) is None for key in ("program_id", "image_id"))
                or not safe_path(row.get("image_contract"))):
            gap("requirement-subject-invalid")
            continue
        identity = (row["program_id"], row["image_id"])
        if identity in identities:
            gap("requirement-subject-duplicate")
            continue
        identities.add(identity)
        if not reference(row["image_contract"], "requirement-subject-image-missing"):
            continue
        family_path = within(root, row["image_contract"])
        family = document(family_path) if family_path is not None else {}
        programs = [item for item in declared_programs if isinstance(item, dict) and item.get("id") == row["program_id"]]
        images = [item for item in declared_images if isinstance(item, dict) and item.get("id") == row["image_id"]]
        if len(programs) != 1 or len(images) != 1:
            gap("requirement-subject-index-mismatch")
            continue
        program, indexed_image = programs[0], images[0]
        if indexed_image.get("program") != row["program_id"]:
            gap("requirement-subject-image-program-mismatch")
            continue
        if family.get("schema") == "deploy/managed-handler-image-contract/v1":
            if (family.get("runnable_program_contract") != program_contract or family.get("program_selection") != "managed-handler"
                    or program.get("execution_kind") != "managed-handler" or indexed_image.get("command_mode") != "handler"
                    or not isinstance(program.get("entrypoint"), str) or not program["entrypoint"].endswith(".js")
                    or not isinstance(program.get("handler_export"), str) or re.fullmatch(r"[A-Za-z_$][A-Za-z0-9_$]*", program["handler_export"]) is None):
                gap("requirement-subject-managed-family-mismatch")
                continue
            command = [program["entrypoint"][:-3] + "." + program["handler_export"]]
            if family.get("command") != command or indexed_image.get("command") != command:
                gap("requirement-subject-handler-command-mismatch")
                continue
        elif family.get("schema") == "deploy/core-server-image-contract/v1":
            if (family.get("id") != row["image_id"] or family.get("program_id") != row["program_id"]
                    or family.get("runnable_program_contract") != program_contract or family.get("compiled_entrypoint") != program.get("entrypoint")
                    or indexed_image.get("command_mode") != "exec" or not strings(family.get("command")) or not strings(indexed_image.get("command"))
                    or indexed_image["command"][-len(family["command"]):] != family["command"]
                    or not isinstance(family.get("payload"), dict) or family["payload"].get("allowed_program") != row["program_id"]):
                gap("requirement-subject-image-program-mismatch")
                continue
        else:
            gap("requirement-subject-image-schema-unsupported")
            continue
        for field in ("source_entrypoint", "configuration_boundary", "dependency_failure_boundary", "local_proof"):
            reference(program.get(field), "requirement-subject-implementation-missing")
        selected.append(({**contract, "program": {**contract.get("program", {}), "id": row["program_id"]}}, {**family, "id": row["image_id"]}))
    return selected



def inspect_declaration(contract_path: Path, root: Path, catalog: dict[str, Any]) -> dict[str, Any]:
    """Validate the existing declaration-contract format without migrating its owner."""
    contract = document(contract_path)
    findings, references, consumers, required_checks = [], set(), set(), set()
    def gap(code, reference=""):
        if not isinstance(reference, str) or not re.fullmatch(r'[A-Za-z0-9._/,:-]*', reference): reference = "invalid-reference"
        item = {"code": code, "reference": reference}
        if item not in findings: findings.append(item)
    def reference(value, code):
        path = within(root, value)
        if path is None: gap(code, "invalid-reference"); return False
        if not path.exists(): gap(code, value); return True
        references.add(value.rstrip('/'))
        return True
    checks = catalog.get('checks', {})
    if not isinstance(checks, dict): checks = {}
    target = contract.get('target', {})
    profile = target.get('profile') if isinstance(target, dict) else None
    profile_accepted = reference(profile, 'declaration-target-profile-missing')
    profile_data = document(root / profile) if isinstance(profile, str) and safe_path(profile) else {}
    if not profile_data: gap('declaration-target-profile-invalid')
    requirements = contract.get('requirements')
    if not isinstance(requirements, list) or not requirements:
        gap('requirement-chain-missing'); requirements = []
    identities, stages = set(), set()
    for requirement in requirements:
        if not isinstance(requirement, dict): gap('requirement-chain-invalid'); continue
        identity = requirement.get('id')
        if not isinstance(identity, str) or not identity or identity in identities:
            gap('requirement-identity-invalid'); continue
        identities.add(identity)
        for field in ('purpose', 'owner', 'expectation'):
            if not isinstance(requirement.get(field), str) or not requirement[field].strip(): gap('requirement-chain-incomplete', identity + ':' + field)
        implementations = requirement.get('required_by')
        if not strings(implementations): gap('requirement-chain-incomplete', identity + ':required_by'); implementations = []
        for value in implementations:
            if reference(value, 'requirement-implementation-missing'): consumers.add(value)
        declarations = requirement.get('declarations')
        if not isinstance(declarations, list) or not declarations: gap('requirement-chain-incomplete', identity + ':declarations'); declarations = []
        for declaration in declarations:
            if not isinstance(declaration, dict) or not isinstance(declaration.get('expectation'), str) or not declaration['expectation'].strip(): gap('requirement-declaration-invalid', identity); continue
            reference(declaration.get('path'), 'requirement-declaration-missing')
        non_applicable = requirement.get('not_applicable', {})
        if not isinstance(non_applicable, dict): non_applicable = {}; gap('requirement-applicability-invalid', identity)
        for field, stage in PROOF_STAGES.items():
            proofs = requirement.get(field, [])
            if not strings(proofs, empty=True): gap('requirement-proof-list-invalid', identity + ':' + field); continue
            if not proofs:
                if field == 'local_proofs' or not isinstance(non_applicable.get(field), str) or not non_applicable[field].strip(): gap('requirement-proof-missing', identity + ':' + field)
                continue
            stages.add(stage)
            if field in non_applicable: gap('requirement-applicability-conflict', identity + ':' + field)
            for proof in proofs:
                check = checks.get(proof)
                if isinstance(check, dict):
                    if check.get('stage') != stage: gap('requirement-proof-stage-invalid', proof)
                    if check.get('applicability') != {'kind': 'profile', 'target_profile': profile}:
                        gap('requirement-check-subject-mismatch', proof)
                    argv = check.get('argv')
                    if not isinstance(argv, list) or len(argv) < 2: gap('requirement-check-invalid', proof); continue
                    reference(argv[1], 'requirement-proof-command-missing'); required_checks.add(proof)
                else: gap('requirement-proof-command-unmapped', proof)
    applicability = contract.get('scope', {}).get('stage_applicability', {}) if isinstance(contract.get('scope'), dict) else {}
    if not isinstance(applicability, dict): applicability = {}; gap('scope-stage-applicability-invalid')
    local_only = profile_data.get('schema') == 'deploy/local-target-profile/v1' and profile_data.get('execution') == {'kind': 'local', 'publication': 'none', 'provider_deployment': 'none'}
    for stage, choice in applicability.items():
        if stage not in {'deploy', 'acceptance'} or not local_only or not isinstance(choice, dict) or set(choice) != {'applicable', 'reason'} or choice.get('applicable') is not False or not isinstance(choice.get('reason'), str) or not choice['reason'].strip() or stage in stages:
            gap('scope-stage-applicability-invalid', stage)
    for stage in set(PROOF_STAGES.values()) - stages:
        if stage not in applicability: gap('scope-stage-proof-missing', stage)
    references.add(contract_path.resolve().relative_to(root.resolve()).as_posix())
    identity = contract.get('id')
    return {"schema": "deploy/declaration-coverage-report/v1", "target": profile if profile_accepted else "invalid-target", "scope": report_identity(identity, 'invalid-scope'), "verdict": "gap" if findings else "covered", "findings": findings, "inputs": sorted(references), "references": sorted(references), "consumers": sorted(consumers), "required_checks": sorted(required_checks)}


def inspect(contract_path: Path, root: Path, catalog: dict[str, Any], *, probe_commands: bool = True) -> dict[str, Any]:
    contract = document(contract_path)
    if contract.get("schema") == "deploy/declaration-contract/v1":
        return inspect_declaration(contract_path, root, catalog)
    findings: list[dict[str, str]] = []
    references: set[str] = set()
    checks: set[str] = set()
    consumers: set[str] = set()
    def gap(code: str, reference: str = "") -> None:
        if not isinstance(reference, str) or not re.fullmatch(r'[A-Za-z0-9._/,:-]*', reference): reference = "invalid-reference"
        item = {"code": code}
        if reference: item["reference"] = reference
        if item not in findings: findings.append(item)
    def reference(value: Any, code: str) -> bool:
        path = within(root, value) if isinstance(value, str) else None
        if path is None:
            gap(code)
            return False
        elif not path.exists(): gap(code, value)
        elif isinstance(value, str): references.add(value.rstrip("/"))
        return True
    if contract.get("schema") != "deploy/target-scope-contract/v1": gap("scope-contract-unsupported")
    for identity in ("target", "scope"):
        if not isinstance(contract.get(identity), str) or not contract[identity]: gap("scope-identity-invalid", identity)
    impact = contract.get("change_impact")
    if not isinstance(impact, dict) or impact.get("schema") != "deploy/change-impact/v1":
        gap("change-impact-declaration-missing")
        impact = {}
    inputs = impact.get("inputs")
    if not strings(inputs): gap("change-impact-inputs-invalid"); inputs = []
    accepted_inputs = []
    for value in inputs:
        if reference(value, "change-impact-input-missing"): accepted_inputs.append(value)
    requirements = impact.get("requirements")
    if not isinstance(requirements, list) or not requirements: gap("requirement-chain-missing"); requirements = []
    if catalog.get("schema") != "repo/check-catalog/v1": gap("check-catalog-schema-unsupported")
    known = catalog.get("checks", {})
    if not isinstance(known, dict): known = {}; gap("check-catalog-invalid")
    ids: set[str] = set()
    for requirement in requirements:
        if not isinstance(requirement, dict): gap("requirement-chain-invalid"); continue
        identity = requirement.get("id")
        if not isinstance(identity, str) or not identity or identity in ids: gap("requirement-identity-invalid"); continue
        ids.add(identity)
        for field in ("purpose", "owner", "expectation"):
            if not isinstance(requirement.get(field), str) or not requirement[field].strip(): gap("requirement-chain-incomplete", identity + ":" + field)
        for field in ("required_by", "declarations"):
            values = requirement.get(field)
            if not strings(values): gap("requirement-chain-incomplete", identity + ":" + field); continue
            for value in values:
                accepted = reference(value, "requirement-implementation-missing")
                if field == "required_by" and accepted: consumers.add(value)
        non_applicable = requirement.get("not_applicable", {})
        if not isinstance(non_applicable, dict): gap("requirement-applicability-invalid", identity); non_applicable = {}
        if set(non_applicable) - set(PROOF_STAGES): gap("requirement-applicability-unsupported", identity)
        for field, stage in PROOF_STAGES.items():
            proofs = requirement.get(field)
            reason = non_applicable.get(field)
            if not strings(proofs, empty=True): gap("requirement-proof-list-invalid", identity + ":" + field); continue
            if not proofs:
                if field == "local_proofs" or not isinstance(reason, str) or not reason.strip(): gap("requirement-proof-missing", identity + ":" + field)
            elif reason is not None: gap("requirement-applicability-conflict", identity + ":" + field)
            for check_id in proofs:
                check = known.get(check_id)
                if not isinstance(check, dict): gap("requirement-check-unsupported", check_id); continue
                checks.add(check_id)
                if check.get("stage") != stage: gap("requirement-proof-stage-invalid", check_id)
                argv = check.get("argv")
                if not isinstance(argv, list) or len(argv) < 2: gap("requirement-check-invalid", check_id); continue
                reference(argv[1], "requirement-proof-command-missing")
    declared_local = {identity for requirement in requirements if isinstance(requirement, dict) for identity in (requirement.get("local_proofs") if isinstance(requirement.get("local_proofs"), list) else []) if isinstance(identity, str)}
    for identity in sorted(MANDATORY_LOCAL_PROOFS - declared_local):
        gap("mandatory-scope-check-missing", identity)
    for identity, parameter in (("scope-inventory", "target_root"), ("runnable-program", "program_contract")):
        check = known.get(identity)
        applicable = check.get("applicability") if isinstance(check, dict) else None
        contexts = applicable.get("context_parameters") if isinstance(applicable, dict) else None
        if not isinstance(applicable, dict) or applicable.get("kind") != "generic" or not isinstance(contexts, list) or parameter not in contexts:
            gap("mandatory-scope-check-capability-invalid", identity)
    for field in ("package_proofs", "target_proofs", "run_proofs"):
        if not any(isinstance(requirement, dict) and requirement.get(field) for requirement in requirements):
            gap("scope-stage-proof-missing", field)
    # These established references remain compulsory; a new impact block cannot
    # erase a missing implementation already named by the actual scope contract.
    program = contract.get("program", {})
    if isinstance(program, dict):
        for field in ("contract", "image_contract", "local_proof"):
            reference(program.get(field), "scope-program-reference-missing")
    else: gap("scope-program-reference-missing"); program = {}
    def referenced_document(value: Any) -> dict[str, Any]:
        path = within(root, value) if isinstance(value, str) else None
        return document(path) if path is not None else {}
    program_index = referenced_document(program.get("contract"))
    image = referenced_document(program.get("image_contract"))
    if program_index.get("schema") != "deploy/runnable-program-contract/v1": gap("scope-program-schema-unsupported")
    if image.get("schema") != "deploy/core-server-image-contract/v1": gap("scope-image-schema-unsupported")
    program_id = program.get("id")
    declared_programs = program_index.get("runnable_programs", [])
    matches = [item for item in declared_programs if isinstance(item, dict) and item.get("id") == program_id] if isinstance(declared_programs, list) else []
    selected_program = matches[0] if len(matches) == 1 and isinstance(program_id, str) and program_id else {}
    if not selected_program: gap("scope-runnable-program-identity-mismatch")
    for field in ("source_entrypoint", "configuration_boundary", "dependency_failure_boundary", "local_proof"):
        reference(selected_program.get(field), "scope-program-implementation-missing")
    if image.get("program_id") != program_id or image.get("runnable_program_contract") != program.get("contract") or not isinstance(image.get("id"), str):
        gap("scope-image-program-identity-mismatch")
    entrypoint = selected_program.get("entrypoint")
    if not isinstance(entrypoint, str) or image.get("compiled_entrypoint") != entrypoint:
        gap("scope-image-entrypoint-mismatch")
    declared_images = program_index.get("image_contracts", [])
    matched_images = [item for item in declared_images if isinstance(item, dict) and item.get("id") == image.get("id")] if isinstance(declared_images, list) else []
    selected_image = matched_images[0] if len(matched_images) == 1 else {}
    if selected_image.get("program") != program_id or selected_image.get("command_mode") != "exec":
        gap("scope-image-contract-identity-mismatch")
    declared_command, packaged_command = selected_image.get("command"), image.get("command")
    if not strings(declared_command) or not strings(packaged_command) or entrypoint not in packaged_command or len(packaged_command) > len(declared_command) or declared_command[-len(packaged_command):] != packaged_command:
        gap("scope-image-command-mismatch")
    payload = image.get("payload")
    if not isinstance(payload, dict) or payload.get("allowed_program") != program_id:
        gap("scope-image-payload-program-mismatch")
    local_commands = {known[identity]["argv"][1] for identity in declared_local if isinstance(known.get(identity), dict) and isinstance(known[identity].get("argv"), list) and len(known[identity]["argv"]) > 1 and isinstance(known[identity]["argv"][1], str)}
    if not isinstance(selected_program.get("local_proof"), str) or selected_program["local_proof"] not in local_commands:
        gap("scope-program-local-proof-missing")
    if program.get("local_proof") != selected_program.get("local_proof"):
        gap("scope-program-local-proof-mismatch")
    for requirement in requirements:
        if not isinstance(requirement, dict): continue
        subjects = requirement_subjects(requirement, contract, image, program_index, root, reference, gap)
        for field in PROOF_STAGES:
            for identity in requirement.get(field, []) if isinstance(requirement.get(field), list) else []:
                if identity not in checks: continue
                for subject_contract, subject_image in subjects:
                    issue = check_applicability(known[identity], subject_contract, subject_image, root)
                    if issue: gap(issue, identity)
                if known[identity].get("capability") is not None: reference(known[identity]["capability"], "requirement-check-generic-capability-missing")
    acceptance = contract.get("acceptance")
    for identity in checks:
        check = known[identity]
        if check.get("stage") == "acceptance" and check.get("acceptance_route") is not None and (not isinstance(acceptance, dict) or acceptance.get("route") != check["acceptance_route"]):
            gap("acceptance-check-route-mismatch", identity)
    if acceptance is not None:
        if not isinstance(acceptance, dict) or not safe_path(acceptance.get("route")):
            gap("acceptance-route-reference-invalid")
        else:
            reference(acceptance["route"], "acceptance-route-missing")
            helper = root / "scripts/04.deploy/lifecycle/60-run/validate-acceptance-route/script.py"
            qualification_route = None
            if not helper.is_file(): gap("acceptance-route-validator-missing")
            else:
                try:
                    loader = importlib.util.spec_from_file_location("acceptance_route_preflight", helper)
                    assert loader and loader.loader
                    module = importlib.util.module_from_spec(loader)
                    loader.loader.exec_module(module)
                    result = module.inspect(contract_path, root, probe_commands=probe_commands)
                    qualification_route = module.qualification_route
                    findings.extend(item for item in result.get("findings", []) if item not in findings)
                    for value in result.get("references", []): reference(value, "acceptance-route-reference-missing")
                    references.add(helper.relative_to(root).as_posix())
                except (OSError, ValueError, TypeError, ImportError, AttributeError, SyntaxError):
                    gap("acceptance-route-validator-invalid")
            route = referenced_document(acceptance["route"])
            for identity in checks:
                check = known[identity]
                if check.get("stage") != "acceptance": continue
                try:
                    profiles = route.get("qualification_profiles", {})
                    if not isinstance(profiles, dict): raise ValueError("profile-invalid")
                    choices = set()
                    for requirement in requirements:
                        if not isinstance(requirement, dict) or identity not in requirement.get("run_proofs", []): continue
                        matches = [name for name, selected in profiles.items() if isinstance(selected, dict)
                                   and isinstance(selected.get("requirements"), dict)
                                   and requirement.get("id") in selected["requirements"].values()]
                        if len(matches) > 1: raise ValueError("profile-ambiguous")
                        choices.add(matches[0] if matches else None)
                    if len(choices) != 1: raise ValueError("profile-ambiguous")
                    selected_profile = choices.pop()
                    if selected_profile is not None and qualification_route is None: raise ValueError("profile-owner-unavailable")
                    selected_route = qualification_route(route, selected_profile) if selected_profile is not None else route
                    collector = selected_route.get("collector")
                    commands = selected_route.get("commands")
                    collector_command = commands.get(collector) if isinstance(commands, dict) and isinstance(collector, str) else collector
                    if not isinstance(collector_command, dict) or check.get("acceptance_route") != acceptance["route"] or check.get("argv") != collector_command.get("argv"):
                        raise ValueError("collector-mismatch")
                except (ValueError, TypeError, AttributeError, ImportError, OSError):
                    gap("acceptance-check-route-mismatch", identity)
    binding_path = contract_path.parent.parent / "10-workload-binding/workload-binding.yml"
    binding = document(binding_path)
    if not binding: gap("scope-workload-binding-missing")
    if binding.get("program_id") != program_id or binding.get("program_contract") != program.get("contract") or binding.get("image_contract") != program.get("image_contract"):
        gap("scope-workload-program-binding-mismatch")
    for workload in binding.get("workloads", []) if isinstance(binding.get("workloads"), list) else []:
        execution = workload.get("execution", {}) if isinstance(workload, dict) else {}
        value = execution.get("source_reference") if isinstance(execution, dict) else None
        reference(value.split("#", 1)[0] if isinstance(value, str) else value, "scope-execution-source-missing")
    try:
        scope_ref = contract_path.resolve().relative_to(root.resolve()).as_posix()
        references.add(scope_ref)
        references.add(binding_path.resolve().relative_to(root.resolve()).as_posix())
    except ValueError: gap("scope-path-outside-repository")
    workload = contract.get("workload", {})
    template = workload.get("runtime_template") if isinstance(workload, dict) else None
    provider_binding = binding.get("proposed_provider_binding")
    if isinstance(provider_binding, dict) and {"stack", "publication_pipeline", "dependencies"} & provider_binding.keys():
        helper = Path(__file__).parents[1] / "provider-adapters/aws/preparation-inputs.py"
        spec = importlib.util.spec_from_file_location("coverage_preparation_inputs", helper)
        preparation = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(preparation)
        try:
            resolved = preparation.load(root, contract.get("target"), contract.get("scope"))
            for source in resolved["references"]:
                reference(source, "preparation-inputs-source-unavailable")
        except preparation.InputFailure as failure:
            gap(failure.code)
    if not isinstance(provider_binding, dict) or provider_binding.get("template") != template:
        gap("scope-provider-template-binding-mismatch")
    if isinstance(template, str) and safe_path(template):
        configuration_started = False
        try:
            ref = (contract_path.parents[3] / template).resolve().relative_to(root.resolve()).as_posix()
            reference(ref, "scope-provider-declaration-missing")
            helper = Path(__file__).with_name("runtime_configuration.py")
            loader = importlib.util.spec_from_file_location("delivery_runtime_configuration", helper)
            assert loader and loader.loader
            runtime_configuration = importlib.util.module_from_spec(loader)
            loader.loader.exec_module(runtime_configuration)
            configuration_started = True
            findings.extend(runtime_configuration.inspect(contract, binding, image, root / ref, root))
            reference("scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/runtime_configuration.py", "runtime-configuration-validator-missing")

        except ValueError: gap("runtime-configuration-observation-invalid" if configuration_started else "scope-provider-declaration-missing")
        except (OSError, TypeError, AttributeError, KeyError, IndexError, ImportError): gap("runtime-configuration-observation-invalid")
    else: gap("scope-provider-declaration-missing")
    return {"schema": "deploy/declaration-coverage-report/v1", "scope": report_identity(contract.get("scope"), "invalid-scope"), "target": report_identity(contract.get("target"), "invalid-target"), "verdict": "gap" if findings else "covered", "findings": findings, "inputs": accepted_inputs, "references": sorted(references), "consumers": sorted(consumers), "required_checks": sorted(checks)}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.error = lambda _message: parser.exit(2, "DIAGNOSTIC_CODE=DECLARATION_COVERAGE_ARGUMENTS_INVALID\n")
    parser.add_argument("--scope-contract", type=Path, required=True)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--catalog", type=Path)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    catalog = document(args.catalog or args.root / "scripts/repo/check-selection/checks.yml")
    try:
        report = inspect(args.scope_contract, args.root, catalog)
    except (OSError, ValueError, TypeError, AttributeError, KeyError, IndexError, RecursionError):
        report = {"schema": "deploy/declaration-coverage-report/v1", "target": "invalid-target", "scope": "invalid-scope", "verdict": "gap", "findings": [{"code": "declaration-shape-or-observation-invalid"}], "inputs": [], "references": [], "consumers": [], "required_checks": []}
    print(json.dumps(report, sort_keys=True))
    return 1 if report["findings"] else 0

if __name__ == "__main__":
    raise SystemExit(main())
