---
name: setup-tests
description: Bootstrap Jest (unit + integration) and Playwright (e2e) configuration for the library-app-start project. Run this once when starting from the start branch.
model: GPT-5.3-Codex
agent: agent
---

You are setting up a test framework for a TypeScript/Node.js Express application.

## Context

- App lives in `library-app-start/`
- Stack: TypeScript, Node.js 20 LTS, Express
- Unit and integration tests: **Jest** with `ts-jest`
- E2E tests: **Playwright**

## Working directory guardrails

- Run all npm commands from `library-app-start/` only.
- Before running `npm install`, verify `./package.json` exists in the current directory.
- If `./package.json` is missing, stop and report a directory mismatch instead of running npm.
- Do not run npm commands from the workspace root.
- If an unintended root `package-lock.json` was created by mistake, remove it and continue in `library-app-start/`.

## What to do

1. Install the following dev dependencies (add to `package.json` devDependencies, do not run npm install yourself):
   - `jest`, `ts-jest`, `@types/jest`
   - `supertest`, `@types/supertest`
   - `@playwright/test`

2. Update `tsconfig.json` to include test files so that the VS Code language server recognises Jest globals in test files:
   - Change `"rootDir": "./src"` to `"rootDir": "."`
   - Add `"types": ["jest", "node"]` to `compilerOptions`
   - Add `"tests/**/*"` to the `include` array

   > VS Code's language server reads `tsconfig.json` directly — if `tests/` is excluded or has no Jest types, `describe`/`it`/`expect` will be underlined as errors in the editor regardless of `tsconfig.test.json`.

3. Create `tsconfig.test.json` at the project root that extends the base `tsconfig.json` and adds test file coverage:
   ```json
   {
     "extends": "./tsconfig.json",
     "compilerOptions": {
       "rootDir": ".",
       "types": ["jest", "node"]
     },
     "include": ["src/**/*", "tests/**/*"]
   }
   ```

4. Create `jest.config.ts` at the project root with:
   - `preset: 'ts-jest'`
   - `testEnvironment: 'node'`
   - Two projects: one for unit tests (`tests/unit/**/*.test.ts`), one for integration (`tests/integration/**/*.test.ts`)
   - `testTimeout: 5000`
   - No snapshot serializers
   - Each project must include a `transform` entry pointing ts-jest at `tsconfig.test.json` (use the `transform` key, **not** the deprecated `globals` key):
     ```ts
     transform: {
       '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.test.json' }],
     }
     ```

5. Create `playwright.config.ts` with:
    - `baseURL` pointing to a dedicated e2e app port (default `http://localhost:3100`)
   - `testDir: './tests/e2e'`
   - Single project: `chromium`
   - `timeout: 15000` (per test)
   - `actionTimeout: 5000`
   - `use.headless: true`
    - A `webServer` block so Playwright auto-starts the app before tests
    - `webServer.command` should run a dedicated script (e.g. `npm run dev:e2e`)
    - `webServer.url` must match `baseURL`
    - `webServer.reuseExistingServer: !process.env.CI`

    Use this minimal pattern:
    ```ts
    import { defineConfig, devices } from '@playwright/test'

    const E2E_PORT = process.env.E2E_PORT ?? '3100'
    const E2E_BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${E2E_PORT}`

    export default defineConfig({
       testDir: './tests/e2e',
       timeout: 15000,
       webServer: {
          command: 'npm run dev:e2e',
          url: E2E_BASE_URL,
          reuseExistingServer: !process.env.CI,
          timeout: 30000,
       },
       use: {
          baseURL: E2E_BASE_URL,
          actionTimeout: 5000,
          headless: true,
       },
       projects: [
          {
             name: 'chromium',
             use: { ...devices['Desktop Chrome'] },
          },
       ],
    })
    ```

6. Add the following scripts to `package.json`:
   ```json
    "dev:e2e": "node scripts/start-e2e-server.js",
   "test": "jest --testPathPattern=tests/unit",
   "test:int": "jest --testPathPattern=tests/integration",
   "test:e2e": "playwright test",
   "test:all": "npm test && npm run test:int && npm run test:e2e"
   ```

    Keep existing `dev` on port 3000 for manual local runs, and use `dev:e2e` for isolated Playwright runs.

7. Create `scripts/start-e2e-server.js`:
    ```js
    process.env.PORT = process.env.E2E_PORT || process.env.PORT || '3100'

    require('ts-node/register')
    require('../src/index.ts')
    ```

8. Create empty placeholder directories for tests:
   - `tests/unit/`
   - `tests/integration/`
   - `tests/e2e/`

9. Install all required dependencies (run `npm install`).

## Constraints

- Do **not** use `any` TypeScript type in generated config files
- Do **not** generate snapshot tests
- Pin Jest to `^29` and Playwright to `^1.44`
- Keep the config minimal — no coverage thresholds, no reporters beyond the default

## Clarification

If the `package.json` already has a `test` script, ask: "Should I overwrite the existing test script, or add a new one (e.g. `test:unit`)?"
