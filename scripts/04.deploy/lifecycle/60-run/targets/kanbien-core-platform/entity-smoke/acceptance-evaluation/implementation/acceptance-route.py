#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.command.entity-smoke.collect-acceptance.implementation
#   version: 7
#   status: draft
#   created_on: "2026-11-09"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.entity-smoke
#   disciplines: [security, sre]
#   kind: script
#   purpose: Collect first-qualification or applicable successor proof into immutable scope-local candidates without launching tasks, deleting resources or promoting a release.
#   portability: {class: internal, targets: [kanbien-core-platform]}
#   effects: [network, writes-files]
#   used_by:
#   - id: deploy.plan.entity-smoke-core-platform
#     path: .agentic/04.deploy/plans/implementation/entity-smoke-core-platform.md
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
from types import SimpleNamespace


def module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    value = importlib.util.module_from_spec(spec); spec.loader.exec_module(value)
    return value


DIRECTORY = Path(__file__).resolve().parents[2]
D = module("entity_smoke_acceptance_restore_owner", DIRECTORY / "recovery-and-replacement/restore/restore-route.py")
A = module("entity_smoke_acceptance_retention", DIRECTORY / "acceptance-evaluation/implementation/acceptance-evidence.py")
CONTROL = module("entity_smoke_acceptance_control_custody", DIRECTORY / "acceptance-evaluation/implementation/acceptance-controls.py")
RESTART = module("entity_smoke_acceptance_restart_graph", DIRECTORY / "recovery-and-replacement/restart/restart-route.py")
T, C = D.TASK, D.C
S = module("entity_smoke_acceptance_succession", C.ROOT / "scripts/04.deploy/lifecycle/60-run/release-succession/script.py")
SCHEDULING = module("entity_smoke_scheduling_qualification", C.ROOT / "scripts/04.deploy/lifecycle/60-run/release-succession/scheduling-proof.py")
TARGET, SCOPE = "kanbien-core-platform", "entity-smoke"
EVIDENCE_ROOT = C.CONTRACT.parent.parent / "30-release-evidence"
SCHEMA = "deploy/entity-smoke-collected-acceptance/v1"
LEGACY_SUCCESSOR_SCHEMA = "deploy/entity-smoke-collected-acceptance/v2"
SUCCESSOR_SCHEMA = "deploy/entity-smoke-collected-acceptance/v3"
REQUALIFIED_SCHEMA = "deploy/entity-smoke-collected-acceptance/v4"
SUCCESSOR_SCHEMAS = {LEGACY_SUCCESSOR_SCHEMA, SUCCESSOR_SCHEMA, REQUALIFIED_SCHEMA}
LEGACY_SUCCESSOR_TASKS = ("baseline-permissions", "lifecycle", "collision", "final-read")
SUCCESSOR_TASKS = ("baseline-permissions", "lifecycle", "collision", "migration-state", "final-read")
REQUALIFICATION_TASKS = (*SUCCESSOR_TASKS[:-1], "baseline-read", "permission-state", "credential-revoke",
    "credential-unready", "credential-restore", "credential-read", "credential-permissions", "restore-read", "final-read")
REQUALIFICATION_CONTROLS = {"credential-replacement", "snapshot", "restore-deployment", "restore-cleanup"}
PROOF_CONTRACT = {"proof_type": "entity-smoke-complete-acceptance", "operation": "collect", "result_code": "ENTITY_SMOKE_COMPLETE_PROOF_COLLECTED"}
MAX_PACKET_BYTES = 4 * 1024 * 1024
CONTROLS = {"server-replacement", "initial-stop", "initial-restart", "credential-replacement", "snapshot", "restore-deployment", "restore-cleanup"}


class CollectionFailure(Exception):
    def __init__(self, code, item=None):
        super().__init__(code)
        self.code, self.item = code, item


def require(value, code, item=None):
    if not value: raise CollectionFailure(code, item)


def validate_scheduling(packet, *, required=False, evidence_class="live"):
    try: SCHEDULING.record_profile(packet)
    except SCHEDULING.ProofFailure as failure: raise CollectionFailure(failure.code) from None
    bundle = packet.get("scheduling_qualification")
    require(bundle is not None or not required, "scheduling-proof-required")
    if bundle is None: return
    try:
        SCHEDULING.validate(bundle, root=C.ROOT, target=TARGET, scope=SCOPE,
            source=packet["binding"]["source_revision"], primary_image=packet["binding"]["image_digest"],
            historical=True, evidence_class=evidence_class)
    except SCHEDULING.ProofFailure as failure: raise CollectionFailure(failure.code) from None


def attach_scheduling(packet, args):
    if getattr(args, "qualification_profile", None) is None: return packet
    try:
        packet["qualification_profile"] = SCHEDULING.profile(args.qualification_profile)
        packet["scheduling_qualification"] = SCHEDULING.collect(root=C.ROOT, target=TARGET, scope=SCOPE,
            source=packet["binding"]["source_revision"], primary_image=packet["binding"]["image_digest"],
            proof=args.scheduling_receipt, packages=args.scheduling_packages, observed_at=C.now())
    except SCHEDULING.ProofFailure as failure: raise CollectionFailure(failure.code) from None
    return packet


def observation_path(cache, args):
    suffix = ".scheduling-a2-v1" if getattr(args, "qualification_profile", None) == SCHEDULING.PROFILE else ""
    return cache / ("acceptance-observation" + suffix + ".json")


def successor_parent(value, args):
    """Resolve actual accepted custody and assess retained recovery applicability."""
    delivery = C.RESOURCE.validate_delivery(value["delivery"])
    require(delivery["expected_predecessor"] == args.expected_predecessor,
            "acceptance-predecessor-mismatch")
    previous = current_predecessor()
    require(previous is not None and previous["reference"]["release_id"] == args.expected_predecessor,
            "acceptance-predecessor-mismatch")
    binding = {**value["binding"], "record_digest": args.expected_digest}
    schema_path = C.CONTRACT.parent / "acceptance-record-schema.yml"
    C.RESOURCE.CONTROL.no_symlinks(schema_path)
    try: schema = C.yaml.safe_load(schema_path.read_text())
    except (OSError, ValueError, C.yaml.YAMLError):
        raise CollectionFailure("acceptance-recovery-policy-unavailable") from None
    policy = A.POLICY.policy(schema)
    require(policy.get("fresh_tasks") == list(SUCCESSOR_TASKS),
            "acceptance-recovery-policy-invalid")
    requirements = A.POLICY.recovery_requirements(previous["packet"]["binding"], binding,
        policy.get("recovery_input_paths"), root=C.ROOT, additional_bindings=("proof_label", "record_digest"))
    if requirements["mode"] == "requalify":
        selected = schema.get("successor_requalification")
        require(isinstance(selected, dict) and selected.get("fresh_tasks") == list(REQUALIFICATION_TASKS)
            and selected.get("fresh_controls") == ["credential-replacement", "snapshot", "restore-deployment", "restore-cleanup"]
            and selected.get("resource_namespace") == "exact-delivery-id"
            and selected.get("initial_setup_replay") == "prohibited"
            and selected.get("acceptance") == "complete-fresh-connected-evidence-before-promotion", "acceptance-recovery-policy-invalid")
    applicable = requirements if requirements["mode"] == "requalify" else A.recovery_applicability(
        previous["packet"]["binding"], binding, policy.get("recovery_input_paths"))
    identity = previous["identity"]
    require(delivery["predecessor"] == {"release_id": args.expected_predecessor,
            **{key: identity[key] for key in ("source_revision", "image_digest", "proof_set_sha256")}},
            "acceptance-predecessor-mismatch")
    return {"release_id": args.expected_predecessor,
            "candidate_record": str(previous["path"].relative_to(EVIDENCE_ROOT)),
            "candidate_sha256": previous["sha256"], "applicability": applicable}


def successor_admission(delivery, binding):
    previous = current_predecessor()
    require(previous is not None, "acceptance-predecessor-required")
    args = SimpleNamespace(expected_predecessor=delivery["expected_predecessor"],
                           expected_digest=previous["packet"]["binding"]["record_digest"])
    return successor_parent({"delivery": delivery, "binding": binding}, args)


def current_predecessor():
    owner = module("entity_smoke_successor_state", DIRECTORY / "acceptance-evaluation/implementation/acceptance-state.py")
    try: return owner.State().current()
    except Exception as failure:
        detail = owner.K.failure_details(failure)
        raise CollectionFailure(detail["condition"], detail.get("context", {}).get("item")) from None


