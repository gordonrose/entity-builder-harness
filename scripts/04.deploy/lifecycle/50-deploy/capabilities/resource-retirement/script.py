#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.command.resource-retirement
#   version: 2
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.resource-retirement
#   disciplines: [security, sre]
#   kind: script
#   purpose: Observe exact legacy inventory and immutable replacement proof without exposing retirement mutations.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [read-only, network, writes-files]
#   used_by:
#   - id: deploy.plan.disposable-test-environments
#     path: docs/04.deploy/plans/disposable-test-environments.md
"""Read-only retirement prerequisites; neither report grants deletion authority."""
import argparse
import importlib.util
import json
import os
from pathlib import Path
import sys

sys.dont_write_bytecode = True
SPEC = importlib.util.spec_from_file_location("retirement_aws", Path(__file__).with_name("aws.py"))
OWNER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(OWNER)


def pairs(rows):
    result = {}
    for key, value in rows:
        OWNER.require(key not in result, "inventory-invalid")
        result[key] = value
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description="Observe exact inventory or verify original rehearsal versions; never delete resources.")
    parser.add_argument("operation", choices=("observe", "verify-rehearsal"))
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--profile", required=True)
    args = parser.parse_args(argv)
    schema = "deploy/resource-retirement-observation/v1" if args.operation == "observe" else "deploy/resource-retirement-rehearsal-result/v1"
    fallback = "resource-retirement-input-unconfirmed"
    try:
        with args.input.open("rb") as stream:
            raw = stream.read(131073)
        OWNER.require(len(raw) <= 131072, "inventory-too-large")
        document = json.loads(raw, object_pairs_hook=pairs)
        if args.operation == "observe":
            OWNER.inventory(document)
            fallback = "resource-retirement-observation-unconfirmed"
            read = OWNER.reader(profile=args.profile, region=document["region"], environment=dict(os.environ))
            result = OWNER.observe(document, read)
        else:
            OWNER.rehearsal_request(document)
            fallback = "resource-retirement-rehearsal-observation-unconfirmed"
            records = OWNER.rehearsal_reader(document, profile=args.profile, environment=dict(os.environ))
            result = OWNER.verify_rehearsal(document, records)
    except OWNER.RetirementFailure as failure:
        result = {"schema": schema, "status": "blocked",
            "reason": failure.code, "deletion_admitted": False}
    except OWNER.SESSIONS.SessionRecordFailure as failure:
        result = {"schema": schema, "status": "blocked",
            "reason": "resource-retirement-" + OWNER.record_failure(failure), "deletion_admitted": False}
    except Exception:
        result = {"schema": schema, "status": "blocked",
            "reason": fallback, "deletion_admitted": False}
    print(json.dumps(result, sort_keys=True))
    return 0 if result["status"] in ("snapshot-matched", "verified") else 1


if __name__ == "__main__":
    raise SystemExit(main())
