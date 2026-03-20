---
name: create-e2e-tests
description: Generate Playwright end-to-end tests for the Library app UI pages (/books, /members, /loans). One test per page. Uses data-testid selectors. Must complete in under 15 seconds total.
model: GPT-5.3-Codex
agent: agent
---

You are generating Playwright end-to-end tests for a minimal Express-served HTML application.

## Target pages

| Page | URL | Purpose |
|------|-----|---------|
| Books | `/books` | List books; add book form |
| Members | `/members` | List members; add member form |
| Loans | `/loans` | List loans; borrow form; return action |

## What to generate

Create `tests/e2e/library.spec.ts` with **one `test()` per page** (3 tests total):

### Books page test
- Navigate to `/books`
- Assert page has heading "Books" (or `data-testid="page-title"`)
- Assert the add-book form is present (`data-testid="add-book-form"`)
- Fill in title, author, isbn, copiesTotal (use `1`)
- Submit the form
- Assert the new book title appears in the list (`data-testid="book-list"`)

### Members page test
- Navigate to `/members`
- Assert page has heading "Members"
- Assert the add-member form is present (`data-testid="add-member-form"`)
- Fill in name
- Submit the form
- Assert the new member name appears in the list

### Loans page test
- Navigate to `/loans`
- Assert page has heading "Loans"
- Assert the borrow form is present (`data-testid="borrow-form"`)

## Selector strategy

Use `data-testid` attributes in preference to CSS classes or text selectors. Example:
```typescript
await page.getByTestId('add-book-form').waitFor()
await page.getByTestId('book-title-input').fill('Dune')
```

If a `data-testid` is missing from the HTML, note which element needs the attribute added and add it to the HTML template.

## Setup

```typescript
import { test, expect } from '@playwright/test'
// baseURL is set in playwright.config.ts → no need to specify full URL
```

## Constraints

- **3 tests total** (one per page)
- All tests must complete in **under 15 seconds total**
- Use `getByTestId()` selectors only — no CSS, no `getByText()` for form elements
- Do not use `page.waitForTimeout()` — use `waitFor()` on locators instead
- No snapshot assertions
- `headless: true` (set in config, not in the tests)

## Clarification

If `data-testid` attributes are not present in the rendered HTML, ask: "Should I add `data-testid` attributes to the HTML templates, or use an alternative selector strategy?"