def collection_cache(args, custody=None):
    require(getattr(args, "qualification_profile", None) is None or getattr(args, "expected_predecessor", None) is not None,
            "acceptance-scheduling-successor-required")
    if getattr(args, "expected_predecessor", None) is None:
        return C.delivery_cache(args.proof_label)
    previous = current_predecessor()
    require(previous is not None and previous["reference"]["release_id"] == args.expected_predecessor,
            "acceptance-predecessor-mismatch")
    custody = C.ALIGN.read_receipt(args.receipt.absolute()) if custody is None else custody
    binding = {key: item for key, item in previous["packet"]["binding"].items() if key != "record_digest"}
    require(binding["proof_label"] == args.proof_label, "acceptance-predecessor-label-mismatch")
    binding.update(source_revision=custody["source_revision"], image_digest=custody["image_digest"],
                   configuration_contract_sha256=C.digest_file(C.ROOT / C.ALIGN.SCOPE),
                   permission_contract_sha256=C.digest_file(C.DEPLOY.SOURCE))
    return C.delivery_cache(args.proof_label, C.delivery_context(args, custody, binding))


def final_required_after(packet):
    if packet.get("schema") == REQUALIFIED_SCHEMA:
        return packet["controls"]["restore-cleanup"]["facts"]["observed_at"]
    if packet.get("schema") in SUCCESSOR_SCHEMAS:
        prior = "migration-state" if packet["schema"] == SUCCESSOR_SCHEMA else "collision"
        return packet["tasks"][prior]["operation"]["packet"]["receipt"]["task"]["stopped_at"]
    return packet["controls"]["restore-cleanup"]["facts"]["observed_at"]


def read_packet(path):
    C.RESOURCE.CONTROL.no_symlinks(path)
    try:
        with path.open("rb") as stream: raw = stream.read(MAX_PACKET_BYTES + 1)
        require(len(raw) <= MAX_PACKET_BYTES, "acceptance-collected-proof-too-large")
        value = json.loads(raw)
    except (OSError, ValueError, UnicodeError, RecursionError): raise CollectionFailure("acceptance-collected-proof-unavailable") from None
    return validate_packet(value)


class Provider(C.Provider):
    """The collector has no mutation capability, even if a caller asks for it."""
    def __call__(self, service, operation, **parameters):
        require((service, operation) in D.S.READS, "acceptance-provider-operation-prohibited")
        return self._invoke(service, operation, parameters)


def selected_args(args, stage, workload, operation, phase="operation"):
    digest = None if getattr(args, "expected_predecessor", None) is None and stage == "baseline" and operation in {"bootstrap", "apply", "grant-runtime", "permissions", "create", "observe-create", "lifecycle"} else args.expected_digest
    return SimpleNamespace(**{**vars(args), "proof_stage": stage, "workload": workload, "operation": operation, "phase": phase, "expected_digest": digest})


def task_context(value, args, provider, checked):
    if args.workload not in checked:
        checked[args.workload] = T.BINDING.inspect(provider, args.workload, value["parameters"], value["resources"], value["binding_snapshot"])
    context = {**value, "checked": checked[args.workload]}
    context["report"] = {"plan": {}}
    # The negative credential observation has revocation admission, not a probe.
    if not (T.CREDENTIAL.negative(args) and args.phase == "operation"):
        context["report"]["plan"]["preflight_label"] = A.preflight_label(value["binding"], args.proof_stage, args.workload, args.operation, delivery=value.get("delivery"), qualification_profile=getattr(args, "qualification_profile", None))
    return context


def task_proofs(value, cleanup, args, provider):
    root_binding = {**value["binding"], "record_digest": args.expected_digest}
    checked, result = {}, {}
    for name, (stage, workload, operations) in A.tasks(getattr(args, "qualification_profile", None)).items():
        operation = operations[0]
        selected = selected_args(args, stage, workload, operation)
        selected.qualification_profile = A.task_profile(name, getattr(args, "qualification_profile", None))
        if name == "original-record" and not T.STEPS.path(value, selected).is_file():
            selected = selected_args(args, stage, workload, "observe-create")
        context = cleanup["reader"]["context"] if name == "restore-read" else task_context(value, selected, provider, checked)
        pair = {}
        for phase in (("operation",) if name == "credential-unready" else ("preflight", "operation")):
            current = SimpleNamespace(**{**vars(selected), "phase": phase})
            path = T.STEPS.path(context, current)
            if stage not in {"isolated-restore", "acceptance"}:
                relative = str(path.relative_to(value["cache"]))
                require(value["history"]["references"].get(relative) == C.digest_file(path), "acceptance-history-task-not-bound", name)
            pair[phase] = A.capture_task(T, context, current, provider, name, root_binding, historical=stage != "acceptance")
        result[name] = pair
    return result


def scheduling_migrations(value, args, provider):
    """Archive original metadata tasks through the same task/gate reader."""
    lineage = T.STEPS.scheduling_migration_lineage(T.dependencies(), value, args, provider)
    binding = {**value["binding"], "record_digest": args.expected_digest}
    checked, result = {}, {}
    names = ["scheduling-prefix"] + (["scheduling-migration"] if "scheduling-migration" in lineage["packets"] else [])
    for name in names:
        stage, workload, operations = A.METADATA_TASKS[name]
        result[name] = {}
        for phase in ("preflight", "operation"):
            selected = selected_args(args, stage, workload, operations[0], phase)
            selected.qualification_profile, selected.expected_digest = None, None
            selected.migration_profile = "scheduling" if name == "scheduling-migration" else "baseline"
            result[name][phase] = A.capture_task(T, task_context(value, selected, provider, checked), selected,
                provider, name, binding)
    return result


def validate_scheduling_migrations(value):
    """Reconstruct exact migration custody; an already-complete prefix needs no apply."""
    selected = value.get("qualification_profile")
    if selected is None:
        require("scheduling_migrations" not in value, "acceptance-scheduling-migration-profile-mismatch")
        return None
    require(value.get("delivery") is not None, "acceptance-scheduling-successor-required")
    archives = value.get("scheduling_migrations")
    require(isinstance(archives, dict) and set(archives) in ({"scheduling-prefix"}, {"scheduling-prefix", "scheduling-migration"}),
            "acceptance-scheduling-migration-proof-incomplete")
    binding, delivery = value["binding"], value["delivery"]
    after = value["deployment"]["result"]["facts"]["completed_at"]
    packets = {"maintenance-deployment": value["deployment"], "bootstrap-lineage": delivery["predecessor"]}
    timestamp, available, attempts = T.RUNNER.EVIDENCE.timestamp, set(), set()
    prefix = None
    for name in ("scheduling-prefix", "scheduling-migration"):
        if name not in archives: continue
        pair = archives[name]
        require(isinstance(pair, dict) and set(pair) == {"preflight", "operation"}, "acceptance-task-phases-incomplete", name)
        for phase, proof in pair.items():
            require(isinstance(proof, dict) and proof.get("name") == name and proof.get("phase") == phase,
                    "acceptance-task-attribution-mismatch", name)
            A.validate_task(proof, binding, delivery=delivery, metadata=True)
            packet = proof["packet"]
            expected = {"required_after": after, "packets": packets}
            if packet["schema"] == "deploy/entity-smoke-task-step/v3": expected = T.STEPS.prerequisite_custody(C, expected)
            require(packet["prerequisites"] == expected, "acceptance-task-prerequisite-mismatch", name)
            A.POLICY.validate_prerequisite_references(packet["prerequisites"], available)
            attempt = packet["reservation"]["operation_id"]
            require(attempt not in attempts and timestamp(packet["receipt"]["task"]["created_at"]) >= timestamp(after),
                    "acceptance-successor-task-order-invalid", name)
            attempts.add(attempt)
        before, operation = pair["preflight"]["packet"], pair["operation"]
        admission = operation["admission"]["preflight"]
        require(admission["reservation"] == before["reservation"] and admission["receipt"] == before["receipt"],
                "acceptance-original-preflight-mismatch", name)
        packet = operation["packet"]
        if name == "scheduling-prefix":
            require(packet["receipt"]["result"].get("code") == "PERSISTENCE_SCHEDULING_PREFIX_CONFIRMED", "acceptance-scheduling-prefix-not-confirmed")
            try: prefix = T.RUNNER.EVIDENCE.SCHEDULING_STATE.validate_prefix(packet["receipt"]["result"].get("migration_prefix"),
                    minimum_applied_migrations=1, manifest_migration_count=7)
            except ValueError: raise CollectionFailure("acceptance-scheduling-prefix-not-confirmed") from None
            require((prefix["state"] == "partial") == ("scheduling-migration" in archives), "acceptance-scheduling-apply-proof-mismatch")
        packets["observe-scheduling-prefix" if name == "scheduling-prefix" else name] = packet
        after = packet["receipt"]["task"]["stopped_at"]
        available.add(A.digest(packet))
    return {"required_after": after, "packets": packets, "manifest_sha256": prefix["manifest_sha256"], "available": available}


