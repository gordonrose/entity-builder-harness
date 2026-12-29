# Test entity services

These files describe the actions the test entity can perform. A **service** is a
function that carries out one action, such as creating or updating a record.
The services use the supplied repository to read and save records; a repository
is the part that knows how to access storage.

| File | What it does |
| --- | --- |
| [create-test-entity.ts](create-test-entity.ts) | Creates a record using the supplied input, generates its ID and timestamps, and asks the repository to save it. |
| [get-test-entity.ts](get-test-entity.ts) | Finds one record by ID. It returns no record if it is missing or marked as deleted. |
| [list-test-entities.ts](list-test-entities.ts) | Asks the repository for records with a particular status. |
| [update-test-entity.ts](update-test-entity.ts) | Changes an existing record's attributes and saves the result. |
| [archive-test-entity.ts](archive-test-entity.ts) | Marks a record as archived. Archiving changes its visibility state; it does not delete the record. |
| [restore-test-entity.ts](restore-test-entity.ts) | Removes the archived state from a record that has not been deleted. |
| [delete-test-entity.ts](delete-test-entity.ts) | Marks a record as deleted without immediately removing it from storage. When reminders are configured, it saves the deletion and any applicable reminder together. |
| [restore-logically-deleted-test-entity.ts](restore-logically-deleted-test-entity.ts) | Restores a deleted record when its recovery rules permit it. |
| [assess-test-entity-purge-eligibility.ts](assess-test-entity-purge-eligibility.ts) | Checks whether a record is eligible for permanent removal. It does not remove the record. |
| [remember-expired-purge.ts](remember-expired-purge.ts) | Saves a reminder for a later cleanup when configured and applicable. It does not run the cleanup. |
| [purge-expired-test-entities.ts](purge-expired-test-entities.ts) | Handles one reminder and permanently removes its referenced record only if the record is still eligible. |
| [dependencies.ts](dependencies.ts) | Lists the tools the services need, including storage, a clock, an ID generator and deletion rules. It also describes the optional reminder and the operation that saves a deletion and reminder together. |

## Archive, delete and permanent removal

These are separate steps. **Archive** changes a record's visibility state;
archived records are not automatically hidden from ordinary reads. **Delete**
marks a record as deleted, so ordinary reads no longer return it, while it may
still be recoverable. **Permanent removal**, also called a purge, removes it
from storage when the cleanup conditions are met.

The cleanup in this test feature applies only to a record that is both archived
and deleted, has passed the test retention period and is no longer within its
recovery window. The five-minute retention period is specific to this test
feature, not a platform-wide rule. Saving a reminder does not itself start a
worker or guarantee that the reminder will be delivered.
