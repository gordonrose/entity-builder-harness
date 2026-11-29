<!-- agentic-artifact:
schema: agentic-artifact/v3
id: aws.standard.operational-realization-applicability
version: 26
status: active
created_on: "2026-10-24"
updated_on: "2026-11-29"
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

## Temporary-session cleanup

This reusable route is distinct from isolated-restore cleanup above. It governs
explicitly temporary/discard environments whose creation and teardown are inside
recorded execution authority; it cannot adopt existing production, legacy or
shared resources. The [v2 temporary-session declaration](../../04.deploy/standards/operational-realization-gate.md#bounded-temporary-session-cleanup)
admits a truthful phase shape only. No AWS adapter, independent worker or durable
ownership store is implemented or qualified by that declaration. Do not execute
this route until its actual connected controller passes the applicable gates.

Before a mutation, that controller must establish all of the following:

- Exact account, region, immutable session/instance binding, expiry and explicit
  temporary/discard policy match the recorded authority. The reviewed phase plan
  binds qualified controller/source/artifact identities, original creation
  reservations and current resource incarnations. A matching name or tag alone
  is insufficient ownership; never adopt an existing resource for deletion.
- Durable original intent, provider tokens, exact stack identifiers, templates,
  parameters and physical-resource observations establish each resource's owner,
  including after partial creation. Unknown or missing ownership fails closed.
  Independently identified production/shared resources remain excluded from both
  plan selection and effective execution permissions.
- Creation admission is durably closed, and every admitted provider operation is
  reconciled before dependent teardown. Account for late-created resources;
  absence during an uncertain submission is not terminal absence. No post-expiry
  creation, activation or mutation replay is allowed through another caller.
- `prepare-discard` reviews only exact owned quiescence, retention and deletion-
  protection changes. It may not change images, application behavior, permissions
  or unrelated settings. `delete` permits only the exact reviewed removals, with
  the current physical identities and no resource-retention/force-delete escape
  or caller-supplied role override. Count all effects truthfully; a planned final
  snapshot is creation, not a delete-only effect.
- The execution identity's effective permissions enforce the protected boundary,
  including any CloudFormation service role. An invoker's narrow stack permission
  does not prove the delegated role cannot affect protected resources. Exact plan
  approval, all prior gates and fresh observations remain mandatory.

A failed test, interruption or expiry may trigger cleanup without successful
functional readback, provided ownership is independently established. Preserve
that original result. Cleanup is its own labelled operation, not functional
acceptance, a failed-to-running transition or permission to skip cleanup's own
artifact/semantic/provider evidence. Existing isolated restores cannot switch
to this route merely to avoid their successful-readback requirement.

Retain each exclusive operation reservation before submission. A lost response,
partial removal or restarted worker selects observation of that original token,
never automatic resubmission. A new recovery attempt must use the existing
reviewed predecessor/new-label rules; it cannot discard the original intent.
Completion requires exact physical absence/inactive observations and a complete
owned-leftover manifest, including backups, snapshots, secrets, logs and network
resources. Failed observations are unknown, not absence. Retain safe evidence
outside the disposable application, without credentials or application payloads.

Creation retains its ordinary create/update contract and must positively observe
the independently armed expiry execution before billable session creation. Bind
that execution to the same approved cleanup source and session authority. Its
host, permissions and durable records must remain available after losing the
runner or disposable network. Normal completion and expiry use the same cleanup
controller/store; duplicate invocation does not grant duplicate effects. Failure
to reconcile or finish records remaining resources and a bounded failure alert,
not successful cleanup. These requirements add no scheduled job by themselves.

### Explicitly approved unarmed setup recovery

An independently approved recovery may retire only its original temporary
control stack when setup stopped before expiry/application admission. This is
not application-cleanup completion. Require original exclusive prepare/execute
records, matching parameters/template and same-token successful creation on the
exact stack ARN; freshly qualified operator source and native control; no local
expiry/cleanup admission, application record, application stacks, executions or
builds. Unknown, partial or failed observations block deletion. Reserve the
normal exact deletion once before effect; that durable intent closes setup and
expiry admission. Recheck unused state immediately before the gated send.
An explicitly approved failed-expiry setup extension may instead admit the
original expiry reservation only when its exact single execution is terminal
FAILED, with matching name, immutable state-machine version and input. Require
fresh absence of cleanup admission, application records/stacks and builds.
Requalify the original source and native fingerprint; unknown, active, extra or
foreign executions reject. This is not authority to clean up an application.
When separately approved, the same positive pre-application proof may permit
stopping the exact original RUNNING expiry once. Require original source/native
fingerprint and execution/version/input, an exclusive stop reservation, compiled
source/update gates and exact StopExecution permission preflight before send.
Bind its cause to the reserved operation; uncertainty selects observation only.
Only a matching ABORTED readback with that original cause proves the owned stop.
Then reconcile its original gate completion before normal exact controller
deletion. Unrelated aborts, cleanup admission, builds or application state reject.
Original intent survives uncertainty, selecting observation only. Preserve the
permanent evidence store and all unnamed resources; prove physical absence
separately. Apart from those separately approved states and the empty-review
case below, this route cannot adopt armed or application-bearing sessions.

A separately approved empty-review recovery may additionally remove only the
first dependency's unexecuted REVIEW_IN_PROGRESS stack placeholder, then its
original controller. Require a positive original sealed failed session record,
exact binding/source/base and record version/hash, exactly its one original
creation-prepare reservation, and no execute intent, incarnations, outcomes,
physical resources or cleanup completion. Reuse original change/template/input
custody and complete stack-resource/event observations: no allocated member or
historical creation/execution/resource event may be present. All other session
stacks, cleanup executions and builds must be absent. Stop the original expiry
through the same reserved update gate and original-cause ABORTED proof first.
Reserve each exact-ARN deletion independently through the existing source,
permission and single-submission setup gates; recheck eligibility before send.
After uncertainty, observe only. Require same-token native terminal deletion
before linking the original gate completion and deleting the controller. Keep
the failed session record and all children unchanged; this is metadata recovery,
not application-cleanup success, replay authority or legacy-resource retirement.
For an exactly witnessed pre-provider retirement rejection, retain the original
operation/request/source and finite result through the existing non-submission
witness protocol. Absence of execution evidence alone is never that proof.
A corrected source-qualified operator may dispatch that original token once,
only after fresh eligibility and all normal gates, with an exclusive dispatch
marker written before the call. Existing preflight or dispatch evidence without
that exact no-send proof, uncertainty, or another failure cannot authorize replay.

A separately approved completion-record recovery may append only missing
controlled-execution evidence for the failed run's original first-dependency
creation and deletion. Require the exact original prepare/execute/delete
reservations, immutable original gate records, matching successful native root
events/tokens, current exact-ARN DELETE_COMPLETE and all members deleted, no
other application reservation or stack, and freshly qualified operator/native
control. Use the original foreground role's existing own-session metadata rights
and the normal compiler/conditional immutable evidence writer. Validate any
existing proof against the original source/plan/gates; never replace it. Do not
rewrite the failed result/root/history, replay any provider effect, grant new
permissions or invent cleanup success. Original workers/retries/expiry remain
the owners of physical cleanup and its authoritative completion.

With separate explicit cleanup-record finalization approval, this same recovery
may use the original qualified setup operator's existing metadata rights to
retain the normal cleanup result. Require the original completion-recovery
proof above, terminal owned cleanup builds and closed failed admission. The
normal whole-graph cleanup validator must freshly prove every started resource
and artifact terminal and every other planned stack absent. A code-owned
metadata-only preflight admits only complete-cleanup; ordinary requester and
worker permissions are unchanged. The application provider is read-only: no
create, execute, delete, start or stop call is permitted. Use the normal immutable
content-addressed child and original parent conditional-write protocol, verifying
any conflicting child exactly. Preserve the failed functional result, source,
operations and all historical versions. Existing worker/expiry executions are
not stopped or rewritten here; controller retirement remains its separate
normal gated operation. This records verified cleanup, never successful tests,
provider replay authority or legacy retirement.

For separately approved failed-prefix cleanup finalization, the started stacks
may be an exact dependency-order prefix with only original prepare/create/delete
reservations. Only its last creation may have failed; every original same-token
creation/deletion outcome and controlled-execution record remains mandatory.
Unstarted application stacks must be absent and task/activation reservations
reject this recovery. A CREATE_FAILED member without a physical ID is not proof
of absence. The normal resource observer may instead prove current absence of
an unknown Cloud Map namespace by its exact source-derived session DNS name:
require a complete namespace census and an independent complete hosted-zone
census, with no exact-name match. Only source-bound services referencing that
namespace inherit absence because Cloud Map cannot remove a namespace that
still contains services. Retained allocation history/unknown IDs stay unchanged.
Matching names, truncated/malformed/denied observations remain nonterminal.
This evidence permits normal metadata finalization only, not deletion or replay.

A separately approved controller-setup retry may make exactly one additional
ExecuteChangeSet request with the original reservation/token and unchanged
template, parameters, signed worker image and absolute session deadline. This
is not evidence that the first request was unsubmitted. Require freshly qualified
committed operator source, the original prepare/execute records, an AVAILABLE
change set, positive empty REVIEW_IN_PROGRESS resource/event history, absent
application stacks and no expiry/cleanup admission. Reuse all source, semantic
and permission gates. Reserve an exclusive retry-dispatch marker before the
request; uncertainty, a lost response or that existing marker selects observation
only, never a second retry. Expired or changed inputs reject. Original same-token
native completion remains mandatory. Ordinary starts and shared change-set
senders retain their observation-only rule; no deadline, identity or scope reset.

Under separately approved recovered-setup handoff authority, append an immutable
setup-recovery receipt using the original prepare operation's existing evidence
store, only after both original deletion gates complete. Bind the unchanged
sealed failed root version/hash and both exact deletion ARNs/tokens. Do not
rewrite the root or existing children, invent application cleanup completion, or
grant application/legacy mutation authority. The existing predecessor readers
may accept this receipt only with fresh same-token native terminal deletions,
entirely resource-free review history, absent other application stacks, and
absent old controller roles, cleanup project and state machine. Missing, changed,
foreign, incomplete or unknown evidence rejects admission. Preserve the normal
completed-cleanup route and the original ETag/version conditional successor
write; failure history and its functional result remain historical evidence.

## Existing-resource retirement

This separate boundary governs explicitly approved retirement of an existing
environment. It does not adopt legacy resources into a temporary session, revive
retired incident executors or exempt an operation from the normal realization
compiler. Execution remains closed until the connected retirement implementation
supports the truthful phase shape and passes its source, semantic and live gates.

Bind the exact saved resource inventory and its approved account/region/scope.
Fresh ownership, physical incarnations, consumers, stack importers, active work
and automatic launch sources may narrow that inventory, never expand it.
Unknown ownership or an unresolved consumer blocks that resource and dependants.
Exclude production, unrelated/shared networking, historical proof and secrets
outside explicit retirement authority from selection and actual provider sends.

Where replacement is a prerequisite, independently validate the retained
successful create/test/remove/recreate evidence before any retirement mutation.
Use the existing source-qualified AWS/CloudFormation senders, gate evidence and
exclusive operation reservations, not a second executor or journal. Review
preparation updates separately from deletion; preserve all unnamed live template
properties and reject replacement, new resources or broader permissions.
Count every affected physical resource, including retention/protection changes.

Reconcile original operations before dependent effects. Uncertain submissions
remain observation-only; absence alone never authorizes replay or proves an
owned deletion. Remove resources through their actual owner, including managed
network interfaces, stack-owned databases and managed secrets. Recovery after
explicit disposable-data removal recreates reviewed resources and fixtures;
it is not a promise to recover discarded data. Retain original evidence outside
the retired environment and distinguish removed, pending, retained, unknown and
blocked resources. Confirm underlying charges separately after billing catches
up; a successful removal is not yet verified savings. Existing production,
temporary-session and isolated-restore safeguards remain unchanged.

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
