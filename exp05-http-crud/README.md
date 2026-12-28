# Experiment 5: GET, POST, PUT and DELETE Routes in Node.js

**Aim:** Implement in-memory student CRUD using the built-in HTTP module.

## Run
```bash
npm start
```
Base URL: `http://localhost:3000`

| Method | URL | Purpose |
|---|---|---|
| GET | `/students` | List students |
| POST | `/students` | Add student; JSON body `{"name":"Diya","age":21}` |
| PUT | `/students/2` | Update fields; JSON body `{"name":"Diya Sharma","age":22}` |
| DELETE | `/students/2` | Delete student |

Use the ID actually returned by POST. Data is in memory and resets when the server restarts. Send POST/PUT as raw JSON in Postman.