def control_graph(name):
    require(isinstance(name, str) and name in CONTROLS, "acceptance-control-selection-invalid")
    if name == "initial-stop": return T.RECOVERY.STATE.STOP.graph()
    if name == "initial-restart": return RESTART.graph()
    if name.endswith("replacement"): return T.GRAPH.replacement(C.GATE, C.CONTRACT, "baseline" if name == "server-replacement" else "credential-recovery")
    if name == "snapshot": return D.S.graph()
    return D.graph("deploy" if name == "restore-deployment" else "cleanup")


def control_proof(name, receipt, binding, cache, artifact):
    """Project checked control facts, never retain a raw provider response."""
    if name == "initial-stop":
        facts = receipt["facts"]
        detail = {key: facts[key] for key in ("owned_service_desired_count", "owned_service_running_count", "owned_service_pending_count", "terminal_tasks", "other_service_configurations_sha256", "database_mutation", "observed_at")}
        detail.update(source_database_before_sha256=A.digest(facts["source_database_before"]), source_database_after_sha256=A.digest(facts["source_database_after"]))
        operation_id, plan = receipt["root"]["operation_id"], receipt["plan_sha256"]
    else:
        result = receipt["result"]
        require(result.get("status") == "completed", "acceptance-control-not-completed", name)
        detail = dict(result["facts"])
        if name == "initial-restart": detail["server"] = receipt["server"]
        if name == "restore-deployment":
            detail.pop("database_facts", None)
            # Full raw resources are not needed in this public-safe projection;
            # their original checked hash and sole reader definition are retained.
            resources = detail.pop("resources")
            detail["reader_definition"] = resources["RestoreReaderTaskDefinition"]["physical_id"]
        if name in {"restore-deployment", "restore-cleanup"}: detail["observed_at"] = receipt["observed_at"]
        operation_id, plan = result["reservation"]["operation_id"], receipt["packet"]["plan_sha256"]
    controller = T.RECOVERY.STATE.STOP.artifact(C) if name in {"initial-stop", "initial-restart"} else artifact
    custody = CONTROL.capture(T, A, name, receipt, control_graph(name), binding, cache, controller)
    return {"schema": "deploy/entity-smoke-retained-control-proof/v1", "name": name, "plan_sha256": plan,
            "operation_id": operation_id, "source_receipt_sha256": A.digest(receipt), "source_receipt_document_sha256": A.document_digest(receipt),
            "realization_evidence_sha256": receipt["realization_evidence_sha256"], "facts": detail, "custody": custody}


def validate_control_facts(name, value):
    require(isinstance(name, str) and name in CONTROLS and isinstance(value, dict) and set(value) == {"schema", "name", "plan_sha256", "operation_id", "source_receipt_sha256", "source_receipt_document_sha256", "realization_evidence_sha256", "facts"}
            and value["schema"] == "deploy/entity-smoke-retained-control-proof/v1" and value["name"] == name and name in CONTROLS,
            "acceptance-control-envelope-invalid", name)
    require(isinstance(value["operation_id"], str) and re.fullmatch(r"es-[a-f0-9]{32}", value["operation_id"]), "acceptance-control-operation-invalid", name)
    for field in ("plan_sha256", "source_receipt_sha256", "source_receipt_document_sha256", "realization_evidence_sha256"):
        require(isinstance(value[field], str) and re.fullmatch(r"sha256:[a-f0-9]{64}", value[field]), "acceptance-control-hash-invalid", name)
    fields = {
        "initial-stop": {"owned_service_desired_count", "owned_service_running_count", "owned_service_pending_count", "terminal_tasks", "other_service_configurations_sha256", "database_mutation", "observed_at", "source_database_before_sha256", "source_database_after_sha256"},
        "initial-restart": {"desired_count", "running_count", "tasks", "server"},
        "server-replacement": {"original_task", "successor_task", "predecessor_stopped_at", "successor_started_at"},
        "credential-replacement": {"original_task", "successor_task", "predecessor_stopped_at", "successor_started_at"},
        "snapshot": {"snapshot_arn", "source_resource_id", "snapshot_created_at"},
        "restore-deployment": {"stack_arn", "database_identifier", "restored_resource_id", "resources_sha256", "reader_definition", "observed_at"},
        "restore-cleanup": {"stack_arn", "database_identifier", "resources_sha256", "absence_observed", "source_mutation", "observed_at"},
    }
    facts = value["facts"]
    allowed = (fields[name], fields[name] | {"engine_version"}) if name == "restore-deployment" else (fields[name],)
    require(isinstance(facts, dict) and set(facts) in allowed, "acceptance-control-facts-invalid", name)
    if "engine_version" in facts:
        try: D.RESTORE.PG.version(facts["engine_version"])
        except D.RESTORE.PG.VersionFailure as failure: raise CollectionFailure(failure.code, name) from None
    # The operation-specific source reader establishes truth. This independent
    # historical check closes nested shapes as well as the envelope; it cannot
    # turn projected facts or hashes alone into complete original gate custody.
    task_pattern = r"arn:aws:ecs:" + C.RESOURCE.REGION + ":" + C.RESOURCE.ACCOUNT + ":task/" + C.RESOURCE.CLUSTER + r"/[a-f0-9]{32}"
    definition_prefix = r"arn:aws:ecs:" + C.RESOURCE.REGION + ":" + C.RESOURCE.ACCOUNT + ":task-definition/kanbien-core-platform-entity-smoke-"
    def matches(item, pattern): return isinstance(item, str) and re.fullmatch(pattern, item) is not None
    def instant(item): return T.RUNNER.EVIDENCE.timestamp(item)
    hash_fields = {"other_service_configurations_sha256", "source_database_before_sha256", "source_database_after_sha256", "resources_sha256"}
    require(all(matches(facts[key], r"sha256:[a-f0-9]{64}") for key in hash_fields & set(facts)), "acceptance-control-hash-invalid", name)
    for key in ("observed_at", "snapshot_created_at", "predecessor_stopped_at", "successor_started_at"):
        if key in facts: instant(facts[key])
    if name == "initial-stop":
        require(all(type(facts[key]) is int and facts[key] == 0 for key in ("owned_service_desired_count", "owned_service_running_count", "owned_service_pending_count"))
                and facts["database_mutation"] is False and isinstance(facts["terminal_tasks"], dict) and len(facts["terminal_tasks"]) <= 100,
                "acceptance-initial-stop-invalid", name)
        for arn, actor in facts["terminal_tasks"].items():
            require(matches(arn, task_pattern) and isinstance(actor, dict) and set(actor) == {"definition", "workload", "state", "stopped_at"}
                    and isinstance(actor["workload"], str) and actor["workload"] in {"server", "migration", "administration", "verifier", "database-proof"}
                    and matches(actor["definition"], definition_prefix + re.escape(actor["workload"]) + r":[1-9][0-9]*")
                    and actor["state"] == "STOPPED", "acceptance-initial-stop-actor-invalid", name)
            require((instant(actor["stopped_at"]) - instant(facts["observed_at"])).total_seconds() <= 60, "acceptance-initial-stop-time-invalid", name)
    if name == "initial-restart":
        require(type(facts["desired_count"]) is int and facts["desired_count"] == 1 and type(facts["running_count"]) is int and facts["running_count"] == 1
                and isinstance(facts["server"], dict) and set(facts["server"]) == {"task", "created_at", "started_at"}
                and facts["tasks"] == [facts["server"]["task"]], "acceptance-initial-restart-invalid", name)
        server = facts["server"]
        require(matches(server["task"], task_pattern) and instant(server["started_at"]) >= instant(server["created_at"]), "acceptance-initial-restart-invalid", name)
    if name in {"server-replacement", "credential-replacement"}:
        require(matches(facts["original_task"], task_pattern) and matches(facts["successor_task"], task_pattern), "acceptance-replacement-task-invalid", name)
        require(facts["original_task"] != facts["successor_task"], "acceptance-replacement-not-distinct", name)
    if name == "snapshot":
        require(matches(facts["snapshot_arn"], r"arn:aws:rds:" + C.RESOURCE.REGION + ":" + C.RESOURCE.ACCOUNT + r":snapshot:kanbien-core-platform-entity-smoke-[a-f0-9]{24}")
                and matches(facts["source_resource_id"], r"db-[A-Za-z0-9]{1,64}"), "acceptance-snapshot-identity-invalid", name)
    if name in {"restore-deployment", "restore-cleanup"}:
        suffix = r"[a-f0-9]{24}"
        require(matches(facts["stack_arn"], r"arn:aws:cloudformation:" + C.RESOURCE.REGION + ":" + C.RESOURCE.ACCOUNT + r":stack/kanbien-core-platform-entity-smoke-restore-" + suffix + r"/[A-Za-z0-9-]{1,128}")
                and matches(facts["database_identifier"], r"kanbien-core-platform-entity-smoke-restore-[a-f0-9]{16}"), "acceptance-restore-identity-invalid", name)
    if name == "restore-deployment":
        require(matches(facts["restored_resource_id"], r"db-[A-Za-z0-9]{1,64}")
                and matches(facts["reader_definition"], definition_prefix + r"restore-reader:[1-9][0-9]*"), "acceptance-restored-reader-invalid", name)
    if name == "restore-cleanup":
        require(facts["absence_observed"] is True and facts["source_mutation"] is False, "acceptance-cleanup-not-proven", name)
    return value


