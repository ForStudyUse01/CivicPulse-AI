// Puts the rendered page into dist/index.html so text paints before any JavaScript runs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.js')
const file = new URL('../dist/index.html', import.meta.url)
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('prerender: <!--app--> marker missing from dist/index.html')
writeFileSync(file, html.replace('<!--app-->', () => render()))
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })
