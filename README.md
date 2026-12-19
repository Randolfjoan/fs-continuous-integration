# Full Stack open CI/CD

This repository is used for the CI/CD module of the Full Stack Open course (Part 11).

Fork the repository to complete course exercises.

## Local development & scripts

Install dependencies cleanly from the lockfile:

```bash
npm ci
```

Available scripts:

- `npm start` — run the webpack dev server in development mode
- `npm test` — run the Jest unit and component test suite
- `npm run eslint` — run ESLint across `.js` and `.jsx` files
- `npm run build` — create the production bundle in `dist/`
- `npm run start-prod` — start the Express server (`app.js`) serving `dist/` on `PORT` (default `5000`)
- `npm run test:e2e` — run Playwright end-to-end tests against `npm run start-prod`

> Note for Windows environments: if network calls prefer IPv6 unexpectedly, run npm/node commands with `NODE_OPTIONS=--dns-result-order=ipv4first`.

### Health endpoint

- `GET /health` returns `200 OK` with body `ok`.

## Deployed app

Render: https://fs-continuous-integration.onrender.com

## Exercise repository (Part 11, exercises 21-22)

The CI/CD pipeline built for the phonebook app as the exercise repository of
Part 11 is here: https://github.com/Randolfjoan/fs-own-pipeline

## Continuous integration

This project runs lint, unit tests, build and Playwright e2e tests in GitHub Actions (`Deployment pipeline`) on every push and pull request to `main`, plus a daily `Periodic health check` against the deployed `/health` endpoint.

- Include `#skip` in a commit message to skip deployment and release tagging on push to `main`.

Skip test: this merge should not trigger a deployment or a new tag.
