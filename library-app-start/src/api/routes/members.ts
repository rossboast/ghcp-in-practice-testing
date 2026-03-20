import { Router, Request, Response } from 'express'
import { LibraryService } from '../../services/LibraryService'

export function createMembersRouter(service: LibraryService): Router {
  const router = Router()

  router.get('/', (_req: Request, res: Response) => {
    const members = service.listMembers()
    res.status(200).json(members)
  })

  router.post('/', (req: Request, res: Response) => {
    try {
      const member = service.addMember(req.body)
      res.status(201).json(member)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      res.status(400).json({ error: message })
    }
  })

  return router
}
