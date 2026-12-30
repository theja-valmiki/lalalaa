for (const port of [5432, 6379, 8080, 3000, 3001, 8081]) {
  const server = require('node:net').createServer()
  server.on('error', (e) => {
    console.error(port, e.code)
    process.exitCode = 1
  })
  server.listen(port, () => {
    console.log(port, 'available')
    server.close()
  })
}
