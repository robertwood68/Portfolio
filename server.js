
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const PORT = process.env.PORT || 8814
const DIST_DIR = path.join(__dirname, 'dist')

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
}

const server = http.createServer((req, res) => {
  const requestPath = decodeURIComponent(
    new URL(req.url, 'http://localhost').pathname
  )

  const requestedFile = requestPath === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.resolve(DIST_DIR, `.${requestPath}`)

  if (!requestedFile.startsWith(`${DIST_DIR}${path.sep}`) &&
      requestedFile !== path.join(DIST_DIR, 'index.html')) {
    res.writeHead(403)
    return res.end('Forbidden')
  }

  const serveFile = (filePath) => {
    fs.stat(filePath, (error, stats) => {
      if (error || !stats.isFile()) {
        res.writeHead(404)
        return res.end('Not Found')
      }

      const contentType =
        MIME_TYPES[path.extname(filePath).toLowerCase()] ||
        'application/octet-stream'

      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stats.size
      })

      if (req.method === 'HEAD') {
        return res.end()
      }

      fs.createReadStream(filePath).pipe(res)
    })
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405)
    return res.end('Method Not Allowed')
  }

  fs.stat(requestedFile, (error, stats) => {
    if (!error && stats.isFile()) {
      return serveFile(requestedFile)
    }

    serveFile(path.join(DIST_DIR, 'index.html'))
  })
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${PORT}`)
})