def validate_control(name, value, binding):
    require(isinstance(value, dict) and "custody" in value, "acceptance-control-custody-required", name)
    validate_control_facts(name, {key: item for key, item in value.items() if key != "custody"})
    CONTROL.validate(A, value["custody"], binding, name=name, plan_sha256=value["plan_sha256"],
                     gate_sha256=value["realization_evidence_sha256"], operation_id=value["operation_id"])
    return value


def gather(args, provider):
    require(getattr(args, "qualification_profile", None) is None or getattr(args, "expected_predecessor", None) is not None,
            "acceptance-scheduling-successor-required")
    if getattr(args, "expected_predecessor", None) is not None:
        return gather_successor(args, provider)
    evidence = retained_source_evidence(args)
    source_options = {"retained_source_evidence": evidence} if evidence is not None else {}
    value = D.source(args, provider, **source_options)
    policy = S.recovery_policy(EVIDENCE_ROOT, C.CONTRACT.parent / "declaration-contract.yml")
    require(policy["policy"] == "stop-own-scope-workloads-preserve-data" and policy["accepted_release_id"] == "none", "acceptance-subsequent-release-proof-required")
    cleanup = D.completed_cleanup(value, args, provider)
    tasks = task_proofs(value, cleanup, args, provider)
    final = tasks["final-read"]["operation"]
    A.fresh_final(final, cleanup["required_after"], C.now())
    history = value["history"]["prerequisites"]["packets"]
    source_controls = {"initial-stop": history["initial-stop"], "initial-restart": history["initial-restart"],
        "credential-replacement": history["credential-replacement"],
        "server-replacement": C.read_json(value["cache"] / "replacement-receipt.json"), "snapshot": value["snapshot"],
        "restore-deployment": cleanup["reader"]["deployed"], "restore-cleanup": cleanup["receipt"]}
    controls = {name: control_proof(name, receipt, {**value["binding"], "record_digest": args.expected_digest}, value["cache"], value["artifact"])
                for name, receipt in source_controls.items()}
    server = value["server"]
    service = C.RESOURCE.service(provider, server["definition"], 1)
    arns = C.RESOURCE.running_service_tasks(provider)
    require(len(arns) == 1 and service.get("runningCount") == 1 and service.get("pendingCount") == 0, "acceptance-current-runtime-not-confirmed")
    running = C.RESOURCE.task(provider, arns[0], server["definition"], value["binding"]["image_digest"])
    require(running.get("lastStatus") == "RUNNING" and running.get("healthStatus") == "HEALTHY", "acceptance-current-runtime-not-confirmed")
    custody = value["custody"]
    packet = {"schema": SCHEMA, "target": TARGET, "scope": SCOPE, "evidence_class": "live",
              "binding": {**value["binding"], "record_digest": args.expected_digest}, "controller_sha256": value["artifact"],
              "controller_basis": T.RECOVERY.STATE.STOP.artifact_basis(C),
              "package": {key: custody[key] for key in ("source_revision", "image_digest", "receipt_reference", "program_id", "package_contract_id")},
              "tasks": tasks, "controls": controls, "restored_binding": cleanup["reader"]["context"]["binding"],
              "runtime": {"task": running["taskArn"], "definition": server["definition"], "created_at": running["createdAt"], "started_at": running["startedAt"],
                          "source_resource_id": value["parameters"]["DatabaseResourceId"], "database_name": value["parameters"]["DatabaseName"], "observed_at": C.now()}}
    transition = C.TRANSITION.read(C, value["cache"], value["binding"])
    if transition is not None: packet["source_transition"] = transition
    attach_scheduling(packet, args)
    validate_packet(packet)
    # Final local/current binding rechecks cannot launch or stop anything.
    require(C.source_digest() == value["artifact"], "acceptance-source-changed-before-retention")
    C.ALIGN.source_preflight(custody, **source_options)
    return packet, value["cache"]


def gather_successor(args, provider):
    evidence = retained_source_evidence(args)
    options = {"retained_source_evidence": evidence} if evidence is not None else {}
    selected = selected_args(args, "acceptance", "verifier", "read")
    value = T.prepare(selected, provider, **options)
    require(value.get("delivery") is not None, "acceptance-delivery-required")
    predecessor = successor_parent(value, args)
    requalify = predecessor["applicability"].get("mode") == "requalify"
    cleanup = None
    if requalify:
        cleanup = value["acceptance_cleanup"]
        value = value["acceptance_source"]
    deployed = C.completed_deployment(provider, value["binding"], value["parameters"], value["delivery"])
    binding = {**value["binding"], "record_digest": args.expected_digest}
    checked, tasks = {}, {}
    for name in (REQUALIFICATION_TASKS if requalify else SUCCESSOR_TASKS):
        stage, workload, operations = A.tasks(getattr(args, "qualification_profile", None))[name]
        pair = {}
        for phase in (("operation",) if name == "credential-unready" else ("preflight", "operation")):
            current = selected_args(args, stage, workload, operations[0], phase)
            current.qualification_profile = A.task_profile(name, getattr(args, "qualification_profile", None))
            current.delivery_id = value["delivery"]["delivery_id"]
            context = cleanup["reader"]["context"] if name == "restore-read" else task_context(value, current, provider, checked)
            pair[phase] = A.capture_task(T, context, current, provider, name, binding, historical=requalify and name != "final-read")
        tasks[name] = pair
    definition = value["resources"]["ServerTaskDefinition"]["physical_id"]
    service = C.RESOURCE.service(provider, definition, 1)
    arns = C.RESOURCE.running_service_tasks(provider)
    require(len(arns) == 1 and service.get("runningCount") == 1 and service.get("pendingCount") == 0,
            "acceptance-current-runtime-not-confirmed")
    running = C.RESOURCE.task(provider, arns[0], definition, binding["image_digest"])
    require(running.get("lastStatus") == "RUNNING" and running.get("healthStatus") == "HEALTHY",
            "acceptance-current-runtime-not-confirmed")
    packet = {"schema": SUCCESSOR_SCHEMA, "target": TARGET, "scope": SCOPE, "evidence_class": "live",
              "binding": binding, "controller_sha256": value["artifact"], "delivery": value["delivery"],
              "predecessor": predecessor, "deployment": deployed["receipt"], "tasks": tasks,
              "package": {key: value["custody"][key] for key in ("source_revision", "image_digest", "receipt_reference", "program_id", "package_contract_id")},
              "runtime": {"task": running["taskArn"], "definition": definition, "created_at": running["createdAt"],
                          "started_at": running["startedAt"], "source_resource_id": value["parameters"]["DatabaseResourceId"],
                          "database_name": value["parameters"]["DatabaseName"], "observed_at": C.now()}}
    if requalify:
        resource_binding = C.RESOURCE.recovery_binding(binding, value["delivery"])
        sources = {"credential-replacement": value["history"]["prerequisites"]["packets"]["credential-replacement"],
            "snapshot": value["snapshot"], "restore-deployment": cleanup["reader"]["deployed"], "restore-cleanup": cleanup["receipt"]}
        packet.update(schema=REQUALIFIED_SCHEMA, controller_basis=T.RECOVERY.STATE.STOP.artifact_basis(C),
            restored_binding=cleanup["reader"]["context"]["binding"],
            controls={name: control_proof(name, receipt, binding if name == "credential-replacement" else resource_binding,
                value["cache"], value["artifact"]) for name, receipt in sources.items()})
    if getattr(args, "qualification_profile", None) is not None:
        packet["scheduling_migrations"] = scheduling_migrations(value, args, provider)
    attach_scheduling(packet, args)
    validate_packet(packet)
    require(C.source_digest() == value["artifact"], "acceptance-source-changed-before-retention")
    C.ALIGN.source_preflight(value["custody"], **options)
    return packet, value["cache"]


