import { createApp } from './api/server'

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000

const app = createApp()

app.listen(PORT, () => {
  console.log(`Library app running at http://localhost:${PORT}`)
})
