import { Router, Request, Response } from 'express'
import { LibraryService } from '../../services/LibraryService'

export function createBooksRouter(service: LibraryService): Router {
  const router = Router()

  router.get('/', (_req: Request, res: Response) => {
    const books = service.listBooks()
    res.status(200).json(books)
  })

  router.post('/', (req: Request, res: Response) => {
    try {
      const book = service.addBook(req.body)
      res.status(201).json(book)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      res.status(400).json({ error: message })
    }
  })

  return router
}
