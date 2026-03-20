# Library App — Design Reference

## Domain model

```mermaid
erDiagram
    BOOK {
        string id
        string title
        string author
        string isbn
        int copiesTotal
        int copiesAvailable
    }
    MEMBER {
        string id
        string name
    }
    LOAN {
        string id
        string bookId
        string memberId
        datetime borrowedAt
        datetime dueAt
        datetime returnedAt
    }

    LOAN }o--|| BOOK : "borrows"
    LOAN }o--|| MEMBER : "taken by"
```

---

## Borrow flow (business rules)

```mermaid
flowchart TD
    A([Member requests borrow]) --> B{copiesAvailable > 0?}
    B -- No --> R1([❌ Reject: No copies available])
    B -- Yes --> C{activeLoans < 3?}
    C -- No --> R2([❌ Reject: Max loans reached])
    C -- Yes --> D[Create Loan record]
    D --> E[Decrement copiesAvailable]
    E --> F([✅ Loan confirmed])
```

---

## Business rules (summary)

| Rule | Detail |
|------|--------|
| Availability check | Cannot borrow if `copiesAvailable === 0` |
| Max active loans | Member may not hold more than **3** active loans simultaneously |
| Due date | `borrowedAt + 14 days` |

---

## API contract

| Method | Path | Success status | Notes |
|--------|------|---------------|-------|
| `GET` | `/books` | `200` | Returns array |
| `POST` | `/books` | **`201`** | Returns created book |
| `GET` | `/members` | `200` | Returns array |
| `POST` | `/members` | **`201`** | Returns created member |
| `GET` | `/loans` | `200` | Returns array |
| `POST` | `/loans/borrow` | **`201`** | Returns new loan; errors 400 if rules violated |
| `POST` | `/loans/return` | `200` | Returns updated loan |

---

## App layer map

```
library-app-start/src/
├── domain/          ← pure TypeScript classes (Book, Member, Loan) — unit test here
├── services/        ← LibraryService — business logic — unit test here
├── storage/         ← InMemoryStore — no DB; good for integration tests
├── api/             ← Express routes — integration test here (Supertest)
└── ui/              ← simple HTML pages served by Express — e2e test here (Playwright)
```