def validate_successor_identity(value, *, evidence_class):
    requalify = value["schema"] == REQUALIFIED_SCHEMA
    extras = {"controls", "restored_binding", "controller_basis"} if requalify else set()
    require(set(value) - {"scheduling_qualification", "qualification_profile", "scheduling_migrations"} == {"schema", "target", "scope", "evidence_class", "binding", "controller_sha256",
            "delivery", "predecessor", "deployment", "tasks", "package", "runtime"} | extras
            and value["target"] == TARGET and value["scope"] == SCOPE and value["evidence_class"] == evidence_class,
            "acceptance-collection-envelope-invalid")
    binding = C.RESOURCE.validate_binding(value["binding"])
    require("recovery_id" not in binding, "acceptance-delivery-binding-mismatch")
    delivery = C.RESOURCE.validate_delivery(value["delivery"])
    require(all(delivery["candidate"][key] == binding[key] for key in ("source_revision", "image_digest"))
            and all(delivery["contracts"][key] == binding[key] for key in delivery["contracts"])
            and all(delivery[key] == binding[key] for key in ("dependency_incarnation_sha256", "proof_label")),
            "acceptance-delivery-binding-mismatch")
    validate_package(value, binding)
    require(delivery["candidate"]["receipt_reference"] == value["package"]["receipt_reference"], "acceptance-package-binding-invalid")
    predecessor = value["predecessor"]
    require(isinstance(predecessor, dict) and set(predecessor) == {"release_id", "candidate_record", "candidate_sha256", "applicability"}
            and predecessor["release_id"] == delivery["expected_predecessor"]
            and isinstance(predecessor["candidate_record"], str)
            and re.fullmatch(r"release-candidates/release-[a-f0-9]{24}\.yml", predecessor["candidate_record"])
            and isinstance(predecessor["candidate_sha256"], str) and re.fullmatch(r"sha256:[a-f0-9]{64}", predecessor["candidate_sha256"]),
            "acceptance-predecessor-reference-invalid")
    applicable = predecessor["applicability"]
    if requalify:
        A.POLICY.validate_requirements(applicable, delivery["predecessor"]["source_revision"], binding["source_revision"])
        require(applicable["mode"] == "requalify", "acceptance-recovery-applicability-invalid")
    else:
        require(isinstance(applicable, dict) and set(applicable) == {"schema", "predecessor_source", "candidate_source", "input_paths", "inputs_sha256"}
            and applicable["schema"] == "deploy/entity-smoke-recovery-applicability/v1"
            and applicable["predecessor_source"] == delivery["predecessor"]["source_revision"]
            and applicable["candidate_source"] == binding["source_revision"]
            and isinstance(applicable["inputs_sha256"], str) and re.fullmatch(r"sha256:[a-f0-9]{64}", applicable["inputs_sha256"]),
            "acceptance-recovery-applicability-invalid")
    require(A.recovery_input_paths(applicable["input_paths"]) == applicable["input_paths"],
            "acceptance-recovery-applicability-invalid")
    C.validate_deployment_receipt(value["deployment"], {key: item for key, item in binding.items() if key != "record_digest"}, delivery)
    return binding, delivery, predecessor


def validate_successor(value, *, evidence_class):
    binding, delivery, predecessor = validate_successor_identity(value, evidence_class=evidence_class)
    if value["schema"] == REQUALIFIED_SCHEMA:
        return validate_requalified_successor(value, binding, delivery)
    lineage = validate_scheduling_migrations(value)
    tasks = value["tasks"]
    selected_tasks = SUCCESSOR_TASKS if value["schema"] == SUCCESSOR_SCHEMA else LEGACY_SUCCESSOR_TASKS
    require(isinstance(tasks, dict) and set(tasks) == set(selected_tasks), "acceptance-proof-set-incomplete")
    timestamp = T.RUNNER.EVIDENCE.timestamp
    after = value["deployment"]["result"]["facts"]["completed_at"]
    operations, earlier = set(), {}
    for name in selected_tasks:
        pair = tasks[name]
        require(isinstance(pair, dict) and set(pair) == {"preflight", "operation"}, "acceptance-task-phases-incomplete", name)
        for phase in ("preflight", "operation"):
            proof = pair[phase]
            require(isinstance(proof, dict) and proof.get("name") == name and proof.get("phase") == phase
                    and proof.get("controller_sha256") == proof.get("packet", {}).get("plan", {}).get("controller_sha256"), "acceptance-task-attribution-mismatch", name)
            A.validate_task(proof, binding, delivery=delivery, qualification_profile=value.get("qualification_profile"))
            packet = proof["packet"]
            plan = packet["plan"]
            require(plan["controller_sha256"] == proof["controller_sha256"]
                    and plan["package_custody_reference"] == value["package"]["receipt_reference"]
                    and all(plan[key] == value["deployment"]["plan"][key] for key in ("parameters_sha256", "template_sha256")),
                    "acceptance-task-delivery-plan-mismatch", name)
            expected = {"required_after": after, "packets": {"deployment": value["deployment"], "predecessor": predecessor, **earlier}}
            if name == "migration-state" and lineage is not None:
                expected["required_after"] = max(after, lineage["required_after"], key=timestamp)
                expected["packets"]["scheduling-metadata"] = lineage["packets"]
                require(plan.get("scheduling_manifest_sha256") == lineage["manifest_sha256"], "acceptance-scheduling-manifest-mismatch")
            if packet.get("schema") == "deploy/entity-smoke-task-step/v3": expected = T.STEPS.prerequisite_custody(C, expected)
            require(packet["prerequisites"] == expected,
                "acceptance-task-prerequisite-mismatch", name)
            operation_id = packet["reservation"]["operation_id"]
            require(operation_id not in operations and timestamp(packet["receipt"]["task"]["created_at"]) >= timestamp(after),
                    "acceptance-successor-task-order-invalid", name)
            operations.add(operation_id)
        before = pair["preflight"]["packet"]
        admission = pair["operation"]["admission"]["preflight"]
        require(admission["reservation"] == before["reservation"] and admission["receipt"] == before["receipt"],
                "acceptance-original-preflight-mismatch", name)
        stage, workload, allowed = A.tasks(value.get("qualification_profile"))[name]
        earlier[workload + "-" + allowed[0]] = pair["operation"]["packet"]
        after = pair["operation"]["packet"]["receipt"]["task"]["stopped_at"]
    validate_runtime(value["runtime"], binding)
    runtime = value["runtime"]
    require(runtime["definition"] == value["deployment"]["result"]["facts"]["resources"]["ServerTaskDefinition"]["physical_id"]
            and isinstance(runtime["task"], str)
            and re.fullmatch(r"arn:aws:ecs:" + C.RESOURCE.REGION + ":" + C.RESOURCE.ACCOUNT + r":task/" + C.RESOURCE.CLUSTER + r"/[a-f0-9]{32}", runtime["task"])
            and timestamp(runtime["started_at"]) >= timestamp(runtime["created_at"])
            and timestamp(runtime["created_at"]) >= timestamp(value["deployment"]["result"]["reservation"]["reserved_at"]),
            "acceptance-current-server-mismatch")
    A.fresh_final(tasks["final-read"]["operation"], final_required_after(value), value["runtime"]["observed_at"])
    require(timestamp(value["runtime"]["observed_at"]) >= timestamp(tasks["final-read"]["operation"]["packet"]["receipt"]["collected_at"]),
            "acceptance-current-server-mismatch")
    return value


