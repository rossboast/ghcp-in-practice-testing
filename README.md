# GitHub Copilot for Testing — Prompts, Agents & Example Application

Reusable GitHub Copilot **prompt files** and **custom agents** for generating tests, plus an example TypeScript application to try them on.

The prompts encode testing strategies at various levels of the test pyramid (e.g. unit, integration, e2e) as repeatable Github Copilot workflows. The agents implement a full BDD pipeline — from scenario planning through test writing to production code. Together they demonstrate how to use Copilot to generate tests that are aligned to **your design and your testing conventions and standards**.

---

## What's in this repo

| Asset | Purpose |
|---|---|
| `.github/prompts/setup-tests.prompt.md` | Bootstrap test frameworks (Jest, SuperTest & Playwright) test configuration |
| `.github/prompts/create-unit-tests.prompt.md` | Generate focused unit tests for a class or function aswell as writing tests before the implementation code |
| `.github/prompts/create-integration-tests.prompt.md` | Generate Supertest API integration tests |
| `.github/prompts/create-e2e-tests.prompt.md` | Generate Playwright end-to-end tests |
| `.github/agents/test-reviewer.agent.md` | Review tests for missing edge cases, brittle assertions, over-mocking. Uses a different model to that used by the prompts for a second opinion |
| `.github/agents/bdd-planner.agent.md` | Convert BDD scenarios (Given/When/Then) into a test plan |
| `.github/agents/bdd-test-writer.agent.md` | Write failing tests from a BDD plan (red phase) |
| `.github/agents/bdd-implementer.agent.md` | Implement production code to make BDD tests pass (green phase) |
| `docs/LIBRARY_APP.md` | Design document — domain model, business rules, API contract |
| `bdd-test-scenarios.md` | Example BDD scenarios for the library app |
| `library-app-start/` | Example TypeScript/Express application |

---

## Quick start

### Prerequisites

- **Node.js 20 LTS** or later
- **VS Code** with the [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) extension
- A GitHub Copilot subscription

### Try it on the example app

```bash
cd library-app-start
npm install
npm run dev          # starts the app on http://localhost:3000
```

The app starts with **no tests**. Use the prompts to generate them and generate them according to consistent conventions that align with your testing standards:

1. **`/setup-tests`** — configures Jest and Playwright, creates test directories, adds npm scripts
2. **`/create-unit-tests`** — generate unit tests for a domain class (try it on `Book.ts`)
3. **`/create-integration-tests`** — generate Supertest tests for the API endpoints
4. **`/create-e2e-tests`** — generate Playwright tests for the UI pages

After setup, run tests with:

```bash
npm test              # unit tests
npm run test:int      # integration tests
npm run test:e2e      # e2e tests (Playwright)
npm run test:all      # all of the above
```

### Try the BDD workflow

1. Open `test-scenarios.md` — it contains example BDD scenarios
2. Ask the **`@bdd-planner`** agent to create a test plan from the scenarios
3. Ask the **`@bdd-test-writer`** agent to implement the plan as failing tests
4. Ask the **`@bdd-implementer`** agent to write the production code that makes them pass

### Try the test reviewer

After generating tests, ask the **`@test-reviewer`** agent to review them. It checks for missing edge cases, brittle assertions, over-mocking, and clarity issues — and produces a numbered checklist of suggested improvements.

---

## How to adapt for your project

This repo is a working example. The prompts and agents are designed to be copied into your own project and tailored to your stack.

### Step 1: Create a design document

The most important pattern in this repo is having a **design document** (`docs/LIBRARY_APP.md`) that captures your domain model, business rules, and API contracts. This is the single source of truth for what your application *should* do.

When your prompts and agents can reference a design document, Copilot validates generated tests against your **specification** — not just the current implementation. This is how you catch gaps where documented behaviour isn't yet implemented.

You can also capture your **test standards and conventions** in the prompt and agent files, either directly, or referencing another markdown document that captures what to test, what format to follow, examples of good tests, etc. Look at the example prompts and agents for examples.

In your prompts, reference your design doc with `#file:`:

```markdown
Refer to the design document at #file:docs/LIBRARY_APP.md for business rules and API contracts.
```

The integration test prompt in this repo (`create-integration-tests.prompt.md`) embeds the API contract table directly. The unit test prompt (`create-unit-tests.prompt.md`) includes a **Documentation Gap Detection** section that compares documented behaviour against implementation — tests for gaps are marked as intentionally failing.

### Step 2: Copy and tailor the prompt files

