# Experiment 11: Dockerizing a Node.js and MongoDB Application

**Aim:** Build a Node.js API image and run it in a container connected to MongoDB.

## Prepare
```bash
npm install
```
Configure `MONGODB_URI` as an environment variable at container runtime. For MongoDB running directly on Windows/macOS, `mongodb://host.docker.internal:27017/studentDB` is a common Docker Desktop URI. For Atlas, use your private Atlas URI. Do not put credentials in the Dockerfile.

## Build and run
```bash
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="YOUR_PRIVATE_MONGODB_URI" fsd-student-api
```
Open `http://localhost:3000/`. In another terminal:
```bash
docker ps
docker logs student-api
docker stop student-api
docker rm student-api
```
The MongoDB server must be reachable from the container. `localhost` inside a container refers to that container, not the host machine.