def validate_requalified_successor(value, binding, delivery):
    """Require fresh, connected recovery evidence, not a reusable-proof waiver."""
    tasks, controls = value["tasks"], value["controls"]
    require(isinstance(tasks, dict) and set(tasks) == set(REQUALIFICATION_TASKS)
        and isinstance(controls, dict) and set(controls) == REQUALIFICATION_CONTROLS, "acceptance-proof-set-incomplete")
    timestamp = T.RUNNER.EVIDENCE.timestamp
    after = value["deployment"]["result"]["facts"]["completed_at"]
    lineage = validate_scheduling_migrations(value)
    earlier, available = {}, set() if lineage is None else set(lineage["available"])
    for name in REQUALIFICATION_TASKS:
        pair = tasks[name]
        phases = {"operation"} if name == "credential-unready" else {"preflight", "operation"}
        require(isinstance(pair, dict) and set(pair) == phases, "acceptance-task-phases-incomplete", name)
        for phase, proof in pair.items():
            require(isinstance(proof, dict) and proof.get("name") == name and proof.get("phase") == phase
                and proof.get("controller_sha256") == (value["controller_sha256"] if name == "restore-read" else proof.get("packet", {}).get("plan", {}).get("controller_sha256")), "acceptance-task-attribution-mismatch", name)
            A.validate_task(proof, binding, delivery=None if name == "restore-read" else delivery,
                expected_binding=value["restored_binding"] if name == "restore-read" else None,
                namespace_delivery=delivery if name == "restore-read" else None,
                qualification_profile=A.task_profile(name, value.get("qualification_profile")))
            if name != "restore-read":
                plan = proof["packet"]["plan"]
                A.POLICY.validate_prerequisite_references(proof["packet"]["prerequisites"], available)
                require(plan["controller_sha256"] == proof["controller_sha256"]
                    and plan["package_custody_reference"] == value["package"]["receipt_reference"]
                    and all(plan[k] == value["deployment"]["plan"][k] for k in ("parameters_sha256", "template_sha256")),
                    "acceptance-task-delivery-plan-mismatch", name)
            if name in REQUALIFICATION_TASKS[:5]:
                expected = {"required_after": after, "packets": {"deployment": value["deployment"], "predecessor": value["predecessor"], **earlier}}
                if name == "migration-state" and lineage is not None:
                    expected["required_after"] = max(after, lineage["required_after"], key=timestamp)
                    expected["packets"]["scheduling-metadata"] = lineage["packets"]
                    require(proof["packet"]["plan"].get("scheduling_manifest_sha256") == lineage["manifest_sha256"], "acceptance-scheduling-manifest-mismatch")
                if proof["packet"].get("schema") == "deploy/entity-smoke-task-step/v3": expected = T.STEPS.prerequisite_custody(C, expected)
                require(proof["packet"]["prerequisites"] == expected,
                    "acceptance-task-prerequisite-mismatch", name)
        if "preflight" in pair:
            before, admission = pair["preflight"]["packet"], pair["operation"]["admission"]["preflight"]
            require(admission["reservation"] == before["reservation"] and admission["receipt"] == before["receipt"],
                "acceptance-original-preflight-mismatch", name)
        stage, workload, operations = A.tasks(value.get("qualification_profile"))[name]
        earlier[workload + "-" + operations[0]] = pair["operation"]["packet"]
        available.add(A.digest(pair["operation"]["packet"]))
        after = pair["operation"]["packet"]["receipt"]["task"]["stopped_at"]
    resource_binding = C.RESOURCE.recovery_binding(binding, delivery)
    for name, proof in controls.items():
        validate_control(name, proof, binding if name == "credential-replacement" else resource_binding)
    validate_runtime(value["runtime"], binding)
    runtime = value["runtime"]
    snapshot, restored, cleaned = (controls[n]["facts"] for n in ("snapshot", "restore-deployment", "restore-cleanup"))
    require(snapshot["source_resource_id"] == runtime["source_resource_id"]
        and snapshot["snapshot_arn"] == "arn:aws:rds:" + C.ALIGN.REGION + ":" + C.ALIGN.ACCOUNT + ":snapshot:kanbien-core-platform-" + C.RESOURCE.resource_label(resource_binding)
        and restored["restored_resource_id"] != runtime["source_resource_id"]
        and restored["database_identifier"] == D.RESTORE.names(resource_binding)[2]
        and all(cleaned[k] == restored[k] for k in ("database_identifier", "stack_arn", "resources_sha256")), "acceptance-isolated-restore-mismatch")
    require(value["restored_binding"]["dependency_incarnation_sha256"] == A.digest({"resource_id": restored["restored_resource_id"], "database": runtime["database_name"], "schema": "entity_smoke"})
        and tasks["restore-read"]["operation"]["packet"]["receipt"]["task"]["definition"] == restored["reader_definition"], "acceptance-restored-reader-mismatch")
    require(runtime["definition"] == value["deployment"]["result"]["facts"]["resources"]["ServerTaskDefinition"]["physical_id"]
        and runtime["task"] == controls["credential-replacement"]["facts"]["successor_task"]
        and timestamp(runtime["observed_at"]) >= timestamp(tasks["final-read"]["operation"]["packet"]["receipt"]["collected_at"]), "acceptance-current-server-mismatch")
    for phase in ("preflight", "operation"):
        final = tasks["final-read"][phase]["packet"]["prerequisites"]
        require(final == {"required_after": cleaned["observed_at"], "packets": {
            "credential-history-sha256": controls["snapshot"]["custody"]["plan"]["history_sha256"],
            "source-snapshot-sha256": controls["snapshot"]["source_receipt_document_sha256"],
            "restore-cleanup-sha256": controls["restore-cleanup"]["source_receipt_document_sha256"],
            "restore-reader-sha256": A.digest(tasks["restore-read"]["operation"]["packet"])}}, "acceptance-task-prerequisite-mismatch", "final-read")
    # This owner checks every task/control's original reservation, distinct actor,
    # controller basis, recovery predecessor, negative admission and chronology.
    CONTROL.validate_connections(A, value)
    A.fresh_final(tasks["final-read"]["operation"], cleaned["observed_at"], runtime["observed_at"])
    return value


def validate_package(value, binding):
    require(isinstance(value["controller_sha256"], str) and re.fullmatch(r"sha256:[a-f0-9]{64}", value["controller_sha256"]), "acceptance-controller-source-invalid")
    package = value["package"]
    require(isinstance(package, dict) and set(package) == {"source_revision", "image_digest", "receipt_reference", "program_id", "package_contract_id"}
            and package["source_revision"] == binding["source_revision"] and package["image_digest"] == binding["image_digest"]
            and package["program_id"] == "kanbien-entity-smoke" and package["package_contract_id"] == "kanbien-entity-smoke-image"
            and isinstance(package["receipt_reference"], str) and re.fullmatch(r"[A-Za-z0-9._:/-]{1,512}", package["receipt_reference"]), "acceptance-package-binding-invalid")


def validate_runtime(runtime, binding):
    require(isinstance(runtime, dict) and set(runtime) == {"task", "definition", "created_at", "started_at", "source_resource_id", "database_name", "observed_at"}, "acceptance-runtime-facts-invalid")
    require(isinstance(runtime["database_name"], str) and re.fullmatch(r"[a-z][a-z0-9_]{0,62}", runtime["database_name"])
            and isinstance(runtime["source_resource_id"], str) and re.fullmatch(r"db-[A-Za-z0-9]+", runtime["source_resource_id"])
            and A.digest({"resource_id": runtime["source_resource_id"], "database": runtime["database_name"], "schema": "entity_smoke"}) == binding["dependency_incarnation_sha256"], "acceptance-source-incarnation-mismatch")


