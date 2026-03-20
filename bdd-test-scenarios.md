Scenario: Member tries to return a book they didn't borrow
  Given a member with no active loans
  When they try to return a book
  Then the system rejects it with "Loan not found"

Scenario: Member returns an overdue book
  Given a member has a loan that passed its due date
  When they return the book
  Then the loan is marked as returned late

Scenario: Member searches for a book that doesn't exist
  When a member searches for a non-existent ISBN
  Then the system returns "Book not found"