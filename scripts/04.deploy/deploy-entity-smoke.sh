#!/usr/bin/env bash
# Deploy a published entity-smoke image to AWS, using your own AWS login.
#
#   bash scripts/04.deploy/deploy-entity-smoke.sh sha256:<image>
#   bash scripts/04.deploy/deploy-entity-smoke.sh --go-back sha256:<image> <commit>
#
# The image ID is in the summary of the "publish entity-smoke" GitHub workflow.
# The app is stopped while the database is updated, so expect short downtime.
# --go-back returns to an older image. It leaves the database as it is, because
# older images refuse to run their database steps on a newer database.
# Only for an existing entity-smoke stack and database, not a first install.
set -euo pipefail

export AWS_PROFILE="${AWS_PROFILE:-kanbien-dev}" AWS_REGION=eu-west-1 AWS_PAGER=""
ACCOUNT=337159794548
CLUSTER=kanbien-core-platform
STACK=kanbien-core-platform-entity-smoke
SERVICE=kanbien-core-platform-entity-smoke
DATABASE=kanbien-core-platform-persistence
REPOSITORY=kanbien-core-platform/entity-smoke
LOG_GROUP=/aws/ecs/kanbien-core-platform
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TEMPLATE="$ROOT/infra/04.deploy/03.product/targets/kanbien-core-platform/30-provider-realization/aws/cloudformation/entity-smoke.yml"

say() { printf '\n== %s\n' "$*"; }
die() { printf 'STOPPED: %s\n' "$*" >&2; exit 1; }

stack_value() { # stack, Parameters|Outputs, name
  local kind="${2%s}"
  aws cloudformation describe-stacks --stack-name "$1" --output text \
    --query "Stacks[0].$2[?${kind}Key=='$3'].${kind}Value | [0]"
}

# Prepare a stack update without applying it. Sets CHANGE_SET, or leaves it
# empty when AWS says there is nothing to change.
prepare_update() { # server count, template options...
  local count="$1" key keys reason parameters=()
  shift
  keys="$(aws cloudformation describe-stacks --stack-name "$STACK" --query 'Stacks[0].Parameters[].ParameterKey' --output text)"
  for key in $keys; do
    case "$key" in
      ImageDigest) parameters+=("ParameterKey=$key,ParameterValue=$IMAGE") ;;
      SourceRevision) parameters+=("ParameterKey=$key,ParameterValue=$COMMIT") ;;
      ServerDesiredCount) parameters+=("ParameterKey=$key,ParameterValue=$count") ;;
      *) parameters+=("ParameterKey=$key,UsePreviousValue=true") ;;
    esac
  done
  CHANGE_SET="$(aws cloudformation create-change-set --stack-name "$STACK" \
    --change-set-name "deploy-$(date +%Y%m%d%H%M%S)-count-$count" "$@" \
    --capabilities CAPABILITY_IAM --parameters "${parameters[@]}" --query Id --output text)"
  if ! aws cloudformation wait change-set-create-complete --change-set-name "$CHANGE_SET" 2>/dev/null; then
    reason="$(aws cloudformation describe-change-set --change-set-name "$CHANGE_SET" --query StatusReason --output text)"
    aws cloudformation delete-change-set --change-set-name "$CHANGE_SET"
    [[ "$reason" == *"didn't contain changes"* || "$reason" == *"No updates are to be performed"* ]] \
      || die "AWS could not prepare the update: $reason"
    CHANGE_SET=""
  fi
}

apply_update() { # server count
  if [[ -n "$CHANGE_SET" ]]; then
    aws cloudformation execute-change-set --change-set-name "$CHANGE_SET"
    if ! aws cloudformation wait stack-update-complete --stack-name "$STACK"; then # waits up to an hour
      aws cloudformation describe-stack-events --stack-name "$STACK" --max-items 40 --output table \
        --query "StackEvents[?contains(ResourceStatus, 'FAILED')].[LogicalResourceId,ResourceStatusReason]" || true
      die "AWS did not complete the update"
    fi
  fi
  [[ "$(stack_value "$STACK" Parameters ImageDigest)" == "$IMAGE" \
    && "$(stack_value "$STACK" Parameters ServerDesiredCount)" == "$1" ]] || die "the stack does not have the expected image and server count"
  aws ecs wait services-stable --cluster "$CLUSTER" --services "$SERVICE"
  [[ "$(aws ecs describe-services --cluster "$CLUSTER" --services "$SERVICE" \
    --query 'services[0].[desiredCount,runningCount]' --output text)" == "$1"$'\t'"$1" ]] || die "expected $1 running app server(s)"
}

