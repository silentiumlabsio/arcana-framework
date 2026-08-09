import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  Activity,
  Archive,
  BarChart3,
  Bell,
  Boxes,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Clock3,
  Database,
  FileCheck2,
  FileSearch,
  FileText,
  Fingerprint,
  FlaskConical,
  Gauge,
  HardDrive,
  History,
  Layers3,
  LockKeyhole,
  Menu,
  PanelLeftClose,
  Play,
  Plus,
  Radio,
  ScanSearch,
  Search,
  Server,
  Settings2,
  Shield,
  ShieldCheck,
  Target,
  TriangleAlert,
  UserRoundCheck,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { activity, evidence, findings, profiles, project, reconRows, reportSections, services, targets } from './data'
import type { EvidenceArtifact, Finding, Tone, ViewId } from './types'

const navItems: Array<{ id: ViewId; label: string; icon: LucideIcon }> = [
  { id: 'overview', label: 'Overview', icon: Gauge },
  { id: 'scope', label: 'Scope', icon: Target },
  { id: 'missions', label: 'Missions', icon: ClipboardCheck },
  { id: 'recon', label: 'Recon', icon: ScanSearch },
  { id: 'services', label: 'Services', icon: Server },
  { id: 'findings', label: 'Findings', icon: TriangleAlert },
  { id: 'evidence', label: 'Evidence', icon: Archive },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'activity', label: 'Activity', icon: History },
  { id: 'settings', label: 'Settings', icon: Settings2 },
]

const viewMeta: Record<ViewId, { eyebrow: string; title: string; description: string }> = {
  overview: { eyebrow: 'Operations', title: 'Assessment overview', description: 'Authorized scope, active work, evidence integrity, and analyst validation.' },
  scope: { eyebrow: 'Control plane', title: 'Scope registry', description: 'Exact targets bound to a documented authorization reference.' },
  missions: { eyebrow: 'Mission Builder', title: 'Compose a controlled assessment', description: 'Choose a conservative profile, confirm targets, and review every stage.' },
  recon: { eyebrow: 'Discovery', title: 'Reconnaissance', description: 'Normalized fixture leads awaiting evidence-backed analyst review.' },
  services: { eyebrow: 'Attack surface', title: 'Services inventory', description: 'Consolidated service posture across explicitly approved targets.' },
  findings: { eyebrow: 'Validation', title: 'Findings', description: 'Analyst-authored claims connected to evidence, impact, and remediation.' },
  evidence: { eyebrow: 'Integrity', title: 'Evidence library', description: 'Per-job artifacts with fixture metadata and SHA-256 integrity state.' },
  reports: { eyebrow: 'Delivery', title: 'Reports', description: 'Structured outputs assembled from verified findings and remediation status.' },
  activity: { eyebrow: 'Audit trail', title: 'Activity', description: 'A readable record of scope, mission, evidence, and analyst decisions.' },
  settings: { eyebrow: 'Policy', title: 'Demo controls', description: 'Read-only safety boundaries for this public fixture-only environment.' },
}

