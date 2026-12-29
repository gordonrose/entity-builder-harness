#!/usr/bin/env bash
# Deploy a published core server image to AWS, using your own AWS login.
#
#   bash scripts/04.deploy/deploy-core-server.sh sha256:<image>
#   bash scripts/04.deploy/deploy-core-server.sh --go-back sha256:<image> <commit>
#
# The image ID is in the summary of the "publish core server persistence"
# GitHub workflow. The server is stopped while the database is updated, so
# expect short downtime. --go-back returns to an older image and leaves the
# database as it is. This AWS stack also holds the database itself, so the
# script stops if AWS would remove or replace the database or its passwords.
# Only for the existing core server stack and database, not a first install.
set -euo pipefail

source "$(dirname "${BASH_SOURCE[0]}")/aws-helpers.sh"
STACK=kanbien-core-platform-core-server-persistence
SERVICES=(kanbien-core-platform-core-server-persistence kanbien-core-platform-observability-collector)
TEMPLATE="$TEMPLATES/core-server-persistence.yml"

# Only allow the database and its passwords to be added or changed in place.
protect_database() {
  local risky
  [[ -n "$CHANGE_SET" ]] || return 0
  risky="$(aws cloudformation describe-change-set --change-set-name "$CHANGE_SET" --output text \
    --query "Changes[].ResourceChange | [?starts_with(ResourceType, 'AWS::RDS::') || starts_with(ResourceType, 'AWS::SecretsManager::')] | [?Action!='Add' && !(Action=='Modify' && Replacement=='False')].LogicalResourceId")" \
    || die "could not check that the database is safe"
  if [[ -n "$risky" && "$risky" != None ]]; then
    aws cloudformation delete-change-set --change-set-name "$CHANGE_SET"
    die "AWS might remove or replace the database or its passwords ($risky), so this update was thrown away"
  fi
}

run_database_program() { # Migration|Administration, NAME=value...
  local name="$1"
  shift
  run_program "${name,,}" "$(stack_value "$STACK" Outputs "CoreServerPersistence${name}TaskDefinitionArn")" \
    "$(stack_value "$STACK" Outputs "Persistence${name}SecurityGroupId")" "persistence-${name,,}" "persistence-${name,,}" "$@"
}

check_server() { # what to check
  echo "Check: $1"
  run_program verifier "$(stack_value "$STACK" Outputs CoreServerPersistenceVerifierTaskDefinitionArn)" \
    "$(stack_value "$STACK" Parameters VerifierSecurityGroupId)" persistence-verifier private-persistence-verifier \
    "PERSISTENCE_VERIFIER_MODE=$1" "PERSISTENCE_ACCEPTANCE_RECORD_ID=$RECORD" "PERSISTENCE_ACCEPTANCE_FACT=$RECORD"
}

read_arguments "$@"

say "1. Check AWS is ready"
check_aws_ready
find_image kanbien-core-platform/core-server persistence

say "2. What AWS will change"
prepare_update 0 --template-body "file://$TEMPLATE"
show_update
protect_database
if $GO_BACK; then echo "Then: start the server and test it. The database's contents are not changed."
else echo "Then: update the database, start the server and test it. Database changes cannot be undone by this script."; fi
ask_to_continue
trap on_exit EXIT

say "3. Switch to the image with the server stopped"
apply_update 0

if $GO_BACK; then
  say "4. Database left as it is"
else
  say "4. Update the database, then the server's permissions"
  run_database_program Migration PERSISTENCE_MIGRATION_OPERATION=apply PERSISTENCE_MIGRATION_PROFILE=scheduling
  run_database_program Administration PERSISTENCE_ADMINISTRATION_OPERATION=grant-runtime-application-access
fi

say "5. Start the server and its monitoring"
prepare_update 1 --use-previous-template
protect_database
apply_update 1

say "6. Check health, then create, read and delete a test record"
RECORD="core-persistence-$(od -An -N12 -tx1 /dev/urandom | tr -d ' \n')"
check_server health-ready
check_server create
READ=true
(check_server read) || READ=false # delete the record even if it cannot be read
check_server cleanup
$READ || die "the test record could not be read back"

say "Done: commit $COMMIT is running and passed its test"
