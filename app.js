const fs = require('fs')
const path = require('path')
const express = require('express')

const createApp = ({ distDir = path.resolve(__dirname, 'dist') } = {}) => {
  const app = express()

  app.disable('x-powered-by')

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'SAMEORIGIN')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    next()
  })

  app.get('/health', (req, res) => {
    res.status(200).send('ok')
  })

  app.use(express.static(distDir))

  app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Not found' })
  })

  // SPA client-side routing fallback for direct visits and page refreshes
  app.get('*', (req, res, next) => {
    const indexPath = path.join(distDir, 'index.html')
    if (!fs.existsSync(indexPath)) {
      res.status(404).send('Not found')
      return
    }
    res.sendFile(indexPath, (err) => {
      if (err) {
        next(err)
      }
    })
  })

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    // eslint-disable-next-line no-console
    console.error('Unhandled server error:', err.message)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  return app
}

const app = createApp()

if (require.main === module) {
  // get the port from env variable
  const PORT = process.env.PORT || 5000

  const server = app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`server started on port ${PORT}`)
  })

  const shutdown = () => {
    server.close(() => {
      process.exit(0)
    })
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

module.exports = { app, createApp }
