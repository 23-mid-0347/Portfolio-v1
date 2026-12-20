import { defineConfig } from 'vite'
export default defineConfig({
  appType: 'mpa',
  build: { rollupOptions: { input: ['index.html', '404.html', 'resume.html'] } },
  plugins: [
    {
      name: 'track-limits',
      configureServer: serve404,
      configurePreviewServer: serve404,
    },
  ],
})
function serve404(server) {
  return () =>
    server.middlewares.use(async (req, res, next) => {
      if (['/', '/index.html', '/resume.html', '/404.html'].includes(req.url.split('?')[0]))
        return next()
      if (!req.headers.accept?.includes('text/html')) return next()
      const { readFile } = await import('node:fs/promises')
      const dir = server.transformIndexHtml ? '.' : 'dist'
      const html = await readFile(dir + '/404.html', 'utf8')
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(html)
    })
}
