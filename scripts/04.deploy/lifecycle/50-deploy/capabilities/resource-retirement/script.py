#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.command.resource-retirement
#   version: 1
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.resource-retirement
#   disciplines: [security, sre]
#   kind: script
#   purpose: Observe exact legacy stack inventory without exposing any retirement mutation.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [read-only, network]
#   used_by:
#   - id: deploy.plan.disposable-test-environments
#     path: docs/04.deploy/plans/disposable-test-environments.md
"""First retirement phase only. A matching snapshot is not deletion authority."""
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
    parser = argparse.ArgumentParser(description="Compare saved stack identity; never delete resources.")
    parser.add_argument("operation", choices=("observe",))
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--profile", required=True)
    args = parser.parse_args(argv)
    fallback = "resource-retirement-input-unconfirmed"
    try:
        with args.input.open("rb") as stream:
            raw = stream.read(131073)
        OWNER.require(len(raw) <= 131072, "inventory-too-large")
        document = json.loads(raw, object_pairs_hook=pairs)
        OWNER.inventory(document)
        fallback = "resource-retirement-observation-unconfirmed"
        read = OWNER.reader(profile=args.profile, region=document["region"], environment=dict(os.environ))
        result = OWNER.observe(document, read)
    except OWNER.RetirementFailure as failure:
        result = {"schema": "deploy/resource-retirement-observation/v1", "status": "blocked",
            "reason": failure.code, "deletion_admitted": False}
    except Exception:
        result = {"schema": "deploy/resource-retirement-observation/v1", "status": "blocked",
            "reason": fallback, "deletion_admitted": False}
    print(json.dumps(result, sort_keys=True))
    return 0 if result["status"] == "snapshot-matched" else 1


if __name__ == "__main__":
    raise SystemExit(main())
