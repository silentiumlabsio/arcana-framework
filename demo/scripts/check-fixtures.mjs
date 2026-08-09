import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const fixturesRoot = join(root, 'fixtures')
const requiredMode = 'DEMO DATA — NO NETWORK ACTIVITY'
const targetKeys = new Set(['target', 'endpoint', 'host', 'hostname', 'address', 'url', 'value'])
const blockedKey = /^(?:password|passwd|secret|token|cookie|api[_-]?key|private[_-]?key|access[_-]?key|session)$/i
const sha256 = /^[a-f0-9]{64}$/
const violations = []

function allowedHostname(hostname) {
  const normalized = hostname.toLowerCase().replace(/\.$/, '')
  return normalized === 'example.com' || normalized.endsWith('.example.com')
}

function allowedIp(value) {
  const address = value.split('/')[0]
  return /^(?:192\.0\.2|198\.51\.100|203\.0\.113)\.(?:[0-9]{1,3})$/.test(address)
}

function inspectTarget(value, location) {
  const urls = value.match(/https?:\/\/[^\s"'<>]+/gi) ?? []
  for (const candidate of urls) {
    let hostname
    try {
      hostname = new URL(candidate).hostname
    } catch {
      violations.push(`${location}: invalid URL`)
      continue
    }
    if (!allowedHostname(hostname) && !allowedIp(hostname)) {
      violations.push(`${location}: URL host is not reserved example data`)
    }
  }

  const ips = value.match(/(?<![0-9])(?:[0-9]{1,3}\.){3}[0-9]{1,3}(?:\/[0-9]{1,2})?(?![0-9])/g) ?? []
  for (const candidate of ips) {
    if (!allowedIp(candidate)) violations.push(`${location}: address is not in a documentation range`)
  }

  if (!urls.length && !ips.length) {
    const candidate = value.split(':')[0]
    if (candidate.includes('.') && !allowedHostname(candidate)) {
      violations.push(`${location}: hostname is not under example.com`)
    }
  }
}

function inspect(value, location, key = '') {
  if (Array.isArray(value)) {
    value.forEach((item, index) => inspect(item, `${location}[${index}]`, key))
    return
  }

  if (value && typeof value === 'object') {
    for (const [childKey, childValue] of Object.entries(value)) {
      if (blockedKey.test(childKey)) violations.push(`${location}.${childKey}: credential-like field is prohibited`)
      inspect(childValue, `${location}.${childKey}`, childKey)
    }
    return
  }

  if (typeof value !== 'string') return
  if (targetKeys.has(key)) inspectTarget(value, location)
  if (key === 'sha256' && !sha256.test(value)) violations.push(`${location}: invalid SHA-256 value`)
  if (/BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/.test(value)) violations.push(`${location}: private key material is prohibited`)
}

const fixtureFiles = readdirSync(fixturesRoot).filter((name) => name.endsWith('.json')).sort()
if (!fixtureFiles.length) violations.push('fixtures: no JSON fixture files found')

for (const name of fixtureFiles) {
  const path = join(fixturesRoot, name)
  let fixture
  try {
    fixture = JSON.parse(readFileSync(path, 'utf8'))
  } catch (error) {
    violations.push(`${name}: invalid JSON (${error.message})`)
    continue
  }

  if (fixture.mode !== requiredMode) violations.push(`${name}.mode: missing exact demo safety label`)
  inspect(fixture, name)
}

if (violations.length) {
  console.error('Arcana X fixture boundary: BLOCK')
  for (const violation of violations) console.error(`- ${violation}`)
  process.exit(1)
}

console.log('Arcana X fixture boundary: PASS')
console.log(`${fixtureFiles.length} fixture files use explicit demo labels, reserved targets, and safe fields.`)
