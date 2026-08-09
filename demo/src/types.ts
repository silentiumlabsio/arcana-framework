export type ViewId =
  | 'overview'
  | 'scope'
  | 'missions'
  | 'recon'
  | 'services'
  | 'findings'
  | 'evidence'
  | 'reports'
  | 'activity'
  | 'settings'

export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'

export interface Finding {
  id: string
  severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Informational'
  status: 'Needs Review' | 'Validating' | 'Verified' | 'Remediation' | 'Retest' | 'Closed'
  title: string
  target: string
  evidence: string
  confidence: string
  owner: string
  updated: string
  impact: string
  remediation: string
}

export interface EvidenceArtifact {
  jobId: string
  target: string
  artifact: string
  type: string
  integrity: 'Verified' | 'Review'
  sha256: string
  created: string
  preview: string
}
