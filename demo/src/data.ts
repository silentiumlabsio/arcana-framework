import activityFixture from '../fixtures/activity.json'
import evidenceFixture from '../fixtures/evidence.json'
import findingsFixture from '../fixtures/findings.json'
import projectFixture from '../fixtures/project.json'
import type { EvidenceArtifact, Finding } from './types'

export const project = {
  ...projectFixture,
  name: 'Northstar External Baseline',
  owner: 'Assessment Team',
  window: '08–12 Aug 2026',
  risk: 'Controlled',
}

export const targets = [
  { target: 'example.com', type: 'Domain', status: 'Approved', source: 'Contract scope', added: '08 Aug 2026' },
  { target: 'portal.example.com', type: 'Hostname', status: 'Approved', source: 'Contract scope', added: '08 Aug 2026' },
  { target: '203.0.113.0/24', type: 'CIDR', status: 'Approved', source: 'Scope addendum', added: '08 Aug 2026' },
  { target: '198.51.100.0/24', type: 'CIDR', status: 'Blocked', source: 'Explicit exclusion', added: '08 Aug 2026' },
]

export const profiles = [
  {
    id: 'external-full',
    name: 'Full Authorized External Baseline',
    detail: 'Conservative external evidence workflow across explicitly approved targets.',
    stages: ['Scope preflight', 'Passive recon', 'DNS posture', 'HTTP/TLS posture', 'Service baseline', 'Evidence seal'],
    mode: 'Controlled',
    duration: '18–26 min',
  },
  {
    id: 'web',
    name: 'Authorized Web Baseline',
    detail: 'Web-facing DNS, HTTP, TLS, and response-evidence workflow.',
    stages: ['Scope preflight', 'DNS posture', 'HTTP posture', 'TLS posture', 'Evidence seal'],
    mode: 'Controlled',
    duration: '8–14 min',
  },
  {
    id: 'infra',
    name: 'External Infrastructure Baseline',
    detail: 'Approved infrastructure inventory and service posture review.',
    stages: ['Scope preflight', 'Address inventory', 'Service baseline', 'TLS posture', 'Evidence seal'],
    mode: 'Restricted',
    duration: '14–20 min',
  },
  {
    id: 'passive',
    name: 'Passive Reconnaissance',
    detail: 'Fixture-mode discovery leads with no automatic follow-up.',
    stages: ['Scope preflight', 'Passive sources', 'Lead normalization', 'Review queue'],
    mode: 'Passive',
    duration: '4–7 min',
  },
  {
    id: 'ics',
    name: 'ICS Safe Baseline',
    detail: 'Whitelisted, non-destructive evidence stages for approved lab assets.',
    stages: ['Safety preflight', 'Scope confirmation', 'Safe identification', 'Evidence seal'],
    mode: 'Restricted',
    duration: '6–10 min',
  },
  {
    id: 'health',
    name: 'Worker Health',
    detail: 'Local fixture summary of worker readiness and policy state.',
    stages: ['Policy check', 'Fixture check', 'Readiness summary'],
    mode: 'Local only',
    duration: '< 1 min',
  },
]

export const reconRows = [
  { host: 'example.com', address: '203.0.113.10', dns: 'Resolved', http: '200 · HTTPS', tls: 'TLS 1.3', technology: 'Example Gateway', source: 'Static fixture', confidence: 96, validation: 'Verified' },
  { host: 'portal.example.com', address: '203.0.113.20', dns: 'Resolved', http: '200 · HTTPS', tls: 'TLS 1.3', technology: 'React · Edge proxy', source: 'Static fixture', confidence: 94, validation: 'Verified' },
  { host: 'api.example.com', address: '203.0.113.30', dns: 'Resolved', http: '401 · HTTPS', tls: 'TLS 1.2', technology: 'Example API', source: 'Static fixture', confidence: 89, validation: 'Validating' },
  { host: 'status.example.com', address: '192.0.2.42', dns: 'Resolved', http: '200 · HTTPS', tls: 'TLS 1.3', technology: 'Status service', source: 'Static fixture', confidence: 84, validation: 'Needs Review' },
  { host: '203.0.113.40', address: '203.0.113.40', dns: 'No PTR', http: 'No fixture', tls: '—', technology: 'Unclassified', source: 'Static fixture', confidence: 58, validation: 'Needs Review' },
]

export const services = [
  { endpoint: 'portal.example.com:443', service: 'HTTPS', product: 'Example Gateway', posture: 'Expected', evidence: 4, status: 'Verified' },
  { endpoint: 'example.com:443', service: 'HTTPS', product: 'Example Web', posture: 'Expected', evidence: 3, status: 'Verified' },
  { endpoint: 'api.example.com:443', service: 'HTTPS API', product: 'Example API', posture: 'Review metadata', evidence: 5, status: 'Validating' },
  { endpoint: '192.0.2.42:443', service: 'HTTPS', product: 'Status service', posture: 'Needs owner', evidence: 2, status: 'Needs Review' },
  { endpoint: '203.0.113.40:8443', service: 'HTTPS alt', product: 'Unclassified', posture: 'Needs validation', evidence: 1, status: 'Needs Review' },
]

