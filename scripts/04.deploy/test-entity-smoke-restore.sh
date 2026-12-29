#!/usr/bin/env bash
# Prove that a backup of the entity-smoke database can bring back a real record.
#
#   bash scripts/04.deploy/test-entity-smoke-restore.sh
#
# Creates a test record, backs up the database, deletes the record from the
# live app, restores the backup into a separate temporary database and reads the
# record from there. It never restores over the live database.
# Needs the app running: deploy it first. It removes only what it created.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/aws-helpers.sh"
STACK=kanbien-core-platform-entity-smoke
SERVICE=kanbien-core-platform-entity-smoke
[[ $# == 0 ]] || die "this test takes no options"

ID="$(od -An -N12 -tx1 /dev/urandom | tr -d ' \n')"
LABEL="entity-smoke-$ID"
SNAPSHOT="kanbien-core-platform-entity-smoke-$ID"
COPY_PREFIX=kanbien-core-platform-entity-smoke-restore
COPY="$COPY_PREFIX-${ID:0:16}" # the temporary database, and the stack that holds it
RECORD_LIVE=false SNAPSHOT_STARTED=false COPY_STARTED=false DIGEST=""
OUTPUT="$(mktemp)"

# Each answers gone, there or unknown. An AWS error is never taken as "gone".
snapshot_state() {
  local reply
  if reply="$(aws rds describe-db-snapshots --db-snapshot-identifier "$SNAPSHOT" 2>&1)"; then echo there
  elif [[ "$reply" == *DBSnapshotNotFound* ]]; then echo gone; else echo unknown; fi
}
copy_state() {
  local reply
  if reply="$(aws rds describe-db-instances --db-instance-identifier "$COPY" 2>&1)"; then echo there; return
  elif [[ "$reply" != *DBInstanceNotFound* ]]; then echo unknown; return; fi
  if reply="$(aws cloudformation describe-stacks --stack-name "$COPY" 2>&1)"; then echo there
  elif [[ "$reply" == *"does not exist"* ]]; then echo gone; else echo unknown; fi
}

clean_up() {
  local status=$? left=()
  trap - EXIT
  trap '' INT TERM # let the clean-up finish
  set +e
  if $COPY_STARTED || $SNAPSHOT_STARTED || $RECORD_LIVE; then say "Clean up"; fi
  if $COPY_STARTED; then
    echo "Deleting the temporary database"
    aws cloudformation delete-stack --stack-name "$COPY"
    aws cloudformation wait stack-delete-complete --stack-name "$COPY"
    [[ "$(copy_state)" == gone ]] || left+=("temporary database and stack: $COPY")
  fi
  if $SNAPSHOT_STARTED; then
    echo "Deleting this test's backup"
    if [[ "$(snapshot_state)" != gone ]]; then
      aws rds wait db-snapshot-available --db-snapshot-identifier "$SNAPSHOT" # it cannot be deleted before then
      aws rds delete-db-snapshot --db-snapshot-identifier "$SNAPSHOT" --query DBSnapshot.Status --output text
      aws rds wait db-snapshot-deleted --db-snapshot-identifier "$SNAPSHOT"
    fi
    [[ "$(snapshot_state)" == gone ]] || left+=("backup: $SNAPSHOT")
  fi
  if $RECORD_LIVE; then
    echo "Deleting the test record from the live app"
    [[ -n "$DIGEST" ]] && (delete_live_record) || left+=("test record in the live app, if it was created: $LABEL")
  fi
  rm -f "$OUTPUT"
  if [[ ${#left[@]} != 0 ]]; then
    printf '\nNOT CLEANED UP. Remove by hand:\n' >&2
    printf '  %s\n' "${left[@]}" >&2
    exit 1
  fi
  if [[ $status == 0 ]]; then say "Passed: the record came back from the backup, and everything temporary is gone"
  else printf '\nThe restore test FAILED. Everything it created has been removed.\n' >&2; fi
  exit "$status"
}

delete_live_record() {
  run_task "$STACK" verifier ENTITY_SMOKE_VERIFICATION_OPERATION=cleanup "ENTITY_SMOKE_PROOF_LABEL=$LABEL" "ENTITY_SMOKE_EXPECTED_DIGEST=$DIGEST"
}

say "1. Check AWS is ready"
check_aws_ready
[[ "$(aws ecs describe-services --cluster "$CLUSTER" --services "$SERVICE" \
  --query 'services[0].[desiredCount,runningCount]' --output text)" == 1$'\t'1 ]] || die "the app is not running: deploy it first"
LEFTOVER="$(aws cloudformation describe-stacks --query "Stacks[?starts_with(StackName, '$COPY_PREFIX-')].StackName" --output text)"
[[ -z "$LEFTOVER" ]] || die "an earlier restore test left this behind: $LEFTOVER"
SUBNET_GROUP="$(aws rds describe-db-instances --db-instance-identifier "$DATABASE" --query 'DBInstances[0].DBSubnetGroup.DBSubnetGroupName' --output text)"

say "2. What this test will do"
cat <<PLAN
Create for this test, then delete:
  test record         $LABEL
  backup              $SNAPSHOT
  temporary database  $COPY (private, with its own access rules)
The live database $DATABASE is backed up, but never restored over.
PLAN
ANSWER=""
read -r -p "Type yes to go ahead: " ANSWER || true
[[ "$ANSWER" == yes ]] || die "you did not type yes, so nothing was created"
trap clean_up EXIT
trap 'exit 130' INT TERM

say "3. Create a test record"
RECORD_LIVE=true
run_task "$STACK" verifier ENTITY_SMOKE_VERIFICATION_OPERATION=create "ENTITY_SMOKE_PROOF_LABEL=$LABEL" | tee "$OUTPUT"
DIGEST="$(grep -oE '"record_digest":"[a-f0-9]{64}"' "$OUTPUT" | grep -oE '[a-f0-9]{64}')" || die "the test record's fingerprint was not reported"

say "4. Back up the database"
SNAPSHOT_STARTED=true
aws rds create-db-snapshot --db-instance-identifier "$DATABASE" --db-snapshot-identifier "$SNAPSHOT" \
  --tags Key=Purpose,Value=entity-smoke-restore-test --query DBSnapshot.Status --output text
aws rds wait db-snapshot-available --db-snapshot-identifier "$SNAPSHOT"

say "5. Delete the record from the live app, so it can only come from the backup"
delete_live_record
RECORD_LIVE=false

say "6. Restore the backup into a temporary database (this is the slow part)"
PARAMETERS=("ParameterKey=RestoredDatabaseIdentifier,ParameterValue=$COPY"
  "ParameterKey=SourceSnapshotArn,ParameterValue=arn:aws:rds:$AWS_REGION:$ACCOUNT:snapshot:$SNAPSHOT"
  "ParameterKey=ProofLabel,ParameterValue=$LABEL"
  "ParameterKey=DatabaseSubnetGroupName,ParameterValue=$SUBNET_GROUP"
  "ParameterKey=RestoredDatabaseName,ParameterValue=$(stack_value "$STACK" Parameters DatabaseName)")
for name in VpcId VpcCidr EndpointSecurityGroupId S3ArtifactPrefixListId LogGroupName ImageRepositoryUri ImageRepositoryArn ImageDigest SourceRevision; do
  PARAMETERS+=("ParameterKey=$name,ParameterValue=$(stack_value "$STACK" Parameters "$name")")
done
COPY_STARTED=true
aws cloudformation create-stack --stack-name "$COPY" --template-body "file://$TEMPLATES/entity-smoke-isolated-restore.yml" \
  --capabilities CAPABILITY_IAM --parameters "${PARAMETERS[@]}" --query StackId --output text
if ! aws cloudformation wait stack-create-complete --stack-name "$COPY"; then # waits up to an hour
  show_stack_failures "$COPY"
  die "AWS did not restore the backup"
fi

say "7. Read the record from the restored database"
run_task "$COPY" restore-reader "ENTITY_SMOKE_PROOF_LABEL=$LABEL" "ENTITY_SMOKE_EXPECTED_DIGEST=$DIGEST" | tee "$OUTPUT"
grep -q '"ENTITY_SMOKE_RESTORED_RECORD_RETRIEVED"' "$OUTPUT" || die "the restored record was not confirmed"
