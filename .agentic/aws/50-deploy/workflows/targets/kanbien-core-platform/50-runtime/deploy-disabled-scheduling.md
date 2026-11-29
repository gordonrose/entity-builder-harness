<!-- agentic-artifact:
schema: agentic-artifact/v3
id: aws.workflow.kanbien-core-platform.disabled-scheduling
version: 4
status: active
created_on: "2026-11-27"
updated_on: "2026-11-29"
layer: 04.deploy
domain: deployment.scheduling
disciplines: [security, sre]
kind: workflow
purpose: Sequence initial disabled scheduling resources, reserved read-only connection proof and bounded synthetic execution without weakening final acceptance.
portability: {class: internal, targets: []}
used_by:
- id: deploy.capability.scheduling-control
  path: scripts/04.deploy/lifecycle/50-deploy/capabilities/scheduling-control/script.py
-->
# Deploy disabled scheduling and prove its runtime

Use this workflow only under the [approved provider rule](../../../../../standards/operational-realization-applicability.md#disabled-scheduling-resources-and-bounded-runtime-proof).
The shared [controller](../../../../../../../scripts/04.deploy/lifecycle/50-deploy/capabilities/scheduling-control/script.py)
owns AWS effects. Its immutable records preserve the original operation after
timeouts; a command, plan hash or local JSON verdict cannot grant authority.

## Prepare source and current safety facts

Require the declared source, package and semantic checks at their exact input
identities. Authenticate both managed images through the protected publication
owner and retain their current source/configuration binding. Bind the existing
scope's additive migration, effective dispatch/worker permissions and empty
unrelated work inventory through the actual task receipt readers before creating
that scope's disabled functions. Shared network creation uses network
compatibility; it does not depend on application database
readiness. Each scope retains its own database readiness gate.

Pass the selected scope's `--dispatch-receipt` and `--worker-receipt` to
initial prepare/execute commands. For scope creation, the existing
`--database-selections` input also supplies its maintenance package selection.
That selection is retained in the existing immutable phase intent and inherited
by its control changes. Qualified package/source/database identity is required;
another scope's deployment or a cost record is not.

Inventory the whole current VPC, not only the selected subnets. Map compute
interfaces to actual workloads and current identities, including attached policy
versions. Preserve the existing worker/relay groups, four legacy roles and two
queues. Unknown consumers, indirect credentials, incompatible queue policies,
external network dependencies or an unowned existing endpoint block creation.
Do not send, receive or delete existing queue messages to test compatibility.

Task turnover is not a network-permission change. Re-read every current compute
interface and authenticate a lingering ECS interface against its actual running
or terminal task; a terminal-list entry must describe a stopped task. Unmapped
interfaces, alternate credentials and unknown queue-capable principals still
block. Compare roles, effective policy documents, groups, subnets, routes, ACLs
and queues, not transient task/interface identities. Re-read the original
baseline's roles, groups and subnets even when their tasks have disappeared;
new boundaries or changed saved access still block. Keep the full original
observation unchanged and retain current task identities in each new observation.

The shared network keeps its original source and immutable operation independently
of later qualified application-image revisions. A corrected controller may resume
the same operation only when its current rendered network template and parameters
exactly match the retained intent and current access comparison passes. Never
reset the intent or reservation. Per-scope package, database and runtime source
matching remains exact. Canonical evidence validates the original network's own
source, execution lineage and exact template separately from the application's.

After proof work changes the pending-work inventory, refresh only the existing
read-only `observe-scheduling-state` task. Its continuation identity must select
a finite, source-owned disabled control phase whose original operation has
completed. Before reserving the task, authenticate that original phase, the
current disabled controls, qualified maintenance source/image and unchanged
database identity. Retain the phase evidence with the task's existing plan and
prerequisites. An unknown original task must reconcile under its original
identity; another phase or label cannot bypass it. This continuation does not
rerun grants, permission probes or migrations, and does not substitute for
application acceptance. Reuse a still-fresh observation while its database
identity and relevant work inventory remain unchanged; a control-only toggle
does not itself require another database task.

Retain the initial observation fingerprints and a finite execution window.
The user explicitly moved detailed cost checks after the first bounded live
proof. Do not require `prepare-cost` before that proof or describe the US$10
target as an enforced pre-run cap. Keep invocation, concurrency, retry and
duration limits. After proof, use the existing cost collector and actual original
operation records; include all work and report any target miss. The measured
US$25 monthly gate still applies before leaving either scheduler enabled.

Ordinary database tasks, snapshots and restores use native reservation and
reconciliation, never scheduler financial approval. Native creation/deletion
and retained technical observations feed reporting afterward. Cleanup uses the
approved native ownership/terminal-state route, not cost-file membership. Cost
collection may report an overrun or incomplete evidence; neither is an acceptance
pass and neither authorizes replay. Scheduler-owned cloud-effect admission and
the final monthly gate remain financial boundaries; the database path has no
equivalent advance monetary cap.

For a conservative worksheet without preparing any budget, use the existing
scheduling controller with `--operation report-cost --cost-selections <selection.json>
--expires-at <original-window-end>`, plus its target/scope arguments. The
selection format is the same as `prepare-cost`; the already retained original
network observation anchors the window. Missing network evidence is reported,
not captured as a reporting side effect. This route only reads provider/native records and prints a
`deploy/scheduling-proof-cost-worksheet/v1` result. It reports the amount above
US$10 and overdue resource identities; missing observations still fail explicitly,
never become a zero estimate. It retains no phase evidence, budget, lock or
spending approval. This conservative worksheet is not a measured bill or monthly
acceptance evidence. `prepare-cost`, scheduler-owned spending admission,
`capture-cost` and the US$25 monthly activation gate retain their existing rules.

Core's existing restore command exposes the native cleanup request digest with
`--operation cleanup --observe-only`. A fresh native deletion requires that
reviewed digest through `--approved-plan sha256:<digest>`. A changed creation,
incarnation, terminal task set or retained technical facts changes the digest.
An already reserved deletion reconciles only its original; no new approval can
repeat it. Entity retains its existing exact-plan execution route.

## Create disabled resources

1. Resolve any retained execution before refreshing mutable live inputs. An
   unresolved reservation cannot be bypassed by a new label, revision or token.
2. Retain the exact source, parameters, templates and resource prerequisites in
   the private intent. Review the shared endpoint addition and each independent
   scope change set. Reject replacement, deletion and unrelated resources.
3. Execute each original reviewed operation once. Require its original-token
   terminal event, exact deployed template/parameters and actual resource
   readback. Scope creation requires `TickEnabled=false`, `WorkerEnabled=false`
   and `DenyDispatcherSend=false`.
4. Compare current legacy access with the retained original observations. A
   resource creation success is not proof that legacy applications executed.

### Absent-stack preparation recovery

For a retained CREATE preparation with no execution reservation, the same
`prepare` operation may resume only after the existing named `DescribeStacks`
absence check positively proves that its original stack does not exist. A
timeout, access denial, validation failure or unknown response is not absence.
An existing stack instead selects review of the original change set and must
match its retained operation identity; it never permits another preparation.

Revalidate the original intent, template, parameters, qualified source/packages
and current network/database admission before any submission. Preserve every
original record byte, operation ID, change-set name, request hash and AWS
`ClientToken`; never reset a reservation or create a successor label. Only the
existing shared preparation helper may make one such submission per explicit
operation using that original token. AWS documents that token for retrying the
same [CreateChangeSet request](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html).
The existing network-only controller-correction rule still applies; application
scope source/package matching is not relaxed. This rule does not replay UPDATE
preparation or ExecuteChangeSet, infer success, adopt an unowned stack, enable
processing or introduce a retry loop. If submission is uncertain, observe the
original before considering this narrowly admitted absent-stack recovery again.

## Prove the unchanged runtime connections

Reserve the closed `{kind:'scheduling-preflight/v1'}` synchronous request to each
numeric function version. Put only the reserved UUID in ClientContext; never
allow caller-selected code, queue destinations or business arguments. The
dispatcher performs read-only database checks. The worker additionally resolves
regional queue DNS and calls GetQueueAttributes on its own queue without new
permissions.

Match the actual version, image, source, configuration, database identity,
endpoint-address digest, operation ID and request ID. Retain the selected success
log and AWS request/billing report. A lost response permits only bounded reads
of the original logs. Missing or ambiguous evidence leaves the attempt unknown;
do not invoke again or use a different label.

## Execute bounded synthetic cases

Admit only declared new synthetic rows/reminders and the finite proof envelope.
Keep each scope independent. Enable its worker and minute trigger in one reviewed
control-only change. Require actual worker-enabled and trigger-enabled readback
before accepting automatic delivery proof; this does not promise which provider
resource became enabled first. Retain the update and terminal readback. Disable both when
the bounded run ends or cannot progress safely. Source permission to perform the
proof is not evidence that it ran.

For the controlled delivery failure, first disable both controls. Review the
QueuePolicy-only `DenyDispatcherSend=true` change and reserve one dispatch of the
identified synthetic outbox entry. Observe durable waiting/retry state. Restore
the exact false state through the retained recovery operation before ordinary
delivery resumes. Never replace a queue, edit shared database rules or deny a
legacy principal to obtain the failure.

## Accept or stop

Use the existing observability receipt owner for the scheduler's own dispatch
error alarm. Its scheduler selection reads the genuine failed dispatch, the
matching alarm episode, confirmed subscription and later recovery; it must not
run the PostgreSQL-readiness failure/revoke route. The existing
`record-notification` operation may retain delivery confirmation only when the
human recipient confirms receiving that exact scheduler alarm. A successful
SNS publish or subscription confirmation is not an observed email delivery.
Retain this source-bound proof with the existing scheduler acceptance material,
not in a new alert journal. Missing human confirmation remains incomplete proof.

Leaving the scheduler enabled requires the existing canonical acceptance owner
to validate the selected scope's actual runtime cases and exact scope identity,
failure recovery, alarms and a measured combined monthly projection within
US$25 at 100,000 jobs. Include 31 days, both endpoint zones, all eight alarms and
measured initialization/retries plus priced database/network/storage extras.
Timeout and concurrency settings alone are not a cost forecast.

Each scope prepares its own existing cost-intent record and retains its own
cost report and acceptance reference. Core enablement requires Core acceptance;
Entity enablement requires Entity acceptance. Neither requires the other
application's acceptance, recovery exercise or deployment. Existing records are
immutable: do not rewrite or migrate an earlier combined record in place.

Scope independence does not create a second spending allowance. Keep one target
clock, expiry and existing reservation lock. Include all retained participating
task/resource costs and image allowances in each later financial admission.
For the monthly report, positively establish whether the peer stack is absent,
disabled or enabled; an unknown read blocks capture. Include deployed peer images
even when disabled. For an enabled peer, authenticate its actual immutable
runtime and reuse its original measured interval through the existing cost
reader, recapturing AWS billing/log observations rather than rerunning its jobs
or requiring its acceptance. Missing peer cost evidence blocks a combined quote.
Retain the conservative two-scope fixed allowance, count the shared endpoint
once, and apply US$25 to 100,000 combined jobs, not to each scope separately.
Before activation recheck actual peer controls/images, selected acceptance,
database, recovery ownership, notification route and report freshness. A changed
peer inventory invalidates the quote; it is not permission to replace an
original report or replay an uncertain operation.

Keep unknown original operations, partial resources and evidence intact. Any
repair outside the declared control/fault restoration paths needs its owning
governed decision; never rewrite history, invent success or silently broaden
this workflow. The current controller's blocked result must be respected until
its source-bound gates are connected and verified.
