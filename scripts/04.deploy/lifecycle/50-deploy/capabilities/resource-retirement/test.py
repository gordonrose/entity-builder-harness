#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.resource-retirement
#   version: 1
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.resource-retirement
#   disciplines: [security, sre]
#   kind: script
#   purpose: Prove exact retirement inventory observation and absence of deletion capability through the real command.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [read-only, writes-files]
#   used_by:
#   - id: deploy.test.resource-retirement-runner
#     path: scripts/04.deploy/lifecycle/50-deploy/capabilities/resource-retirement/test.sh
from copy import deepcopy
import contextlib
import importlib.util
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch


SPEC = importlib.util.spec_from_file_location("tested_retirement_command", Path(__file__).with_name("script.py"))
COMMAND = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(COMMAND)
OWNER = COMMAND.OWNER


class InventoryTests(unittest.TestCase):
    def setUp(self):
        self.arn = "arn:aws:cloudformation:eu-west-1:337159794548:stack/example/01234567-1234"
        self.template = {"Resources": {"Service": {"Type": "AWS::ECS::Service"}},
            "Outputs": {"ServiceName": {"Value": "private-canary", "Export": {"Name": "example-export"}}}}
        self.resources = [{"LogicalResourceId": "Service", "ResourceType": "AWS::ECS::Service",
            "PhysicalResourceId": "example-service"}]
        self.stack = {"StackId": self.arn, "CreationTime": "2026-11-26T12:00:00Z", "StackStatus": "CREATE_COMPLETE",
            "Parameters": [{"ParameterKey": "Opaque", "ParameterValue": "private-canary"}],
            "Tags": [{"Key": "Owner", "Value": "example"}],
            "Outputs": [{"OutputKey": "ServiceName", "ExportName": "example-export", "OutputValue": "private-canary"}]}
        self.document = {"schema": "deploy/resource-retirement-inventory/v1", "account": "337159794548",
            "region": "eu-west-1", "protected_resources": ["shared-network"],
            "stacks": [{"stack_id": self.arn, "creation_time": self.stack["CreationTime"],
                "template_sha256": OWNER.digest(self.template),
                "parameters_sha256": OWNER.digest({"Opaque": "private-canary"}),
                "tags_sha256": OWNER.digest({"Owner": "example"}),
                "resources": [{"logical_id": "Service", "type": "AWS::ECS::Service", "physical_id": "example-service"}]}]}
        self.calls = []
        self.account, self.importers = "337159794548", ["dependent-stack"]

    def read(self, service, operation, **arguments):
        self.calls.append((service, operation, arguments))
        self.assertIn((service, operation), OWNER.READS)
        if service == "sts":
            return {"Account": self.account}
        self.assertEqual(arguments.get("StackName", self.arn), self.arn)
        return {"describe-stacks": {"Stacks": [deepcopy(self.stack)]},
            "get-template": {"TemplateBody": deepcopy(self.template)},
            "list-stack-resources": {"StackResourceSummaries": deepcopy(self.resources)},
            "list-imports": {"Imports": deepcopy(self.importers)}}[operation]

    def test_matching_snapshot_keeps_consumers_and_deletion_unqualified(self):
        result = OWNER.observe(self.document, self.read)
        self.assertEqual(result["status"], "snapshot-matched")
        self.assertEqual(result["stacks"], [{"stack_id": self.arn, "resource_count": 1, "importer_count": 1}])
        self.assertFalse(result["deletion_admitted"])
        self.assertEqual(result["native_resource_presence"], "not-checked")
        self.assertEqual(result["consumer_and_quiescence_review"], "required")
        self.assertNotIn("private-canary", json.dumps(result))
        self.assertEqual(self.calls[-1], ("cloudformation", "list-imports", {"ExportName": "example-export"}))

    def test_identity_drift_and_missing_native_data_are_not_removal(self):
        cases = (("account", "other", "account-mismatch"),
            ("StackId", self.arn + "-new", "stack-incarnation-changed"),
            ("CreationTime", "2026-11-27T12:00:00Z", "stack-incarnation-changed"),
            ("StackStatus", "DELETE_IN_PROGRESS", "stack-not-stable"),
            ("Parameters", [], "parameters-changed"), ("Tags", [], "tags-changed"),
            ("Outputs", [], "exports-unconfirmed"))
        for field, value, reason in cases:
            with self.subTest(field=field):
                original = self.account if field == "account" else deepcopy(self.stack[field])
                if field == "account": self.account = value
                else: self.stack[field] = value
                with self.assertRaises(OWNER.RetirementFailure) as failure:
                    OWNER.observe(self.document, self.read)
                self.assertEqual(failure.exception.code, "resource-retirement-" + reason)
                if field == "account": self.account = original
                else: self.stack[field] = original
        self.template["Resources"]["Other"] = {"Type": "AWS::S3::Bucket"}
        with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-template-changed$"):
            OWNER.observe(self.document, self.read)
        self.template["Resources"].pop("Other")
        self.resources[0]["PhysicalResourceId"] = "replacement"
        with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-resource-inventory-changed$"):
            OWNER.observe(self.document, self.read)

    def test_invalid_inventory_and_protected_overlap_stop_before_read(self):
        for change, reason in ((lambda d: d.update(account="private-canary"), "inventory-invalid"),
                (lambda d: d["stacks"].append(deepcopy(d["stacks"][0])), "stack-identity-invalid"),
                (lambda d: d["protected_resources"].append("example-service"), "protected-resource-selected")):
            document = deepcopy(self.document)
            change(document)
            with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-" + reason + "$"):
                OWNER.observe(document, self.read)
        self.assertEqual(self.calls, [])

    def test_actual_cli_boundary_is_closed_read_only_and_rejects_partial_results(self):
        read = OWNER.reader(profile="fixture", region="eu-west-1", environment={})
        with patch.object(OWNER.CLI, "invoke_json", return_value={}) as invoke:
            self.assertEqual(read("cloudformation", "describe-stacks", StackName=self.arn), {})
            command = invoke.call_args.args[0]
            self.assertEqual(command[1:3], ["cloudformation", "describe-stacks"])
            self.assertEqual(json.loads(command[command.index("--cli-input-json") + 1]), {"StackName": self.arn})
            self.assertNotIn("--no-paginate", command)
            self.assertEqual(invoke.call_args.kwargs["environment"]["AWS_MAX_ATTEMPTS"], "1")
            for service, operation, arguments in (("cloudformation", "delete-stack", {"StackName": self.arn}),
                    ("cloudformation", "describe-stacks", {"StackName": self.arn, "endpoint_url": "private-canary"}),
                    ("cloudformation", "get-template", {"StackName": self.arn, "TemplateStage": "Processed"})):
                with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-read-operation-prohibited$"):
                    read(service, operation, **arguments)
            invoke.assert_called_once()
        for response in ({"NextToken": "private-canary"}, {"Marker": "private-canary"}, {"IsTruncated": True}):
            with patch.object(OWNER.CLI, "invoke_json", return_value=response) as invoke:
                with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-observation-incomplete$"):
                    read("cloudformation", "describe-stacks", StackName=self.arn)
                invoke.assert_called_once()
        with patch.object(OWNER.CLI, "invoke_json", side_effect=OWNER.CLI.CliFailure("aws-access-denied", "service")):
            with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-observation-aws-access-denied$"):
                read("cloudformation", "describe-stacks", StackName=self.arn)

    def test_real_command_reports_safe_failures_and_no_deletion_route(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "inventory.json"
            for document, status in ((self.document, "snapshot-matched"), ({"private-canary": True}, "blocked")):
                path.write_text(json.dumps(document))
                output = io.StringIO()
                with patch.object(OWNER, "reader", return_value=self.read), contextlib.redirect_stdout(output):
                    code = COMMAND.main(["observe", "--input", str(path), "--profile", "fixture"])
                result = json.loads(output.getvalue())
                self.assertEqual(result["status"], status)
                self.assertEqual(code, 0 if status == "snapshot-matched" else 1)
                self.assertFalse(result["deletion_admitted"])
                self.assertNotIn("private-canary", output.getvalue())
            path.write_text('{"schema":"private-canary","schema":"other"}')
            with patch.object(OWNER, "reader") as read, contextlib.redirect_stdout(io.StringIO()) as output:
                self.assertEqual(COMMAND.main(["observe", "--input", str(path), "--profile", "fixture"]), 1)
            read.assert_not_called()
            self.assertEqual(json.loads(output.getvalue())["reason"], "resource-retirement-inventory-invalid")
            path.write_text(json.dumps(self.document))
            original_time = self.stack.pop("CreationTime")
            for native_time in (None, 123, "private-canary", "2026-11-27T12:00:00"):
                if native_time is not None:
                    self.stack["CreationTime"] = native_time
                self.calls.clear()
                with patch.object(OWNER, "reader", return_value=self.read), \
                        contextlib.redirect_stdout(io.StringIO()) as output:
                    self.assertEqual(COMMAND.main(["observe", "--input", str(path), "--profile", "fixture"]), 1)
                self.assertEqual(json.loads(output.getvalue())["reason"], "resource-retirement-stack-incarnation-unconfirmed")
                self.assertNotIn("private-canary", output.getvalue())
                self.assertEqual([call[:2] for call in self.calls],
                    [("sts", "get-caller-identity"), ("cloudformation", "describe-stacks")])
            self.stack["CreationTime"] = original_time
            with patch.object(OWNER, "reader", side_effect=RuntimeError("private-canary")) as read, \
                    contextlib.redirect_stdout(io.StringIO()) as output:
                self.assertEqual(COMMAND.main(["observe", "--input", str(path), "--profile", "fixture"]), 1)
            read.assert_called_once()
            self.assertEqual(json.loads(output.getvalue())["reason"], "resource-retirement-observation-unconfirmed")
            self.assertNotIn("private-canary", output.getvalue())
            with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit) as rejected:
                COMMAND.main(["delete", "--input", str(path), "--profile", "fixture"])
            self.assertEqual(rejected.exception.code, 2)


if __name__ == "__main__":
    unittest.main()
