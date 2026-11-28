#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.library.resource-retirement.aws
#   version: 2
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.resource-retirement
#   disciplines: [security, sre]
#   kind: script
#   purpose: Observe exact retirement inventory and checked historical replacement proof without admitting deletion.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [read-only, network, writes-files]
#   used_by:
#   - id: deploy.command.resource-retirement
#     path: scripts/04.deploy/lifecycle/50-deploy/capabilities/resource-retirement/script.py
"""Read-only inventory/rehearsal observations; consumers and deletion remain gated."""
from datetime import datetime, timezone
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import time


ROOT = Path(__file__).resolve().parents[6]


def module(name, relative):
    spec = importlib.util.spec_from_file_location(name, ROOT / relative)
    loaded = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(loaded)
    return loaded


CLI = module("retirement_cli", "scripts/04.deploy/shared/provider-adapters/aws/cli.py")
CF = module("retirement_templates", "scripts/04.deploy/shared/provider-adapters/aws/cloudformation-template.py")
CHANGES = module("retirement_parameters", "scripts/04.deploy/shared/provider-adapters/aws/change_sets.py")
RECORDS = module("retirement_serialization", "scripts/04.deploy/shared/provider-adapters/aws/resource_reservation.py")
SESSIONS = module("retirement_session_records", "scripts/04.deploy/shared/provider-adapters/aws/session_records.py")
READS = {
    ("sts", "get-caller-identity"): set(),
    ("cloudformation", "describe-stacks"): {"StackName"},
    ("cloudformation", "get-template"): {"StackName", "TemplateStage"},
    ("cloudformation", "list-stack-resources"): {"StackName"},
    ("cloudformation", "list-imports"): {"ExportName"},
}


class RetirementFailure(Exception):
    def __init__(self, reason):
        self.code = "resource-retirement-" + reason
        super().__init__(self.code)


def require(value, reason):
    if not value:
        raise RetirementFailure(reason)


def digest(value):
    return hashlib.sha256(RECORDS.canonical(value)).hexdigest()


def timestamp(value, reason="inventory-invalid"):
    try:
        require(isinstance(value, str), reason)
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        require(parsed.tzinfo is not None, reason)
        return parsed.astimezone(timezone.utc)
    except (ValueError, OverflowError):
        raise RetirementFailure(reason) from None


def resource_map(rows, *, native=False):
    require(isinstance(rows, list) and len(rows) <= 500, "resource-inventory-invalid")
    result = {}
    keys = ("LogicalResourceId", "ResourceType", "PhysicalResourceId") if native else ("logical_id", "type", "physical_id")
    for row in rows:
        require(isinstance(row, dict) and (native or set(row) == set(keys))
            and all(isinstance(row.get(key), str) and row[key] for key in keys), "resource-inventory-invalid")
        logical, kind, physical = (row[key] for key in keys)
        require(logical not in result and re.fullmatch(r"[A-Za-z][A-Za-z0-9]*", logical)
            and re.fullmatch(r"AWS::[A-Za-z0-9]+::[A-Za-z0-9]+", kind), "resource-inventory-invalid")
        result[logical] = {"type": kind, "physical_id": physical}
    return result


def tags(rows):
    require(isinstance(rows, list) and all(isinstance(row, dict) and set(row) == {"Key", "Value"}
        and all(isinstance(value, str) for value in row.values()) for row in rows), "tags-unconfirmed")
    result = {row["Key"]: row["Value"] for row in rows}
    require(len(result) == len(rows), "tags-unconfirmed")
    return result


def inventory(document):
    require(isinstance(document, dict) and set(document) ==
        {"schema", "account", "region", "stacks", "protected_resources"}
        and document["schema"] == "deploy/resource-retirement-inventory/v1", "inventory-invalid")
    account, region = document["account"], document["region"]
    require(isinstance(account, str) and re.fullmatch(r"[0-9]{12}", account)
        and isinstance(region, str) and re.fullmatch(r"[a-z]{2}(?:-[a-z]+)+-[0-9]+", region), "inventory-invalid")
    protected = document["protected_resources"]
    require(isinstance(protected, list) and all(isinstance(item, str) and item for item in protected)
        and len(set(protected)) == len(protected), "inventory-invalid")
    rows = document["stacks"]
    require(isinstance(rows, list) and 1 <= len(rows) <= 32, "inventory-invalid")
    identities = set()
    for row in rows:
        require(isinstance(row, dict) and set(row) == {"stack_id", "creation_time", "template_sha256",
            "parameters_sha256", "tags_sha256", "resources"}, "inventory-invalid")
        arn = row["stack_id"]
        require(isinstance(arn, str) and re.fullmatch("arn:aws:cloudformation:" + re.escape(region) + ":" + account
            + r":stack/[A-Za-z][A-Za-z0-9-]{0,127}/[A-Za-z0-9-]+", arn)
            and arn not in identities, "stack-identity-invalid")
        identities.add(arn)
        timestamp(row["creation_time"])
        require(all(isinstance(row[key], str) and re.fullmatch(r"[a-f0-9]{64}", row[key])
            for key in ("template_sha256", "parameters_sha256", "tags_sha256")), "inventory-invalid")
        resources = resource_map(row["resources"])
        require(arn not in protected and not any(row["physical_id"] in protected for row in resources.values()),
            "protected-resource-selected")
    return document


