import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const index = readFileSync(join(root, 'index.html'), 'utf8')
const vite = readFileSync(join(root, 'vite.config.ts'), 'utf8')
const packageJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const violations = []

for (const directive of [
  "default-src 'self'",
  "connect-src 'none'",
  "media-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-src 'none'",
]) {
  if (!index.includes(directive)) violations.push(`index.html: missing CSP directive ${directive}`)
}

if (!/sourcemap:\s*false/.test(vite)) violations.push('vite.config.ts: source maps must remain disabled')
if (packageJson.private !== true) violations.push('package.json: demo package must remain private')

const allowedRuntimeDependencies = new Set(['lucide-react', 'react', 'react-dom'])
for (const dependency of Object.keys(packageJson.dependencies ?? {})) {
  if (!allowedRuntimeDependencies.has(dependency)) violations.push(`package.json: unreviewed runtime dependency ${dependency}`)
}

for (const lifecycle of ['preinstall', 'install', 'postinstall', 'prepare']) {
  if (packageJson.scripts?.[lifecycle]) violations.push(`package.json: lifecycle script ${lifecycle} is not allowed`)
}

for (const script of ['dev', 'preview']) {
  if (!packageJson.scripts?.[script]?.includes('--host 127.0.0.1')) {
    violations.push(`package.json: ${script} must bind explicitly to 127.0.0.1`)
  }
}

if (violations.length) {
  console.error('Arcana X static policy: BLOCK')
  for (const violation of violations) console.error(`- ${violation}`)
  process.exit(1)
}

console.log('Arcana X static policy: PASS')
console.log('CSP, local-only preview binding, source-map policy, and dependency boundary are intact.')
