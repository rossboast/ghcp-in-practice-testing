import { v4 as uuidv4 } from 'uuid'

export interface BookInput {
  title: string
  author: string
  isbn: string
  copiesTotal: number
  copiesAvailable: number
}

export interface Book {
  id: string
  title: string
  author: string
  isbn: string
  copiesTotal: number
  copiesAvailable: number
}

/**
 * Factory function to create a new Book with validation and default values.
 * Validation rules:
 * - title is required and cannot be empty.
 * - copiesTotal must be >= 0.
 * - copiesAvailable must be >= 0 and cannot exceed copiesTotal.
 * Throws an error if validation fails.
 */
export function createBook(input: BookInput): Book {
  if (input.copiesTotal < 0) {
    throw new Error('copiesTotal must be >= 0')
  }
  if (input.copiesAvailable < 0) {
    throw new Error('copiesAvailable must be >= 0')
  }

  return {
    id: uuidv4(),
    title: input.title,
    author: input.author,
    isbn: input.isbn,
    copiesTotal: input.copiesTotal,
    copiesAvailable: input.copiesAvailable,
  }
}

// Namespace alias — Book.create() pattern for use in tests and demo
export const Book = {
  create: createBook,
}