# Run one of the image's own programs in AWS and require it to succeed.
run_task() { # program, NAME=value...
  local program="$1" name="entity-smoke-$1" output="${1^}" definition group subnets environment="" pair task code
  shift
  for pair in "$@"; do environment+="${environment:+,}{\"name\":\"${pair%%=*}\",\"value\":\"${pair#*=}\"}"; done
  definition="$(stack_value "$STACK" Outputs "${output}TaskDefinitionArn")"
  group="$(stack_value "$STACK" Outputs "${output}SecurityGroupId")"
  subnets="$(stack_value "$STACK" Parameters PrivateSubnetIds)"
  task="$(aws ecs run-task --cluster "$CLUSTER" --task-definition "$definition" --launch-type FARGATE \
    --network-configuration "awsvpcConfiguration={subnets=[$subnets],securityGroups=[$group],assignPublicIp=DISABLED}" \
    --overrides "{\"containerOverrides\":[{\"name\":\"$name\",\"environment\":[$environment]}]}" \
    --query 'tasks[0].taskArn' --output text)"
  [[ "$task" == arn:* ]] || die "AWS did not start the $program task"
  echo "Started $task"
  # Each wait lasts up to 10 minutes.
  aws ecs wait tasks-stopped --cluster "$CLUSTER" --tasks "$task" 2>/dev/null \
    || aws ecs wait tasks-stopped --cluster "$CLUSTER" --tasks "$task" 2>/dev/null \
    || aws ecs wait tasks-stopped --cluster "$CLUSTER" --tasks "$task" \
    || die "the $program task may still be running: $task"
  code="$(aws ecs describe-tasks --cluster "$CLUSTER" --tasks "$task" --query 'tasks[0].containers[0].exitCode' --output text)"
  aws logs get-log-events --log-group-name "$LOG_GROUP" --log-stream-name "$name/$name/${task##*/}" \
    --query 'events[].message' --output text || echo "(no log found)"
  [[ "$code" == 0 ]] || die "the $program task failed (exit code $code): $(aws ecs describe-tasks --cluster "$CLUSTER" \
    --tasks "$task" --query 'tasks[0].stoppedReason' --output text)"
}

GO_BACK=false
if [[ "${1:-}" == --go-back ]]; then GO_BACK=true; shift; fi
IMAGE="${1:-}" COMMIT="${2:-}"
[[ "$IMAGE" =~ ^sha256:[a-f0-9]{64}$ ]] || die "give the image ID, for example: $0 sha256:<64 characters>"
if $GO_BACK; then
  [[ $# == 2 && "$COMMIT" =~ ^[a-f0-9]{40}$ ]] || die "--go-back needs the image ID and its full commit"
else
  [[ $# == 1 ]] || die "give only the image ID"
fi

say "1. Check AWS is ready"
[[ "$(aws sts get-caller-identity --query Account --output text)" == "$ACCOUNT" ]] || die "wrong AWS account"
TAGS="$(aws ecr describe-images --repository-name "$REPOSITORY" --image-ids "imageDigest=$IMAGE" --query 'imageDetails[0].imageTags' --output text)" \
  || die "that image has not been published"
if ! $GO_BACK; then
  [[ "$TAGS" =~ entity-smoke-([a-f0-9]{12})-run ]] || die "cannot tell which commit the image came from (tags: $TAGS)"
  COMMIT="$(git -C "$ROOT" rev-parse --verify --quiet "${BASH_REMATCH[1]}^{commit}")" || die "commit ${BASH_REMATCH[1]} is not here; run git fetch"
fi
[[ "$(aws rds describe-db-instances --db-instance-identifier "$DATABASE" --query 'DBInstances[0].DBInstanceStatus' --output text)" == available ]] \
  || die "the database $DATABASE is not running"
for stack in kanbien-core-platform-foundation kanbien-core-platform-core-server-persistence; do
  [[ "$(stack_value "$stack" Parameters EnableAwsEndpoints)" == true ]] || die "network connections are off: set EnableAwsEndpoints to true on $stack"
done
OLD_IMAGE="$(stack_value "$STACK" Parameters ImageDigest)"
OLD_COMMIT="$(stack_value "$STACK" Parameters SourceRevision)"
echo "Now:  $OLD_IMAGE (commit $OLD_COMMIT)"
echo "Next: $IMAGE (commit $COMMIT)"

say "2. What AWS will change"
prepare_update 0 --template-body "file://$TEMPLATE"
if [[ -n "$CHANGE_SET" ]]; then
  aws cloudformation describe-change-set --change-set-name "$CHANGE_SET" --output table \
    --query 'Changes[].ResourceChange.{Action:Action,Name:LogicalResourceId,Type:ResourceType,Replaced:Replacement}'
else
  echo "Nothing: this image is already in place and the app is stopped."
fi
if $GO_BACK; then echo "Then: start the app and test it. The database is not changed."
else echo "Then: update the database, start the app and test it. Database changes cannot be undone by this script."; fi
ANSWER=""
read -r -p "Type yes to go ahead: " ANSWER || true
if [[ "$ANSWER" != yes ]]; then
  [[ -z "$CHANGE_SET" ]] || aws cloudformation delete-change-set --change-set-name "$CHANGE_SET"
  die "you did not type yes, so nothing was changed"
fi

on_exit() {
  local status=$?
  [[ $status != 0 ]] || return 0
  printf '\nThe deploy did not finish. The app may be stopped.\n' >&2
  if [[ "$OLD_IMAGE" != "$IMAGE" ]]; then
    printf 'To go back to the previous image:\n  bash scripts/04.deploy/deploy-entity-smoke.sh --go-back %s %s\n' "$OLD_IMAGE" "$OLD_COMMIT" >&2
  fi
}
trap on_exit EXIT

say "3. Switch to the image with the app stopped"
apply_update 0

if $GO_BACK; then
  say "4. Database left as it is"
else
  say "4. Update the database, then the app's permissions"
  run_task migration ENTITY_SMOKE_MIGRATION_OPERATION=apply PERSISTENCE_MIGRATION_PROFILE=scheduling
  run_task administration ENTITY_SMOKE_ADMINISTRATION_OPERATION=grant-runtime
fi

say "5. Start the app"
prepare_update 1 --use-previous-template
apply_update 1

say "6. Create, read, update and delete a test record"
run_task verifier ENTITY_SMOKE_VERIFICATION_OPERATION=lifecycle "ENTITY_SMOKE_PROOF_LABEL=entity-smoke-$(od -An -N12 -tx1 /dev/urandom | tr -d ' \n')"

say "Done: commit $COMMIT is running and passed its test"