def reader(*, profile, region, environment):
    require(isinstance(profile, str) and re.fullmatch(r"[A-Za-z0-9_-]+", profile), "profile-invalid")
    selected = {**environment, "AWS_MAX_ATTEMPTS": "1", "AWS_PAGER": "",
        "AWS_CLI_AUTO_PROMPT": "off", "AWS_IGNORE_CONFIGURED_ENDPOINT_URLS": "true"}
    def read(service, operation, **arguments):
        require((service, operation) in READS and set(arguments) == READS[service, operation]
            and all(isinstance(value, str) and value for value in arguments.values())
            and (operation != "get-template" or arguments["TemplateStage"] == "Original"), "read-operation-prohibited")
        try:
            response = CLI.invoke_json(["aws", service, operation, "--cli-input-json", json.dumps(arguments),
                "--profile", profile, "--region", region, "--output", "json", "--no-cli-pager",
                "--no-cli-auto-prompt", "--cli-connect-timeout", "10", "--cli-read-timeout", "20"],
                timeout=35, empty_body="reject", object_only=True, environment=selected)
        except CLI.CliFailure as failure:
            raise RetirementFailure("observation-" + failure.code) from None
        require(response.get("IsTruncated", False) is False and not any(response.get(key)
            for key in ("NextToken", "nextToken", "Marker", "NextMarker")), "observation-incomplete")
        return response
    return read


def observe(document, read):
    document = inventory(document)
    require(read("sts", "get-caller-identity").get("Account") == document["account"], "account-mismatch")
    snapshots = []
    for expected in document["stacks"]:
        arn = expected["stack_id"]
        stacks = read("cloudformation", "describe-stacks", StackName=arn).get("Stacks")
        require(isinstance(stacks, list) and len(stacks) == 1 and isinstance(stacks[0], dict), "stack-unconfirmed")
        stack = stacks[0]
        require(stack.get("StackId") == arn and timestamp(stack.get("CreationTime"), "stack-incarnation-unconfirmed") == timestamp(expected["creation_time"]),
            "stack-incarnation-changed")
        require(stack.get("StackStatus") in {"CREATE_COMPLETE", "UPDATE_COMPLETE", "UPDATE_ROLLBACK_COMPLETE"},
            "stack-not-stable")
        parameters = CHANGES.parameter_values(stack.get("Parameters", []))
        require(parameters is not None and digest(parameters) == expected["parameters_sha256"], "parameters-changed")
        require(digest(tags(stack.get("Tags", []))) == expected["tags_sha256"], "tags-changed")
        try:
            template = CF.template(read("cloudformation", "get-template", StackName=arn, TemplateStage="Original").get("TemplateBody"))
        except (ValueError, TypeError):
            raise RetirementFailure("template-unconfirmed") from None
        require(digest(template) == expected["template_sha256"], "template-changed")
        resources = resource_map(read("cloudformation", "list-stack-resources", StackName=arn).get("StackResourceSummaries"), native=True)
        require(resources == resource_map(expected["resources"]), "resource-inventory-changed")
        outputs = stack.get("Outputs", [])
        require(isinstance(outputs, list) and all(isinstance(row, dict) for row in outputs), "exports-unconfirmed")
        output_keys = [row.get("OutputKey") for row in outputs]
        source_outputs = template.get("Outputs", {})
        require(isinstance(source_outputs, dict) and all(isinstance(row, dict) for row in source_outputs.values()),
            "exports-unconfirmed")
        required_outputs = {name for name, row in source_outputs.items() if "Condition" not in row}
        require(all(isinstance(key, str) for key in output_keys) and len(set(output_keys)) == len(output_keys)
            and required_outputs <= set(output_keys), "exports-unconfirmed")
        for row in outputs:
            if "Export" in source_outputs.get(row["OutputKey"], {}):
                require(isinstance(row.get("ExportName"), str) and row["ExportName"], "exports-unconfirmed")
        exports = [row["ExportName"] for row in outputs if "ExportName" in row]
        require(all(isinstance(name, str) and name for name in exports) and len(set(exports)) == len(exports),
            "exports-unconfirmed")
        importers = set()
        for name in exports:
            rows = read("cloudformation", "list-imports", ExportName=name).get("Imports")
            require(isinstance(rows, list) and all(isinstance(row, str) and row for row in rows), "importers-unconfirmed")
            importers.update(rows)
        snapshots.append({"stack_id": arn, "resource_count": len(resources), "importer_count": len(importers)})
    return {"schema": "deploy/resource-retirement-observation/v1", "status": "snapshot-matched",
        "inventory_sha256": digest(document), "observed_at": datetime.now(timezone.utc).isoformat(),
        "stacks": snapshots, "deletion_admitted": False, "native_resource_presence": "not-checked",
        "consumer_and_quiescence_review": "required"}


