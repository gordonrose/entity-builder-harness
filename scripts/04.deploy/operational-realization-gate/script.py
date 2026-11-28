#!/usr/bin/env python3
"""Compile a provider-neutral Operational Realization Contract into safe results."""

# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.script.operational-realization-gate
#   version: 8
#   status: active
#   created_on: "2026-09-27"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.realization
#   disciplines:
#   - architecture
#   - security
#   - sre
#   kind: script
#   purpose: Fail closed on incomplete provider-neutral realization contracts and normalized evidence.
#   portability:
#     class: reusable
#     targets:
#     - entity-builder
#   effects:
#   - read-only
#   used_by:
#   - id: deploy.workflow.operational-realization-gate
#     path: .agentic/04.deploy/workflows/operational-realization-gate.md
#   - id: deploy.test.entity-smoke.template
#     path: scripts/04.deploy/lifecycle/20-build/entity-smoke-composition/template-test.py

from __future__ import annotations

import argparse
import hashlib
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from typing import Any, Iterable

import yaml


RESULT_SCHEMA = "operational-realization-gate-result/v1"
CONTRACT_SCHEMA = "operational-realization-contract/v1"
SERVICE_CONTRACT_SCHEMA = "operational-realization-contract/v2"
FACTS_SCHEMA = "operational-realization-normalized-facts/v1"
CHANGE_SCHEMA = "operational-realization-normalized-change-summary/v1"
GATE_ORDER = (
    "source",
    "artifact",
    "semantic-integration",
    "live-read",
    "change-set",
    "execution-preflight",
    "controlled-execution",
    "recovery",
)
PROOF_RANK = {
    "declared": 1,
    "locally-proven": 2,
    "live-read-proven": 3,
    "live-execution-proven": 4,
}
COMPONENTS = {
    "artifacts": ("artifact",),
    "identities": ("identity",),
    "configuration_inputs": ("configuration",),
    "connections": ("connection",),
    "state_stores": ("state-store",),
    "async_channels": ("async-channel",),
    "observability_profiles": ("observability-profile",),
    "recovery_plans": ("recovery-plan",),
    "execution_units": ("execution-unit",),
}
UNIT_REFERENCES = {
    "artifact": "artifacts",
    "identity": "identities",
    "configuration_inputs": "configuration_inputs",
    "connections": "connections",
    "state_stores": "state_stores",
    "observability_profile": "observability_profiles",
    "recovery_plan": "recovery_plans",
}
SENSITIVE_VALUE_KEYS = {"value", "content", "secret_value", "token_value", "password_value", "raw"}
UNSAFE_CONTRACT_KEYS = re.compile(r"^(secret|token|password|authorization|header|body|endpoint|connection[-_]string|credential)$", re.IGNORECASE)
# This boundary vocabulary is only a reject-list. It is not an SDK, resource
# model, import, or adapter dependency; provider adapters live outside this core.
PROVIDER_LEAKAGE = re.compile(
    r"\b(aws|azure|oracle|cloudformation|resource-manager|arm-template|"
    r"ec2|ecs|rds|sqs|eventbridge|cognito|iam|azure-resource|oci)\b",
    flags=re.IGNORECASE,
)
SAFE_ID = re.compile(r"^[a-z][a-z0-9-]{2,127}$")
UTC_TIMESTAMP = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$")
FACTS_FIELDS = {"schema", "contract_id", "gate_evidence", "component_evidence"}
RECOVERY_FACTS_FIELDS = FACTS_FIELDS | {"recovery_evidence"}
CHANGE_SUMMARY_FIELDS = {"schema", "contract_id", "check_id", "timestamp", "operation_counts", "input_sha256"}
CURRENT_EVIDENCE_MAX_AGE_SECONDS = 900
CURRENT_GATES = {"live-read", "change-set", "execution-preflight"}


class ContractFailure(Exception):
    """An expected safe validation failure with no provider data."""

    def __init__(self, code: str):
        self.code = code
        super().__init__(code)


def arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(add_help=False)
    parser.add_argument("--contract")
    parser.add_argument("--facts")
    parser.add_argument("--change-summary")
    parser.add_argument("--through", choices=GATE_ORDER)
    parser.add_argument("--validate-contract", action="store_true")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--help", action="store_true")
    parsed, unknown = parser.parse_known_args()
    if parsed.help:
        print("Usage: script.py --contract <provider-neutral-contract.yml> (--validate-contract | --facts <normalized-facts.yml> --through <gate> [--change-summary <normalized-change-summary.yml>]) [--json]")
        raise SystemExit(0)
    if unknown or not parsed.contract or (parsed.validate_contract == bool(parsed.through)):
        raise ContractFailure("arguments-invalid")
    if parsed.validate_contract and (parsed.facts or parsed.change_summary):
        raise ContractFailure("arguments-invalid")
    if parsed.through and not parsed.facts:
        raise ContractFailure("arguments-invalid")
    return parsed


