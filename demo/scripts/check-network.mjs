import { readFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'

const root = resolve(new URL('..', import.meta.url).pathname.replace(/^\/(?:[A-Za-z]:)/, (match) => match.slice(1)))
const sourceRoot = join(root, 'src')
const allowedExtensions = new Set(['.ts', '.tsx', '.css', '.json', '.html'])

const blocked = [
  { label: 'browser request API', pattern: /\bfetch\s*\(/ },
  { label: 'XML request API', pattern: /\bXMLHttpRequest\b/ },
  { label: 'web socket API', pattern: /\bWebSocket\b/ },
  { label: 'server event API', pattern: /\bEventSource\b/ },
  { label: 'beacon API', pattern: /\bsendBeacon\b/ },
  { label: 'remote URL', pattern: /https?:\/\//i },
  { label: 'child process import', pattern: /node:child_process|child_process/ },
  { label: 'network module import', pattern: /node:(?:net|tls|http|https|dgram)|from\s+['"](?:net|tls|http|https|dgram)['"]/ },
]

function filesUnder(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name)
    return statSync(path).isDirectory() ? filesUnder(path) : [path]
  })
}

const violations = []
for (const file of filesUnder(sourceRoot)) {
  if (!allowedExtensions.has(extname(file))) continue
  const text = readFileSync(file, 'utf8')
  for (const rule of blocked) {
    if (rule.pattern.test(text)) violations.push(`${relative(root, file)}: ${rule.label}`)
  }
}

const packageJson = readFileSync(join(root, 'package.json'), 'utf8')
for (const dependency of ['axios', 'got', 'node-fetch', 'playwright', 'puppeteer', 'socket.io', 'ws', 'nmap', 'nuclei']) {
  if (new RegExp(`"${dependency}"\\s*:`).test(packageJson)) {
    violations.push(`package.json: blocked networking or execution dependency ${dependency}`)
  }
}

if (violations.length) {
  console.error('Arcana X network boundary: BLOCK')
  for (const violation of violations) console.error(`- ${violation}`)
  process.exit(1)
}

console.log('Arcana X network boundary: PASS')
console.log('Static source contains no blocked networking, remote URL, socket, or child-process patterns.')
