# Experiment 4: Building a Basic GraphQL API

**Aim:** Build an Express-integrated GraphQL API with a `Student` type and queries for all students or one student by ID.

## Install and run
```bash
npm install
npm start
```
Open `http://localhost:4000/graphql` and run:
```graphql
query {
  students { id name age branch }
}
```
Single student:
```graphql
query {
  student(id: "1") { name branch }
}
```
This uses `express-graphql` with Express 4, matching the lab manual's compatible example.
