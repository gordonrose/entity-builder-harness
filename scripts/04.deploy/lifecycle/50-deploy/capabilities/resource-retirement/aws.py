#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.library.resource-retirement.aws
#   version: 1
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.resource-retirement
#   disciplines: [security, sre]
#   kind: script
#   purpose: Compare exact saved CloudFormation identities with fresh read-only observations without admitting deletion.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [read-only, network]
#   used_by:
#   - id: deploy.command.resource-retirement
#     path: scripts/04.deploy/lifecycle/50-deploy/capabilities/resource-retirement/script.py
"""Identity observation only: native consumers, quiescence and deletion are later gates."""
from datetime import datetime, timezone
import hashlib
import importlib.util
import json
from pathlib import Path
import re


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