function getViewFromHash(): ViewId {
  const candidate = window.location.hash.replace(/^#\/?/, '') as ViewId
  return navItems.some((item) => item.id === candidate) ? candidate : 'overview'
}

function App() {
  const [view, setView] = useState<ViewId>(getViewFromHash)
  const [mobileNav, setMobileNav] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    const onHashChange = () => setView(getViewFromHash())
    window.addEventListener('hashchange', onHashChange)
    if (!window.location.hash) window.location.hash = '/overview'
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const navigate = (next: ViewId) => {
    window.location.hash = `/${next}`
    setView(next)
    setMobileNav(false)
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`} aria-label="Primary navigation">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true"><span>A</span></div>
          <div>
            <div className="brand-name">ARCANA <strong>X</strong></div>
            <div className="brand-subtitle">Authorized Assessment Console</div>
          </div>
          <button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <nav className="nav-list">
          <span className="nav-section-label">Assessment</span>
          {navItems.slice(0, 8).map((item) => (
            <NavButton key={item.id} item={item} active={view === item.id} onClick={() => navigate(item.id)} />
          ))}
          <span className="nav-section-label nav-section-spaced">System</span>
          {navItems.slice(8).map((item) => (
            <NavButton key={item.id} item={item} active={view === item.id} onClick={() => navigate(item.id)} />
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="analyst-avatar">AV</div>
          <div className="analyst-copy"><strong>Analyst</strong><span><i /> Authorized role</span></div>
          <ChevronDown size={15} />
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={19} /></button>
          <div className="demo-banner"><Shield size={15} /><span>DEMO DATA — NO NETWORK ACTIVITY</span></div>
          <div className="topbar-right">
            <button className="icon-button" aria-label="Notifications"><Bell size={17} /><span className="notification-dot" /></button>
            <span className="topbar-rule" />
            <div className="labs-mark"><FlaskConical size={16} /><span>Silentium Labs</span></div>
            <div className="operator-badge">AX</div>
          </div>
        </header>

        <main className="content">
          <PageHeader view={view} />
          {view === 'overview' && <OverviewView navigate={navigate} />}
          {view === 'scope' && <ScopeView />}
          {view === 'missions' && <MissionsView notify={setToast} />}
          {view === 'recon' && <ReconView />}
          {view === 'services' && <ServicesView />}
          {view === 'findings' && <FindingsView />}
          {view === 'evidence' && <EvidenceView />}
          {view === 'reports' && <ReportsView notify={setToast} />}
          {view === 'activity' && <ActivityView />}
          {view === 'settings' && <SettingsView />}
        </main>
      </section>

      {mobileNav && <button className="nav-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation overlay" />}
      {toast && <div className="toast" role="status"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  )
}

function NavButton({ item, active, onClick }: { item: (typeof navItems)[number]; active: boolean; onClick: () => void }) {
  const Icon = item.icon
  return <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}><Icon size={18} strokeWidth={1.65} /><span>{item.label}</span>{active && <span className="nav-indicator" />}</button>
}

function PageHeader({ view }: { view: ViewId }) {
  const meta = viewMeta[view]
  return (
    <div className="page-header">
      <div><p className="eyebrow">ARCANA X / {meta.eyebrow}</p><h1>{meta.title}</h1><p>{meta.description}</p></div>
      <div className="project-context"><span className="status-light" /><div><span>Active project</span><strong>{project.name}</strong></div><ChevronDown size={15} /></div>
    </div>
  )
}

function Panel({ title, subtitle, action, children, className = '' }: { title?: string; subtitle?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`panel ${className}`}>
      {(title || action) && <div className="panel-header"><div>{title && <h2>{title}</h2>}{subtitle && <p>{subtitle}</p>}</div>{action}</div>}
      {children}
    </section>
  )
}

function Pill({ children, tone = 'neutral' }: { children: ReactNode; tone?: Tone }) {
  return <span className={`pill pill-${tone}`}>{children}</span>
}

function toneForStatus(status: string): Tone {
  if (['Approved', 'Verified', 'Ready', 'Complete', 'Healthy'].includes(status)) return 'success'
  if (['Blocked', 'High', 'Critical'].includes(status)) return 'danger'
  if (['Needs Review', 'Validating', 'In review', 'Review'].includes(status)) return 'warning'
  if (['Running', 'Queued', 'Retest'].includes(status)) return 'info'
  return 'neutral'
}

function MetricCard({ icon: Icon, label, value, note, tone = 'neutral' }: { icon: LucideIcon; label: string; value: string; note: string; tone?: Tone }) {
  return <div className={`metric-card metric-${tone}`}><div className="metric-icon"><Icon size={18} /></div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
}

function OverviewView({ navigate }: { navigate: (view: ViewId) => void }) {
  return (
    <div className="view-stack">
      <div className="metrics-grid metrics-six">
        <MetricCard icon={Target} label="Approved targets" value="3" note="1 explicit exclusion" />
        <MetricCard icon={Activity} label="Active missions" value="1" note="2 completed today" tone="info" />
        <MetricCard icon={TriangleAlert} label="Verified findings" value="2" note="1 awaiting review" tone="warning" />
        <MetricCard icon={Archive} label="Evidence artifacts" value="6" note="5 integrity verified" tone="success" />
        <MetricCard icon={ClipboardCheck} label="Open remediation" value="2" note="1 owner assigned" />
        <MetricCard icon={Server} label="Worker policy" value="Healthy" note="Static fixture mode" tone="success" />
      </div>

      <div className="overview-grid">
        <Panel title="Mission progression" subtitle="Full Authorized External Baseline" action={<Pill tone="info"><CircleDot size={11} /> Running</Pill>}>
          <div className="mission-summary">
            <div className="mission-meta"><span>Mission</span><strong>mission-demo-0826</strong></div>
            <div className="mission-meta"><span>Authorization</span><strong>LAB-DEMO-2026-001</strong></div>
            <div className="mission-meta"><span>Mode</span><strong>Controlled</strong></div>
            <div className="mission-meta"><span>Elapsed</span><strong>06:42</strong></div>
          </div>
          <div className="stage-track">
            {['Scope preflight', 'Passive recon', 'DNS posture', 'HTTP / TLS', 'Evidence seal', 'Analyst review'].map((stage, index) => (
              <div className={`stage ${index < 3 ? 'done' : index === 3 ? 'current' : ''}`} key={stage}>
                <span>{index < 3 ? <Check size={12} /> : index + 1}</span><p>{stage}</p>
              </div>
            ))}
          </div>
          <div className="progress-line"><span style={{ width: '63%' }} /></div>
          <div className="panel-foot-note"><span>Stage 4 of 6 · fixture simulation</span><button className="text-button" onClick={() => navigate('missions')}>Open Mission Builder</button></div>
        </Panel>

        <Panel title="Evidence integrity" subtitle="Current project" action={<ShieldCheck className="success-icon" size={19} />}>
          <div className="integrity-score"><div className="integrity-ring">98<span>%</span></div><div><strong>5 of 6 verified</strong><p>One analyst note remains in review. No artifact has failed integrity validation.</p></div></div>
          <div className="integrity-list">
            <div><span><CheckCircle2 size={14} /> SHA-256 matches</span><strong>5</strong></div>
            <div><span><Clock3 size={14} /> Pending review</span><strong>1</strong></div>
            <div><span><XCircle size={14} /> Integrity failures</span><strong>0</strong></div>
          </div>
          <button className="secondary-button full-button" onClick={() => navigate('evidence')}>Review evidence library</button>
        </Panel>
      </div>

      <div className="overview-lower-grid">
        <Panel title="Findings requiring attention" subtitle="Analyst-controlled validation queue" action={<button className="text-button" onClick={() => navigate('findings')}>View all</button>}>
          <div className="compact-list">
            {findings.slice(0, 3).map((finding) => <div className="compact-row" key={finding.id}><Pill tone={finding.severity === 'Medium' ? 'warning' : 'neutral'}>{finding.severity}</Pill><div><strong>{finding.title}</strong><span>{finding.target} · {finding.id}</span></div><Pill tone={toneForStatus(finding.status)}>{finding.status}</Pill></div>)}
          </div>
        </Panel>
        <Panel title="Recent activity" subtitle="Policy and analyst events" action={<button className="icon-button small" onClick={() => navigate('activity')} aria-label="Open activity"><PanelLeftClose size={15} /></button>}>
          <div className="activity-mini">
            {activity.slice(-4).reverse().map((item) => <div key={`${item.time}-${item.event}`}><span>{item.time}</span><i /><p>{item.event}<small>{item.actor}</small></p></div>)}
          </div>
        </Panel>
      </div>
    </div>
  )
}

function ScopeView() {
  return (
    <div className="view-stack">
      <div className="policy-strip"><LockKeyhole size={18} /><div><strong>Exact-scope enforcement is active</strong><span>Targets outside the approved registry remain blocked. Wildcard expansion is disabled for this fixture profile.</span></div><Pill tone="success">Policy locked</Pill></div>
      <div className="metrics-grid metrics-four">
        <MetricCard icon={Target} label="Registered targets" value="4" note="3 approved · 1 blocked" />
        <MetricCard icon={ShieldCheck} label="Authorization" value="Current" note="LAB-DEMO-2026-001" tone="success" />
        <MetricCard icon={Clock3} label="Assessment window" value="4 days" note={project.window} />
        <MetricCard icon={Layers3} label="Scope changes" value="0" note="Since mission approval" />
      </div>
      <Panel title="Authorized target registry" subtitle="Locked fictional scope for the active project" action={<button className="secondary-button" disabled><Plus size={14} /> Fixture locked</button>}>
        <div className="table-wrap">
          <table><thead><tr><th>Target</th><th>Type</th><th>Authorization source</th><th>Added</th><th>Status</th><th>Execution</th></tr></thead>
          <tbody>{targets.map((row) => <tr key={row.target}><td className="mono strong-cell">{row.target}</td><td>{row.type}</td><td>{row.source}</td><td>{row.added}</td><td><Pill tone={toneForStatus(row.status)}>{row.status}</Pill></td><td>{row.status === 'Approved' ? 'Explicit target only' : 'Denied by policy'}</td></tr>)}</tbody></table>
        </div>
      </Panel>
      <div className="two-column-grid">
        <Panel title="Authorization record" subtitle="Fixture engagement control">
          <dl className="definition-grid"><div><dt>Reference</dt><dd>LAB-DEMO-2026-001</dd></div><div><dt>Owner</dt><dd>Assessment Team</dd></div><div><dt>Approved profile</dt><dd>External baseline</dd></div><div><dt>Risk classification</dt><dd>Controlled</dd></div><div><dt>Window</dt><dd>{project.window}</dd></div><div><dt>Evidence retention</dt><dd>Fixture session only</dd></div></dl>
        </Panel>
        <Panel title="Scope guardrails" subtitle="Applied before every simulated stage">
          <div className="guardrail-list"><div><CheckCircle2 /> Exact target match required</div><div><CheckCircle2 /> Explicit exclusions take precedence</div><div><CheckCircle2 /> Redirect expansion disabled</div><div><CheckCircle2 /> User-defined targets disabled</div><div><CheckCircle2 /> Outbound connections blocked</div></div>
        </Panel>
      </div>
    </div>
  )
}

function MissionsView({ notify }: { notify: (message: string) => void }) {
  const [selectedId, setSelectedId] = useState(profiles[0].id)
  const selected = profiles.find((profile) => profile.id === selectedId) ?? profiles[0]
  return (
    <div className="mission-builder-grid">
      <div className="view-stack">
        <div className="section-heading"><div><p className="section-kicker">Step 01</p><h2>Select assessment profile</h2></div><Pill>6 controlled profiles</Pill></div>
        <div className="profile-grid">
          {profiles.map((profile) => <button className={`profile-card ${selected.id === profile.id ? 'selected' : ''}`} onClick={() => setSelectedId(profile.id)} key={profile.id}><div className="profile-top"><span className="profile-icon">{profile.id === 'ics' ? <Radio /> : profile.id === 'health' ? <Activity /> : <Layers3 />}</span>{selected.id === profile.id && <span className="selected-check"><Check size={12} /></span>}</div><h3>{profile.name}</h3><p>{profile.detail}</p><div className="profile-meta"><span>{profile.stages.length} stages</span><span>{profile.mode}</span><span>{profile.duration}</span></div></button>)}
        </div>
      </div>
      <aside className="mission-review panel">
        <div className="review-step"><p className="section-kicker">Step 02</p><h2>Review mission</h2><span>All controls are read-only in the public demo.</span></div>
        <div className="review-profile"><div className="review-profile-icon"><ClipboardCheck /></div><div><span>Selected profile</span><strong>{selected.name}</strong></div></div>
        <div className="review-block"><label>Approved targets</label>{targets.filter((target) => target.status === 'Approved').map((target) => <div className="target-chip" key={target.target}><Target size={13} /><code>{target.target}</code><CheckCircle2 size={13} /></div>)}</div>
        <div className="review-block"><label>Assessment stages</label><ol className="review-stages">{selected.stages.map((stage, index) => <li key={stage}><span>{String(index + 1).padStart(2, '0')}</span><p>{stage}</p><LockKeyhole size={12} /></li>)}</ol></div>
        <div className="mission-guard"><ShieldCheck size={16} /><p><strong>Safety preflight passed</strong><span>Exact scope · fixture data · connections blocked</span></p></div>
        <button className="primary-button full-button" onClick={() => notify('Mission simulation queued — no execution occurred')}><Play size={15} /> Queue fixture simulation</button>
        <p className="button-disclaimer">Interface simulation only. No worker or target activity.</p>
      </aside>
    </div>
  )
}

function ReconView() {
  const [query, setQuery] = useState('')
  const rows = reconRows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="view-stack">
      <div className="metrics-grid metrics-four"><MetricCard icon={Boxes} label="Normalized assets" value="5" note="Static fixture inventory" /><MetricCard icon={Server} label="HTTPS services" value="4" note="Across 4 fixture hosts" tone="success" /><MetricCard icon={TriangleAlert} label="Needs review" value="2" note="No automatic finding" tone="warning" /><MetricCard icon={UserRoundCheck} label="Validated" value="2" note="Analyst confirmed" tone="info" /></div>
      <Panel title="Asset observations" subtitle="Leads remain separate from findings" action={<Pill tone="neutral">Last fixture update 20:17 UTC</Pill>}>
        <TableToolbar query={query} setQuery={setQuery} placeholder="Filter fixture hosts, addresses, or technology" />
        <div className="table-wrap recon-table"><table><thead><tr><th>Host / target</th><th>Address</th><th>DNS state</th><th>HTTP state</th><th>TLS</th><th>Technology</th><th>Source</th><th>Confidence</th><th>Validation</th></tr></thead><tbody>{rows.map((row) => <tr key={row.host}><td className="strong-cell">{row.host}<small>Registered fixture</small></td><td className="mono">{row.address}</td><td><span className="state-dot success" />{row.dns}</td><td>{row.http}</td><td>{row.tls}</td><td>{row.technology}</td><td>{row.source}</td><td><Confidence value={row.confidence} /></td><td><Pill tone={toneForStatus(row.validation)}>{row.validation}</Pill></td></tr>)}</tbody></table></div>
        <TableFooter count={rows.length} total={reconRows.length} noun="assets" />
      </Panel>
    </div>
  )
}

function ServicesView() {
  const [query, setQuery] = useState('')
  const rows = services.filter((row) => Object.values(row).join(' ').toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="view-stack">
      <div className="metrics-grid metrics-four"><MetricCard icon={Server} label="Observed services" value="5" note="Approved targets only" /><MetricCard icon={ShieldCheck} label="Expected posture" value="2" note="Analyst verified" tone="success" /><MetricCard icon={FileSearch} label="Under validation" value="1" note="Evidence in review" tone="info" /><MetricCard icon={TriangleAlert} label="Ownership gaps" value="2" note="Action required" tone="warning" /></div>
      <Panel title="Service inventory" subtitle="Fixture observations normalized by approved endpoint">
        <TableToolbar query={query} setQuery={setQuery} placeholder="Filter services, endpoints, or posture" />
        <div className="table-wrap"><table><thead><tr><th>Endpoint</th><th>Service</th><th>Product / class</th><th>Posture</th><th>Evidence</th><th>Validation</th></tr></thead><tbody>{rows.map((row) => <tr key={row.endpoint}><td className="mono strong-cell">{row.endpoint}</td><td>{row.service}</td><td>{row.product}</td><td>{row.posture}</td><td><span className="evidence-count"><Archive size={13} />{row.evidence} artifacts</span></td><td><Pill tone={toneForStatus(row.status)}>{row.status}</Pill></td></tr>)}</tbody></table></div>
        <TableFooter count={rows.length} total={services.length} noun="services" />
      </Panel>
      <div className="insight-strip"><Fingerprint size={19} /><div><strong>Identification is not vulnerability proof</strong><span>Service and version observations remain evidence leads until an analyst validates a security claim and its impact.</span></div></div>
    </div>
  )
}

function FindingsView() {
  const [selectedId, setSelectedId] = useState(findings[0].id)
  const [status, setStatus] = useState('All statuses')
  const selected = findings.find((finding) => finding.id === selectedId) ?? findings[0]
  const filtered = status === 'All statuses' ? findings : findings.filter((finding) => finding.status === status)
  return (
    <div className="view-stack">
      <div className="philosophy-strip"><ShieldCheck size={19} /><div><strong>Automated scanner output is a lead. A finding is something an analyst can prove.</strong><span>Verification requires evidence, demonstrated impact, analyst confidence, and actionable remediation.</span></div></div>
      <Panel className="findings-panel" title="Finding register" subtitle="Select a row to inspect its evidence relationship" action={<select aria-label="Filter finding status" value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Needs Review</option><option>Validating</option><option>Verified</option><option>Remediation</option></select>}>
        <div className="table-wrap"><table><thead><tr><th>Severity</th><th>Status</th><th>Title</th><th>Target</th><th>Evidence</th><th>Confidence</th><th>Owner</th><th>Updated</th></tr></thead><tbody>{filtered.map((finding) => <tr className={finding.id === selected.id ? 'selected-row' : ''} key={finding.id} onClick={() => setSelectedId(finding.id)}><td><Pill tone={finding.severity === 'Medium' ? 'warning' : 'neutral'}>{finding.severity}</Pill></td><td><Pill tone={toneForStatus(finding.status)}>{finding.status}</Pill></td><td className="strong-cell">{finding.title}<small>{finding.id}</small></td><td className="mono">{finding.target}</td><td><span className="evidence-count"><Archive size={13} />{finding.evidence}</span></td><td>{finding.confidence}</td><td>{finding.owner}</td><td>{finding.updated}</td></tr>)}</tbody></table></div>
      </Panel>
      <div className="finding-detail-grid">
        <Panel title={selected.title} subtitle={`${selected.id} · ${selected.target}`} action={<Pill tone={toneForStatus(selected.status)}>{selected.status}</Pill>}>
          <div className="finding-summary-grid"><div><span>Severity</span><strong>{selected.severity}</strong></div><div><span>Confidence</span><strong>{selected.confidence}</strong></div><div><span>Owner</span><strong>{selected.owner}</strong></div><div><span>Updated</span><strong>{selected.updated}</strong></div></div>
          <div className="detail-copy"><h3>Demonstrated impact</h3><p>{selected.impact}</p><h3>Remediation</h3><p>{selected.remediation}</p></div>
        </Panel>
        <Panel title="Evidence relationship" subtitle="Artifacts linked by analyst decision">
          <div className="evidence-link-card"><FileCheck2 size={21} /><div><strong>{selected.evidence}</strong><span>Integrity verified · fixture artifact</span></div><Pill tone="success">Linked</Pill></div>
          <div className="workflow-line">{['Needs Review', 'Validating', 'Verified', 'Remediation', 'Retest', 'Closed'].map((item, index) => { const currentIndex = ['Needs Review', 'Validating', 'Verified', 'Remediation', 'Retest', 'Closed'].indexOf(selected.status); return <div className={index <= currentIndex ? 'reached' : ''} key={item}><span>{index < currentIndex ? <Check size={11} /> : index + 1}</span><small>{item}</small></div> })}</div>
        </Panel>
      </div>
    </div>
  )
}

function EvidenceView() {
  const [query, setQuery] = useState('')
  const [preview, setPreview] = useState<EvidenceArtifact | null>(null)
  const rows = evidence.filter((item) => Object.values(item).join(' ').toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="view-stack">
      <div className="evidence-banner"><div><ShieldCheck size={22} /><span>Evidence integrity</span><strong>5 verified</strong></div><div><Clock3 size={22} /><span>Analyst review</span><strong>1 pending</strong></div><div><Database size={22} /><span>Bundle</span><strong>job-demo-20260808</strong></div><Pill tone="success"><CheckCircle2 size={12} /> Manifest healthy</Pill></div>
      <Panel title="Evidence library" subtitle="Safe previews contain static fictional content only">
        <TableToolbar query={query} setQuery={setQuery} placeholder="Filter job, target, artifact, or type" />
        <div className="table-wrap"><table><thead><tr><th>Job ID</th><th>Target</th><th>Artifact</th><th>Type</th><th>SHA-256</th><th>Created</th><th>Preview</th></tr></thead><tbody>{rows.map((item) => <tr key={`${item.jobId}-${item.artifact}`}><td className="mono">{item.jobId}</td><td className="mono">{item.target}</td><td className="strong-cell"><FileText size={14} />{item.artifact}</td><td>{item.type}</td><td><Pill tone={toneForStatus(item.integrity)}><Fingerprint size={11} />{item.integrity}</Pill><small className="hash-preview">{item.sha256.slice(0, 12)}…{item.sha256.slice(-8)}</small></td><td>{item.created}</td><td><button className="secondary-button compact" onClick={() => setPreview(item)}><FileSearch size={13} /> Safe preview</button></td></tr>)}</tbody></table></div>
        <TableFooter count={rows.length} total={evidence.length} noun="artifacts" />
      </Panel>
      {preview && <div className="modal-backdrop" role="presentation" onMouseDown={() => setPreview(null)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="preview-title" onMouseDown={(event) => event.stopPropagation()}><div className="modal-header"><div><p className="section-kicker">Safe fixture preview</p><h2 id="preview-title">{preview.artifact}</h2></div><button className="icon-button" onClick={() => setPreview(null)} aria-label="Close preview"><X size={18} /></button></div><div className="preview-meta"><span>{preview.target}</span><span>{preview.type}</span><Pill tone={toneForStatus(preview.integrity)}>{preview.integrity}</Pill></div><pre>{preview.preview}</pre><div className="hash-block"><Fingerprint size={15} /><div><span>SHA-256</span><code>{preview.sha256}</code></div></div><p className="modal-note">This preview is a static fictional fixture. It was not collected from a network.</p></div></div>}
    </div>
  )
}

function ReportsView({ notify }: { notify: (message: string) => void }) {
  return (
    <div className="view-stack">
      <div className="report-hero panel"><div><p className="section-kicker">Active report</p><h2>Northstar External Baseline</h2><p>Analyst-reviewed report assembled from fictional verified findings and remediation status.</p><div className="report-tags"><Pill tone="success">Evidence healthy</Pill><Pill tone="warning">1 section in review</Pill><Pill>v0.8 draft</Pill></div></div><div className="report-readiness"><span>Report readiness</span><strong>86%</strong><div className="progress-line"><span style={{ width: '86%' }} /></div><small>4 of 5 sections ready</small></div><div className="report-actions"><button className="secondary-button" onClick={() => notify('JSON demo export prepared locally')}><FileText size={14} /> JSON</button><button className="secondary-button" onClick={() => notify('Markdown demo export prepared locally')}><FileText size={14} /> Markdown</button><button className="primary-button" onClick={() => notify('Report preview opened from static fixtures')}><FileSearch size={14} /> Preview report</button></div></div>
      <div className="reports-grid">
        <Panel title="Report composition" subtitle="Sections remain connected to review state">
          <div className="report-sections">{reportSections.map((section, index) => <div key={section.name}><span className="section-number">{String(index + 1).padStart(2, '0')}</span><div><strong>{section.name}</strong><span>Owner · {section.owner}</span></div><Pill tone={toneForStatus(section.status)}>{section.status}</Pill></div>)}</div>
        </Panel>
        <Panel title="Severity distribution" subtitle="Verified findings only">
          <div className="severity-chart"><SeverityBar label="Critical" count={0} max={2} tone="critical" /><SeverityBar label="High" count={0} max={2} tone="high" /><SeverityBar label="Medium" count={1} max={2} tone="medium" /><SeverityBar label="Low" count={1} max={2} tone="low" /><SeverityBar label="Informational" count={0} max={2} tone="info" /></div>
          <div className="report-rule" />
          <div className="remediation-summary"><div><span>Open</span><strong>1</strong></div><div><span>Planned</span><strong>1</strong></div><div><span>Retest</span><strong>0</strong></div><div><span>Closed</span><strong>0</strong></div></div>
        </Panel>
      </div>
      <Panel title="Verified findings included in report" subtitle="Unverified leads are excluded from executive severity totals">
        <div className="compact-list report-findings">{findings.filter((finding) => finding.status === 'Verified').map((finding) => <div className="compact-row" key={finding.id}><Pill tone={finding.severity === 'Medium' ? 'warning' : 'neutral'}>{finding.severity}</Pill><div><strong>{finding.title}</strong><span>{finding.target} · {finding.id}</span></div><span className="report-link-state"><CheckCircle2 size={14} /> Evidence linked</span></div>)}</div>
      </Panel>
    </div>
  )
}

function ActivityView() {
  const [filter, setFilter] = useState('All events')
  const rows = filter === 'All events' ? activity : activity.filter((item) => item.actor === filter)
  return (
    <div className="activity-layout">
      <Panel title="Assessment activity" subtitle="Fixture audit trail in chronological order" action={<div className="filter-tabs">{['All events', 'analyst', 'arcana-x', 'policy'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>}>
        <div className="timeline">{rows.map((item, index) => <div className="timeline-item" key={`${item.time}-${item.event}`}><div className="timeline-time">{item.time}<span>UTC</span></div><div className={`timeline-node actor-${item.actor}`}><Activity size={13} /></div><div className="timeline-card"><strong>{item.event}</strong><span><UserRoundCheck size={12} /> Actor · {item.actor}</span></div>{index < rows.length - 1 && <i />}</div>)}</div>
      </Panel>
      <aside className="view-stack"><Panel title="Audit posture" subtitle="Current fixture session"><div className="audit-score"><ShieldCheck size={27} /><div><strong>Complete</strong><span>8 of 8 events recorded</span></div></div><div className="guardrail-list compact-guardrails"><div><CheckCircle2 /> Scope approval recorded</div><div><CheckCircle2 /> Mission policy recorded</div><div><CheckCircle2 /> Evidence seal recorded</div><div><CheckCircle2 /> Analyst decision recorded</div></div></Panel><Panel title="Session classification"><div className="classification-stamp"><LockKeyhole size={18} /><strong>PUBLIC DEMO</strong><span>Fictional fixtures only</span></div></Panel></aside>
    </div>
  )
}

function SettingsView() {
  const controls = [
    ['Fixture-only mode', 'All interface data is imported from local static fixtures.', true],
    ['Outbound connections', 'Blocked by the page Content Security Policy.', false],
    ['Arbitrary target input', 'Not present in the public demonstration.', false],
    ['Telemetry and analytics', 'No tracking, remote logging, or usage collection.', false],
    ['Worker execution', 'No worker, scanner, shell, or service process exists.', false],
  ] as const
  return (
    <div className="settings-grid">
      <Panel title="Public demo safety policy" subtitle="These controls are fixed at build time">
        <div className="settings-list">{controls.map(([name, description, enabled]) => <div key={name}><div className="setting-icon">{enabled ? <CheckCircle2 /> : <LockKeyhole />}</div><div><strong>{name}</strong><span>{description}</span></div><div className={`switch ${enabled ? 'on' : 'off'}`} aria-label={`${name}: ${enabled ? 'enabled' : 'disabled'}`}><i /></div></div>)}</div>
      </Panel>
      <div className="view-stack"><Panel title="Runtime boundary"><dl className="definition-grid single"><div><dt>Mode</dt><dd>Static public demo</dd></div><div><dt>Data source</dt><dd>Local fixtures</dd></div><div><dt>Backend</dt><dd>None</dd></div><div><dt>Connections</dt><dd>Blocked</dd></div><div><dt>Targets</dt><dd>Reserved examples</dd></div><div><dt>License</dt><dd>Decision pending</dd></div></dl></Panel><div className="policy-callout"><Shield size={19} /><div><strong>Safety comes before completeness</strong><span>The public demo communicates Arcana’s evidence workflow without exposing or reconstructing private engine behavior.</span></div></div></div>
    </div>
  )
}

function TableToolbar({ query, setQuery, placeholder }: { query: string; setQuery: (value: string) => void; placeholder: string }) {
  return <div className="table-toolbar"><label className="search-box"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} aria-label={placeholder} /></label><div className="toolbar-note"><Radio size={13} /> Static fixture view</div></div>
}

function TableFooter({ count, total, noun }: { count: number; total: number; noun: string }) {
  return <div className="table-footer"><span>Showing {count} of {total} {noun}</span><div><button disabled>Previous</button><span>1</span><button disabled>Next</button></div></div>
}

function Confidence({ value }: { value: number }) {
  return <div className="confidence"><span>{value}%</span><div><i style={{ width: `${value}%` }} /></div></div>
}

function SeverityBar({ label, count, max, tone }: { label: string; count: number; max: number; tone: string }) {
  return <div className={`severity-bar severity-${tone}`}><span>{label}</span><div><i style={{ width: `${Math.max((count / max) * 100, count ? 10 : 0)}%` }} /></div><strong>{count}</strong></div>
}

export default App
