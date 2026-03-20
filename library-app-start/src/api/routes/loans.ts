import { Router, Request, Response } from 'express'
import { LibraryService } from '../../services/LibraryService'

export function createLoansRouter(service: LibraryService): Router {
  const router = Router()

  router.get('/', (_req: Request, res: Response) => {
    const loans = service.listLoans()
    res.status(200).json(loans)
  })

  router.post('/borrow', (req: Request, res: Response) => {
    try {
      const { memberId, bookId } = req.body as { memberId: string; bookId: string }
      const loan = service.borrowBook(memberId, bookId)
      res.status(201).json(loan)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      res.status(400).json({ error: message })
    }
  })

  router.post('/return', (req: Request, res: Response) => {
    try {
      const { loanId } = req.body as { loanId: string }
      const loan = service.returnBook(loanId)
      res.status(200).json(loan)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      res.status(400).json({ error: message })
    }
  })

  return router
}
