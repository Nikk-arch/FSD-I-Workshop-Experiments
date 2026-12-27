# FSD Workshop-I Experiments

ABES Engineering College | FSD Workshop-I (25VA351) | Session 2026-27

This repository contains separate implementations for all 12 experiments in the lab manual.

## Structure
- `exp01-events` to `exp12-mern-student-management`: one folder per experiment.
- `output/exp01` to `output/exp12`: save your own terminal, browser, Postman, MongoDB, Docker and deployment screenshots here.
- Each experiment folder contains its own instructions and source files.

## Requirements
Node.js LTS, npm, Git, VS Code. Experiments 7-9 and 12 additionally require MongoDB local or Atlas. Experiments 11-12 require Docker. Experiment 12 deployment requires a Render account and MongoDB Atlas.

## Start
Open the required experiment folder in VS Code, follow its README, install dependencies with `npm install`, and run the command shown there.

## Important
- Never commit `.env`, database passwords, API keys or `node_modules`.
- Copy `.env.example` to `.env` and add your own connection string.
- The sample student records are dummy data.
- Capture genuine screenshots of your own successful runs and put them in the matching `output/expXX/` folder. Do not use the sample output as proof of execution.
- For experiments involving MongoDB, make sure the database is running or Atlas network access and credentials are configured.
- Review and understand the code; be ready to explain it during viva.

## Experiment index
1. Node.js Event-Driven Programming and Event Loop
2. File CRUD Operations Using the Node.js fs Module
3. Creating a Basic HTTP Server Using Node.js
4. Building a Basic GraphQL API
5. Implementing GET, POST, PUT and DELETE Routes in Node.js
6. Express Server Serving Multiple HTML Pages
7. MongoDB Database and Collection Setup
8. MongoDB CRUD Operations Using mongosh
9. Developing a REST API Using Express and MongoDB
10. Version Control and GitHub Submission
11. Dockerizing a Node.js and MongoDB Application
12. Student Management System Using MERN, Docker and Render
