# Experiment 9: REST API Using Express and MongoDB

**Aim:** Implement student CRUD endpoints using Express and Mongoose.

## Setup
```bash
npm install
```
Copy `.env.example` to `.env`, then set your own `MONGODB_URI`. Start MongoDB locally or use a private Atlas URI.
```bash
npm start
```

## Endpoints
| Method | URL | Body / purpose |
|---|---|---|
| GET | `/students` | List all students |
| POST | `/students` | `{"rollNo":"ECE201","name":"Anaya","age":20,"branch":"ECE"}` |
| PUT | `/students/:id` | Update supplied fields, e.g. `{"age":21}` |
| DELETE | `/students/:id` | Delete student |

Use the `_id` returned by POST for PUT/DELETE. Send JSON with `Content-Type: application/json`. The server starts listening only after MongoDB connects.
