#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.library.entity-smoke.task-completion
#   version: 1
#   status: draft
#   created_on: "2026-11-09"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.entity-smoke
#   disciplines: [security, sre]
#   kind: script
#   purpose: Bind immutable collected task steps to actual retained seventh-gate completion without restamping historical facts or authorizing replay.
#   portability: {class: internal, targets: [kanbien-core-platform]}
#   effects: [read-only, writes-files]
#   used_by:
#   - id: deploy.command.entity-smoke.task-plan.implementation
#     path: scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/entity-smoke/task-execution/implementation/task-route.py


import importlib.util
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location("task_completion_shared_evidence",
    Path(__file__).resolve().parents[9] / "scripts/04.deploy/operational-realization-gate/evidence.py")
EVIDENCE = importlib.util.module_from_spec(_SPEC)
_SPEC.loader.exec_module(EVIDENCE)


def path(step): return step.with_name(step.stem + ".completion.json")


def read(route, context, args, step):
    C, require = route.C, route.STEPS.require
    target = path(step)
    route.RUNNER.CONTROL.no_symlinks(target)
    require(target.is_file(), "task-step-completion-required")
    value = C.read_json(target)
    require(isinstance(value, dict) and set(value) == {"schema", "step_sha256", "plan_sha256", "realization_evidence", "realization_evidence_sha256"}
            and value["schema"] == "deploy/entity-smoke-task-completion/v1" and value["step_sha256"] == C.digest_file(step), "task-step-completion-binding-mismatch")
    packet = C.read_json(step)
    require(value["plan_sha256"] == packet["plan_sha256"], "task-step-completion-plan-mismatch")
    reference = value["realization_evidence"]
    prefix = str((context["cache"] / "task-realization").relative_to(C.ROOT)) + "/controlled-execution-"
    require(isinstance(reference, str) and reference.startswith(prefix) and route.re.fullmatch(r"[a-f0-9]{32}\.json", reference[len(prefix):]), "task-step-completion-gate-path-invalid")
    evidence = C.ROOT / reference
    route.RUNNER.CONTROL.no_symlinks(evidence)
    require(C.digest_file(evidence) == value["realization_evidence_sha256"], "task-step-completion-gate-changed")
    retained = C.read_json(evidence)
    declaration = route.GRAPH.contract(args.workload, C.GATE, negative=route.CREDENTIAL.negative(args))
    declaration = route.GRAPH.retained(C, declaration, gate=retained)
    # Delivery preparation already checked current source; submission rechecks it.
    # Initial-release recovery has a smaller context and retains its original
    # source-read contract, including pinned historical controller repairs.
    current = context.get("artifact") if "delivery" in packet else C.source_digest()
    require(isinstance(current, str) and route.re.fullmatch(r"sha256:[a-f0-9]{64}", current), "task-step-completion-artifacts-mismatch")
    controller = controller_for(route, packet, value, current)
    expected = {row["id"]: controller if row["id"] == route.GRAPH.CONTROLLER_SOURCE else context["binding"]["image_digest"] for row in declaration["artifacts"]}
    validate_gate(route, declaration, retained, value["plan_sha256"], expected)
    return value


def controller_for(route, packet, completion, current):
    if "delivery" in packet:
        return route.C.retained_controller(packet, current)
    return route.IMAGE_REPAIR.completed_bootstrap_controller(packet, completion, current)


def validate_gate(route, declaration, retained, plan_sha256, expected, *, through="controlled-execution"):
    return EVIDENCE.validate_retained(declaration, retained, plan_sha256, expected, through=through,
        timestamp_reason="task-step-completion-timestamp-invalid",
        compiler=route.C.GATE, require=lambda condition, reason:
            route.STEPS.require(condition, reason.replace("retained-", "task-step-completion-", 1)))


def retain(route, context, args, step, evidence):
    C = route.C
    value = {"schema": "deploy/entity-smoke-task-completion/v1", "step_sha256": C.digest_file(step),
             "plan_sha256": C.read_json(step)["plan_sha256"], "realization_evidence": str(evidence.relative_to(C.ROOT)), "realization_evidence_sha256": C.digest_file(evidence)}
    route.STEPS.require(C.read_json(evidence).get("plan_sha256") == value["plan_sha256"], "task-step-completion-original-plan-required")
    C.RESOURCE.write_exclusive(path(step), value)
    return read(route, context, args, step)
