// Injects server-rendered HTML into the built pages so content is visible without JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

for (const [page, file] of [['home', 'dist/index.html'], ['festivals', 'dist/festivals/index.html']]) {
  const path = resolve(root, file)
  const html = readFileSync(path, 'utf8')
  if (!html.includes('<!--app-->')) throw new Error(`Missing <!--app--> in ${file}`)
  writeFileSync(path, html.replace('<!--app-->', render(page)))
  console.log(`prerendered ${file}`)
}
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
