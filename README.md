# React app with Netlify Functions

This starter serves a React app alongside two Netlify Functions. Use Node.js 22.12 or later and the Netlify CLI for local function serving.

Run `yarn install --frozen-lockfile`, then `yarn build:lambda` and `netlify dev`. The frontend calls `/.netlify/functions/hello` and `/.netlify/functions/async-dadjoke`.

`yarn build` writes the static site to `build/` with Rsbuild and bundles functions from `src/lambda/` to `built-lambda/` with esbuild. Run `yarn test run` for the component smoke test.

## Routing and authentication with Netlify Identity

For a full demo of routing and authentication, check this branch: https://github.com/netlify/create-react-app-lambda/pull/18 This example will not be maintained but may be helpful.
