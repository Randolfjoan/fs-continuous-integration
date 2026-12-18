# Full Stack open CI/CD

This repository is used for the CI/CD module of the Full stack open course

Fork the repository to complete course exercises

## Commands

Start by running `npm install` inside the project folder

`npm start` to run the webpack dev server
`npm test` to run tests
`npm run eslint` to run eslint
`npm run build` to make a production build
`npm run start-prod` to run your production build

## Deployed app

Render: https://fs-continuous-integration.onrender.com

## Continuous integration

This project runs lint, unit tests, build and Playwright e2e tests in GitHub Actions on every push and pull request.

Skip test: this merge should not trigger a deployment or a new tag.