def rehearsal_request(document):
    require(isinstance(document, dict) and set(document) ==
        {"schema", "account", "region", "target", "scope", "sessions"}
        and document["schema"] == "deploy/resource-retirement-rehearsal/v1", "rehearsal-input-invalid")
    require(isinstance(document["account"], str) and re.fullmatch(r"[0-9]{12}", document["account"])
        and isinstance(document["region"], str) and re.fullmatch(r"[a-z]{2}(?:-[a-z]+)+-[0-9]+", document["region"]),
        "rehearsal-input-invalid")
    references = document["sessions"]
    require(isinstance(references, list) and len(references) == 2, "rehearsal-input-invalid")
    for reference in references:
        require(isinstance(reference, dict) and set(reference) == {"binding", "version_id"}, "rehearsal-input-invalid")
        binding = SESSIONS.checked_binding(reference["binding"])
        SESSIONS.checked_record_version(reference["version_id"])
        require((binding["target"], binding["scope"]) == (document["target"], document["scope"]), "rehearsal-context-mismatch")
    first, second = (row["binding"] for row in references)
    require(first["session_id"][:19] != second["session_id"][:19]
        and first["starts_at"] < second["starts_at"]
        and first["source_inputs_sha256"] == second["source_inputs_sha256"], "rehearsal-recreation-unconfirmed")
    return document


def rehearsal_reader(document, *, profile, environment):
    """Native permanent-store proof once; each child read keeps bound authority."""
    preparation = module("retirement_rehearsal_preparation",
        "scripts/04.deploy/lifecycle/00-target-alignment/provider-adapters/aws/preparation-inputs.py")
    native = module("retirement_rehearsal_native",
        "scripts/04.deploy/lifecycle/60-run/capabilities/environment-sessions/aws.py")
    owner = module("retirement_rehearsal_owner", "scripts/04.deploy/shared/provider-adapters/aws/environment_sessions.py")
    require(isinstance(profile, str) and re.fullmatch(r"[A-Za-z0-9_-]+", profile), "profile-invalid")
    configuration = preparation.load(ROOT, document["target"], document["scope"])
    require((configuration["account"], configuration["region"]) == (document["account"], document["region"]),
        "rehearsal-context-mismatch")
    base = "infra/04.deploy/03.product/targets/" + document["target"]
    target = preparation.read_document(ROOT, base + "/00-target/target-profile.yml")
    control = preparation.session_control(ROOT, base, target, "s-" + document["sessions"][0]["binding"]["session_id"][:19])
    provider = owner.SESSION_CLI.SessionProvider(profile=profile, region=configuration["region"], environment=environment)
    try:
        operator = native.operator_arn(provider, configuration["account"])
        storage = native.storage_snapshot(root=ROOT, control=control, owner=owner, provider=provider,
            configuration=configuration, setup_operator=operator)
    except native.TaskAssemblyFailure as failure:
        supported = {"environment-session-task-control-" + reason for reason in
            ("actor-unconfirmed", "storage-stack-unconfirmed", "storage-source-changed",
                "storage-resources-unconfirmed", "storage-unprotected", "storage-policy-changed")}
        raise RetirementFailure("rehearsal-" + failure.code if failure.code in supported
            else "rehearsal-storage-unconfirmed") from None
    except owner.SESSION_CLI.SessionProviderFailure as failure:
        raise RetirementFailure("rehearsal-" + failure.code if failure.code in SESSIONS.CLI_FAILURE_CODES or failure.code == "aws-resource-missing"
            else "rehearsal-observation-unconfirmed") from None
    gate = module("retirement_rehearsal_realization", "scripts/04.deploy/operational-realization-gate/evidence.py").GATE
    deadline = time.monotonic() + gate.CURRENT_EVIDENCE_MAX_AGE_SECONDS
    def records(binding):
        def guard(action, selected):
            require(action in ("read", "read-child") and selected == binding and time.monotonic() <= deadline,
                "rehearsal-storage-unconfirmed")
        return SESSIONS.SessionRecords(bucket=storage["bucket"], key=control["record_key"],
            account=configuration["account"], region=configuration["region"], profile=profile,
            environment=environment, binding=binding, guard=guard, clock=lambda: int(time.time()))
    return records


