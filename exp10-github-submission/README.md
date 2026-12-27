# Experiment 10: Version Control and GitHub Submission

**Aim:** Publish the project on GitHub with a README, `.gitignore` and clean folder structure.

The repository root already contains the README and `.gitignore` required by this experiment. Create the GitHub repository named exactly `FSD-Workshop-I-Experiments` as an empty repository (do not add another README or .gitignore).

## Initialize the repository (run once from the root)
```bash
git init
git branch -M main
git add README.md .gitignore START-HERE.txt exp10-github-submission
git commit -m "Initialize FSD Workshop-I repository"
git remote add origin https://github.com/YOUR-USERNAME/FSD-Workshop-I-Experiments.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username. Create the GitHub repository as an empty repository first. If `origin` already exists, use `git remote set-url origin YOUR-REPOSITORY-URL`.

## Commit and push each experiment before moving to the next
Run these commands in order from the repository root. Complete and test the current experiment, save its genuine screenshots in its output folder, then commit and push before starting the next one.

```bash
git add exp01-events output/exp01
git commit -m "Complete experiment 1: events and event loop"
git push
```
Repeat the same pattern for experiments 2 through 12, using each corresponding folder name:
- `exp02-file-crud`
- `exp03-http-server`
- `exp04-graphql`
- `exp05-http-crud`
- `exp06-express-pages`
- `exp07-mongodb-setup`
- `exp08-mongodb-crud`
- `exp09-student-rest-api`
- `exp10-github-submission`
- `exp11-docker-node-mongodb`
- `exp12-mern-student-management`

For each, also stage `output/expXX` (for example `output/exp02`) and use a commit message such as `Complete experiment 2: file CRUD`. Never add `.env`, `node_modules`, passwords or API keys. Check `git status` before every commit.
