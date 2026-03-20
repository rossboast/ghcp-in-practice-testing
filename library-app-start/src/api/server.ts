import express, { Application } from 'express'
import path from 'path'
import { InMemoryStore } from '../storage/InMemoryStore'
import { LibraryService } from '../services/LibraryService'
import { createBooksRouter } from './routes/books'
import { createMembersRouter } from './routes/members'
import { createLoansRouter } from './routes/loans'

/**
 * createApp returns a fresh Express application with its own in-memory store.
 * Call this once per test run to get an isolated instance (no shared state).
 */
export function createApp(): Application {
  const app = express()
  const store = new InMemoryStore()
  const service = new LibraryService(store)

  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  // Serve static UI files
  app.use(express.static(path.join(__dirname, '../ui/public')))

  // API routes
  app.use('/api/books', createBooksRouter(service))
  app.use('/api/members', createMembersRouter(service))
  app.use('/api/loans', createLoansRouter(service))

  // UI page routes (serve HTML)
  app.get('/books', (_req, res) => {
    res.sendFile(path.join(__dirname, '../ui/views/books.html'))
  })
  app.get('/members', (_req, res) => {
    res.sendFile(path.join(__dirname, '../ui/views/members.html'))
  })
  app.get('/loans', (_req, res) => {
    res.sendFile(path.join(__dirname, '../ui/views/loans.html'))
  })

  // Root redirect
  app.get('/', (_req, res) => {
    res.redirect('/books')
  })

  return app
}
