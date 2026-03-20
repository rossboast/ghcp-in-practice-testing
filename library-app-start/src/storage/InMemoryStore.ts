import { Book } from '../domain/Book'
import { Member } from '../domain/Member'
import { Loan } from '../domain/Loan'

export interface Store {
  // Books
  saveBook(book: Book): void
  findBook(id: string): Book | undefined
  listBooks(): Book[]
  updateBook(book: Book): void

  // Members
  saveMember(member: Member): void
  findMember(id: string): Member | undefined
  listMembers(): Member[]

  // Loans
  saveLoan(loan: Loan): void
  findLoan(id: string): Loan | undefined
  listLoans(): Loan[]
  updateLoan(loan: Loan): void
  getActiveLoans(memberId: string): Loan[]
}

export class InMemoryStore implements Store {
  private books: Map<string, Book> = new Map()
  private members: Map<string, Member> = new Map()
  private loans: Map<string, Loan> = new Map()

  // Books
  saveBook(book: Book): void {
    this.books.set(book.id, book)
  }

  findBook(id: string): Book | undefined {
    return this.books.get(id)
  }

  listBooks(): Book[] {
    return Array.from(this.books.values())
  }

  updateBook(book: Book): void {
    this.books.set(book.id, book)
  }

  // Members
  saveMember(member: Member): void {
    this.members.set(member.id, member)
  }

  findMember(id: string): Member | undefined {
    return this.members.get(id)
  }

  listMembers(): Member[] {
    return Array.from(this.members.values())
  }

  // Loans
  saveLoan(loan: Loan): void {
    this.loans.set(loan.id, loan)
  }

  findLoan(id: string): Loan | undefined {
    return this.loans.get(id)
  }

  listLoans(): Loan[] {
    return Array.from(this.loans.values())
  }

  updateLoan(loan: Loan): void {
    this.loans.set(loan.id, loan)
  }

  getActiveLoans(memberId: string): Loan[] {
    return Array.from(this.loans.values()).filter(
      (l) => l.memberId === memberId && l.returnedAt === undefined
    )
  }
}
