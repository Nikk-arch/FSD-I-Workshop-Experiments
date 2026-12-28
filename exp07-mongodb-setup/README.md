# Experiment 7: MongoDB Database and Collection Setup

**Aim:** Create `studentDB`, create the `students` collection and insert a sample document.

## Run in mongosh
Connect to your local MongoDB or Atlas cluster, then execute commands from `setup.mongodb.js` one at a time. If the collection already exists, `createCollection()` may report that; you can skip that command and continue.

```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({rollNo:"ECE001", name:"Aarav Sharma", age:20, branch:"ECE"})
db.students.find()
show dbs
show collections
```
MongoDB persists a database after data is written. Never share your database password or Atlas connection URI.
