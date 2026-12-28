# Experiment 8: MongoDB CRUD Operations Using mongosh

**Aim:** Insert five records, query age greater than 20, update with `$set`, and delete one record.

## Run
Connect with `mongosh` and run the statements in `crud.mongodb.js` (or paste them into mongosh). The example uses ECE roll numbers and filters its own records so it does not display or modify unrelated documents in an existing `students` collection.

Expected final state for these five experiment records: four remain; ECE102's age becomes 22. If you rerun the script, duplicate roll numbers may be inserted; clean up these sample records first or use a fresh database.
