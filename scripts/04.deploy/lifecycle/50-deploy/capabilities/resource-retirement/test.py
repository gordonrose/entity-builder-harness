#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.resource-retirement
#   version: 2
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.resource-retirement
#   disciplines: [security, sre]
#   kind: script
#   purpose: Prove exact inventory and original replacement observation through the real read-only retirement command.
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
from types import SimpleNamespace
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




class RehearsalTests(unittest.TestCase):
    def setUp(self):
        self.document = {"schema": "deploy/resource-retirement-rehearsal/v1", "account": "337159794548",
            "region": "eu-west-1", "target": "kanbien-core-platform", "scope": "entity-smoke", "sessions": []}
        self.roots, self.calls, self.complete = {}, [], True
        for index, session in enumerate(("a" * 32, "b" * 32)):
            start = 1000 + index * 3000
            binding = {"target": self.document["target"], "scope": self.document["scope"],
                "session_id": session, "source_inputs_sha256": "f" * 64, "starts_at": start, "expires_at": start + 7200}
            self.document["sessions"].append({"binding": binding, "version_id": "root-version-" + str(index)})
            stack = "stack-" + str(index)
            self.roots[session] = {"binding": binding, "account": self.document["account"], "region": self.document["region"],
                "state": "deleting", "functional_result": {"status": "succeeded"},
                "base": {"cleanup_shapes": {stack: {"resource_count": 1}}, "choices": {"fixture": "private-canary"},
                    "publications": {}, "packages": {}, "task_selections_sha256": "e" * 64, "task_selection_count": 1},
                "incarnations": {stack: "private-canary"}, "creation_evidence": {stack: {}},
                "creation_custody": {stack: {}}, "physical_resources": {stack: {}},
                "operation_outcomes": {"creation:" + stack + ":execute": {"status": "CREATE_COMPLETE"},
                    "delete:" + stack + ":delete": {"status": "DELETE_COMPLETE", "observed_at":
                        ("1970-01-01T00:50:00+00:00" if index == 0 else "1970-01-01T01:23:20+00:00")}},
                "cleanup_completion": {"sha256": "c" * 64, "version_id": "child-version", "bytes": 100}}

    def records(self, binding):
        reference = next(row for row in self.document["sessions"] if row["binding"]["session_id"] == binding["session_id"])
        root = self.roots[binding["session_id"]]
        def observe(*, version_id):
            self.assertEqual(version_id, reference["version_id"])
            self.calls.append(("root", version_id))
            return {"document": deepcopy(root), "version_id": version_id}
        def completion(*, version_id):
            self.assertEqual(version_id, reference["version_id"])
            self.calls.append(("completion", version_id))
            return {"status": "completed", "reference": deepcopy(root["cleanup_completion"])} if self.complete else None
        return SimpleNamespace(observe_existing=observe, observe_cleanup_completion=completion)

    def test_original_versions_successfully_recreate_without_granting_deletion(self):
        result = OWNER.verify_rehearsal(self.document, self.records)
        self.assertEqual(result["status"], "verified")
        self.assertEqual(result["created_removed_stack_counts"], [1, 1])
        self.assertFalse(result["deletion_admitted"])
        self.assertEqual(result["rehearsal_sha256"], OWNER.digest(self.document))
        self.assertEqual(self.calls, [(kind, "root-version-" + str(i)) for i in range(2) for kind in ("root", "completion")])
        self.assertNotIn("private-canary", json.dumps(result))

    def test_failed_empty_partial_changed_or_overlapping_runs_reject(self):
        first = self.roots["a" * 32]
        second = self.roots["b" * 32]
        cases = ((first, "functional_result", {"status": "failed"}, "rehearsal-functionality-unconfirmed"),
            (first, "state", "open", "rehearsal-functionality-unconfirmed"),
            (first, "incarnations", {}, "rehearsal-creation-incomplete"),
            (first, "creation_evidence", {}, "rehearsal-creation-incomplete"),
            (first, "creation_custody", {}, "rehearsal-creation-incomplete"),
            (first, "physical_resources", {}, "rehearsal-creation-incomplete"),
            (first, "operation_outcomes", {}, "rehearsal-operations-incomplete"),
            (second["base"], "packages", {"different": True}, "rehearsal-capability-changed"),
            (second["base"], "task_selection_count", 2, "rehearsal-capability-changed"))
        for target, field, value, reason in cases:
            previous = deepcopy(target[field]); target[field] = value
            with self.subTest(field=field), self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-" + reason + "$"):
                OWNER.verify_rehearsal(self.document, self.records)
            target[field] = previous
        previous = deepcopy(first["base"]["cleanup_shapes"]); first["base"]["cleanup_shapes"] = {}
        with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-rehearsal-creation-incomplete$"):
            OWNER.verify_rehearsal(self.document, self.records)
        first["base"]["cleanup_shapes"] = previous
        stamp = first["operation_outcomes"]["delete:stack-0:delete"]
        stamp["observed_at"] = "1970-01-01T02:00:00+00:00"
        with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-rehearsal-overlap-unconfirmed$"):
            OWNER.verify_rehearsal(self.document, self.records)
        stamp["observed_at"] = "1970-01-01T00:50:00+00:00"
        second["base"]["cleanup_shapes"]["stack-1"]["resource_count"] = 2
        with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-rehearsal-capability-changed$"):
            OWNER.verify_rehearsal(self.document, self.records)
        second["base"]["cleanup_shapes"]["stack-1"]["resource_count"] = 1
        self.complete = False
        with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-rehearsal-removal-unconfirmed$"):
            OWNER.verify_rehearsal(self.document, self.records)

    def test_bad_reference_selection_rejects_before_any_reader(self):
        for mutate in (lambda d: d["sessions"].pop(),
                lambda d: d["sessions"][1]["binding"].update(session_id="a" * 32),
                lambda d: d["sessions"][1]["binding"].update(source_inputs_sha256="0" * 64),
                lambda d: d["sessions"][1]["binding"].update(scope="other")):
            document = deepcopy(self.document); mutate(document)
            with self.assertRaises(OWNER.RetirementFailure): OWNER.verify_rehearsal(document, self.records)
            self.assertEqual(self.calls, [])
        for version in (None, True, "", "null", "private-canary\n", "v" * 1025,
                "file://private-canary", "http://example.invalid/private-canary"):
            document = deepcopy(self.document); document["sessions"][0]["version_id"] = version
            with self.assertRaises(OWNER.SESSIONS.SessionRecordFailure) as failure:
                OWNER.verify_rehearsal(document, self.records)
            self.assertEqual(failure.exception.code, "session-record-version-invalid")
            self.assertEqual(self.calls, [])

    def test_native_store_proof_precedes_bound_read_only_context(self):
        account, region = self.document["account"], self.document["region"]
        configuration = {"account": account, "region": region}
        control = {"record_key": "sessions/kanbien-core-platform/current.json"}
        preparation = SimpleNamespace(load=lambda *_: configuration, read_document=lambda *_: {}, session_control=lambda *_: control)
        snapshots, providers = [], []
        def provider(**arguments):
            providers.append(arguments)
            return object()
        def qualify(**arguments):
            snapshots.append(arguments)
            return {"bucket": "kanbien-session-records-" + account + "-" + region}
        class NativeFailure(Exception):
            def __init__(self, code): self.code = code
        class ProviderFailure(Exception):
            def __init__(self, code): self.code = code
        native = SimpleNamespace(operator_arn=lambda *_: "arn:aws:iam::" + account + ":role/setup",
            storage_snapshot=qualify, TaskAssemblyFailure=NativeFailure)
        owner = SimpleNamespace(SESSION_CLI=SimpleNamespace(SessionProvider=provider, SessionProviderFailure=ProviderFailure))
        modules = {"retirement_rehearsal_preparation": preparation, "retirement_rehearsal_native": native,
            "retirement_rehearsal_owner": owner,
            "retirement_rehearsal_realization": SimpleNamespace(GATE=SimpleNamespace(CURRENT_EVIDENCE_MAX_AGE_SECONDS=900))}
        with patch.object(OWNER, "module", side_effect=lambda name, _: modules[name]):
            factory = OWNER.rehearsal_reader(self.document, profile="fixture", environment={})
            self.assertEqual(len(snapshots), 1)
            self.assertEqual(providers[0]["profile"], "fixture")
            records = factory(self.document["sessions"][0]["binding"])
            self.assertEqual(records.key, control["record_key"])
            self.assertEqual(records.bucket, "kanbien-session-records-" + account + "-" + region)
            for action in ("read", "read-child"):
                self.assertIsNone(records._authorize(action))
            with self.assertRaises(OWNER.SESSIONS.SessionRecordFailure): records._authorize("initialize")
            with patch.object(OWNER.time, "monotonic", return_value=float("inf")):
                with self.assertRaises(OWNER.SESSIONS.SessionRecordFailure): records._authorize("read")
            with patch.object(native, "storage_snapshot", side_effect=NativeFailure("environment-session-task-control-storage-unprotected")):
                with self.assertRaisesRegex(OWNER.RetirementFailure, "rehearsal-environment-session-task-control-storage-unprotected$"):
                    OWNER.rehearsal_reader(self.document, profile="fixture", environment={})
            for cause, expected in (("aws-access-denied", "rehearsal-aws-access-denied"),
                    ("aws-resource-missing", "rehearsal-aws-resource-missing"),
                    ("private-canary", "rehearsal-observation-unconfirmed")):
                with patch.object(native, "operator_arn", side_effect=ProviderFailure(cause)):
                    with self.assertRaisesRegex(OWNER.RetirementFailure, "^resource-retirement-" + expected + "$"):
                        OWNER.rehearsal_reader(self.document, profile="fixture", environment={})
            configuration["account"] = "other"
            before = len(providers)
            with self.assertRaisesRegex(OWNER.RetirementFailure, "rehearsal-context-mismatch$"):
                OWNER.rehearsal_reader(self.document, profile="fixture", environment={})
            self.assertEqual(len(providers), before)

    def test_real_command_preserves_safe_record_failures_and_never_deletes(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "rehearsal.json"; path.write_text(json.dumps(self.document))
            with patch.object(OWNER, "rehearsal_reader", return_value=self.records), contextlib.redirect_stdout(io.StringIO()) as output:
                self.assertEqual(COMMAND.main(["verify-rehearsal", "--input", str(path), "--profile", "fixture"]), 0)
            self.assertFalse(json.loads(output.getvalue())["deletion_admitted"])
            self.assertNotIn("private-canary", output.getvalue())
            for reason, expected in (("session-record-version-invalid", "rehearsal-session-record-version-invalid"),
                    ("session-record-unavailable:aws-access-denied", "rehearsal-session-record-unavailable:aws-access-denied"),
                    ("session-child-reference-mismatch", "rehearsal-session-child-reference-mismatch"),
                    ("private-canary", "rehearsal-record-unconfirmed")):
                with patch.object(OWNER, "rehearsal_reader", side_effect=OWNER.SESSIONS.SessionRecordFailure(reason)), \
                        contextlib.redirect_stdout(io.StringIO()) as output:
                    self.assertEqual(COMMAND.main(["verify-rehearsal", "--input", str(path), "--profile", "fixture"]), 1)
                self.assertEqual(json.loads(output.getvalue())["reason"], "resource-retirement-" + expected)
                self.assertNotIn("private-canary", output.getvalue())


if __name__ == "__main__":
    unittest.main()
