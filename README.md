# CI Pipeline Practice

A hands-on GitHub Actions project built around a small Express API in TypeScript. It shows how to run the same lint, formatting, and build checks locally and in CI, and how a separate workflow checks which branch a pull request into `main` comes from.

## Run locally

Use **Node.js 22** to match CI, along with npm and Git.

```bash
git clone https://github.com/Harsh-26626/CI-pipeline-prac.git
cd CI-pipeline-prac/server
npm ci
npm run dev
```

Run npm commands from `server/`, which contains the app's `package.json` and lockfile. The server defaults to port `3000`. To use another port, set `PORT` in your shell or add `PORT=4000` to a `server/.env` file.

From another terminal, try:

```bash
curl -fsS http://localhost:3000/health
curl -fsS http://localhost:3000/demo
```

| Route | What to expect |
| --- | --- |
| `GET /health` | A JSON response with `success` set to the string `"true"`, a status message, and process uptime in seconds. |
| `GET /:id` | A JSON response with `success` set to the boolean `true` and a message containing the ID, such as `message received from demo!`. |

## Run the CI checks locally

From `server/`, after `npm ci`:

```bash
npm run lint
npm run format:check
npm run build
```

- `lint` runs ESLint. The demo's `console.log` statements produce warnings, not lint failures.
- `format:check` checks Prettier formatting without changing files. Run `npm run format` to apply it.
- `build` compiles TypeScript into `dist/`. Stop the dev server before running `npm start` to try the compiled app on the same port.

## What GitHub Actions runs

| Workflow | When it runs | What it checks |
| --- | --- | --- |
| [CI](.github/workflows/ci.yml) | Pushes to `check` or `main`, pull requests targeting either branch, or manual dispatch from Actions. | Checks out the code, sets up Node.js 22 on Ubuntu, and uses `server/package-lock.json` for npm caching. Then it runs `npm ci`, ESLint, Prettier, and the TypeScript build in `server/`. |
| [Restrict PR to main](.github/workflows/check-main-pr.yml) | Pull requests targeting `main`. | Fails if the PR's source branch is not named `check`. |

The branch check reports a pass or failure. To make a failure block merges, a maintainer must configure it as a required status check for `main` in branch protection or a ruleset. These workflows do not run automated tests or deploy the app.

## Practice the branch flow

Use a copy or fork you control with GitHub Actions enabled and both `main` and `check` branches available.

1. Create a feature branch from `check`. Make a small change and open a pull request with **base `check`**. Open the **CI** check in the PR and find the lint, format, and build steps.
2. To see a failed check, temporarily add an unused declaration such as `const unusedDemoValue = 1;` in `server/src/app.ts` on your feature branch. Push it, inspect the ESLint failure in the PR, then remove it and push again.
3. Once the feature PR is green, merge it into `check`. Open a second PR with **base `main`** and **compare `check`**. This PR should trigger both CI and the source-branch check.

## Where to look in the code

- [`server/src/app.ts`](server/src/app.ts): Express app and routes.
- [`server/src/server.ts`](server/src/server.ts): Environment loading and server startup.
- [`server/package.json`](server/package.json): Local commands and dependencies.
