import { cp, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const html = await readFile('public/index.html', 'utf8')
for (const [, src] of html.matchAll(/<script src="([^"?]+)/g)) {
  await readFile(join('public', src))
}
await cp('public', 'dist', { recursive: true })