def validate_packet(value, *, evidence_class="live"):
    require(isinstance(value, dict), "acceptance-collection-envelope-invalid")
    validate_scheduling(value, evidence_class=evidence_class)
    if isinstance(value, dict) and value.get("schema") in SUCCESSOR_SCHEMAS:
        return validate_successor(value, evidence_class=evidence_class)
    validate_scheduling_migrations(value)
    require(isinstance(value, dict) and set(value) - {"source_transition", "scheduling_qualification", "qualification_profile", "scheduling_migrations"} == {"schema", "target", "scope", "evidence_class", "binding", "controller_sha256", "controller_basis", "package", "tasks", "controls", "restored_binding", "runtime"}
            and value["schema"] == SCHEMA and value["target"] == TARGET and value["scope"] == SCOPE and value["evidence_class"] == evidence_class,
            "acceptance-collection-envelope-invalid")
    binding = C.RESOURCE.validate_binding(value["binding"])
    transition = value.get("source_transition")
    if "source_transition" in value: C.TRANSITION.validate(C, transition, {key: item for key, item in binding.items() if key != "record_digest"})
    validate_package(value, binding)
    tasks, controls = value["tasks"], value["controls"]
    require(isinstance(tasks, dict) and set(tasks) == set(A.TASKS) and isinstance(controls, dict) and set(controls) == CONTROLS, "acceptance-proof-set-incomplete")
    operations = set()
    for name, pair in tasks.items():
        phases = {"operation"} if name == "credential-unready" else {"preflight", "operation"}
        require(isinstance(pair, dict) and set(pair) == phases, "acceptance-task-phases-incomplete", name)
        for phase, task in pair.items():
            require(isinstance(task, dict) and task.get("name") == name and task.get("phase") == phase, "acceptance-task-attribution-mismatch", name)
            controller = T.IMAGE_REPAIR.completed_bootstrap_controller(task.get("packet"), task.get("completion"), value["controller_sha256"])
            require(task.get("controller_sha256") == controller, "acceptance-task-attribution-mismatch", name)
            A.validate_task(task, binding, expected_binding=value["restored_binding"] if name == "restore-read" else None,
                qualification_profile=A.task_profile(name, value.get("qualification_profile")))
            if name != "restore-read" and task["packet"]["binding"]["source_revision"] != binding["source_revision"]:
                require(transition is not None and task["packet"]["binding"] == transition["plan"]["previous_binding"] and C.TRANSITION.historical(task["packet"], task["completion"]), "acceptance-source-transition-required", name)
            operation_id = task["packet"]["reservation"]["operation_id"]
            require(operation_id not in operations, "acceptance-task-reused-across-proofs", name)
            operations.add(operation_id)
            if phase == "operation" and name != "credential-unready":
                before = pair["preflight"]["packet"]
                admission = task["admission"]["preflight"]
                require(admission["reservation"] == before["reservation"] and admission["receipt"] == before["receipt"], "acceptance-original-preflight-mismatch", name)
    for name, proof in controls.items(): validate_control(name, proof, binding)
    runtime = value["runtime"]
    validate_runtime(runtime, binding)
    snapshot = controls["snapshot"]["facts"]
    deployed, cleaned = controls["restore-deployment"]["facts"], controls["restore-cleanup"]["facts"]
    require(snapshot["source_resource_id"] == runtime["source_resource_id"] and deployed["restored_resource_id"] != runtime["source_resource_id"]
            and deployed["database_identifier"] == D.RESTORE.names(binding)[2]
            and all(cleaned[key] == deployed[key] for key in ("database_identifier", "stack_arn", "resources_sha256")), "acceptance-isolated-restore-mismatch")
    require(snapshot["snapshot_arn"] == "arn:aws:rds:" + C.ALIGN.REGION + ":" + C.ALIGN.ACCOUNT + ":snapshot:kanbien-core-platform-" + binding["proof_label"], "acceptance-source-snapshot-mismatch")
    child = value["restored_binding"]
    require(child["dependency_incarnation_sha256"] == A.digest({"resource_id": deployed["restored_resource_id"], "database": runtime["database_name"], "schema": "entity_smoke"})
            and tasks["restore-read"]["operation"]["packet"]["receipt"]["task"]["definition"] == deployed["reader_definition"], "acceptance-restored-reader-mismatch")
    timestamp = T.RUNNER.EVIDENCE.timestamp
    final = tasks["final-read"]["operation"]
    A.fresh_final(final, cleaned["observed_at"], runtime["observed_at"])
    require(runtime["task"] == controls["credential-replacement"]["facts"]["successor_task"]
            and timestamp(runtime["started_at"]) >= timestamp(runtime["created_at"])
            and timestamp(runtime["observed_at"]) >= timestamp(final["packet"]["receipt"]["collected_at"]), "acceptance-current-server-mismatch")
    CONTROL.validate_connections(A, value)
    return value


def candidate_material(packet):
    proof_bytes = T.RUNNER.CONTROL.canonical(packet) + b"\n"
    require(len(proof_bytes) <= MAX_PACKET_BYTES, "acceptance-collected-proof-too-large")
    proof_path = EVIDENCE_ROOT / "proof-receipts" / ("entity-smoke-" + A.digest(packet)[7:] + ".json")
    proofs = {"entity-smoke-complete-proof": {"path": str(proof_path.relative_to(EVIDENCE_ROOT)), "sha256": S.sha256_bytes(proof_bytes)}}
    components = {}
    if "scheduling_qualification" in packet:
        components = SCHEDULING.material(packet["scheduling_qualification"])
        proofs.update({name: {"path": relative, "sha256": S.sha256_bytes(payload)} for name, (relative, payload) in components.items()})
    contracts = {"configuration_contract": {"path": str((C.CONTRACT.parent / "declaration-contract.yml").relative_to(C.ROOT)), "sha256": packet["binding"]["configuration_contract_sha256"]},
                 "permission_contract": {"path": str(C.DEPLOY.SOURCE.relative_to(C.ROOT)), "sha256": packet["binding"]["permission_contract_sha256"]}}
    document = S.candidate_document(target=TARGET, scope=SCOPE,
        source_revision=packet["binding"]["source_revision"], image_digest=packet["binding"]["image_digest"],
        **contracts, proofs=proofs, accepted_at=packet["runtime"]["observed_at"],
        expected_predecessor=packet["delivery"]["expected_predecessor"] if packet.get("schema") in {SUCCESSOR_SCHEMA, REQUALIFIED_SCHEMA} else None)
    # Retain the original YAML order: a resumed copy must reproduce exact bytes.
    candidate = {key: document[key] for key in ("schema", "target", "scope", "status", "evidence_class", "release", "proof", "proof_set")}
    target = EVIDENCE_ROOT / S.CANDIDATE_DIRECTORY / (candidate["release"]["id"] + ".yml")
    return {"proof": (proof_path, proof_bytes), "candidate": (target, S.rendered(candidate)), "document": candidate,
            "components": [(EVIDENCE_ROOT / relative, payload) for relative, payload in components.values()]}


def retained_source_evidence(args, custody=None):
    cache = collection_cache(args, custody)
    custody = C.ALIGN.read_receipt(args.receipt.absolute()) if custody is None else custody
    observation = observation_path(cache, args)
    C.RESOURCE.CONTROL.no_symlinks(observation)
    if not observation.exists(): return None
    packet = read_packet(observation)
    binding = packet["binding"]
    require(binding["source_revision"] == custody["source_revision"] and binding["image_digest"] == custody["image_digest"]
            and packet["package"]["receipt_reference"] == custody["receipt_reference"] and binding["proof_label"] == args.proof_label
            and binding["record_digest"] == args.expected_digest, "acceptance-source-evidence-binding-mismatch")
    try: C.retained_controller({"binding": binding, "plan": {"controller_sha256": packet["controller_sha256"]}}, C.source_digest())
    except C.InfrastructureFailure: raise CollectionFailure("acceptance-source-evidence-binding-mismatch") from None
    material = candidate_material(packet)
    files = {str(path.relative_to(C.ROOT)): {"sha256": S.sha256_bytes(payload), "size_bytes": len(payload)}
             for path, payload in (material["proof"], material["candidate"], *material["components"])}
    return {"source_revision": custody["source_revision"], "image_digest": custody["image_digest"],
            "files": files}


def retain(packet, cache, *, root=None):
    root = EVIDENCE_ROOT if root is None else root
    validate_packet(packet)
    require(root == EVIDENCE_ROOT, "acceptance-evidence-root-invalid")
    C.RESOURCE.CONTROL.no_symlinks(root)
    material = candidate_material(packet)
    artifact = A.immutable_json(material["proof"][0], packet)
    for path, payload in material["components"]:
        C.RESOURCE.CONTROL.no_symlinks(path)
        S.immutable_write(path, payload)
    candidate = material["document"]
    S.candidate_identity(candidate, root)
    target, payload = material["candidate"]
    C.RESOURCE.CONTROL.no_symlinks(target)
    S.immutable_write(target, payload)
    marker = {"schema": "deploy/entity-smoke-acceptance-collection/v1", "binding": packet["binding"], "controller_sha256": packet["controller_sha256"],
              "candidate_record": str(target.relative_to(C.ROOT)), "candidate_sha256": C.digest_file(target), "proof_sha256": artifact["sha256"], "scope_acceptance": False, "current_readiness": False}
    marker_name = "acceptance-collection.scheduling-a2-v1.json" if "scheduling_qualification" in packet else "acceptance-collection.json"
    A.immutable_json(cache / marker_name, marker)
    return marker


