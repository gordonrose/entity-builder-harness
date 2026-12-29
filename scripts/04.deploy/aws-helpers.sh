# Shared by the deploy scripts and the restore test. Not run on its own.
# Each script sets STACK (its AWS stack) and SERVICES (what that stack runs).
export AWS_PROFILE="${AWS_PROFILE:-kanbien-dev}" AWS_REGION=eu-west-1 AWS_PAGER=""
ACCOUNT=337159794548
CLUSTER=kanbien-core-platform
DATABASE=kanbien-core-platform-persistence
LOG_GROUP=/aws/ecs/kanbien-core-platform
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TEMPLATES="$ROOT/infra/04.deploy/03.product/targets/kanbien-core-platform/30-provider-realization/aws/cloudformation"

say() { printf '\n== %s\n' "$*"; }
die() { printf 'STOPPED: %s\n' "$*" >&2; exit 1; }

stack_value() { # stack, Parameters|Outputs, name
  local kind="${2%s}"
  aws cloudformation describe-stacks --stack-name "$1" --output text \
    --query "Stacks[0].$2[?${kind}Key=='$3'].${kind}Value | [0]"
}

show_stack_failures() { # stack
  aws cloudformation describe-stack-events --stack-name "$1" --max-items 40 --output table \
    --query "StackEvents[?contains(ResourceStatus, 'FAILED')].[LogicalResourceId,ResourceStatusReason]" || true
}

check_aws_ready() {
  [[ "$(aws sts get-caller-identity --query Account --output text)" == "$ACCOUNT" ]] || die "wrong AWS account"
  [[ "$(aws rds describe-db-instances --db-instance-identifier "$DATABASE" --query 'DBInstances[0].DBInstanceStatus' --output text)" == available ]] \
    || die "the database $DATABASE is not running"
  local stack
  for stack in kanbien-core-platform-foundation kanbien-core-platform-core-server-persistence; do
    [[ "$(stack_value "$stack" Parameters EnableAwsEndpoints)" == true ]] || die "network connections are off: set EnableAwsEndpoints to true on $stack"
  done
}

# Run one of the image's own programs in AWS and require it to succeed.
run_program() { # name to show, task definition, security group, log prefix, container, NAME=value...
  local program="$1" definition="$2" group="$3" prefix="$4" name="$5" subnets environment="" pair task code log=""
  shift 5
  for pair in "$@"; do environment+="${environment:+,}{\"name\":\"${pair%%=*}\",\"value\":\"${pair#*=}\"}"; done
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
  for _ in 1 2 3 4 5 6; do # the log can arrive a little after the task stops
    log="$(aws logs get-log-events --log-group-name "$LOG_GROUP" --log-stream-name "$prefix/$name/${task##*/}" \
      --query 'events[].message' --output text 2>/dev/null || true)"
    [[ -z "$log" ]] || break
    sleep 5
  done
  echo "${log:-(no log found)}"
  [[ "$code" == 0 ]] || die "the $program task failed (exit code $code): $(aws ecs describe-tasks --cluster "$CLUSTER" \
    --tasks "$task" --query 'tasks[0].stoppedReason' --output text)"
}

# Run an entity-smoke program: migration, administration, verifier or restore-reader.
run_task() { # stack that defines it, program, NAME=value...
  local stack="$1" program="$2" output
  shift 2
  output="$(sed -E 's/(^|-)([a-z])/\U\2/g' <<<"$program")" # restore-reader -> RestoreReader
  run_program "$program" "$(stack_value "$stack" Outputs "${output}TaskDefinitionArn")" \
    "$(stack_value "$stack" Outputs "${output}SecurityGroupId")" "entity-smoke-$program" "entity-smoke-$program" "$@"
}

# The steps below are shared by the deploy scripts.

