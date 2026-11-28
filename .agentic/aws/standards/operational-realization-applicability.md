<!-- agentic-artifact:
schema: agentic-artifact/v3
id: aws.standard.operational-realization-applicability
version: 24
status: active
created_on: "2026-10-24"
updated_on: "2026-11-28"
layer: 04.deploy
domain: deployment.realization
disciplines: [agentic, architecture, sre]
kind: standard
purpose: Own the bounded provider-specific applicability exception without changing its approval requirements.
portability: { class: reusable, targets: [entity-builder] }
used_by:
- id: aws.readme
  path: .agentic/aws/README.md
-->
# Provider Operational Realization Applicability

The generic [deployment proof standard](../../04.deploy/standards/operational-realization-gate.md) owns contract and proof semantics. This provider surface owns the following operation-specific applicability and approval conditions.

For current deliveries, "explicit approval" and "concrete approval" below may
be supplied by the recorded [end-to-end delivery authority](../../04.deploy/standards/operational-realization-gate.md#end-to-end-live-delivery-authority),
with each exact plan reviewed and bound before execution. "Separately reviewed"
means an independently checked operation, not another user prompt when that
operation is already covered. This does not revive retired incident executors,
extend their historical exceptions, or waive ownership, proof and no-replay gates.

## Foundation delivery repository observation access

On 2026-11-27 the user explicitly approved this narrow harness route and the
addition of `ecr:DescribeRepositories` to the existing foundation `DeliveryRole`
policy `publish-core-image`, on the existing `ExistingRepositoryArn` only, for
`kanbien-core-platform` in account `337159794548`, `eu-west-1`. The existing
publisher needs this read to prove current immutable tags and scan-on-push;
source settings or a successful image lookup do not replace that observation.

The [owning workflow](../50-deploy/workflows/targets/kanbien-core-platform/10-foundation/update-delivery-observation-access.md)
and its declared controller provide this permission-only proof path. Exact
committed predecessor/successor source comparison, actual foundation/role reads,
local connected proof, immutable intent, reviewed change set and original-token
terminal readback replace runtime-image and application-data proof only for this
operation. This is not a successful generic realization report: the generic
compiler and its rejection of unowned permission broadening remain unchanged.

The entire proposed template must differ only by that one action. The change
set must modify only the role's `Policies` property with explicit nonreplacement.
Preserve all parameters with `UsePreviousValue`, including opaque NoEcho values;
never send defaults or copy a masked value as a replacement. Preserve resource
incarnations, role ID/ARN, trust, other inline policies and attached policies.
Capture only safe hashes of parameter/policy observations in the private intent.

The controller retains one canonical adoption intent and separate immutable
prepare/execute reservations. A retained reservation is observe-only, including
after response loss or a pre-submission guard failure. Require concrete approval
bound to the exact retained plan before each initial submission. Success needs
the original execution token's root `UPDATE_COMPLETE` event, current exact
successor template and actual policy plus unchanged parameter/resource/role
identity checks. Missing evidence is uncertainty; rollback remains failure.
No automatic inverse update, repeated submission, inline IAM command, role or
repository creation, other permission change or application operation is allowed.
The recorded explicit authority and ordinary source/check/inventory gates still
apply. This does not reactivate any retired incident executor below.

## Disabled scheduling resources and bounded runtime proof

The user approved this ordering on 2026-11-27 for the two declared scheduling
scopes of `kanbien-core-platform`, account `337159794548`, `eu-west-1`.
The [scheduling workflow](../50-deploy/workflows/targets/kanbien-core-platform/50-runtime/deploy-disabled-scheduling.md)
keeps the generic realization gates intact while distinguishing the controller's
initial resource creation from execution of the new application runtimes.

Initial creation may establish the shared private queue endpoint and the
declared functions, queues, roles, alarms and immutable versions with both
automatic controls disabled. The controller must first prove its own complete
source/artifact/semantic/live-read/change-set/preflight prerequisites, current
shared-VPC compatibility, qualified package identities, scoped migration and
permission evidence. The user's later instruction moves detailed cost checks
after the first bounded live proof, not before it. Initial proof uses the
existing phase records for package/database identity and does not require a
cost intent or the other scope's deployment. Preserve finite execution windows,
function limits, retries and original-operation reconciliation. Report costs
afterward; this ordering is not an assertion of a pre-enforced US$10 cap.
Its preflight does not claim execution of a function
that does not yet exist. Unknown consumers or changed legacy access block the
private-DNS change; stopped legacy services must not be repaired or scaled.

After exact original-operation readback, a reserved synchronous invocation of
the closed read-only preflight request may prove the new runtime's actual
database identity and, for the worker only, its queue connection. It must not
compose application jobs, create reminders or alter business rows. Match the
invocation version, immutable image/source/configuration, original operation ID,
request ID, time, actual endpoint addresses and provider billing/log evidence.
An uncertain invocation is reconciled through its original logs, never replayed.

Bounded synthetic execution may then enable a worker and the minute trigger
under the finite proof envelope, with exact new synthetic ownership and no
unrelated scoped work. Final business acceptance is an output of that phase,
not a fictitious prerequisite for its first invocation. Leaving the controls
enabled requires complete runtime/recovery/alert proof and a measured combined
31-day projection no greater than US$25 at 100,000 jobs per month, including
shared-network, database, logging, retry and storage increments.
Acceptance is per scope: the selected scope's canonical acceptance and recovery
proof authorize only its controls, without requiring peer application acceptance
or deployment. Existing cost records/reports are scoped, but target accounting,
clock, expiry, reservation lock and limits remain shared. Unknown peer state
blocks a quote; deployed images remain priced, and an enabled peer's actual
runtime and original measured cost interval must be included. Keep conservative
two-scope fixed allowances and one shared endpoint charge. Scoped reports do not
grant separate US$25 monthly or US$10 proof allowances, reset an original record,
waive freshness/ownership checks or authorize replay.

The sole controlled delivery fault is the declared false-default
`DenyDispatcherSend` condition: deny `SendMessage` only from the selected new
dispatcher role to its own new job queue. Both automatic controls must be off
before injecting or restoring it. Retain the exact QueuePolicy-only UPDATE and
original fault/recovery intents; permit one reserved dispatch of an identified
synthetic outbox entry. Restore the exact false state before enabling controls
or accepting the release. This is ordinary controlled execution with all gates,
not an exemption, arbitrary queue-policy editor or permission broadening.

Preserve all unrelated parameters with `UsePreviousValue`. Activation changes
only the selected controls, not images, identities, routes or database settings.
No inline IAM edits, destructive queue probes, arbitrary Lambda events, resource
replacement, automatic rollback or new attempt after an unresolved submission
are authorized. Rule adoption alone does not satisfy the executable gates.

## Entity-smoke controller-only repair checkpoints

### Completed incident executors are retired

The November 2026 endpoint-policy repair and administrator image transition
completed before consolidation. Their canonical `image-delivery-repair.py`
and `source-transition.py` modules retain typed historical evidence readers,
but their former CLI executors are retired. Invoking either command must
return a finite blocked/not-started report and exit 1 without constructing a
provider or writing evidence. Their one-off `administrator-observation.js`
and `administrator-recovery.js` programs are retired too: they must emit their
own finite retired condition, blocked/not-started and exit 1 without dependency
imports, environment/credential reads or SQL/network operations. The incident-specific execution descriptions
below document the original authority and proof, not reusable deployment
instructions or authority to run those retired commands again.

Retain the original receipts, controller identities and change graphs without
rewriting or reproducing their operations. Ordinary future deployments use
the existing governed workload routes and shared operation owners. This
retirement keeps the separately retained task/restore recovery readers and
selectors below only for original-attempt compatibility. For the completed
incident proof label, task, clone and restored-record reader execution must
require an existing validated reservation; missing history cannot authorize a
new attempt. Other proof identities use the ordinary governed routes.

### Bounded retrieval of an uncertain read-only task submission

For the standing approved entity-smoke proof only, the operator may recover
the original post-replacement `ready` submission
`es-9f8bba57dbba435881194887c95894aa` by one identical, client-token-bound
`RunTask` request. This is not permission for a new reservation, token, task
definition, command, network, identity, proof label or business operation.
The original plan is
`sha256:d0b8993804bbf90a09d7bd575e9498d51d9ebe8e574fb5061e3f2043445f749c`.
Its original reservation, request hash and failed/reconciliation reports must
remain intact. A fresh public plan must still admit the exact same request
through the existing source, custody, configuration, identity and permission
checks. Preserve all ordinary terminal-evidence and later freshness checks.

This operator procedure uses the documented [ECS RunTask idempotency contract](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ECS_Idempotency.html),
not absence of a task/audit event as proof of non-submission. Require an age of
less than 45 minutes from the original reservation immediately before sending;
the provider's minimum token lifetime is one hour. Use exactly the original
cluster, region, client token, startedBy and all request parameters. Preserve
the original count of one and read-only `ready` operation. Reject changed or
expired inputs; never generate another token or infer success from an empty
response. The operator must retain an exclusive recovery intent before the
single additional HTTP request and retain its actual outcome. An existing
intent prevents another request, including after a lost response.

After this request, use the ordinary task controller to reconcile and collect
the original reservation. The provider response alone does not pass preflight
or acceptance. No general automatic mutation retry, replacement probe, journal
reset, database write, permission change or extension to other operations is
authorized by this bounded procedure. This exception distinguishes a repeated
HTTP request with provider-enforced single-effect identity from a new logical
operation; all other no-replay rules remain unchanged.

### Approved administrator authentication recovery

The standing completion authority also permits the corrected qualified image
to replace only the five owned entity-smoke task definitions and update the
stopped service's task-definition reference. The owning `source-transition.py`
route requires desired/running/pending counts zero, unchanged deployment template,
permission/storage/network configuration and migration inputs, and the exact
reviewed administrator correction. It retains prior creation, original four
preparation step/completion pairs, successful password recovery and temporary
permission removal. Those historical steps retain their real source/image and
controller; later operations use the newly qualified image. No bootstrap or
migration replay is admitted. A new, deterministic grant-preflight label retains
the original failed attempt separately. Acceptance includes the source transition.

<!-- deterministic-check: allow reason="source-transition.py enforces exact change shape, single submissions and terminal readback; this paragraph describes that bounded owner" -->
The v2 `immutable_definition_refresh` declaration is not general replacement
permission: only the closed owned-definition/stopped-workload/unchanged-storage-
and-permissions/qualified-image/original-preparation conditions apply. Exact
CloudFormation review must contain five task-definition replacements and one
non-replacing service-reference update, with no other changes. Each submission
is reserved once; uncertain results reconcile by original identity. Completion
requires the original execution token, unchanged non-definition identities and
readback of the successor definitions. Generic source, operator, realization and
terminal-evidence gates remain required. Controller/schema validation changes
are controller-only inputs, not a reason to rebuild an unchanged qualified image.

On 2026-11-11 the user approved completing this proof, including the bounded
administrator recovery, corrected image publication and replacement preflight,
and expressly superseded repeated approval requirements for this goal.
This standing authority does not turn failed checks into successful evidence.

For the failed grant preflight `es-cfa256731b854baeb1e1427fd94cb01f`, permit a
separately journalled diagnostic/recovery operation against the existing source
database `kanbien-core-platform-persistence` in account `337159794548`,
`eu-west-1`. First use the existing migration task's restricted IAM identity
for a SELECT-only role-catalogue observation. A controller-owned fixed Node
program may be passed as an exact command override to the existing qualified
image for this repair only; bind its bytes/hash, original task definition,
private network, source and image in the retained plan before submission.
This is separately reviewed operational code, not application qualification
or ordinary feature acceptance. No arbitrary SQL, command or endpoint input
is permitted. Retain one exclusive launch reservation per declared operation;
uncertain submissions reconcile the original task and never replay.

If required, temporary IAM access may connect only as `core_migration` on
source resource `db-7WRBSPURYQBIABAABNWAWNFVOQ`, using the feature's isolated
task role and private administration network. Observe exact role/grantor edges
before removing only feature-introduced memberships. Preserve other grants,
role attributes, data and migration history. Roll back unconfirmed SQL changes;
verify a fresh administrator password connection and remove temporary IAM
access after terminal task reconciliation. Do not rotate credentials or alter
the source database's authentication configuration. Subsequent application
changes require new qualification/publication and explicit historical custody
linkage, never relabelled old receipts or replayed bootstrap/migration.

Record the safe cause, failed attempt, actual repair result, restored access,
temporary-access cleanup and regression proof in the existing session/evidence
owners. The remaining named deployment/recovery/restore/acceptance chain stays
approved. Plans, ownership, data protection and truthful evidence remain required;
another human approval is not a prerequisite for these already approved steps.

### Approved private image delivery repair

On 2026-11-10 the user explicitly approved adding entity-smoke to the two shared
ECR endpoint allowlists in account `337159794548`, `eu-west-1`, and one replacement
read-only probe, preserving existing access, data and the original failed attempt.
The complete entity-smoke execution/proof approval covers subsequent named phases.

The source guard may additionally accept exactly the foundation template change
that adds the entity-smoke repository to the image-read Resource lists of
`EcrApiEndpoint` and `EcrDkrEndpoint`. Compare the entire parsed template against
the custody checkpoint with only those two substitutions. No other template,
identity, network, action, principal, parameter or resource change is admitted.
Application qualification remains bound to the original source/image.

The repair controller compares the deployed foundation with that original
template, retains resource identities and configuration fingerprints, and
reviews a CloudFormation update containing exactly two non-replacing endpoint
PolicyDocument modifications. Preserve parameters and existing access. Reserve
each submission before sending it; reconcile lost responses without replay.
Completion requires the original execution token, unchanged resource identities,
exact repaired template and both actual endpoint policies. This infrastructure
repair uses source/custody/local-proof/live-read/change-set checks; successful
image pull cannot be a prerequisite for repairing image delivery. It runs no
database or business operation.

After that genuine repair receipt, derive one fixed recovery label from the
original failed-start observation. Verify its retained hash, original reservation,
no application startup and unchanged task/image/network bindings. The original
remains terminal. Recovery planning and the later bootstrap consumer use the
same recovery preflight label. Its ordinary first-five gates, ninety-second
deadline, terminal success and freshness checks still apply. No caller-selected
retry count or alternate recovery label is accepted.

The in-place repair preserves the earlier core-server allowlist. Rollback is
the inverse two-policy update after reconciling the original change; it must not
delete or replace endpoints, data, snapshots, staging or other resources.

The user adopted this bounded rule on 2026-11-10. A tested, committed repair to
the isolated entity-smoke deployment controller may reuse its genuinely
qualified application image and resume its original reserved operation. The
application custody source remains unchanged; the controller's own committed
checkpoint and existing `controller_sha256` identify the repaired tooling.

The owning alignment source guard must prove the custody source is an ancestor
of the clean current checkout and reject every changed path except:

- Python/shell files directly in the entity-smoke `60-run` controller folder;
- the entity-smoke `00-target-alignment` script and its alignment test;
- this standard and `scripts/repo/diagnostic-coverage/reviews.v1.json`;
- normal session records under `commitLogs/`.

No caller-supplied path exclusions or alternative source may widen this list.
Controller changes must remain regular tracked files, not symlinks. Any changed
application, dependency, image/build/qualification/publication input, template
(except the exact private-image repair above),
runtime configuration, scope declaration, permission or other source requires
new qualification/custody instead. Existing source-matched reviews and affected
checks remain mandatory before a repaired checkpoint is used.

Every step still requires its fresh exact plan and all existing gates. Recheck
the original reservation, reviewed change set and exact resource incarnation;
do not replace their source/image binding, reset journals, resubmit an uncertain
operation or infer ownership from an untagged placeholder. This source rule
grants no AWS authority or acceptance and does not apply to other scopes.

## Entity-smoke read-only execution preflight

The user adopted this bounded rule on 2026-11-08 for the isolated `entity-smoke`
scope on `kanbien-core-platform`; its
[implementation plan](../../04.deploy/plans/implementation/entity-smoke-core-platform.md#approved-entity-smoke-preflight-applicability)
records the source changes. Adoption grants no AWS execution authority and does
not apply to staging, either accepted baseline or other capabilities.

Proving the real task's network/TLS/database identity needs an actual ECS task.
For this scope only, an explicitly approved single preflight RunTask may occur
after source, artifact, semantic-integration, live-read and reviewed change-set
gates pass, but before execution-preflight has passed. This is a narrow ordering
allowance for the observation task, not a passed sixth gate or exemption from
the generic contract/compiler. Preserve the first five gates and their actual
component evidence. Never substitute IAM simulation or a constructed receipt
for successful connection evidence.

The owning controller must enforce these launch and completion boundaries:

- Exact qualified immutable image/source, selected task definition, identity,
  private network, configuration, permission and dependency-incarnation bindings
  are checked against the operation being prepared. No command, credential,
  database endpoint, role or network override is admitted.
- Only explicit `preflight` modes of the existing administration, migration,
  database-proof or isolated restore-reader program, or the private HTTP
  verifier's `ready` mode, are eligible. The bounded expected-unready exception
  below is solely for the declared credential-revocation recovery proof.
  SQL modes use a read-only transaction
  and SELECT-only observations; they cannot bootstrap, migrate, change grants,
  create/edit/delete records or run attempted-write denial probes. HTTP readiness
  cannot create a feature record. The administrator need not acquire runtime
  login access; the runtime probe must retain its own restricted identity.
- One flushed reservation per workload/mode/proof label precedes the sole
  launch. The completion deadline is at most ninety seconds. A lost response,
  missing terminal state, failure or expired task retention never permits
  another submission under that attempt. No automatic task stop, permission
  repair or business-operation replay is granted by this rule.
- Actual terminal task/image/identity, zero exit, exact source-owned success
  result and safe collected evidence are required before the controller marks
  execution-preflight passed. The later operation checks matching immutable
  bindings, freshness (at most the generic 900-second window), and that the
  preflight was created after any prerequisite that changes the relevant state.
  A stale or mismatched receipt blocks it rather than being relabelled fresh.

The existing [task controls](../../../scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/entity-smoke/task-execution/implementation/task-control.py),
task evidence/runner and preflight admission implement these boundaries. The
public provider route must consume them before supplying live capability;
helper availability alone is not enforcement or execution approval. Existing
source, package, normal business-operation/recovery gates, concrete approval,
ownership and safe evidence rules remain binding. This rule permits neither
bootstrap/migration writes nor accepted-release promotion.

### Completed predecessor custody and bounded readback renewal

For delivery-bound releases, the existing task route may select one renewal of
a successfully completed preflight whose 900-second window expired unused.
This replaces incident-specific selection for new delivery identities; the
pinned historical readers below remain only for their original records.
The original reservation, result, completion and seven-gate evidence are
validated and retained. No dependent operation reservation may exist before
the renewal is first submitted. A deterministic replacement label and separate
step path preserve the original bytes. The replacement plan carries original
custody so collection validates both observations and the actual operation's
matching admission. Failed, uncertain or incomplete probes cannot use this
path; a second renewal is rejected. All first-five gates, closed read-only
requests, ninety-second completion and fresh 900-second admission still apply.
The shared release proof policy owns expiry and replacement identity; the
existing task store, runner and collector own execution and custody.

For acceptance, retain a successful final read as evidence of what happened at
its recorded time. Time passing alone does not require another database read.
Before promoting that release, check the same running task, image and database
identity and the qualified operational inputs. A different identity or changed
operational input requires new relevant proof. A historical read does not prove
that permissions have remained unchanged outside the observed controls.

Checked controller-only repairs may preserve completed delivery tasks under
their actual original controller hashes. The existing Git source comparison
must prove permitted controller/test/governance changes against the qualified
package, and the original hash must match an immutable ancestor checkpoint.
Unknown hashes and runtime, image, template or operational-input changes do
not qualify. Each task's archived gate retains its own controller binding;
current collection retains the current controller separately. Historical
completion can reconcile without ECS retaining the old task, but cannot stand
in for current readiness or fresh admission of a new operation.

Completed predecessor tasks may be consumed as historical evidence through
their original reservation, collected result, completion sidecar and unchanged
seventh-gate bytes. This is not current readiness or a new permission observation.
Current target/callee bindings and the next operation's fresh admission remain
mandatory. Within one preparation or one pre-submission guard, identical task
definition, IAM role/policy and security-group reads may share an observation.
Each subsequent phase starts a new observation scope. Never cache task/service
state, logs, admission, policy simulation or mutation calls across this boundary.

Completed replacement, stop and restart controls likewise retain an exclusive
completion companion linking their canonical receipt, original plan and actual
seven-gate evidence. Historical readers validate those unchanged bytes, graph,
controller, reservation and recorded facts without depending on ECS retaining
stopped predecessor records. They must still observe the current successor,
service and dependency state wherever the next operation requires them. A
companion is written only by the successful control producer, never synthesized
by a historical reader. The exact pre-companion server-replacement receipt
`sha256:fefc8e5561299b9e5cb63e41f820fae3a250f1bf3452bbf01f24eb72580b83e6`
may use its pinned original controller and actual seven-gate evidence; this
does not admit any other missing companion or restamp historical observations.

### Operator completion of a known-unsubmitted task replacement

<!-- deterministic-check: allow reason="a supervised command's observed pre-dispatch failure and standing recovery authority require operator judgment; existing plan, identity, gate and immutable-write owners enforce the technical checks" -->
Within an approved replacement and repair boundary, an operator may complete
the original StopTask once when the supervised controller returned
`effect: not-started` after reserving its exact task but before dispatch. This
is not permission to retry an uncertain provider submission. Preserve and bind
the failed command/report, exact approved plan, immutable reservation and
original task ARN in the existing session and private proof directory. A
RUNNING observation alone does not establish that submission never occurred.
Missing supervision or an unknown/submitted outcome remains reconcile-only.

Before the sole submission, rerun the existing owner's source, package,
configuration, identity, permission, service and original-task checks against
that unchanged plan. Require the original task still RUNNING with desired
status RUNNING, the same service, definition and image, and no other active
replacement operator. Validate the existing execution-preflight gates. Flush
one separate immutable operator intent, linked to the original reservation and
failed report, before using the AWS CLI for that exact original task, cluster
and original reservation's reason. Never substitute the current successor,
alter the original reservation or enable automatic mutation retries. An
existing operator intent or uncertain response permits observation only.

The existing replacement owner must collect the actual original-task stop
reason, healthy distinct successor and seventh-gate receipt afterwards. Keep
the operator intervention visible alongside that receipt. This establishes
bounded functional recovery only, not unattended delivery or the ten-minute
target. The reserved-before-dispatch controller defect remains an explicit
remediation item until its shared submission protocol and failure tests are
corrected; this operator procedure is not an automatic retry implementation.

### Historical bounded preflight renewals

For the current entity-smoke proof only, the controller may renew the successful
collision preflight `es-d8eb01dcede146719f91b8dd16278882` once after its window
expires unused. Require the exact hash-pinned original step/completion and the
retained `task-log-observation-incomplete` not-started response. Before the new
probe's first reservation, require no collision-operation reservation. Derive
one fixed recovery label and separate immutable step path; retain the old probe.
The existing ninety-second read-only request, all first-five gates, genuine
terminal evidence and unchanged900-second operation admission still apply.
An uncertain or failed probe cannot be reset by this rule. Completed probes or
operations are never relaunched, and no business-data operation is authorised
by the expired receipt itself.

The same bounded renewal applies to the completed post-replacement ready probe
`es-9f8bba57dbba435881194887c95894aa`. Require its exact step/completion hashes,
original reservation, and the retained `resource-observation-not-confirmed`
not-started response from the unsubmitted server-replacement read. That response
followed expiry of the already-stopped predecessor's ECS record. Require no
read-operation reservation before the renewal's first reservation. Derive one
fixed recovery label and separate path; preserve the original probe and its
one-time token-retrieval evidence. The renewal is a new read-only observation,
not another request under that consumed recovery intent. All preceding bounds,
fresh gates, actual terminal proof and 900-second admission remain mandatory.

For this same proof, permit one renewal of the successful migration-history
preflight `es-bea613cae49e429697a780cd3d5de244` after provider-read failures
exhausted its unused window. Require its exact original step/completion/gate
custody, original reservation and hash-pinned `preflight-observation-not-fresh`
not-started response, plus absence of the history-operation reservation before
renewal. Select one deterministic label and separate immutable preflight path;
keep administration's closed read-only environment unchanged. All90-second,
first-five-gate, terminal-evidence and900-second admission bounds above remain.
Preserve completed stop/restart and initial-recovery tasks under their exact
original controller hashes. Their producer-written completion companions and
seven-gate evidence remain mandatory; this is not a missing-companion exception
or permission to repeat either control or a completed business operation.

For this same proof, permit one renewal of the successful credential-recovery
ready probe `es-b72f7c07746d4fdb8a086df46f5cf7f2`, whose unused window expired
when SSO authentication failed. Require the exact original step/completion/gate
hashes and journal, the pinned not-started identity-read failure, and no read
operation reservation before the new probe's first reservation. Use the existing
deterministic renewed label and separate immutable path. Retain all90-second,
first-five-gate, actual terminal evidence and900-second admission requirements.
The completed history, permission observation, revocation, unready, restoration
and credential replacement remain historical under their original controller
and actual companions/gates; this permits neither replay nor restamping them.
Current qualified successor, identity, permission and dependency checks remain
mandatory. This extends the existing bounded renewal only, not retry authority
for other operations, images or scopes.

### Terminal restore-reader preflight recovery

For an explicitly approved release recovery, permit exactly one separately
reserved read-only replacement of a terminal failed restore preflight. The
shared release proof policy owns deterministic replacement identity and
terminal/read-only identity checks; the restore adapter supplies the exact
original journal, independently collected terminal failure, safe diagnostic
report and completed clone binding. No incident ID may grant new authority.
Preserve the original failure, diagnostic, timestamps and image identity; no
failure becomes successful proof. An unclassified connection cause remains
unclassified, not a proven timeout or permission failure. A successful new
observation establishes recovery only. The old pinned source-transition reader
remains solely for existing historical baseline custody, not new releases.

Use one deterministic recovery label and separate immutable step path, the same
qualified program, clone, runtime identity, network and ninety-second bound.
Require no original-record read reservation before reserving the new probe.
Retain first-five gates, actual terminal success and fresh900-second admission.
An uncertain or failed recovery probe cannot acquire a third label or replay
either reservation. This permits no permission/image/template change, business
write, database replacement or cleanup before successful original-record read.
The completed snapshot and clone deployment retain their exact original
controller/receipt/gate hashes through checked controller-only Git ancestry;
all request, incarnation, plan, graph and live ownership checks remain required.

### Bounded same-token restore-cleanup delivery recovery

For the expressly approved cleanup recovery of 2026-11-21 only, permit one
additional delivery of the original DeleteStack request reserved as
`es-78e4b2c1d1db4d0ea42b7e6ea504dfc2`, under plan
`sha256:c4f559858a9168c947fda480ae9c414458b2a701b670b3aa5da0d52e95bb6516`.
Use the full original stack ARN from that plan and the original operation ID as
ClientRequestToken. No new reservation, token, stack-name lookup, RoleARN,
retention override or force-delete option is permitted.

This bounded operator procedure uses the documented
[DeleteStack request-token recovery](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html),
reviewed 2026-11-21. It does not infer non-submission from missing audit events
or unchanged stack status. The original uncertain result remains uncertain.
It distinguishes delivery of the same provider-bound request from a new logical
deletion operation; other no-replay rules and historical exceptions are unchanged.

<!-- deterministic-check: allow reason="this expressly approved one-operation operator procedure reuses restore-route preparation, GateBook, Provider and exclusive evidence writer; it does not introduce an unattended retry engine" -->
First run the existing restore-route preparation without mutation and require
the exact original plan, request, journal, controller, successful clone reader
and source/snapshot bindings. Recheck the original live stack and eight owned
resource identities through the existing deployment and binding readers.
Require CREATE_COMPLETE, no termination or database deletion protection, no
running reader and all existing first-six gates. If deletion has already
started or completed, use observation only. Do not broaden ownership or effects.

Before the additional request, exclusively retain a recovery intent beside the
original journal, binding its digest, exact request/token and plan. An existing
intent permits observation only, even if the response is lost. Use the existing
restore Provider capability, exact payload check and fresh before-I/O guard;
send once, without SDK/CLI mutation retries, and retain its actual safe outcome.
Do not replace original journals, plans, receipts or failed observations.
Then use the ordinary existing-journal cleanup controller to observe verified
absence and retain normal completion evidence. A successful HTTP response alone
does not pass cleanup or acceptance. No new runtime/image, permissions, resources,
business writes or source-database/snapshot deletion are authorized.

### Unsubmitted restore-cleanup plan correction

<!-- deterministic-check: allow reason="the source-transition cleanup_plan_path and connected restore fixtures enforce the exact unsubmitted failure, immutable original plan and controller-only replacement; this paragraph records standing repair authority" -->
Before the first restore deletion submission, a checked controller-only fix may
supersede the exact cleanup plan rejected by the empty ECS capability-list
comparison. The source-transition owner binds the original not-started failure
and both unchanged copies of its original plan. Retain those files; select a
new immutable indexed plan differing only in controller identity and its derived
plan hash. Require no deletion reservation before first retaining that corrected
plan. Existing reservations subsequently reconcile, never resubmit. Preserve the
successful reader packets, companions and gates under their actual original
controller. Require fresh gates and unchanged image, template, permissions,
ownership, source snapshot, original record and exact deletion request. This
adds no new resources or deletion authority beyond the approved clone cleanup.

### Submitted restore-cleanup observation correction

The same standing controller-repair authority covers observation-only completion
of deletion `es-f520734ffbff43bf94a1670990bbcd54`. Preserve its exact original
plan836a81ad, request journal, pre-execution six-gate evidence and failed absence
observation. Correct only operation-specific EC2/IAM missing-resource mappings;
denial, malformed and unknown failures remain uncertainty, never absence.
<!-- deterministic-check: allow reason="source-transition.cleanup_reconciliation validates the pinned original custody, restore-route calls only observe_cleanup, and the acceptance reader validates its explicit original-plan reference" -->
A checked successor may produce an observer-only plan with its own controller
identity and `reconciles_plan_sha256` naming the original execution plan. The
existing restore route must require the original reservation and must not enable
a mutation capability, reserve a new operation or call cleanup execution. It
may only validate actual absence and retain new observer evidence. Original
source/image/request/readback/ownership bindings remain unchanged. Acceptance
retains the explicit original-plan reference; new observation gates do not
replace or restamp the original pre-execution evidence. No resource recreation,
second deletion or additional AWS mutation is authorized by this correction.

### Final read refresh after collector correction

Standing completion authority permits one new read-only ready/read pair after
collector failure3d5f9bd4. Require its exact failed report and the original
successful final pair es-9d61f2ff/es-8bf4dc8a, their original admissions, attempt
journals, completion companions and seven-gate custody. The original successful
read must have expired; it remains valid historical evidence, not a failed task.
<!-- deterministic-check: allow reason="source-transition.acceptance_refresh_preflight validates the pinned original custody and expiry; task-steps uses one separate fixed key/path family and the ordinary route retains fresh admission and single-submission checks" -->
Use one fixed collector-recovery identity for the new pair. Preserve the original
keys, receipts, timestamps, source/image, record digest, runtime permissions and
cleanup. Reconcile only the same new reservations after uncertain responses;
there is no third pair or new business-data mutation. Keep normal first-five
gates, ninety-second ready completion, successful fresh admission, terminal read
evidence and final nine-hundred-second acceptance freshness. Historical cleanup
may use its exact original receipt/controller/seven-gate custody; a controller
repair must not repeat deletion or restamp cleanup. This is fresh observation
under the existing approved proof, not replay of the completed original tasks.

The fixed pair's unused ready probe `es-02963945b7784b11a3366f46d8c6d3f9`
may be renewed once after the exact retained not-started freshness failure of
2026-11-12. Use the existing unused-probe renewal mechanism: original collector
recovery custody, exact expired probe/companion/journal/gate hashes, unchanged
binding and absence of the still-fixed read reservation are mandatory. Give only
the replacement preflight a separate deterministic key/path; preserve its old
successful observation and both not-started read failures. This is not a third
pair or a second record read. Normal first-five gates, ninety-second completion,
fresh admission and final acceptance freshness remain unchanged. No arbitrary
retry count, another replacement, business-data write or resource mutation follows.

### Stopped-service activation refresh

The standing entity-smoke completion authority permits one separately reserved
`activation`-stage database-proof preflight and `permissions` operation per
verified controller checkpoint while the owned service remains stopped. Derive
the identity and immutable output paths from its actual controller hash, never
caller input or a time bucket. A genuine checked controller repair may need a
new fresh observation; prior refreshes remain unchanged and are not replayed.
Require successful retained baseline permissions
first. This refresh uses the same qualified runtime-only program and existing
rolled-back denial probes, not administrator grants or business-data changes.
Keep the original baseline attempts, receipts and manifest unchanged. A separate
activation manifest combines their validated preparation history with the actual
fresh permissions result. All existing gates, private bindings, ninety-second
preflight bound, operation deadline and 900-second freshness checks remain.

Activation may consume exact pinned completed administrator grant custody when
the old ECS task is no longer retained. Verify the original packet, completion,
gate hash, source/image, reservation, operation, order and resource incarnation;
absence alone proves nothing. Fresh permissions still require a current task/log
observation. No restamping, repeated grant/migration, uncertain submission replay,
additional image or broader resource permission is admitted.

### Expected-unready recovery observation

The user additionally approved the existing read-only verifier `unready` mode
solely to confirm live-but-not-ready after deliberate runtime-access revocation.
It retains exact concrete approval, all first-five gates, one launch, the
ninety-second bound and real terminal task/log evidence. The owning controller
must bind a successful source-owned administration `revoke-runtime` task receipt
to the selected proof label and unchanged source, image, configuration,
permission contract and dependency incarnation. The observation must be created
after that revocation. Retain this admission before submission and reconcile an
uncertain task without another launch, including through another caller key.

An expected denial is not successful database access. It cannot pass ordinary
execution-preflight or serve as readiness admission for business operations.
The recovery controller must use truthful operation-specific gate evidence;
the ordinary healthy-access graph cannot be marked passed from this result.
After restoring access, a separately reserved successful `ready` observation
is required before recovered feature work. No automatic restoration, permission
change, feature write, extra task launch or AWS execution authority is granted.
The public route remains closed for this operation until those real recovery
predecessors and gates are connected; helper availability alone is insufficient.

## Entity-smoke disposable restore cleanup

The user adopted this bounded rule on 2026-11-09 for `entity-smoke` on
`kanbien-core-platform` only. It grants no AWS execution authority and applies
neither to source data/snapshots, accepted baselines, staging nor other scopes.
The actual restore controller may select the generic v2 disposable-restore
cleanup declaration only for the exact isolated restore template/resource set.
Deletion remains a separately reviewed and explicitly approved operation.

Before its one DeleteStack submission the controller must validate the retained
original successful restored-record read, matching digest and clone incarnation,
original task/plan/gate custody, exact stack incarnation/template/parameters/
physical resources/tags, private reader bindings and terminal jobs. Its reviewed
plan must bind those facts, source/image/permission/dependency identity, all
applicable gates and the truthful delete count. A wrong/missing approved-plan
digest blocks execution. The source database, source snapshot, baseline and
staging resources are never cleanup targets.

Flush one reservation before submission. Lost responses, missing resources or
partial deletion allow observation of that original attempt only, not another
DeleteStack. Retain actual owned absence/inactive-definition observations and
the original successful readback. Acceptance consumes this evidence read-only;
it cannot reserve or delete. Failed/partial restores without successful readback
remain outside this rule and need their own governed recovery decision.

The owning [restore route](../../../scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/entity-smoke/recovery-and-replacement/restore/restore-route.py)
and resource control implement the bounds. Local fixtures establish their
exercised protocol behavior, not provider ownership, AWS execution or acceptance.

## Scheduler proof-only recovery resources

On 2026-11-27 the user explicitly approved cleanup of only the disposable
database copies and manual snapshots newly created for the two-scope scheduler
proof on `kanbien-core-platform`. This extends neither general retention nor
the historical Entity-smoke cleanup rule above. Source databases, existing or
accepted recovery snapshots, unrelated resources and application rows are
never targets. On2026-11-28 the user approved replacing financial membership with
native creation/ownership evidence. The existing concrete cleanup request and
approved route must bind the retained original creation operation/request digest,
exact disposable resource incarnation/full owned resource set, source database/
snapshot and record-proof lineage, and applicable scope/source binding. Match
the actual provider resource against that original. A familiar name, matching
tag or unrelated old reservation alone cannot establish authority. Historical
cost records remain reporting evidence, not deletion permission.

Use the existing native snapshot/restore owners and immutable reservations.
Ordinary database tasks and recovery creation reserve through their native
operation journals without financial admission. Retain technical observations
for subsequent reporting. The unchanged USD10 proof target is reportable, not
an enforced advance cap on database execution. Keep a conservative two-hour
cleanup target per original clone. Price the two accepted recovery snapshots as
retained storage separately. The clone target is not an AWS TTL or a cap on accrued liability.
Unknown creation/deletion remains charged; positive deletion does not refund
the original allowance or open a new budget. An overrun continues to accrue,
blocks further scheduler-owned financial admission and requires escalation, but
must not prevent safe cleanup. Native execution limits are not a monetary cap.

Cleanup follows successful proof or positively terminal failure, promptly after
retaining the original task/provider evidence. Before its one delete submission,
the owning controller must prove the original creation and exact incarnation,
the complete owned resource set, no active or unresolved dependent task or
restore operation, and the approved concrete cleanup plan. Unknown creation,
partial unidentifiable resources or lost dependent-task outcomes require
reconciliation of that original; they never authorize another create/delete or
a new label. Retain a delete reservation before submission and independently
observe exact absence afterward. Failed-proof cleanup is not successful
readback, recovery qualification or acceptance.

Keep snapshot deletion separate from clone deletion. Successful accepted
recovery snapshots remain retained; collecting proof does not retire them.
Cleanup must not relabel an accepted backup as a disposable proof snapshot,
and historical accepted records remain unchanged. A command whose
closed implementation cannot establish these predicates stays blocked even
though this bounded authority exists.

## Bounded PostgreSQL Stage 6 Applicability

The [Kanbien/staging PostgreSQL restart plan](../plans/implementation/postgresql-stage6-restart-2026-10-03.md)
provides an operation-scoped alternative only after the user explicitly adopts
this applicability change and approves its concrete execution plan. Saving a
draft or applying this instruction change alone grants no execution authority.
Until both approvals exist, the normal requirements below remain effective.

For that approved slice only, its reviewed operation/evidence matrix replaces
whole-route generic contract/compiler migration and full-estate programme
completion as prerequisites. It must cover every actual dependency of the
selected PostgreSQL operation: reviewed source, immutable image and entrypoint,
adapter/target compatibility, identity, safe configuration shapes, TLS/network,
database semantics, queue completion, observability, cost and bounded recovery.
Evidence from a healthy HTTP process does not qualify a relational task.

Existing executable gates remain binding, including applicable realization,
reconciliation, change-shape and candidate/task preflights. A required failure
pauses the affected operation and its dependants while its outcome is reconciled
and relevant code/configuration is repaired within the approved allowance.
Rerun affected checks, prove proportionate prevention, qualify a changed image
and resume from the first incomplete checkpoint. Do not close out merely to
report an ordinary failure that can be safely repaired within that authority.
No failed check is bypassed or manufactured into a pass.

The concrete approval must include the plan's source/configuration repair,
image-publication, reattempt, time, cost and owned-recovery allowances. Passing
source review and renewed operation bindings within them do not require a new
human execution approval per repair. Existing controllers must enforce the
supported identities, checkpoint semantics and cumulative limits before this
route is executable; instruction prose alone is insufficient. Scheduler,
storage, tenant authority and the replacement programme remain deferred.

Preserve consumed labels, terminal outcomes, uncertain-outcome reconciliation,
rollback/restore and verified cleanup. Reuse unchanged artifact evidence only
with unchanged relevant bindings and valid freshness; a failed attempt remains
terminal. A new attempt need not imply a new image, but must use an explicitly
reviewed, supported identity and recovery route within approved limits. Count
all failed or possibly accepted submissions across new labels/images/chats.
Escalate exhausted limits, new effects, broader permissions, persistent-data
repair outside the approved manifest, or inability to reconcile and recover
safely. Expressly approved cleanup of positively owned disposable restores and
reviewed rollback use their recovery allowance without redundant reapproval;
other destructive actions need separate authority.

For every material failure record evidence, cause and earlier-check gap,
correction/verification, proportionate prevention with proof, and resumed
outcome or precise blocker in existing Stage 6/session records. At closeout
provide both PostgreSQL acceptance evidence and those completed records.
Keep evidence safe and append-only. Other capabilities use the normal
contract/compiler route; generic schemas and compiler guarantees are unchanged.


## Bounded Hosted RAG Retirement

For the explicitly approved retirement of `rag-rulebook-staging` in account
`337159794548`, `eu-west-1`, the [hosted staging retirement procedure](../workflows/deploy-rag-rulebook-service.md#hosted-staging-retirement)
provides the operation-scoped proof path. Adoption requires the user's explicit
authority to retire dedicated resources and to add this focused missing control;
the session log records that authority before execution. This grants no authority
for unrelated targets or renewed deployment.

This teardown introduces no new runtime artifact, database semantics, or
business-state migration. Its reviewed live inventory, dependency/owner checks,
local retrieval proof with hosted access denied, live-template comparison,
CloudFormation change-set allowlist and protected-resource before/after checks
replace deployment artifact/entrypoint qualification and whole-route compiler
migration prerequisites for this retirement only. Applicable executable gates,
source checks, explicit approvals, narrow resource ownership and secret handling
remain mandatory. CloudFormation owns resource updates/deletions; retained logs,
scheduled secret deletion and preservation of the shared OIDC provider are
required lifecycle outcomes. Failed/uncertain actions pause their dependants
until reconciled; bounded retries retain terminal evidence and new labels.

The procedure owns exact ordering, deletion scope, retained/pending accounting,
and stop conditions. PostgreSQL applicability, other live targets and generic
realization contracts/compiler guarantees remain unchanged.
