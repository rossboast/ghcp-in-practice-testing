import { v4 as uuidv4 } from 'uuid'

export interface LoanInput {
  bookId: string
  memberId: string
  borrowedAt?: Date
}

export interface Loan {
  id: string
  bookId: string
  memberId: string
  borrowedAt: Date
  dueAt: Date
  returnedAt?: Date
}

/**
 * Calculate the due date for a loan.
 * Due date = borrowedAt + 14 calendar days.
 * Does not mutate the input date.
 */
export function calculateDueDate(borrowedAt: Date): Date {
  const due = new Date(borrowedAt.getTime())
  due.setDate(due.getDate() + 14)
  return due
}

export function createLoan(input: LoanInput): Loan {
  const borrowedAt = input.borrowedAt ?? new Date()
  return {
    id: uuidv4(),
    bookId: input.bookId,
    memberId: input.memberId,
    borrowedAt,
    dueAt: calculateDueDate(borrowedAt),
    returnedAt: undefined,
  }
}

export const Loan = {
  create: createLoan,
  calculateDueDate,
}