# Read "sha256:<image>" or "--go-back sha256:<image> <commit>". Sets GO_BACK, IMAGE and COMMIT.
read_arguments() {
  GO_BACK=false
  if [[ "${1:-}" == --go-back ]]; then GO_BACK=true; shift; fi
  IMAGE="${1:-}" COMMIT="${2:-}"
  [[ "$IMAGE" =~ ^sha256:[a-f0-9]{64}$ ]] || die "give the image ID, for example: $0 sha256:<64 characters>"
  if $GO_BACK; then
    [[ $# == 2 && "$COMMIT" =~ ^[a-f0-9]{40}$ ]] || die "--go-back needs the image ID and its full commit"
  else
    [[ $# == 1 ]] || die "give only the image ID"
  fi
}

# Find the published image and what is deployed now. Sets COMMIT, OLD_IMAGE and OLD_COMMIT.
find_image() { # image repository, how its tags start
  local tags
  tags="$(aws ecr describe-images --repository-name "$1" --image-ids "imageDigest=$IMAGE" --query 'imageDetails[0].imageTags' --output text)" \
    || die "that image has not been published"
  if ! $GO_BACK; then
    [[ "$tags" =~ $2-([a-f0-9]{12})-run ]] || die "cannot tell which commit the image came from (tags: $tags)"
    COMMIT="$(git -C "$ROOT" rev-parse --verify --quiet "${BASH_REMATCH[1]}^{commit}")" || die "commit ${BASH_REMATCH[1]} is not here; run git fetch"
  fi
  OLD_IMAGE="$(stack_value "$STACK" Parameters ImageDigest)"
  OLD_COMMIT="$(stack_value "$STACK" Parameters SourceRevision)"
  echo "Now:  $OLD_IMAGE (commit $OLD_COMMIT)"
  echo "Next: $IMAGE (commit $COMMIT)"
}

# Prepare a stack update without applying it. Sets CHANGE_SET, or leaves it
# empty when AWS says there is nothing to change.
prepare_update() { # server count, template options...
  local count="$1" key keys reason parameters=()
  shift
  keys="$(aws cloudformation describe-stacks --stack-name "$STACK" --query 'Stacks[0].Parameters[].ParameterKey' --output text)"
  # A setting that is new in our template is not on AWS until the first deploy.
  [[ "$keys" == *ServerDesiredCount* ]] || keys+=" ServerDesiredCount"
  for key in $keys; do
    case "$key" in
      ImageDigest | SupportImageDigest | RestoreVerifierImageDigest) parameters+=("ParameterKey=$key,ParameterValue=$IMAGE") ;;
      SourceRevision) parameters+=("ParameterKey=$key,ParameterValue=$COMMIT") ;;
      ServerDesiredCount) parameters+=("ParameterKey=$key,ParameterValue=$count") ;;
      *) parameters+=("ParameterKey=$key,UsePreviousValue=true") ;;
    esac
  done
  CHANGE_SET="$(aws cloudformation create-change-set --stack-name "$STACK" \
    --change-set-name "deploy-$(date +%Y%m%d%H%M%S)-count-$count" "$@" \
    --capabilities CAPABILITY_IAM CAPABILITY_NAMED_IAM --parameters "${parameters[@]}" --query Id --output text)"
  if ! aws cloudformation wait change-set-create-complete --change-set-name "$CHANGE_SET" 2>/dev/null; then
    reason="$(aws cloudformation describe-change-set --change-set-name "$CHANGE_SET" --query StatusReason --output text)"
    aws cloudformation delete-change-set --change-set-name "$CHANGE_SET"
    [[ "$reason" == *"didn't contain changes"* || "$reason" == *"No updates are to be performed"* ]] \
      || die "AWS could not prepare the update: $reason"
    CHANGE_SET=""
  fi
}

apply_update() { # server count
  local service
  if [[ -n "$CHANGE_SET" ]]; then
    aws cloudformation execute-change-set --change-set-name "$CHANGE_SET"
    if ! aws cloudformation wait stack-update-complete --stack-name "$STACK"; then # waits up to an hour
      show_stack_failures "$STACK"
      die "AWS did not complete the update"
    fi
  fi
  [[ "$(stack_value "$STACK" Parameters ImageDigest)" == "$IMAGE" \
    && "$(stack_value "$STACK" Parameters ServerDesiredCount)" == "$1" ]] || die "the stack does not have the expected image and server count"
  aws ecs wait services-stable --cluster "$CLUSTER" --services "${SERVICES[@]}"
  for service in "${SERVICES[@]}"; do
    [[ "$(aws ecs describe-services --cluster "$CLUSTER" --services "$service" \
      --query 'services[0].[desiredCount,runningCount]' --output text)" == "$1"$'\t'"$1" ]] || die "expected $1 running: $service"
  done
}

show_update() {
  if [[ -n "$CHANGE_SET" ]]; then
    aws cloudformation describe-change-set --change-set-name "$CHANGE_SET" --output table \
      --query 'Changes[].ResourceChange.{Action:Action,Name:LogicalResourceId,Type:ResourceType,Replaced:Replacement}'
  else
    echo "Nothing: this image is already in place and the server is stopped."
  fi
}

ask_to_continue() {
  ANSWER=""
  read -r -p "Type yes to go ahead: " ANSWER || true
  if [[ "$ANSWER" != yes ]]; then
    [[ -z "$CHANGE_SET" ]] || aws cloudformation delete-change-set --change-set-name "$CHANGE_SET"
    die "you did not type yes, so nothing was changed"
  fi
}

on_exit() {
  local status=$?
  [[ $status != 0 ]] || return 0
  printf '\nThe deploy did not finish. The server may be stopped.\n' >&2
  if [[ "$OLD_IMAGE" != "$IMAGE" ]]; then
    printf 'To go back to the previous image:\n  bash %s --go-back %s %s\n' "$0" "$OLD_IMAGE" "$OLD_COMMIT" >&2
  fi
}
