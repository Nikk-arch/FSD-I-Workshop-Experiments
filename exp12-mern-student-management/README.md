# Experiment 12: Student Management System Using MERN, Docker and Render

**Aim:** Build a React + Express + MongoDB student manager, containerize it and prepare it for deployment.

## Local development

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, set `MONGODB_URI` to your local MongoDB or Atlas URI, then:
```bash
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2. Frontend (second terminal)
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env`, keeping `VITE_API_BASE_URL=http://localhost:5000`, then:
```bash
npm run dev
```
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

Features: list students, add a student, delete a student. Backend also provides PUT update.

## Docker Compose
From this experiment folder:
```bash
docker compose up --build
```
Open `http://localhost:8080`. The compose setup runs MongoDB, backend and frontend containers. To stop:
```bash
docker compose down
```
To also delete the database volume (this permanently deletes local compose data):
```bash
docker compose down -v
```

## Render deployment outline
1. Push this repository to GitHub.
2. Create a MongoDB Atlas database and keep its URI private.
3. Deploy `backend` as a Render Web Service using its Dockerfile. Set `MONGODB_URI`, `CLIENT_ORIGIN` (your deployed frontend URL) and `PORT` (Render provides a port; app reads it).
4. Deploy `frontend` as a Render Static Site (recommended) with root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`, and environment variable `VITE_API_BASE_URL` set to the deployed backend URL. Rebuild after changing this value.
5. Add the frontend URL to backend `CLIENT_ORIGIN`, redeploy, then test add/list/delete and refresh to confirm MongoDB persistence.

Do not put MongoDB credentials in React code or any `VITE_` variable. `VITE_` values are public in the browser bundle. Deployment settings and dashboard labels can change; verify current Render settings before deployment.