def collect(args, provider):
    cache = collection_cache(args)
    observation = observation_path(cache, args)
    C.RESOURCE.CONTROL.no_symlinks(observation)
    if observation.exists():
        packet = read_packet(observation)
        validate_scheduling(packet, required=getattr(args, "qualification_profile", None) is not None)
        custody = C.ALIGN.read_receipt(args.receipt.absolute())
        C.ALIGN.source_preflight(custody, retained_source_evidence=retained_source_evidence(args, custody))
        require(packet["controller_sha256"] == C.source_digest()
                and packet["binding"]["source_revision"] == custody["source_revision"] and packet["binding"]["image_digest"] == custody["image_digest"]
                and packet["binding"]["proof_label"] == args.proof_label and packet["binding"]["record_digest"] == args.expected_digest,
                "acceptance-original-collection-binding-mismatch")
        # Original captured observation only: no fresh provider claims or jobs.
        return retain(packet, cache), "retained"
    packet, selected_cache = gather(args, provider)
    validate_packet(packet)
    require(selected_cache == cache, "acceptance-proof-cache-mismatch")
    A.fresh_final(packet["tasks"]["final-read"]["operation"], final_required_after(packet), C.now())
    require(len(T.RUNNER.CONTROL.canonical(packet)) + 1 <= MAX_PACKET_BYTES, "acceptance-collected-proof-too-large")
    # Reserve the immutable observation before any durable copy. A lost response
    # resumes these same bytes, never restamps old tasks or creates another proof.
    A.immutable_json(observation, packet)
    return retain(packet, cache), "collected"


def parse(arguments=None):
    parser = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
    parser.error = lambda _message: (_ for _ in ()).throw(CollectionFailure("acceptance-arguments-invalid"))
    parser.add_argument("--inputs", type=Path)
    parser.add_argument("--require-qualification-profile", choices=(SCHEDULING.PROFILE,))
    parser.add_argument("--receipt", type=Path)
    parser.add_argument("--proof-label")
    parser.add_argument("--expected-digest")
    parser.add_argument("--expected-predecessor")
    parser.add_argument("--write-candidate", action="store_true")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--validate-arguments", action="store_true")
    args = parser.parse_args(arguments)
    require(args.require_qualification_profile is None or args.inputs is not None, "acceptance-input-qualification-profile-required")
    args.qualification_profile = None
    args.scheduling_receipt = None
    args.scheduling_packages = None
    if args.inputs is None:
        require(args.receipt is not None and isinstance(args.proof_label, str) and isinstance(args.expected_digest, str)
                and re.fullmatch(r"entity-smoke-[a-f0-9]{24}", args.proof_label) and re.fullmatch(r"[a-f0-9]{64}", args.expected_digest), "acceptance-arguments-invalid")
    else: require(all(value is None for value in (args.receipt, args.proof_label, args.expected_digest, args.expected_predecessor)), "acceptance-arguments-invalid")
    require(args.expected_predecessor is None or re.fullmatch(r"none|release-[a-f0-9]{24}", args.expected_predecessor),
            "acceptance-arguments-invalid")
    if args.expected_predecessor == "none": args.expected_predecessor = None
    require(args.write_candidate, "acceptance-candidate-write-approval-required")
    return args


def resolve_inputs(args):
    if args.inputs is None: return args
    owner = module("entity_smoke_acceptance_manifest", C.ROOT / "scripts/04.deploy/lifecycle/60-run/validate-acceptance-route/script.py")
    route = owner.document(C.CONTRACT.parent / "acceptance-route-contract.yml")
    input_document = owner.document(args.inputs)
    require(args.require_qualification_profile is None or input_document.get("qualification_profile") == args.require_qualification_profile,
            "acceptance-input-qualification-profile-required")
    try: values = owner.input_values(args.inputs, route, root=C.ROOT)
    except ValueError as failure:
        code = str(failure)
        raise CollectionFailure(code if re.fullmatch(r"acceptance-inputs-[a-z0-9-]+", code) else "acceptance-inputs-not-confirmed") from None
    profile = input_document.get("qualification_profile")
    additional = {"scheduling_receipt", "scheduling_packages"} if profile is not None else set()
    require(profile in {None, SCHEDULING.PROFILE} and set(values) == {"candidate_receipt", "proof_label", "expected_digest", "expected_predecessor"} | additional, "acceptance-inputs-set-invalid")
    resolved = parse(["--receipt", values["candidate_receipt"], "--proof-label", values["proof_label"], "--expected-digest", values["expected_digest"],
                  "--expected-predecessor", values["expected_predecessor"], "--write-candidate"])
    resolved.qualification_profile = profile
    if profile is not None:
        require(resolved.expected_predecessor is not None, "acceptance-scheduling-successor-required")
        resolved.scheduling_receipt, resolved.scheduling_packages = Path(values["scheduling_receipt"]), values["scheduling_packages"]
    return resolved


def failure_details(failure, context=None):
    context = dict(context or {})
    known = (CollectionFailure, CONTROL.ControlFailure, A.EvidenceFailure, A.T.STEPS.StepFailure, A.C.GATE.ContractFailure,
             A.T.RUNNER.CONTROL.TaskFailure, A.C.RESOURCE.CONTROL.TaskFailure, C.RESOURCE.CONTROL.TaskFailure,
             A.T.RUNNER.EVIDENCE.EvidenceFailure, A.T.RUNNER.PREFLIGHT.PreflightFailure, A.T.RUNNER.UNREADY.UnreadyFailure,
             A.C.RESOURCE.ResourceFailure, A.C.RESOURCE.EVIDENCE.EvidenceFailure, A.T.BINDING.BindingFailure, A.C.InfrastructureFailure,
             C.RESOURCE.EVIDENCE.EvidenceFailure, T.RUNNER.UNREADY.UnreadyFailure, T.ACCEPTANCE.AcceptanceFailure, S.SuccessionFailure) + D.known()
    condition = str(failure) if isinstance(failure, S.SuccessionFailure) and re.fullmatch(r"release-succession-[a-z0-9-]{1,100}", str(failure)) else failure.code if isinstance(failure, known) and not isinstance(failure, S.SuccessionFailure) else "acceptance-boundary-not-confirmed"
    if isinstance(failure, (CollectionFailure, CONTROL.ControlFailure, A.EvidenceFailure)) and failure.item is not None: context["item"] = failure.item
    if isinstance(failure, CONTROL.ControlFailure) and failure.field is not None: context["field"] = failure.field
    if isinstance(failure, (T.BINDING.BindingFailure, A.T.BINDING.BindingFailure)):
        context.update(field=failure.field, item=failure.item, affected_workload=failure.workload)
    recovery_item = T.RECOVERY.failure_item(failure)
    if recovery_item is not None: context["item"] = recovery_item
    diagnostics = {}
    if isinstance(failure, T.ACCEPTANCE.AcceptanceFailure):
        context.update(failure.context)
        diagnostics.update(failure.diagnostics)
    for owner in (T.RUNNER.EVIDENCE, C.RESOURCE.EVIDENCE, D.R.EVIDENCE, A.T.RUNNER.EVIDENCE, A.C.RESOURCE.EVIDENCE):
        if isinstance(failure, owner.EvidenceFailure):
            diagnostics = owner.failure_report(failure); break
    reference = failure.evidence_reference if isinstance(failure, (C.InfrastructureFailure, A.C.InfrastructureFailure, T.ACCEPTANCE.AcceptanceFailure)) else None
    return {"condition": condition, "context": context, **diagnostics, **({"evidence_reference": reference} if reference is not None else {})}


def main():
    provider, context = Provider(), {"stage": "acceptance-collection"}
    try:
        args = parse()
        if args.validate_arguments:
            print(json.dumps({"schema": "deploy/command-arguments-report/v1", "verdict": "valid", "findings": [], "proof_contract": PROOF_CONTRACT})); return 0
        args = resolve_inputs(args)
        context["proof_label_sha256"] = hashlib.sha256(args.proof_label.encode()).hexdigest()
        retained, verdict = collect(args, provider)
        print(json.dumps({"schema": "deploy/entity-smoke-acceptance-report/v1", "verdict": verdict, "code": PROOF_CONTRACT["result_code"] if verdict == "collected" else "ENTITY_SMOKE_COMPLETE_PROOF_RETAINED", "candidate_record": retained["candidate_record"], "scope_acceptance": False, "current_readiness": False})); return 0
    except Exception as failure:
        print(json.dumps({"schema": "deploy/entity-smoke-acceptance-report/v1", "target": TARGET, "scope": SCOPE, "verdict": "blocked",
                          **failure_details(failure, context), "effect": "no-provider-mutation-no-scope-promotion"}, sort_keys=True)); return 1


if __name__ == "__main__": raise SystemExit(main())