def verify_rehearsal(document, records_for_binding):
    """Checked historical versions, not supplied success flags or current pointers."""
    document = rehearsal_request(document)
    roots, counts, completed = [], [], []
    for reference in document["sessions"]:
        records = records_for_binding(reference["binding"])
        observed = records.observe_existing(version_id=reference["version_id"])
        root = observed["document"]
        require(observed["version_id"] == reference["version_id"] and root["binding"] == reference["binding"]
            and (root["account"], root["region"]) == (document["account"], document["region"]), "rehearsal-record-mismatch")
        require(root["state"] == "deleting" and root["functional_result"] == {"status": "succeeded"}, "rehearsal-functionality-unconfirmed")
        shapes = root["base"]["cleanup_shapes"]
        require(bool(shapes) and all(set(root[field]) == set(shapes) for field in
            ("incarnations", "creation_evidence", "creation_custody", "physical_resources")), "rehearsal-creation-incomplete")
        stamps = []
        for stack in shapes:
            outcomes = root["operation_outcomes"]
            require(outcomes.get("creation:" + stack + ":execute", {}).get("status") == "CREATE_COMPLETE"
                and outcomes.get("delete:" + stack + ":delete", {}).get("status") == "DELETE_COMPLETE", "rehearsal-operations-incomplete")
            stamp = outcomes["delete:" + stack + ":delete"]["observed_at"]
            SESSIONS.checked_time(stamp)
            stamps.append(datetime.fromisoformat(stamp).timestamp())
        require(min(stamps) >= root["binding"]["starts_at"], "rehearsal-time-unconfirmed")
        require(SESSIONS.SessionRecords._child_reference(root["cleanup_completion"], SESSIONS.CHILD_LIMIT),
            "rehearsal-removal-unconfirmed")
        cleanup = records.observe_cleanup_completion(version_id=reference["version_id"])
        require(isinstance(cleanup, dict) and cleanup.get("status") == "completed"
            and cleanup.get("reference") == root["cleanup_completion"], "rehearsal-removal-unconfirmed")
        roots.append(root)
        counts.append(len(shapes))
        completed.append(max(stamps))
    require(completed[0] <= roots[1]["binding"]["starts_at"], "rehearsal-overlap-unconfirmed")
    shapes = [sorted(({key: value for key, value in shape.items() if key != "bindings_sha256"}
        for shape in root["base"]["cleanup_shapes"].values()), key=RECORDS.canonical) for root in roots]
    require(shapes[0] == shapes[1] and all(roots[0]["base"][key] == roots[1]["base"][key] for key in
        ("choices", "publications", "packages", "task_selections_sha256", "task_selection_count")), "rehearsal-capability-changed")
    return {"schema": "deploy/resource-retirement-rehearsal-result/v1", "status": "verified",
        "rehearsal_sha256": digest(document), "target": document["target"], "scope": document["scope"],
        "created_removed_stack_counts": counts, "deletion_admitted": False}


def record_failure(failure):
    """Only selected read/validation reasons; never arbitrary dependency text."""
    code = failure.code
    supported = {"session-binding-invalid", "session-binding-mismatch", "session-context-invalid",
        "session-record-version-invalid", "session-record-invalid", "session-record-shape-invalid",
        "session-record-too-large", "session-record-unavailable", "session-record-unconfirmed",
        "session-protection-unconfirmed", "session-clock-invalid", "session-child-limit-invalid",
        "session-child-reference-invalid", "session-child-reference-mismatch", "session-child-unconfirmed",
        "session-completion-evidence-invalid", "session-completion-unready", "session-reservation-time-invalid",
        "session-execution-roles-invalid"}
    compound = code.split(":") if isinstance(code, str) else []
    if (isinstance(code, str) and (code in supported or len(compound) == 2 and compound[0] in
            {"session-record-unavailable", "session-child-unavailable"} and compound[1] in SESSIONS.CLI_FAILURE_CODES)):
        return "rehearsal-" + code
    return "rehearsal-record-unconfirmed"
