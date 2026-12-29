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

source "$(dirname "${BASH_SOURCE[0]}")/aws-helpers.sh"
STACK=kanbien-core-platform-entity-smoke
SERVICES=(kanbien-core-platform-entity-smoke)
TEMPLATE="$TEMPLATES/entity-smoke.yml"

read_arguments "$@"

say "1. Check AWS is ready"
check_aws_ready
find_image kanbien-core-platform/entity-smoke entity-smoke

say "2. What AWS will change"
prepare_update 0 --template-body "file://$TEMPLATE"
show_update
if $GO_BACK; then echo "Then: start the app and test it. The database is not changed."
else echo "Then: update the database, start the app and test it. Database changes cannot be undone by this script."; fi
ask_to_continue
trap on_exit EXIT

say "3. Switch to the image with the app stopped"
apply_update 0

if $GO_BACK; then
  say "4. Database left as it is"
else
  say "4. Update the database, then the app's permissions"
  run_task "$STACK" migration ENTITY_SMOKE_MIGRATION_OPERATION=apply PERSISTENCE_MIGRATION_PROFILE=scheduling
  run_task "$STACK" administration ENTITY_SMOKE_ADMINISTRATION_OPERATION=grant-runtime
fi

say "5. Start the app"
prepare_update 1 --use-previous-template
apply_update 1

say "6. Create, read, update and delete a test record"
run_task "$STACK" verifier ENTITY_SMOKE_VERIFICATION_OPERATION=lifecycle "ENTITY_SMOKE_PROOF_LABEL=entity-smoke-$(od -An -N12 -tx1 /dev/urandom | tr -d ' \n')"

say "Done: commit $COMMIT is running and passed its test"