def safe_mapping(value: Any, code: str) -> dict[str, Any]:
    if not isinstance(value, dict):
        raise ContractFailure(code)
    return value


def safe_list(value: Any, code: str, non_empty: bool = True) -> list[Any]:
    if not isinstance(value, list) or (non_empty and not value):
        raise ContractFailure(code)
    return value


def safe_string(value: Any, code: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ContractFailure(code)
    return value


def load_yaml(path_text: str, code: str) -> dict[str, Any]:
    try:
        path = Path(path_text)
        source = yaml.safe_load(path.read_text(encoding="utf-8"))
    except Exception as error:  # Do not disclose path, parser, or provider detail.
        raise ContractFailure(code) from error
    return safe_mapping(source, code)


def strings(value: Any) -> Iterable[str]:
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for key, item in value.items():
            yield str(key)
            yield from strings(item)
    elif isinstance(value, list):
        for item in value:
            yield from strings(item)


def reject_provider_leakage(value: Any) -> None:
    if any(PROVIDER_LEAKAGE.search(item) for item in strings(value)):
        raise ContractFailure("provider-specific-leakage")


def reject_unsafe_value_fields(value: Any) -> None:
    if isinstance(value, dict):
        for key, item in value.items():
            if str(key) in SENSITIVE_VALUE_KEYS or UNSAFE_CONTRACT_KEYS.fullmatch(str(key)):
                raise ContractFailure("unsafe-value-field-declared")
            reject_unsafe_value_fields(item)
    elif isinstance(value, list):
        for item in value:
            reject_unsafe_value_fields(item)


def require_exact_keys(value: dict[str, Any], expected: set[str], code: str) -> None:
    if set(value) != expected:
        raise ContractFailure(code)


def safe_identifier(value: Any, code: str) -> str:
    identifier = safe_string(value, code)
    if not SAFE_ID.fullmatch(identifier):
        raise ContractFailure(code)
    return identifier


def safe_timestamp(value: Any, code: str) -> str:
    timestamp = safe_string(value, code)
    if not UTC_TIMESTAMP.fullmatch(timestamp):
        raise ContractFailure(code)
    try:
        parsed = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
    except ValueError as error:
        raise ContractFailure(code) from error
    if parsed.tzinfo != timezone.utc:
        raise ContractFailure(code)
    return timestamp


def ids(contract: dict[str, Any]) -> tuple[dict[str, set[str]], dict[str, str]]:
    groups: dict[str, set[str]] = {}
    kinds: dict[str, str] = {}
    for field, (kind,) in COMPONENTS.items():
        optional = field == "async_channels" or contract.get("schema") == SERVICE_CONTRACT_SCHEMA and field in {"connections", "state_stores"}
        values = safe_list(contract.get(field), f"{field}-missing", non_empty=not optional)
        group: set[str] = set()
        for item in values:
            component = safe_mapping(item, f"{field}-entry-invalid")
            identifier = safe_string(component.get("id"), f"{field}-id-missing")
            if not SAFE_ID.fullmatch(identifier) or identifier in group or identifier in kinds:
                raise ContractFailure("component-id-invalid-or-duplicate")
            group.add(identifier)
            kinds[identifier] = kind
        groups[field] = group
    return groups, kinds


def validate_configuration_shapes(contract: dict[str, Any]) -> None:
    for item in safe_list(contract.get("configuration_inputs"), "configuration-inputs-missing"):
        config = safe_mapping(item, "configuration-input-invalid")
        if not isinstance(config.get("required_fields"), list) or not isinstance(config.get("optional_fields"), list):
            raise ContractFailure("configuration-shape-missing")
        if config.get("sensitivity") not in {"public", "internal", "secret-reference-only"}:
            raise ContractFailure("configuration-sensitivity-invalid")
        for key in config:
            if key in SENSITIVE_VALUE_KEYS:
                raise ContractFailure("configuration-contains-value")
        listed_ids(config["required_fields"], "configuration-required-fields-invalid") if config.get("required_fields") else None
        listed_ids(config["optional_fields"], "configuration-optional-fields-invalid") if config.get("optional_fields") else None


def validate_component_content(contract: dict[str, Any]) -> None:
    for item in safe_list(contract.get("artifacts"), "artifacts-missing"):
        artifact = safe_mapping(item, "artifact-invalid")
        has_reference = "immutable_reference" in artifact
        binding_mode = artifact.get("immutable_reference_mode")
        if has_reference:
            if binding_mode is not None:
                raise ContractFailure("artifact-immutable-reference-mode-invalid")
            immutable_reference = safe_string(artifact.get("immutable_reference"), "artifact-immutable-reference-missing")
            algorithm, _, digest = immutable_reference.partition(":")
            if (algorithm, len(digest)) not in {("sha256", 64), ("sha512", 128)} or not re.fullmatch(r"[0-9a-f]+", digest):
                raise ContractFailure("artifact-immutable-reference-invalid")
        elif binding_mode != "runtime-bound-sha256":
            raise ContractFailure("artifact-immutable-reference-mode-invalid")
        safe_string(artifact.get("entrypoint"), "artifact-entrypoint-missing")
        safe_list(artifact.get("assertions"), "artifact-assertions-missing")
    for item in safe_list(contract.get("identities"), "identities-missing"):
        identity = safe_mapping(item, "identity-invalid")
        listed_ids(identity.get("permissions"), "identity-permissions-missing")
    for item in safe_list(contract.get("state_stores"), "state-stores-missing", non_empty=contract.get("schema") != SERVICE_CONTRACT_SCHEMA):
        store = safe_mapping(item, "state-store-invalid")
        listed_ids(store.get("semantics"), "state-store-semantics-missing")
    for item in safe_list(contract.get("observability_profiles"), "observability-profiles-missing"):
        profile = safe_mapping(item, "observability-profile-invalid")
        listed_ids(profile.get("required_facts"), "observability-required-facts-missing")
    for item in safe_list(contract.get("recovery_plans"), "recovery-plans-missing"):
        recovery = safe_mapping(item, "recovery-plan-invalid")
        safe_string(recovery.get("entry_condition"), "recovery-entry-condition-missing")
        safe_string(recovery.get("cleanup"), "recovery-cleanup-missing")
        safe_string(recovery.get("rollback"), "recovery-rollback-missing")


def edge_set(contract: dict[str, Any], known: dict[str, str]) -> set[tuple[str, str]]:
    result: set[tuple[str, str]] = set()
    for item in safe_list(contract.get("edges"), "edges-missing"):
        edge = safe_mapping(item, "edge-invalid")
        source = safe_string(edge.get("from"), "edge-source-missing")
        destination = safe_string(edge.get("to"), "edge-destination-missing")
        safe_string(edge.get("purpose"), "edge-purpose-missing")
        if source not in known or destination not in known or source == destination:
            raise ContractFailure("edge-references-undeclared-node")
        if (source, destination) in result:
            raise ContractFailure("edge-duplicate")
        result.add((source, destination))
    return result


def listed_ids(value: Any, code: str, non_empty: bool = True) -> list[str]:
    entries = safe_list(value, code, non_empty=non_empty)
    if not all(isinstance(entry, str) and entry for entry in entries):
        raise ContractFailure(code)
    return entries


def validate_execution_graph(contract: dict[str, Any], groups: dict[str, set[str]], known: dict[str, str]) -> None:
    service_contract = contract.get("schema") == SERVICE_CONTRACT_SCHEMA
    edges = edge_set(contract, known)
    connections: dict[str, dict[str, Any]] = {}
    channels: dict[str, dict[str, Any]] = {}
    for item in safe_list(contract.get("connections"), "connections-missing", non_empty=not service_contract):
        connection = safe_mapping(item, "connection-invalid")
        connection_id = safe_identifier(connection.get("id"), "connection-id-invalid")
        source = safe_identifier(connection.get("source"), "connection-source-missing")
        destination = safe_identifier(connection.get("destination"), "connection-destination-missing")
        if source not in known or destination not in known:
            raise ContractFailure("connection-references-undeclared-node")
        if known[source] != "execution-unit":
            raise ContractFailure("connection-source-type-invalid")
        permitted_destinations = {"state-store", "async-channel", "execution-unit"} if service_contract else {"state-store", "async-channel"}
        if known[destination] not in permitted_destinations:
            raise ContractFailure("connection-destination-type-invalid")
        if (connection_id, destination) not in edges:
            raise ContractFailure("connection-destination-edge-missing")
        if connection.get("transport_security") not in {"verified", "not-applicable"}:
            raise ContractFailure("connection-security-invalid")
        connections[connection_id] = connection
    for item in safe_list(contract.get("async_channels"), "async-channels-missing", non_empty=False):
        channel = safe_mapping(item, "async-channel-invalid")
        channel_id = safe_identifier(channel.get("id"), "async-channel-id-invalid")
        producer = safe_identifier(channel.get("producer"), "async-producer-invalid")
        consumers = listed_ids(channel.get("consumers"), "async-consumers-invalid")
        if producer not in known or known[producer] != "execution-unit":
            raise ContractFailure("async-producer-invalid")
        if any(consumer not in known or known[consumer] != "execution-unit" for consumer in consumers):
            raise ContractFailure("async-consumers-invalid")
        if (producer, channel_id) not in edges or any((channel_id, consumer) not in edges for consumer in consumers):
            raise ContractFailure("async-channel-edge-missing")
        if channel.get("delivery") not in {"at-least-once", "at-most-once", "exactly-once-by-contract"}:
            raise ContractFailure("async-delivery-invalid")
        idempotency_boundary = safe_identifier(channel.get("idempotency_boundary"), "async-durability-boundary-missing")
        if channel.get("acknowledgement") != "after-durable-completion" or idempotency_boundary not in known or known[idempotency_boundary] != "state-store":
            raise ContractFailure("async-durability-boundary-missing")
        channels[channel_id] = channel
    unit_connections: dict[str, set[str]] = {}
    unit_channels: dict[str, set[str]] = {}
    for item in safe_list(contract.get("execution_units"), "execution-units-missing"):
        unit = safe_mapping(item, "execution-unit-invalid")
        unit_id = safe_identifier(unit.get("id"), "execution-unit-id-missing")
        for field, group_name in UNIT_REFERENCES.items():
            raw = unit.get(field)
            optional = service_contract and field in {"connections", "state_stores"}
            references = listed_ids(raw, f"execution-unit-{field}-missing", non_empty=not optional) if field.endswith("s") else [safe_string(raw, f"execution-unit-{field}-missing")]
            for reference in references:
                if reference not in groups[group_name]:
                    raise ContractFailure("execution-unit-references-undeclared-component")
                if (unit_id, reference) not in edges:
                    raise ContractFailure("undeclared-dependency-edge")
        unit_connections[unit_id] = set(listed_ids(unit.get("connections"), "execution-unit-connections-missing", non_empty=not service_contract))
        for connection_id in unit_connections[unit_id]:
            if connections[connection_id]["source"] != unit_id:
                raise ContractFailure("execution-unit-connection-source-mismatch")
        if service_contract:
            # A call to another unit is not direct storage authority. Only an
            # owned connection to a store can support that store declaration.
            stores = set(unit["state_stores"])
            connected_stores = {connections[name]["destination"] for name in unit_connections[unit_id]
                                if known[connections[name]["destination"]] == "state-store"}
            if connected_stores - stores:
                raise ContractFailure("execution-unit-store-connection-unbound")
            if stores - connected_stores:
                raise ContractFailure("execution-unit-store-connection-missing")
            if any(source == unit_id and known[destination] == "state-store" and destination not in stores for source, destination in edges):
                raise ContractFailure("execution-unit-store-edge-unbound")
        # A unit that only prepares, migrates, verifies, or restores state may
        # correctly use no asynchronous channel. Channel participants remain
        # required to bind the channel below; an empty declaration is not an
        # implicit binding.
        unit_channels[unit_id] = set(listed_ids(unit.get("async_channels"), "execution-unit-async-channels-missing", non_empty=False))
        for channel_id in unit_channels[unit_id]:
            if channel_id not in channels:
                raise ContractFailure("execution-unit-references-undeclared-component")
            channel = channels[channel_id]
            is_producer = channel["producer"] == unit_id
            is_consumer = unit_id in channel["consumers"]
            if not is_producer and not is_consumer:
                raise ContractFailure("execution-unit-async-channel-unbound")
            if is_producer and (unit_id, channel_id) not in edges:
                raise ContractFailure("async-channel-edge-missing")
            if is_consumer and (channel_id, unit_id) not in edges:
                raise ContractFailure("async-channel-edge-missing")
    if any(connection_id not in unit_connections[connection["source"]] for connection_id, connection in connections.items()):
        raise ContractFailure("connection-source-unit-binding-missing")
    for channel_id, channel in channels.items():
        if channel_id not in unit_channels[channel["producer"]] or any(channel_id not in unit_channels[consumer] for consumer in channel["consumers"]):
            raise ContractFailure("async-channel-unit-binding-missing")


def validate_lifecycle(contract: dict[str, Any]) -> None:
    lifecycle = safe_mapping(contract.get("lifecycle"), "lifecycle-missing")
    states = set(listed_ids(lifecycle.get("states"), "lifecycle-states-missing"))
    terminals = set(listed_ids(lifecycle.get("terminal_states"), "lifecycle-terminal-states-missing"))
    if not {"prepared", "running", "succeeded", "failed", "stopped"}.issubset(states) or not {"succeeded", "failed", "stopped"}.issubset(terminals):
        raise ContractFailure("lifecycle-required-states-missing")
    if not terminals.issubset(states):
        raise ContractFailure("lifecycle-terminal-state-invalid")
    for item in safe_list(lifecycle.get("transitions"), "lifecycle-transitions-missing"):
        transition = safe_mapping(item, "lifecycle-transition-invalid")
        source = safe_string(transition.get("from"), "lifecycle-transition-source-missing")
        destination = safe_string(transition.get("to"), "lifecycle-transition-destination-missing")
        if source not in states or destination not in states or source in terminals:
            raise ContractFailure("unsafe-lifecycle-transition")
    retry = safe_mapping(lifecycle.get("retry"), "retry-policy-missing")
    if retry.get("mode") != "reviewed-recovery-only" or retry.get("requires_new_label") is not True:
        raise ContractFailure("unsafe-retry-policy")
    if not isinstance(retry.get("maximum_attempts"), int) or retry["maximum_attempts"] < 1:
        raise ContractFailure("retry-maximum-attempts-invalid")
    if set(listed_ids(retry.get("permitted_from"), "retry-permitted-from-missing")) - {"failed", "stopped"}:
        raise ContractFailure("unsafe-retry-policy")


def validate_assumptions(contract: dict[str, Any]) -> None:
    known_ids: set[str] = set()
    for item in safe_list(contract.get("assumptions"), "assumptions-missing"):
        assumption = safe_mapping(item, "assumption-invalid")
        identifier = safe_string(assumption.get("id"), "assumption-id-missing")
        if not SAFE_ID.fullmatch(identifier) or identifier in known_ids:
            raise ContractFailure("assumption-id-invalid-or-duplicate")
        known_ids.add(identifier)
        safe_string(assumption.get("statement"), "assumption-statement-missing")
        required = assumption.get("required_proof")
        actual = assumption.get("actual_proof")
        if required not in PROOF_RANK or actual not in PROOF_RANK:
            raise ContractFailure("assumption-proof-unknown")
        if PROOF_RANK[actual] < PROOF_RANK[required]:
            raise ContractFailure("assumption-proof-insufficient")


def validate_change_shape(contract: dict[str, Any]) -> None:
    shape = safe_mapping(contract.get("change_shape"), "change-shape-missing")
    if shape.get("reviewed_change_summary_required") is not True:
        raise ContractFailure("change-summary-not-required")
    allowed = set(listed_ids(shape.get("allowed_operation_classes"), "change-shape-allowed-missing"))
    forbidden = set(listed_ids(shape.get("forbidden_operation_classes"), "change-shape-forbidden-missing"))
    phased = {
        "temporary_session_cleanup": ({"explicit_temporary_discard_policy_required", "exact_session_binding_required",
            "durable_positive_ownership_required", "creation_admission_closed_required",
            "inflight_operations_reconciled_required", "explicit_execution_approval_required",
            "protected_resources_excluded", "owned_teardown_changes_only"},
            {"prepare-discard": {"update"}, "delete": {"delete"}}),
        "existing_resource_retirement": ({"exact_approved_inventory_required", "positive_ownership_required",
            "fresh_dependency_checks_required", "active_work_and_launch_sources_reconciled_required",
            "applicable_replacement_proof_required", "original_operations_reconciled_required",
            "explicit_execution_approval_required", "protected_resources_excluded", "owned_retirement_changes_only"},
            {"prepare-retirement": {"update"}, "delete": {"delete"}}),
    }
    opt_ins = {"immutable_definition_refresh", "disposable_restore_cleanup"} | set(phased)
    if len(opt_ins & set(shape)) > 1:
        raise ContractFailure("change-shape-invalid")
    selected = set(phased) & set(shape)
    if selected:
        # Declarations require provider-owned custody, exact reviewed changes
        # and execution authority; true flags are not evidence of those facts.
        name = next(iter(selected))
        cleanup = shape[name]
        requirements, phases = phased[name]
        operations = {"create", "update", "delete", "replace", "broaden-permission"}
        if (contract["schema"] != SERVICE_CONTRACT_SCHEMA or not isinstance(cleanup, dict)
                or set(cleanup) != requirements | {"phase"}
                or any(cleanup[key] is not True for key in requirements)
                or not isinstance(cleanup["phase"], str) or cleanup["phase"] not in phases
                or allowed != phases[cleanup["phase"]] or forbidden != operations - allowed):
            raise ContractFailure("change-shape-invalid")
    elif "immutable_definition_refresh" in shape:
        refresh = shape["immutable_definition_refresh"]
        common = {"owned_task_definitions_only", "unchanged_permissions_and_storage",
                  "qualified_image_required", "original_preparation_retained"}
        variants = (common | {"stopped_workload_required"},
                    common | {"accepted_predecessor_required", "compatible_rollback_required"})
        # Retained stopped-workload declarations retain their exact meaning.
        # Ordinary releases declare predecessor/recovery custody instead; the
        # provider controller must establish it, not merely set these flags.
        if (contract["schema"] != SERVICE_CONTRACT_SCHEMA
                or not isinstance(refresh, dict) or set(refresh) not in variants or any(value is not True for value in refresh.values())
                or allowed != {"update", "replace"} or forbidden != {"create", "delete", "broaden-permission"}):
            raise ContractFailure("change-shape-invalid")
    elif "disposable_restore_cleanup" in shape:
        # This is a declaration, not proof of ownership/readback or permission
        # to execute. The separately governed provider controller must establish
        # those facts before exposing its single-submission deletion capability.
        cleanup = shape["disposable_restore_cleanup"]
        requirements = {"original_readback_required", "positive_ownership_required",
                        "explicit_execution_approval_required", "preserve_source_and_shared_resources"}
        if (contract["schema"] != SERVICE_CONTRACT_SCHEMA or not isinstance(cleanup, dict)
                or set(cleanup) != requirements or any(cleanup[key] is not True for key in requirements)
                or allowed != {"delete"} or forbidden != {"create", "update", "replace", "broaden-permission"}):
            raise ContractFailure("change-shape-invalid")
    elif not allowed or allowed & forbidden or not {"delete", "replace", "broaden-permission"}.issubset(forbidden):
        raise ContractFailure("change-shape-invalid")


def validate_gates(contract: dict[str, Any]) -> None:
    gates = safe_list(contract.get("gates"), "gates-missing")
    if len(gates) != len(GATE_ORDER):
        raise ContractFailure("gate-sequence-invalid")
    for index, item in enumerate(gates):
        gate = safe_mapping(item, "gate-invalid")
        if gate.get("id") != GATE_ORDER[index] or not isinstance(gate.get("evidence"), list) or not gate["evidence"]:
            raise ContractFailure("gate-sequence-invalid")
        if gate.get("prerequisites") != list(GATE_ORDER[:index]):
            raise ContractFailure("gate-prerequisites-invalid")
        expects_mutation = index >= GATE_ORDER.index("controlled-execution")
        if gate.get("may_mutate_live_target") is not expects_mutation:
            raise ContractFailure("gate-mutation-boundary-invalid")


def validate_contract(contract: dict[str, Any]) -> str:
    reject_provider_leakage(contract)
    reject_unsafe_value_fields(contract)
    if not isinstance(contract.get("schema"), str) or contract["schema"] not in {CONTRACT_SCHEMA, SERVICE_CONTRACT_SCHEMA} or contract.get("provider_boundary") != "normalized-facts-only":
        raise ContractFailure("contract-schema-or-boundary-invalid")
    identifier = safe_string(contract.get("id"), "contract-id-missing")
    if not SAFE_ID.fullmatch(identifier) or not isinstance(contract.get("version"), int) or contract["version"] < 1:
        raise ContractFailure("contract-id-or-version-invalid")
    groups, known = ids(contract)
    validate_configuration_shapes(contract)
    validate_component_content(contract)
    validate_execution_graph(contract, groups, known)
    validate_lifecycle(contract)
    validate_change_shape(contract)
    validate_assumptions(contract)
    validate_gates(contract)
    return identifier


def runtime_bound_artifact_ids(contract: dict[str, Any]) -> set[str]:
    return {
        safe_identifier(item.get("id"), "artifact-id-missing")
        for item in safe_list(contract.get("artifacts"), "artifacts-missing")
        if safe_mapping(item, "artifact-invalid").get("immutable_reference_mode") == "runtime-bound-sha256"
    }


def evidence_bindings(contract: dict[str, Any], facts: dict[str, Any]) -> dict[str, dict[str, str]]:
    """Stable bindings for reusable proof; timestamps/verdicts are not inputs.

    A component depends on its declared outgoing graph closure. Changing a
    configuration or permission declaration invalidates its consumers while an
    unchanged artifact keeps its independently qualified proof.
    """
    def digest(value: Any) -> str:
        return "sha256:" + hashlib.sha256(json.dumps(value, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
    nodes = {item["id"]: item for group in COMPONENTS for item in contract[group]}
    edges = contract["edges"]
    artifacts = {item["component_id"]: item["immutable_reference"] for item in facts.get("artifact_bindings", [])}
    components = {}
    for identifier in nodes:
        reached, pending = set(), [identifier]
        while pending:
            selected = pending.pop()
            if selected in reached: continue
            reached.add(selected)
            pending.extend(edge["to"] for edge in edges if edge["from"] == selected)
        components[identifier] = digest({"components": {name: nodes[name] for name in sorted(reached)}, "edges": [edge for edge in edges if edge["from"] in reached], "artifact_bindings": {name: value for name, value in artifacts.items() if name in reached}})
    # Package qualification consumes the assembled artifacts, their declared
    # configuration, and workload composition. Target permission changes require
    # fresh source/operational checks, not repetition of unchanged package tests.
    package_inputs = {
        "contract_id": contract["id"],
        "contract_schema": contract["schema"],
        "artifacts": contract["artifacts"],
        "configuration_inputs": contract["configuration_inputs"],
        "workload_composition": [
            {key: unit[key] for key in ("id", "artifact", "configuration_inputs")}
            for unit in contract["execution_units"]
        ],
        "qualification_gate": contract["gates"][GATE_ORDER.index("artifact")],
        "artifact_bindings": artifacts,
    }
    gates = {gate: digest({"contract": contract, "artifact_bindings": {} if gate == "source" else artifacts}) for gate in GATE_ORDER}
    gates["artifact"] = digest(package_inputs)
    return {"components": components, "gates": gates}


def require_fresh(timestamp: str, code: str) -> None:
    observed = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
    age = (datetime.now(timezone.utc) - observed).total_seconds()
    if age < -60 or age > CURRENT_EVIDENCE_MAX_AGE_SECONDS:
        raise ContractFailure(code)


def validate_facts(facts: dict[str, Any], contract: dict[str, Any], contract_id: str, known: dict[str, str], through: str) -> None:
    reject_provider_leakage(facts)
    reject_unsafe_value_fields(facts)
    runtime_bound_artifacts = runtime_bound_artifact_ids(contract)
    expected_fields = RECOVERY_FACTS_FIELDS if through == "recovery" else FACTS_FIELDS
    if runtime_bound_artifacts:
        expected_fields = expected_fields | {"artifact_bindings"}
    require_exact_keys(facts, expected_fields, "normalized-facts-fields-invalid")
    if facts.get("schema") != FACTS_SCHEMA or facts.get("contract_id") != contract_id:
        raise ContractFailure("normalized-facts-schema-or-contract-invalid")
    evidence = safe_list(facts.get("gate_evidence"), "normalized-facts-evidence-missing")
    required = GATE_ORDER[:GATE_ORDER.index(through) + 1]
    if len(evidence) != len(required):
        raise ContractFailure("normalized-facts-evidence-sequence-invalid")
    previous_current_timestamp = None
    for index, item in enumerate(evidence):
        entry = safe_mapping(item, "normalized-facts-entry-invalid")
        require_exact_keys(entry, {"gate", "check_id", "timestamp", "verdict", "input_sha256"}, "normalized-facts-entry-fields-invalid")
        gate = safe_string(entry.get("gate"), "normalized-facts-gate-missing")
        safe_identifier(entry.get("check_id"), "normalized-facts-check-id-invalid")
        safe_timestamp(entry.get("timestamp"), "normalized-facts-timestamp-invalid")
        if gate != required[index] or entry.get("verdict") != "passed":
            raise ContractFailure("normalized-facts-evidence-sequence-invalid")
        if entry["check_id"] not in contract["gates"][index]["evidence"]:
            raise ContractFailure("normalized-facts-check-not-declared")
        if gate in CURRENT_GATES:
            # A current structural recheck may be newer than a reusable package
            # receipt. Only current-state observations have temporal ordering;
            # immutable proof reuse is governed by relevant input identity.
            if previous_current_timestamp is not None and entry["timestamp"] < previous_current_timestamp:
                raise ContractFailure("normalized-facts-evidence-time-order-invalid")
            previous_current_timestamp = entry["timestamp"]
            require_fresh(entry["timestamp"], "normalized-facts-current-evidence-stale")
    component_evidence = safe_list(facts.get("component_evidence"), "component-evidence-missing")
    observed: set[str] = set()
    for item in component_evidence:
        entry = safe_mapping(item, "component-evidence-entry-invalid")
        require_exact_keys(entry, {"component_id", "component_kind", "check_id", "timestamp", "verdict", "input_sha256"}, "component-evidence-entry-fields-invalid")
        component_id = safe_identifier(entry.get("component_id"), "component-evidence-id-invalid")
        if component_id in observed or component_id not in known or entry.get("component_kind") != known[component_id]:
            raise ContractFailure("component-evidence-binding-invalid")
        safe_identifier(entry.get("check_id"), "component-evidence-check-id-invalid")
        safe_timestamp(entry.get("timestamp"), "component-evidence-timestamp-invalid")
        if entry.get("verdict") != "passed":
            raise ContractFailure("component-evidence-verdict-invalid")
        if known[component_id] != "artifact" and GATE_ORDER.index(through) >= GATE_ORDER.index("live-read"):
            require_fresh(entry["timestamp"], "component-current-evidence-stale")
        observed.add(component_id)
    if observed != set(known):
        raise ContractFailure("component-evidence-incomplete")
    if runtime_bound_artifacts:
        bindings = safe_list(facts.get("artifact_bindings"), "artifact-bindings-missing")
        bound: set[str] = set()
        for item in bindings:
            binding = safe_mapping(item, "artifact-binding-invalid")
            require_exact_keys(binding, {"component_id", "immutable_reference", "check_id", "timestamp", "verdict"}, "artifact-binding-fields-invalid")
            component_id = safe_identifier(binding.get("component_id"), "artifact-binding-id-invalid")
            immutable_reference = safe_string(binding.get("immutable_reference"), "artifact-binding-reference-invalid")
            algorithm, _, digest = immutable_reference.partition(":")
            if component_id not in runtime_bound_artifacts or component_id in bound or algorithm != "sha256" or len(digest) != 64 or not re.fullmatch(r"[0-9a-f]+", digest):
                raise ContractFailure("artifact-binding-invalid")
            safe_identifier(binding.get("check_id"), "artifact-binding-check-id-invalid")
            safe_timestamp(binding.get("timestamp"), "artifact-binding-timestamp-invalid")
            if binding.get("verdict") != "passed":
                raise ContractFailure("artifact-binding-verdict-invalid")
            bound.add(component_id)
        if bound != runtime_bound_artifacts:
            raise ContractFailure("artifact-binding-incomplete")
    bindings = evidence_bindings(contract, facts)
    for entry in evidence:
        if entry["input_sha256"] != bindings["gates"][entry["gate"]]:
            raise ContractFailure("gate-evidence-input-mismatch")
    for entry in component_evidence:
        if entry["input_sha256"] != bindings["components"][entry["component_id"]]:
            raise ContractFailure("component-evidence-input-mismatch")
    if through == "recovery":
        recovery = safe_mapping(facts.get("recovery_evidence"), "recovery-evidence-missing")
        require_exact_keys(recovery, {"predecessor_attempt_label", "recovery_attempt_label", "predecessor_terminal_state", "check_id", "timestamp", "verdict"}, "recovery-evidence-fields-invalid")
        predecessor = safe_identifier(recovery.get("predecessor_attempt_label"), "recovery-predecessor-label-invalid")
        recovery_label = safe_identifier(recovery.get("recovery_attempt_label"), "recovery-attempt-label-invalid")
        if predecessor == recovery_label:
            raise ContractFailure("recovery-label-not-new")
        if recovery.get("predecessor_terminal_state") not in {"failed", "stopped"}:
            raise ContractFailure("recovery-predecessor-not-terminal")
        safe_identifier(recovery.get("check_id"), "recovery-evidence-check-id-invalid")
        safe_timestamp(recovery.get("timestamp"), "recovery-evidence-timestamp-invalid")
        if recovery.get("verdict") != "passed":
            raise ContractFailure("recovery-evidence-verdict-invalid")


def validate_change_summary(summary: dict[str, Any], contract: dict[str, Any], contract_id: str, facts: dict[str, Any] | None = None) -> None:
    reject_provider_leakage(summary)
    reject_unsafe_value_fields(summary)
    require_exact_keys(summary, CHANGE_SUMMARY_FIELDS, "normalized-change-summary-fields-invalid")
    if summary.get("schema") != CHANGE_SCHEMA or summary.get("contract_id") != contract_id:
        raise ContractFailure("normalized-change-summary-schema-or-contract-invalid")
    safe_identifier(summary.get("check_id"), "normalized-change-summary-check-id-invalid")
    safe_timestamp(summary.get("timestamp"), "normalized-change-summary-timestamp-invalid")
    require_fresh(summary["timestamp"], "normalized-change-summary-stale")
    change_gate = contract["gates"][GATE_ORDER.index("change-set")]
    if summary["check_id"] not in change_gate["evidence"]:
        raise ContractFailure("normalized-change-summary-check-not-declared")
    if summary["input_sha256"] != evidence_bindings(contract, facts or {})["gates"]["change-set"]:
        raise ContractFailure("normalized-change-summary-input-mismatch")
    counts = safe_mapping(summary.get("operation_counts"), "normalized-change-summary-counts-missing")
    shape = safe_mapping(contract["change_shape"], "change-shape-missing")
    allowed = set(shape["allowed_operation_classes"])
    forbidden = set(shape["forbidden_operation_classes"])
    if set(counts) != allowed | forbidden or not all(isinstance(value, int) and not isinstance(value, bool) and value >= 0 for value in counts.values()):
        raise ContractFailure("normalized-change-summary-counts-invalid")
    if any(operation not in allowed | forbidden for operation, count in counts.items() if count):
        raise ContractFailure("normalized-change-summary-operation-undeclared")
    if any(counts.get(operation, 0) for operation in forbidden):
        raise ContractFailure("normalized-change-summary-forbidden-operation")


def emit(contract_id: str, verdict: str, codes: list[str], scope: str) -> None:
    print(json.dumps({"schema": RESULT_SCHEMA, "contract_id": contract_id, "scope": scope, "verdict": verdict, "findings": [{"code": code} for code in codes]}, sort_keys=True))


def main() -> int:
    contract_id = "unavailable"
    scope = "unavailable"
    try:
        args = arguments()
        contract = load_yaml(args.contract, "contract-unreadable")
        contract_id = validate_contract(contract)
        if args.validate_contract:
            emit(contract_id, "passed", [], "contract")
            return 0
        through = args.through
        scope = through
        groups, known = ids(contract)
        del groups
        facts = load_yaml(args.facts, "normalized-facts-unreadable")
        validate_facts(facts, contract, contract_id, known, through)
        if GATE_ORDER.index(through) >= GATE_ORDER.index("change-set") and not args.change_summary:
            raise ContractFailure("normalized-change-summary-required-for-gate")
        if args.change_summary:
            validate_change_summary(load_yaml(args.change_summary, "normalized-change-summary-unreadable"), contract, contract_id, facts)
        emit(contract_id, "passed", [], scope)
        return 0
    except ContractFailure as error:
        emit(contract_id, "failed", [error.code], scope)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
