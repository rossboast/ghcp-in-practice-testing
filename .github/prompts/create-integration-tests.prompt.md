---
name: create-integration-tests
description: Generate Supertest integration tests for all API endpoints in the Library app. Asserts explicit HTTP status codes and response shapes. Use when the Express server is available at src/api/server.ts.
model: GPT-5.3-Codex
agent: agent
---

You are generating integration tests for a TypeScript/Node.js Express API using **Supertest**.

## Target

All routes in `src/api/routes/`:
- `books.ts` → `GET /books`, `POST /books`
- `members.ts` → `GET /members`, `POST /members`
- `loans.ts` → `GET /loans`, `POST /loans/borrow`, `POST /loans/return`

## Agreed API contract (do not deviate)

| Method | Path | Success status | Body shape |
|--------|------|---------------|------------|
| `GET` | `/books` | `200` | `Book[]` |
| `POST` | `/books` | **`201`** | Created `Book` |
| `GET` | `/members` | `200` | `Member[]` |
| `POST` | `/members` | **`201`** | Created `Member` |
| `GET` | `/loans` | `200` | `Loan[]` |
| `POST` | `/loans/borrow` | **`201`** | New `Loan` |
| `POST` | `/loans/borrow` (no copies) | `400` | `{ error: string }` |
| `POST` | `/loans/return` | `200` | Updated `Loan` |

## What to generate

Create `tests/integration/api.test.ts`. Cover:

1. `GET /books` returns `200` and an array
2. `POST /books` with valid data returns `201` and the created book
3. `POST /books` with missing title returns `400`
4. `GET /members` returns `200` and an array
5. `POST /members` with valid data returns `201`
6. `GET /loans` returns `200` and an array
7. `POST /loans/borrow` with a valid book + member returns `201`
8. `POST /loans/borrow` when no copies available returns `400` with an error message
9. `POST /loans/return` with a valid loan id returns `200`

## Setup pattern

```typescript
import request from 'supertest'
import { createApp } from '../../src/api/server'

describe('Library API', () => {
  let app: Express.Application

  beforeEach(() => {
    app = createApp() // fresh in-memory store each test
  })
  // ...
})
```

## Constraints

- Use `createApp()` factory so each test gets a **fresh in-memory store**
- Assert both the **status code** and at minimum one field of the response body
- No `any` TypeScript type
- No snapshot assertions
- All tests must run in under 10 seconds

## Clarification

If the server export is not a `createApp()` factory (e.g. it exports a singleton), ask: "Does the server export a factory function for creating a fresh Express app, or a singleton instance?"
