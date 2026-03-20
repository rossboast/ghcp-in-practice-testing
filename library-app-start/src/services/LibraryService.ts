import { Book, BookInput } from '../domain/Book'
import { Member, MemberInput } from '../domain/Member'
import { Loan, createLoan } from '../domain/Loan'
import { Store } from '../storage/InMemoryStore'

export const MAX_ACTIVE_LOANS = 3

export class LibraryService {
  constructor(private readonly store: Store) {}

  // --- Books ---

  addBook(input: BookInput): Book {
    const book = Book.create(input)
    this.store.saveBook(book)
    return book
  }

  listBooks(): Book[] {
    return this.store.listBooks()
  }

  // --- Members ---

  addMember(input: MemberInput): Member {
    const member = Member.create(input)
    this.store.saveMember(member)
    return member
  }

  listMembers(): Member[] {
    return this.store.listMembers()
  }

  // --- Loans ---

  listLoans(): Loan[] {
    return this.store.listLoans()
  }

  borrowBook(memberId: string, bookId: string): Loan {
    const book = this.store.findBook(bookId)
    if (!book) {
      throw new Error(`Book not found: ${bookId}`)
    }

    if (book.copiesAvailable === 0) {
      throw new Error('No copies available')
    }

    const member = this.store.findMember(memberId)
    if (!member) {
      throw new Error(`Member not found: ${memberId}`)
    }

    const activeLoans = this.store.getActiveLoans(memberId)
    if (activeLoans.length >= MAX_ACTIVE_LOANS) {
      throw new Error('Max loans reached')
    }

    const loan = createLoan({ bookId, memberId })
    this.store.saveLoan(loan)

    const updatedBook: Book = {
      ...book,
      copiesAvailable: book.copiesAvailable - 1,
    }
    this.store.updateBook(updatedBook)

    return loan
  }

  returnBook(loanId: string): Loan {
    const loan = this.store.findLoan(loanId)
    if (!loan) {
      throw new Error(`Loan not found: ${loanId}`)
    }

    if (loan.returnedAt !== undefined) {
      throw new Error('Loan already returned')
    }

    const book = this.store.findBook(loan.bookId)
    if (!book) {
      throw new Error(`Book not found: ${loan.bookId}`)
    }

    const returnedLoan: Loan = {
      ...loan,
      returnedAt: new Date(),
    }
    this.store.updateLoan(returnedLoan)

    const updatedBook: Book = {
      ...book,
      copiesAvailable: book.copiesAvailable + 1,
    }
    this.store.updateBook(updatedBook)

    return returnedLoan
  }
}
