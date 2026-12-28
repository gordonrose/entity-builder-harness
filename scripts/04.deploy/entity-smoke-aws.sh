# Shared by deploy-entity-smoke.sh and test-entity-smoke-restore.sh. Not run on its own.
export AWS_PROFILE="${AWS_PROFILE:-kanbien-dev}" AWS_REGION=eu-west-1 AWS_PAGER=""
ACCOUNT=337159794548
CLUSTER=kanbien-core-platform
STACK=kanbien-core-platform-entity-smoke
SERVICE=kanbien-core-platform-entity-smoke
DATABASE=kanbien-core-platform-persistence
REPOSITORY=kanbien-core-platform/entity-smoke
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
run_task() { # stack that defines it, program, NAME=value...
  local stack="$1" program="$2" name="entity-smoke-$2" output definition group subnets environment="" pair task code log=""
  shift 2
  output="$(sed -E 's/(^|-)([a-z])/\U\2/g' <<<"$program")" # restore-reader -> RestoreReader
  for pair in "$@"; do environment+="${environment:+,}{\"name\":\"${pair%%=*}\",\"value\":\"${pair#*=}\"}"; done
  definition="$(stack_value "$stack" Outputs "${output}TaskDefinitionArn")"
  group="$(stack_value "$stack" Outputs "${output}SecurityGroupId")"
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
    log="$(aws logs get-log-events --log-group-name "$LOG_GROUP" --log-stream-name "$name/$name/${task##*/}" \
      --query 'events[].message' --output text 2>/dev/null || true)"
    [[ -z "$log" ]] || break
    sleep 5
  done
  echo "${log:-(no log found)}"
  [[ "$code" == 0 ]] || die "the $program task failed (exit code $code): $(aws ecs describe-tasks --cluster "$CLUSTER" \
    --tasks "$task" --query 'tasks[0].stoppedReason' --output text)"
}