const fixtureFindings = findingsFixture.findings

export const findings: Finding[] = [
  {
    ...fixtureFindings[0],
    severity: 'Medium',
    status: 'Verified',
    confidence: 'High',
    owner: 'A. Vale',
    updated: '12 min ago',
  },
  {
    ...fixtureFindings[1],
    severity: 'Low',
    status: 'Verified',
    confidence: 'High',
    owner: 'M. Chen',
    updated: '31 min ago',
  },
  {
    id: 'ARC-DEMO-003',
    severity: 'Medium',
    status: 'Validating',
    title: 'Legacy TLS posture requires owner confirmation',
    target: 'api.example.com',
    evidence: 'tls-certificate.json',
    confidence: 'Medium',
    owner: 'A. Vale',
    updated: '48 min ago',
    impact: 'A legacy protocol posture may weaken transport protections for compatible clients.',
    remediation: 'Confirm client requirements, disable legacy protocol support, and retest approved routes.',
  },
  {
    id: 'ARC-DEMO-004',
    severity: 'Informational',
    status: 'Needs Review',
    title: 'Service ownership is not recorded',
    target: '192.0.2.42',
    evidence: 'service-inventory.json',
    confidence: 'Medium',
    owner: 'Unassigned',
    updated: '1 hr ago',
    impact: 'Missing ownership can delay triage and remediation decisions.',
    remediation: 'Assign a service owner and document the approved business purpose.',
  },
]

const fixtureEvidence = evidenceFixture.artifacts

export const evidence: EvidenceArtifact[] = [
  {
    jobId: fixtureEvidence[0].job_id,
    target: fixtureEvidence[0].target,
    artifact: fixtureEvidence[0].artifact,
    type: 'DNS record',
    integrity: 'Verified',
    sha256: fixtureEvidence[0].sha256,
    created: '20:14:18 UTC',
    preview: 'A  203.0.113.10  TTL 300\nSource: static fixture\nClassification: FICTIONAL DEMO DATA',
  },
  {
    jobId: fixtureEvidence[1].job_id,
    target: fixtureEvidence[1].target,
    artifact: fixtureEvidence[1].artifact,
    type: 'HTTP response',
    integrity: 'Verified',
    sha256: fixtureEvidence[1].sha256,
    created: '20:14:21 UTC',
    preview: 'HTTP/1.1 200 OK\nContent-Type: text/html\nX-Arcana-Fixture: true\n\nNo target request was performed.',
  },
  { jobId: 'job-demo-20260808-001', target: 'portal.example.com', artifact: 'tls-certificate.json', type: 'TLS metadata', integrity: 'Verified', sha256: '4ef3bb51f6c58bdf7aeed6762f4622f7b98c7443c948f43b52c439ed4ab26d20', created: '20:14:24 UTC', preview: 'Subject: portal.example.com\nProtocol: TLS 1.3\nSource: static fixture' },
  { jobId: 'job-demo-20260808-002', target: 'portal.example.com', artifact: 'admin-surface.txt', type: 'Analyst note', integrity: 'Verified', sha256: '9f94c2312d93f14d30d75163928130bd220134b2c73586fb45a2f7d64fc96b85', created: '20:16:09 UTC', preview: 'Analyst observation: fictional administrative route represented as publicly reachable.\nNo authentication attempt performed.' },
  { jobId: 'job-demo-20260808-002', target: 'api.example.com', artifact: 'service-inventory.json', type: 'Service record', integrity: 'Verified', sha256: 'cfb81fe6ab6cd804b7462c4b42511c7633c115c04fd85db0bc4291f627351c52', created: '20:16:31 UTC', preview: 'Endpoint: api.example.com:443\nService: HTTPS API\nState: analyst validation pending' },
  { jobId: 'job-demo-20260808-003', target: '192.0.2.42', artifact: 'ownership-note.md', type: 'Analyst note', integrity: 'Review', sha256: '11bd4b6286a26f75309d9c3614c2f16a31fe6c9bb4fdab1737b681a74a5a2492', created: '20:17:02 UTC', preview: 'Owner: unassigned\nAction: confirm approved business owner before finding verification.' },
]

export const activity = [
  ...activityFixture.events,
  { time: '20:16:53', event: 'Remediation owner assigned to ARC-DEMO-001', actor: 'analyst' },
  { time: '20:17:08', event: 'Draft report sections synchronized', actor: 'arcana-x' },
  { time: '20:18:12', event: 'Publication-safe fixture review passed', actor: 'policy' },
]

export const reportSections = [
  { name: 'Executive summary', status: 'Ready', owner: 'A. Vale' },
  { name: 'Scope and methodology', status: 'Ready', owner: 'A. Vale' },
  { name: 'Verified findings', status: 'Ready', owner: 'M. Chen' },
  { name: 'Remediation plan', status: 'In review', owner: 'M. Chen' },
  { name: 'Evidence appendix', status: 'Ready', owner: 'System' },
]