1. Copy `.github/prompts/` and `.github/agents/` into your repository
2. Update framework references to match your stack:

   | This repo (TypeScript) | Python | Java | C# |
   |---|---|---|---|
   | Jest | pytest | JUnit 5 | xUnit / NUnit |
   | Supertest | httpx / requests | REST Assured | WebApplicationFactory |
   | Playwright | Playwright for Python | Playwright for Java | Playwright for .NET |
   | ts-jest | — | — | — |

3. Update the `model` field in the YAML frontmatter to your preferred model
4. Replace app-specific references (routes, domain classes, file paths) with your own
5. Adjust constraints (number of tests, timeout limits, selector strategies) to suit your project

### Step 3: Adapt the agents

The agents (test-reviewer, BDD pipeline) are largely **language-agnostic** — they explore your codebase dynamically using tools like `readFile`, `textSearch`, and `codebase`. Review each agent file and update any framework-specific instructions (e.g., the test-reviewer mentions Jest patterns; swap for your framework's equivalents).

The BDD pipeline works as a chain:
1. **`@bdd-planner`** → produces a test plan (no code)
2. **`@bdd-test-writer`** → writes failing tests from the plan (does not modify `src/`)
3. **`@bdd-implementer`** → implements production code to make tests pass (does not modify tests)

This separation enforces the red → green → refactor discipline.

**Note: Some agents and prompts may have artifical constraints around execution time for demo purposes; review these while tailoring for your projects.**

---

## Creating your own prompt and agent files

### Prompt files (`.github/prompts/*.prompt.md`)

Prompt files are Markdown files with YAML frontmatter that define reusable, shareable Copilot workflows. They live in `.github/prompts/` and can be invoked as `/prompt-name` in VS Code Chat, or from the Copilot CLI.

**Structure:**

```yaml
---
name: my-prompt
description: What this prompt does
model: <your preferred model>
agent: agent
---

Your instructions to Copilot go here in Markdown.
```

**Tips for effective prompts:**

- **Use constraints** — tell Copilot what you *don't* want: "No snapshots. No `any`. Generate ≤ 8 tests."
- **Provide examples** — show what a good test looks like in your codebase so Copilot matches your style
- **Scope the output** — specify file paths, test counts, and time limits
- **Include clarification questions** — add a `## Clarification` section so the prompt asks before guessing (see `setup-tests.prompt.md` for an example)
- **Reference context** — use `#file:` to pull in design docs, existing tests, or source files

You can also use **`/create-prompt`** in VS Code to generate a new prompt file scaffold interactively and for example, to make prompts for other programming languages and runtimes (e.g. Python, Java, etc).

### Agent files (`.github/agents/*.agent.md`)

Agent files define custom Copilot agents with specific roles, tools, and behaviors. They live in `.github/agents/` and are invoked as `@agent-name` in VS Code Chat.

**Structure:**

```yaml
---
name: my-agent
description: What this agent does
model: <your preferred model>
tools: ['codebase', 'readFile', 'fileSearch', 'textSearch', ...]
---

Your agent's system prompt goes here in Markdown.
```

Agents can chain with prompts — for example, an agent could be instructed to run `/create-unit-tests` as part of its workflow.

### Further reading

- [Customizing Copilot with prompt files](https://docs.github.com/en/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot)
- [Creating custom Copilot agents](https://docs.github.com/en/copilot/customizing-copilot/building-copilot-agent-mode-agents)

---

## Adapting for other languages and platforms

The testing patterns in this repo — AAA (Arrange/Act/Assert), boundary testing, contract assertions, documentation gap detection, BDD workflows — are **universal**. Only the framework syntax changes.

To adapt a prompt for a different language, you can even ask Copilot itself:

> "Rewrite this prompt file for pytest instead of Jest, keeping the same test generation strategy and constraints."

The agents are designed to explore your codebase dynamically, so they work across languages without modification — though you may want to update framework-specific examples in their instructions.

---

## Example app reference

The example app in `library-app-start/` is a minimal TypeScript/Express application with a domain layer (Book, Member, Loan), a service layer (LibraryService), an in-memory store, REST API routes, and simple HTML pages.

See [`docs/LIBRARY_APP.md`](docs/LIBRARY_APP.md) for the full domain model, business rules, and API contract.

The app is intentionally simple and has **known validation gaps** — for example, `Book.create()` does not validate empty titles or check that `copiesAvailable <= copiesTotal`. This is deliberate: when you generate unit tests with `/create-unit-tests`, Copilot detects these gaps and produces failing tests that expose real issues. This demonstrates how test generation can uncover bugs, not just achieve coverage.
