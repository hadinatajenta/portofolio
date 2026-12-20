/**
 * Check the prerendered pages in dist/ for the SEO rules in _shared/seo.md.
 * Run after `npm run build`:  npm run check:seo
 * Prints one line per problem and exits 1 if there are any.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { resolve, relative, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = resolve(ROOT, 'dist')
const SITE = 'https://hadinata.me'

if (!existsSync(DIST)) {
  console.error('dist/ not found: run `npm run build` first')
  process.exit(1)
}

// the prerendered pages: dist/**/index.html (flat *.html aliases are copies)
function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === 'assets' || name.startsWith('.') ? [] : pages(path)
    return name === 'index.html' ? [path] : []
  })
}

const problems = []
for (const file of pages(DIST)) {
  const page = '/' + relative(DIST, dirname(file)).replace(/\\/g, '/')
  const html = readFileSync(file, 'utf8')
  const head = html.split('</head>')[0]
  const body = html.split('<body')[1] ?? ''
  const say = (msg) => problems.push(`${page}: ${msg}`)

  const titles = head.match(/<title>([^<]*)<\/title>/g) ?? []
  if (titles.length !== 1) say(`expected 1 <title>, found ${titles.length}`)
  const title = titles[0]?.replace(/<\/?title>/g, '') ?? ''
  if (title.length > 65) say(`title is ${title.length} characters (keep under 65)`)

  const keys = [...head.matchAll(/<meta[^>]*?(?:name|property)="([^"]+)"/g)].map((m) => m[1])
  const dupes = keys.filter((k, i) => keys.indexOf(k) !== i)
  if (dupes.length) say(`duplicate meta: ${[...new Set(dupes)].join(', ')}`)

  const description = head.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1]
    ?? head.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/)?.[1]
  if (!description) say('missing meta description')
  else if (description.length > 170) say(`description is ${description.length} characters (keep under 170)`)

  for (const key of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) {
    if (!keys.includes(key)) say(`missing ${key}`)
  }

  const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head)
  const canonicals = [...head.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/g)].map((m) => m[1])
  if (!noindex) {
    const expected = SITE + (page === '/' ? '/' : page)
    if (canonicals.length !== 1) say(`expected 1 canonical, found ${canonicals.length}`)
    else if (canonicals[0] !== expected) say(`canonical ${canonicals[0]} should be ${expected}`)
  }

  for (const [, json] of head.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json)
    } catch {
      say('JSON-LD block does not parse')
    }
  }

  const h1s = body.match(/<h1[\s>]/g) ?? []
  if (h1s.length !== 1) say(`expected 1 <h1>, found ${h1s.length}`)

  for (const [img] of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="[^"]+"/.test(img)) say(`image without alt text: ${img.slice(0, 80)}`)
  }
}

if (problems.length) {
  console.log(problems.join('\n'))
  process.exit(1)
}
console.log(`check-seo: ${pages(DIST).length} pages pass`)
