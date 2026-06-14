import { useState, useEffect, useCallback, useRef } from 'react'

// ── Icons ─────────────────────────────────────────────────────────────────────

const I = {
  terminal:  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>,
  folder:    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
  zap:       <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  cpu:       <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>,
  refresh:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
  ext:       <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  graph:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  minus:     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  square:    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="1.5"/></svg>,
  x:         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  clock:     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  report:    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  gitBranch: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>,
  monitor:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  edit:      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  play:      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  pause:     <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>,
  key:       <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>,
  eye:       <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  eyeOff:    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
  copy:      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  check:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  trash:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  vscode:    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3l-8 8 8 8M8 3l-8 8 8 8" opacity="0"/><path d="M17.5 2.5l-11 9.5 11 9.5M17.5 2.5L22 5v14l-4.5 2.5"/><path d="M17.5 2.5L6.5 12l11 9.5"/><line x1="6.5" y1="12" x2="1" y2="12"/></svg>,
  inject:    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>,
  search:    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  queue:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
  // dock-size (16px)
  person:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  network:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><circle cx="4" cy="19" r="3"/><circle cx="20" cy="19" r="3"/><line x1="12" y1="8" x2="4" y2="16"/><line x1="12" y1="8" x2="20" y2="16"/></svg>,
  kanban:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="5" height="14" rx="1"/><rect x="10" y="3" width="5" height="9" rx="1"/><rect x="17" y="3" width="5" height="11" rx="1"/></svg>,
  briefcase: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  dollar:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  book:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  term16:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>,
}

// ── Type colors ───────────────────────────────────────────────────────────────

const TYPE = {
  cli:    { border: '#60A5FA', badge: { background: 'rgba(96,165,250,0.12)', color: '#60A5FA' }, label: 'cli' },
  mcp:    { border: '#A78BFA', badge: { background: 'rgba(167,139,250,0.12)', color: '#A78BFA' }, label: 'mcp' },
  plugin: { border: '#FB923C', badge: { background: 'rgba(251,146,60,0.12)', color: '#FB923C' }, label: 'plug' },
  skill:  { border: '#34D399', badge: { background: 'rgba(52,211,153,0.12)', color: '#34D399' }, label: 'skill' },
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function Skeleton({ w = '100%', h = 16, r = 5 }) {
  return <span className="skeleton" style={{ width: w, height: h, borderRadius: r, display: 'block' }} />
}

function Dot({ ok, pulse }) {
  return <span className={`dot ${ok ? 'dot-green' : 'dot-red'} ${pulse && ok ? 'dot-pulse' : ''}`} />
}

// ── Titlebar ──────────────────────────────────────────────────────────────────

function TitleBar({ time, onRefresh, loading }) {
  const api = window.claude
  return (
    <div className="titlebar">
      <div className="titlebar-drag">
        <div className="titlebar-logo">
          <span className="titlebar-dot" />
          <span className="titlebar-label">Command Center</span>
        </div>
        <div className="titlebar-time-group">
          <span className="titlebar-clock mono">
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </span>
          <span className="titlebar-date-str">
            {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
      <div className="titlebar-right">
        <button
          className="btn-refresh"
          onClick={onRefresh}
          disabled={loading}
          title="Refresh all data"
          style={{ cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          <span className={loading ? 'spin' : ''}>{I.refresh}</span>
        </button>
        <div className="divider-v" />
        <div className="win-controls">
          <button className="win-btn" onClick={() => api?.minimize()} title="Minimize" style={{ cursor: 'pointer' }}>{I.minus}</button>
          <button className="win-btn" onClick={() => api?.maximize()} title="Maximize" style={{ cursor: 'pointer' }}>{I.square}</button>
          <button className="win-btn danger" onClick={() => api?.close()} title="Close" style={{ cursor: 'pointer' }}>{I.x}</button>
        </div>
      </div>
    </div>
  )
}

// ── Credit card ───────────────────────────────────────────────────────────────

function CreditCard({ credits, delay }) {
  const loading = credits === undefined
  const err = credits?.error

  const today = (() => {
    const m = credits?.status?.match(/\$([\d.]+)\s*(?:today|\/day)/i)
    return m ? parseFloat(m[1]) : null
  })()
  const month = (() => {
    const m = credits?.status?.match(/\$([\d.]+)\s*(?:\/mo|\/month)/i)
    return m ? parseFloat(m[1]) : null
  })()

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.zap} Credits</span>
        {!loading && !err && <Dot ok pulse />}
      </div>

      <div className="credit-card-inner">
        <div className="credit-bg-glow" />

        {loading ? (
          <>
            <Skeleton h={50} w="55%" />
            <div style={{ marginTop: 12 }}><Skeleton h={13} w="70%" /></div>
          </>
        ) : err ? (
          <>
            <p className="credit-raw">codeburn unavailable</p>
            <p className="credit-error">{err.slice(0, 90)}</p>
          </>
        ) : today !== null ? (
          <>
            <div className="credit-main">
              <span className="credit-currency">$</span>
              <span className="credit-amount">{today.toFixed(2)}</span>
              <span className="credit-unit">today</span>
            </div>
            {month !== null && (
              <div className="credit-month">
                <span className="credit-month-label">Monthly</span>
                <span className="credit-month-val mono">${month.toFixed(2)}</span>
              </div>
            )}
          </>
        ) : (
          <p className="credit-raw mono">{credits?.status}</p>
        )}

        {credits?.report && (
          <details>
            <summary className="report-toggle">{I.report} &nbsp;View breakdown</summary>
            <pre className="report-pre">{credits.report.slice(0, 1400)}</pre>
          </details>
        )}
      </div>
    </div>
  )
}

// ── Projects ──────────────────────────────────────────────────────────────────

const PROJECTS = [
  { name: 'Apex',            color: '#6366F1', path: 'C:/Users/olive/apex',                   desc: 'AI life coach desktop app',         stack: 'Electron · React · Express',      graph: true  },
  { name: 'Lead Gen Agency', color: '#22C55E', path: 'C:/Users/olive/lead-gen-agency',        desc: 'Automated web agency pipeline',     stack: 'Node · Supabase · Claude · Vapi', graph: true  },
  { name: 'Command Center',  color: '#34D399', path: 'C:/Users/olive/tools/command-center',   desc: 'Claude dev dashboard',              stack: 'Electron · React · Vite',         graph: false },
]

function ProjectsCard({ projects, delay }) {
  const api = window.claude
  const loading = projects === undefined

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.folder} Projects</span>
        {!loading && <span className="badge">{projects.length} active</span>}
      </div>

      <div className="project-list">
        {loading ? (
          [0, 1].map(i => <Skeleton key={i} h={72} r={8} />)
        ) : projects.map(p => (
          <div key={p.name} className="project-card">
            <div
              className="project-top-bar"
              style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }}
            />
            <div className="project-body">
              <div className="project-name-row">
                <span className="project-name">{p.name}</span>
                <div className="project-btns">
                  <button className="btn-icon-sm" onClick={() => api?.openPath(p.path)} title="Open in Explorer" style={{ cursor: 'pointer' }}>{I.folder}</button>
                  <button className="btn-icon-sm" onClick={() => api?.openVSCode(p.path)} title="Open in VS Code" style={{ cursor: 'pointer' }}>{I.vscode}</button>
                  {p.graph && <button className="btn-icon-sm" onClick={() => api?.openGraphHtml(p.name === 'Lead Gen Agency' ? 'Lead Gen' : p.name)} title="Open graph" style={{ cursor: 'pointer' }}>{I.graph}</button>}
                </div>
              </div>
              <p className="project-desc">{p.desc}</p>
              <p className="project-stack">{p.stack}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Tools ─────────────────────────────────────────────────────────────────────

function ToolsCard({ tools, delay }) {
  const loading = tools === undefined
  const active  = tools?.filter(t => t.ok).length ?? 0

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.cpu} Tools</span>
        {!loading && (
          <span className={`badge ${active === tools.length ? 'badge-green' : ''}`}>
            {active}/{tools.length}
          </span>
        )}
      </div>

      <div className="tool-grid">
        {loading
          ? Array(8).fill(0).map((_, i) => <Skeleton key={i} h={30} r={5} />)
          : tools.map(t => {
              const meta = TYPE[t.type] ?? TYPE.cli
              return (
                <div
                  key={`${t.name}-${t.type}`}
                  className={`tool-chip ${t.ok ? '' : 'tool-chip-off'}`}
                  style={{ borderLeftColor: meta.border }}
                >
                  <Dot ok={t.ok} />
                  <span className="tool-name mono">{t.name}</span>
                  <span
                    className="tool-type-badge mono"
                    style={meta.badge}
                  >{meta.label}</span>
                </div>
              )
            })
        }
      </div>
    </div>
  )
}

// ── Service colors ────────────────────────────────────────────────────────────

const SERVICE = {
  anthropic: '#A78BFA',
  google:    '#60A5FA',
  openai:    '#34D399',
  stripe:    '#818CF8',
  supabase:  '#22C55E',
  vercel:    '#E2E8F0',
  github:    '#F1F5F9',
  vapi:      '#FB923C',
  twilio:    '#EF4444',
  sendgrid:  '#38BDF8',
  other:     '#7C8FA6',
}

// ── API key helpers ───────────────────────────────────────────────────────────

const detectService = (name, value) => {
  const n = name.toLowerCase()
  const v = (value || '').trim()
  if (n.includes('anthropic') || n.includes('claude'))        return 'anthropic'
  if (n.includes('google') || n.includes('gemini') || n.includes('maps')) return 'google'
  if (n.includes('openai') || n.includes('gpt'))              return 'openai'
  if (n.includes('stripe'))                                   return 'stripe'
  if (n.includes('supabase'))                                 return 'supabase'
  if (n.includes('vercel'))                                   return 'vercel'
  if (n.includes('github'))                                   return 'github'
  if (n.includes('vapi'))                                     return 'vapi'
  if (n.includes('twilio'))                                   return 'twilio'
  if (n.includes('sendgrid'))                                 return 'sendgrid'
  if (v.startsWith('sk-ant-'))                                return 'anthropic'
  if (v.startsWith('AIza'))                                   return 'google'
  if (v.startsWith('sk-') && !v.startsWith('sk-ant-'))       return 'openai'
  if (/^(pk|sk)_(live|test)_/.test(v))                       return 'stripe'
  if (v.startsWith('sbp_') || v.startsWith('eyJ'))           return 'supabase'
  return 'other'
}

const makeEnvVar = (name) =>
  name.toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'API_KEY'

// ── API Keys ──────────────────────────────────────────────────────────────────

const PROJECTS_FOR_INJECT = [
  { label: 'Apex',        path: 'C:/Users/olive/apex' },
  { label: 'Lead Gen',    path: 'C:/Users/olive/lead-gen-agency' },
  { label: 'Cmd Center',  path: 'C:/Users/olive/tools/command-center' },
]

function ApiKeysCard({ apiKeys, delay, onRefresh }) {
  const api = window.claude
  const [showAdd,    setShowAdd]    = useState(false)
  const [revealed,   setRevealed]   = useState({})
  const [copied,     setCopied]     = useState({})
  const [injecting,  setInjecting]  = useState({})
  const [injectMenu, setInjectMenu] = useState(null)
  const [form,      setForm]      = useState({ name: '', value: '' })
  const [saving,    setSaving]    = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [saveOk,    setSaveOk]    = useState(false)

  const detectedService = detectService(form.name, form.value)
  const detectedEnvVar  = makeEnvVar(form.name)
  const serviceColor    = SERVICE[detectedService] ?? SERVICE.other

  const addKey = async () => {
    if (!form.name.trim() || !form.value.trim()) return
    setSaving(true); setSaveError(null); setSaveOk(false)
    try {
      const r = await api?.setApiKey({
        name:    form.name.trim(),
        envVar:  detectedEnvVar,
        value:   form.value.trim(),
        service: detectedService,
      })
      if (r?.ok === false) {
        setSaveError(r.error || 'Save failed')
        setTimeout(() => setSaveError(null), 5000)
      } else {
        setSaveOk(true)
        setForm({ name: '', value: '' })
        setShowAdd(false)
        setTimeout(() => setSaveOk(false), 2000)
        onRefresh()
      }
    } catch (e) {
      setSaveError(e.message)
      setTimeout(() => setSaveError(null), 5000)
    }
    setSaving(false)
  }

  const copyKey = async (k) => {
    await api?.copyToClipboard(k.value)
    setCopied(s => ({ ...s, [k.name]: true }))
    setTimeout(() => setCopied(s => ({ ...s, [k.name]: false })), 1500)
  }

  const injectKey = async (keyName, projectPath) => {
    setInjecting(s => ({ ...s, [keyName]: true }))
    setInjectMenu(null)
    const r = await api?.injectEnvKey({ keyName, projectPath })
    setTimeout(() => setInjecting(s => ({ ...s, [keyName]: false })), 1200)
  }

  const deleteKey = async (name) => {
    await api?.deleteApiKey(name)
    onRefresh()
  }

  const mask = (v, show) => {
    if (!v) return '•••••••'
    if (show) return v
    return v.slice(0, 6) + '•'.repeat(Math.min(v.length - 6, 12))
  }

  const loading = apiKeys === undefined

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.key} API Keys</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {saveOk    && <span className="badge badge-green">saved</span>}
          {saveError && <span style={{ fontSize: 10, color: '#EF4444', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={saveError}>{saveError}</span>}
          <button
            className={`badge apikey-toggle ${showAdd ? 'badge-green' : ''}`}
            onClick={() => { setShowAdd(s => !s); setSaveError(null) }}
            style={{ cursor: 'pointer' }}
          >
            {showAdd ? '× cancel' : '+ add key'}
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="apikey-form">
          <input
            className="apikey-input"
            placeholder='What is this key for? (e.g. "Claude API Key")'
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            autoFocus
          />
          <input
            className="apikey-input apikey-secret"
            type="password"
            placeholder="Paste key value (sk-ant-api-…)"
            value={form.value}
            onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && addKey()}
          />
          {(form.name || form.value) && (
            <div className="apikey-preview">
              <span className="apikey-preview-service" style={{ color: serviceColor }}>
                ● {detectedService}
              </span>
              <span className="apikey-preview-envvar mono">{detectedEnvVar}</span>
            </div>
          )}
          <button
            className="capture-btn"
            onClick={addKey}
            disabled={!form.name.trim() || !form.value.trim() || saving}
            style={{ cursor: (!form.name.trim() || !form.value.trim()) ? 'not-allowed' : 'pointer' }}
          >
            {saving ? <span className="spin">{I.refresh}</span> : I.key}
            <span>{saving ? 'Saving…' : 'Save Key'}</span>
          </button>
        </div>
      )}

      <div className="apikey-list">
        {loading ? (
          [0, 1, 2].map(i => <Skeleton key={i} h={46} r={6} />)
        ) : apiKeys.length === 0 ? (
          <p className="apikey-empty">No keys saved. Add your first API key above.</p>
        ) : (
          <div className="apikey-grid">
            {apiKeys.map(k => {
              const color = SERVICE[k.service] ?? SERVICE.other
              return (
                <div key={k.name} className="apikey-row" style={{ borderLeftColor: color }}>
                  <div className="apikey-info">
                    <div className="apikey-name-row">
                      <span className="apikey-name">{k.name}</span>
                      <span className="apikey-envvar mono">{k.envVar}</span>
                    </div>
                    <div className="apikey-value mono">{mask(k.value, revealed[k.name])}</div>
                  </div>
                  <div className="apikey-actions">
                    <button className="btn-icon-sm" onClick={() => setRevealed(s => ({ ...s, [k.name]: !s[k.name] }))} title={revealed[k.name] ? 'Hide' : 'Reveal'} style={{ cursor: 'pointer' }}>
                      {revealed[k.name] ? I.eyeOff : I.eye}
                    </button>
                    <button className="btn-icon-sm" onClick={() => copyKey(k)} title="Copy" style={{ cursor: 'pointer', color: copied[k.name] ? 'var(--green)' : undefined }}>
                      {copied[k.name] ? I.check : I.copy}
                    </button>
                    <div className="inject-wrap">
                      <button
                        className="btn-icon-sm"
                        title="Inject to .env"
                        onClick={() => setInjectMenu(m => m === k.name ? null : k.name)}
                        style={{ cursor: 'pointer', color: injecting[k.name] ? 'var(--green)' : undefined }}
                      >
                        {injecting[k.name] ? I.check : I.inject}
                      </button>
                      {injectMenu === k.name && (
                        <div className="inject-dropdown">
                          {PROJECTS_FOR_INJECT.map(p => (
                            <button key={p.label} className="inject-option" onClick={() => injectKey(k.name, p.path)} style={{ cursor: 'pointer' }}>
                              {p.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button className="btn-icon-sm btn-danger" onClick={() => deleteKey(k.name)} title="Delete" style={{ cursor: 'pointer' }}>
                      {I.trash}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Git status ────────────────────────────────────────────────────────────────

function GitStatusCard({ gitStatus, delay }) {
  const loading = gitStatus === undefined

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.gitBranch} Git Status</span>
      </div>
      <div className="git-list">
        {loading ? (
          [0, 1, 2].map(i => <Skeleton key={i} h={50} r={6} />)
        ) : gitStatus.map(p => (
          <div key={p.name} className="git-row">
            <div className="git-row-top">
              <span className="git-project-name">{p.name}</span>
              {p.ok
                ? <span className="git-branch-badge mono">{p.branch || 'HEAD'}</span>
                : <span className="badge">no git</span>
              }
            </div>
            {p.ok && (
              <div className="git-row-bottom">
                <span
                  className="git-changes mono"
                  style={{ color: p.changes > 0 ? '#F59E0B' : 'var(--green)' }}
                >
                  {p.changes === 0 ? 'clean' : `${p.changes} changed`}
                </span>
                {p.lastCommit && (
                  <span className="git-commit" title={p.lastCommit}>
                    {p.lastCommit.length > 28 ? p.lastCommit.slice(0, 28) + '…' : p.lastCommit}
                    {p.lastAgo ? ` · ${p.lastAgo}` : ''}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── System monitor ────────────────────────────────────────────────────────────

function SystemMonitorCard({ sysStats, delay }) {
  const loading = sysStats === undefined

  const fmtBytes = (b) => {
    const gb = b / (1024 ** 3)
    return gb >= 1 ? `${gb.toFixed(1)} GB` : `${(b / (1024 ** 2)).toFixed(0)} MB`
  }

  const fmtUptime = (s) => {
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    return h > 0 ? `${h}h ${m}m` : `${m}m`
  }

  const memColor = (pct) =>
    pct > 85 ? '#EF4444' : pct > 65 ? '#F59E0B' : '#60A5FA'

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.monitor} System</span>
      </div>
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Skeleton h={36} />
          <Skeleton h={36} />
        </div>
      ) : (
        <div className="sys-stats">
          <div className="sys-stat">
            <div className="sys-stat-header">
              <span className="sys-stat-label">RAM</span>
              <span className="sys-stat-val mono" style={{ color: memColor(sysStats.mem.pct) }}>
                {sysStats.mem.pct}%
              </span>
            </div>
            <div className="sys-bar">
              <div
                className="sys-bar-fill"
                style={{ width: `${sysStats.mem.pct}%`, background: memColor(sysStats.mem.pct) }}
              />
            </div>
            <div className="sys-stat-sub mono">
              {fmtBytes(sysStats.mem.used)} / {fmtBytes(sysStats.mem.total)}
            </div>
          </div>

          <div className="sys-divider" />

          <div className="sys-row">
            <div className="sys-kv">
              <span className="sys-stat-label">Uptime</span>
              <span className="sys-stat-val mono">{fmtUptime(sysStats.uptime)}</span>
            </div>
            <div className="sys-kv">
              <span className="sys-stat-label">Cores</span>
              <span className="sys-stat-val mono">{sysStats.cores}</span>
            </div>
          </div>

          <div className="sys-cpu-model mono">{sysStats.cpuModel}</div>
        </div>
      )}
    </div>
  )
}

// ── Quick capture ─────────────────────────────────────────────────────────────

function QuickCaptureCard({ delay }) {
  const api = window.claude
  const [text,   setText]   = useState('')
  const [status, setStatus] = useState(null)

  const capture = async () => {
    if (!text.trim() || status === 'saving') return
    setStatus('saving')
    const r = await api?.vaultCapture(text.trim())
    if (r?.ok) {
      setText('')
      setStatus('ok')
      setTimeout(() => setStatus(null), 2500)
    } else {
      setStatus('err')
      setTimeout(() => setStatus(null), 3000)
    }
  }

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.edit} Capture</span>
        {status === 'ok'  && <span className="badge badge-green">saved to inbox</span>}
        {status === 'err' && <span style={{ fontSize: 10, color: '#EF4444' }}>save failed</span>}
      </div>
      <div className="capture-wrap">
        <textarea
          className="capture-textarea"
          placeholder="Quick note → vault inbox…  (Cmd+Enter)"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') capture() }}
          rows={4}
        />
        <button
          className="capture-btn"
          onClick={capture}
          disabled={!text.trim() || status === 'saving'}
          style={{ cursor: !text.trim() || status === 'saving' ? 'not-allowed' : 'pointer' }}
        >
          {status === 'saving' ? <span className="spin">{I.refresh}</span> : I.edit}
          <span>{status === 'saving' ? 'Saving…' : 'To Vault Inbox'}</span>
        </button>
      </div>
    </div>
  )
}

// ── Focus timer ───────────────────────────────────────────────────────────────

const WORK_SECS  = 25 * 60
const BREAK_SECS = 5 * 60

function FocusTimerCard({ delay }) {
  const [mode,    setMode]    = useState('work')
  const [secs,    setSecs]    = useState(WORK_SECS)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setSecs(s => {
        if (s <= 1) {
          setRunning(false)
          const next = mode === 'work' ? 'break' : 'work'
          setMode(next)
          return next === 'work' ? WORK_SECS : BREAK_SECS
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running, mode])

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const reset = () => {
    setRunning(false)
    setSecs(mode === 'work' ? WORK_SECS : BREAK_SECS)
  }

  const switchMode = () => {
    setRunning(false)
    const next = mode === 'work' ? 'break' : 'work'
    setMode(next)
    setSecs(next === 'work' ? WORK_SECS : BREAK_SECS)
  }

  const total = mode === 'work' ? WORK_SECS : BREAK_SECS
  const pct   = Math.round(((total - secs) / total) * 100)
  const accentColor = mode === 'work' ? 'var(--green)' : 'var(--blue)'

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.clock} Focus Timer</span>
        <button className="timer-mode-badge" onClick={switchMode} style={{ cursor: 'pointer' }}>
          {mode === 'work' ? 'work' : 'break'}
        </button>
      </div>

      <div className="timer-display">
        <span className="timer-digits mono" style={{ color: running ? accentColor : 'var(--text-1)' }}>
          {fmt(secs)}
        </span>
        <div className="timer-progress-track">
          <div
            className="timer-progress-fill"
            style={{ width: `${pct}%`, background: accentColor }}
          />
        </div>
      </div>

      <div className="timer-controls">
        <button
          className="timer-btn"
          onClick={() => setRunning(r => !r)}
          style={{ cursor: 'pointer', borderColor: running ? accentColor : undefined, color: running ? accentColor : undefined }}
        >
          {running ? I.pause : I.play}
          <span>{running ? 'Pause' : 'Start'}</span>
        </button>
        <button
          className="timer-btn timer-btn-ghost"
          onClick={reset}
          style={{ cursor: 'pointer' }}
          title="Reset"
        >
          {I.refresh}
        </button>
      </div>
    </div>
  )
}

// ── Today's log ───────────────────────────────────────────────────────────────

function TodaysLogCard({ delay }) {
  const api = window.claude
  const [log,   setLog]   = useState(null)
  const [note,  setNote]  = useState('')
  const [saving,setSaving] = useState(false)

  const loadLog = useCallback(async () => {
    const r = await api?.getTodaysLog()
    if (r?.ok) setLog(r)
  }, [])

  useEffect(() => { loadLog() }, [loadLog])

  const today = new Date().toISOString().split('T')[0]

  const addNote = async () => {
    if (!note.trim()) return
    setSaving(true)
    await api?.appendTodaysLog(note.trim())
    setNote('')
    setSaving(false)
    loadLog()
  }

  const openInObsidian = () => api?.openObsidian(`Daily Notes/${today}.md`)

  const visibleContent = log?.content
    ? log.content.split('\n').filter(l => l.trim() && !l.startsWith('#') && !l.startsWith('Parent:') && !l.startsWith('---') && !l.includes('<!-- ')).slice(-12).join('\n')
    : ''

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.edit} Today — {today}</span>
        <button className="badge" onClick={openInObsidian} style={{ cursor: 'pointer' }}>{I.ext} Obsidian</button>
      </div>

      {visibleContent ? (
        <pre className="todays-log-pre">{visibleContent}</pre>
      ) : (
        <p className="todays-log-empty">No notes yet today.</p>
      )}

      <div className="todays-log-input-row">
        <input
          className="apikey-input"
          style={{ fontSize: 12 }}
          placeholder="Add a note to today's log…"
          value={note}
          onChange={e => setNote(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addNote()}
        />
        <button
          className="capture-btn"
          style={{ padding: '7px 14px', minWidth: 'auto' }}
          onClick={addNote}
          disabled={!note.trim() || saving}
        >
          {saving ? <span className="spin">{I.refresh}</span> : I.check}
        </button>
      </div>
    </div>
  )
}

// ── App launcher ─────────────────────────────────────────────────────────────

const LAUNCHER_APPS = [
  {
    id:      'apex',
    label:   'Apex',
    desc:    'AI life coach desktop app',
    accent:  '#6366F1',
    icon:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    action:  (api) => api?.launchApex(),
  },
  {
    id:      'project-manager',
    label:   'Project Manager',
    desc:    'Tasks · Git · Quick actions',
    accent:  '#60A5FA',
    icon:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  },
  {
    id:      'business-manager',
    label:   'Business Manager',
    desc:    'Goals · Decisions · Pipeline',
    accent:  '#A78BFA',
    icon:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  },
  {
    id:      'finance-manager',
    label:   'Finance Manager',
    desc:    'Revenue · Costs · Projections',
    accent:  '#F59E0B',
    icon:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  },
]

function AppLauncherCard({ delay }) {
  const api = window.claude
  const [launching, setLaunching] = useState(null)
  const [launchErr, setLaunchErr] = useState(null)

  const launch = async (app) => {
    setLaunching(app.id); setLaunchErr(null)
    const r = app.action ? await app.action(api) : await api?.launchApp(app.id)
    if (r?.ok === false) {
      setLaunchErr(r.error)
      setTimeout(() => setLaunchErr(null), 6000)
    }
    setTimeout(() => setLaunching(null), 2000)
  }

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.zap} App Launcher</span>
        {launchErr
          ? <span style={{ fontSize: 10, color: '#EF4444', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={launchErr}>{launchErr}</span>
          : <span className="badge">{LAUNCHER_APPS.length} apps</span>
        }
      </div>
      <div className="launcher-grid">
        {LAUNCHER_APPS.map(app => (
          <button
            key={app.id}
            className="launcher-btn"
            onClick={() => launch(app)}
            disabled={!!launching}
            style={{ '--app-accent': app.accent, cursor: 'pointer' }}
          >
            <div className="launcher-icon" style={{ color: app.accent }}>
              {launching === app.id ? <span className="spin">{I.refresh}</span> : app.icon}
            </div>
            <div className="launcher-info">
              <span className="launcher-label">{app.label}</span>
              <span className="launcher-desc">{app.desc}</span>
            </div>
            <div className="launcher-arrow" style={{ color: app.accent }}>
              {I.ext}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Terminal launcher ─────────────────────────────────────────────────────────

const CLI_TOOLS = [
  { name: 'aider',      desc: 'AI pair programmer',          cmd: 'aider',                                                                                accent: '#34D399' },
  { name: 'llm',        desc: 'Quick AI query via Gemini',   cmd: 'llm -m gemini-2.5-flash',                                                              accent: '#A78BFA' },
  { name: 'graphify',   desc: 'Codebase knowledge graph',    cmd: 'graphify update .',                                                                     accent: '#60A5FA' },
  { name: 'repomix',    desc: 'Pack repo for AI analysis',   cmd: 'repomix --output repomix-out.xml .',                                                    accent: '#FB923C' },
  { name: 'markitdown', desc: 'Convert files → Markdown',    cmd: 'markitdown',                                                                            accent: '#F59E0B' },
  { name: 'pm2',        desc: 'Process manager — list all',  cmd: 'pm2 list',                                                                              accent: '#A78BFA' },
  { name: 'lazygit',   desc: 'TUI git client',               cmd: 'lazygit',                                                                               accent: '#F59E0B' },
  { name: 'codeburn',  desc: 'Claude credit tracker',        cmd: "& 'C:\\Users\\olive\\tools\\claude-squad-bin\\codeburn.cmd' status",                    accent: '#F472B6' },
  { name: 'queue',     desc: 'View scheduled Claude tasks',  cmd: 'node "C:/Users/olive/tools/claude-queue/queue.js" list',                                accent: '#22C55E' },
  { name: 'fzf',       desc: 'Fuzzy finder — pipe anything',           cmd: 'fzf',                                                                                          accent: '#F59E0B' },
  { name: 'yazi',      desc: 'Terminal file manager',                   cmd: 'yazi .',                                                                               accent: '#34D399' },
  { name: 'tokei',     desc: 'Count lines of code',                     cmd: 'tokei .',                                                                              accent: '#60A5FA' },
  { name: 'zoxide',    desc: 'Smart jump (z <query>)',                   cmd: 'zoxide query --list',                                                                  accent: '#A78BFA' },
  { name: 'yt-dlp',   desc: 'Download video + extract transcripts',     cmd: 'yt-dlp --list-extractors | head -20',                                                  accent: '#EF4444' },
  { name: 'pandoc',   desc: 'Convert any doc format → Markdown',        cmd: 'pandoc --list-input-formats',                                                         accent: '#F59E0B' },
  { name: 'fabric',   desc: 'AI research patterns (summarize, extract)', cmd: 'fabric --list',                                                                       accent: '#A78BFA' },
  { name: 'jq',       desc: 'Query + transform JSON',                   cmd: 'echo \'{}\' | jq \'.\'',                                                              accent: '#34D399' },
]

const TERM_PROJECTS = [
  { name: 'Apex',           path: 'C:/Users/olive/apex' },
  { name: 'Lead Gen',       path: 'C:/Users/olive/lead-gen-agency' },
  { name: 'Command Center', path: 'C:/Users/olive/tools/command-center' },
  { name: 'Home (.claude)', path: 'C:/Users/olive/.claude' },
]

function TerminalLaunchCard({ delay }) {
  const api = window.claude
  const [proj,      setProj]      = useState('Apex')
  const [launching, setLaunching] = useState(null)
  const [err,       setErr]       = useState(null)

  const openTerm = async (tool) => {
    setLaunching(tool.name); setErr(null)
    const cwd = TERM_PROJECTS.find(p => p.name === proj)?.path ?? 'C:/Users/olive'
    const r = await api?.launchTerminal({ cmd: tool.cmd, cwd })
    if (r?.ok === false) {
      setErr(r.error)
      setTimeout(() => setErr(null), 6000)
    }
    setTimeout(() => setLaunching(null), 1000)
  }

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.terminal} Terminal Launcher</span>
        <select
          className="graph-project-select"
          value={proj}
          onChange={e => setProj(e.target.value)}
          style={{ cursor: 'pointer', flex: '0 0 auto' }}
        >
          {TERM_PROJECTS.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
        </select>
      </div>
      {err && <p style={{ fontSize: 11, color: '#EF4444', marginBottom: 8 }}>{err}</p>}
      <div className="term-tools-grid">
        {CLI_TOOLS.map(tool => (
          <div key={tool.name} className="term-tool-row">
            <span className="term-tool-dot" style={{ background: tool.accent, boxShadow: `0 0 6px ${tool.accent}60` }} />
            <div className="term-tool-info">
              <span className="mono" style={{ fontSize: 11.5, fontWeight: 600, color: tool.accent }}>{tool.name}</span>
              <span style={{ fontSize: 10, color: 'var(--text-3)' }}>{tool.desc}</span>
            </div>
            <span className="mono term-tool-cmd">{tool.cmd.replace(/^& '.*?codeburn\.cmd'/, 'codeburn')}</span>
            <button
              className="btn-sm"
              onClick={() => openTerm(tool)}
              disabled={!!launching}
              style={{ cursor: launching ? 'not-allowed' : 'pointer', flexShrink: 0 }}
            >
              {launching === tool.name
                ? <span className="spin">{I.refresh}</span>
                : <>{I.terminal} Open</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Queue Card ────────────────────────────────────────────────────────────────

function QueueCard({ delay }) {
  const api = window.claude
  const [items,    setItems]    = useState(null)
  const [removing, setRemoving] = useState(null)
  const [adding,   setAdding]   = useState(false)
  const [prompt,   setPrompt]   = useState('')

  const load = useCallback(async () => {
    const r = await api?.getQueueStatus()
    if (r?.ok) setItems(r.items)
  }, [])

  useEffect(() => {
    load()
    const t = setInterval(load, 4000)
    return () => clearInterval(t)
  }, [load])

  const remove = async (id) => {
    setRemoving(id)
    await api?.removeQueueItem(id)
    await load()
    setRemoving(null)
  }

  const clearDone = async () => {
    await api?.clearQueueDone()
    await load()
  }

  const addToQueue = async () => {
    if (!prompt.trim()) return
    setAdding(true)
    const escaped = prompt.replace(/"/g, '\\"')
    await api?.runCommand(`node "C:/Users/olive/tools/claude-queue/queue.js" add "${escaped}"`)
    setPrompt('')
    setTimeout(load, 600)
    setAdding(false)
  }

  const timeAgo = (ts) => {
    if (!ts) return ''
    const m = Math.floor((Date.now() - new Date(ts)) / 60000)
    if (m < 1) return 'just now'
    if (m < 60) return `${m}m ago`
    return `${Math.floor(m / 60)}h ${m % 60}m ago`
  }

  const STATUS = {
    pending:          { color: 'var(--text-3)',  label: 'pending'  },
    running:          { color: '#22C55E',        label: 'running'  },
    done:             { color: '#34D399',        label: 'done'     },
    failed:           { color: '#FB923C',        label: 'failed'   },
    failed_permanent: { color: '#EF4444',        label: 'dead'     },
  }

  const pending = items?.filter(i => i.status === 'pending').length ?? 0
  const running = items?.filter(i => i.status === 'running').length ?? 0
  const done    = items?.filter(i => ['done', 'failed_permanent'].includes(i.status)).length ?? 0

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.queue} Claude Queue</span>
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          {running > 0 && <span style={{ fontSize: 9, color: '#22C55E', fontFamily: 'JetBrains Mono', letterSpacing: '0.07em', fontWeight: 700 }}>RUNNING</span>}
          {pending > 0 && <span className="badge">{pending} pending</span>}
          {done > 0    && <button className="badge" onClick={clearDone} style={{ cursor: 'pointer' }}>clear done</button>}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: items?.length ? 10 : 0 }}>
        <input
          className="graph-query-input"
          placeholder="Schedule a message for when Claude is available…"
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addToQueue()}
        />
        <button
          className="capture-btn"
          style={{ padding: '6px 14px', minWidth: 'auto', flexShrink: 0 }}
          onClick={addToQueue}
          disabled={!prompt.trim() || adding}
        >
          {adding ? <span className="spin">{I.refresh}</span> : I.check}
        </button>
      </div>

      {items === null ? (
        <Skeleton h={44} />
      ) : items.length === 0 ? (
        <p style={{ fontSize: 11, color: 'var(--text-3)', paddingTop: 4 }}>
          Queue empty — add a message above to run when Claude is available.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {[...items].reverse().map(item => {
            const s = STATUS[item.status] ?? STATUS.pending
            return (
              <div key={item.id} className="queue-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontSize: 9.5, color: s.color, fontFamily: 'JetBrains Mono', fontWeight: 600, flexShrink: 0, letterSpacing: '0.04em' }}>
                    {s.label.toUpperCase()}
                  </span>
                  <span style={{ fontSize: 9, color: 'var(--text-3)', fontFamily: 'JetBrains Mono', flexShrink: 0 }}>
                    {timeAgo(item.addedAt)}
                  </span>
                  {item.retries > 0 && (
                    <span style={{ fontSize: 9, color: 'var(--text-3)', fontFamily: 'JetBrains Mono' }}>retry×{item.retries}</span>
                  )}
                  <button
                    className="btn-icon-sm"
                    onClick={() => remove(item.id)}
                    disabled={removing === item.id}
                    style={{ marginLeft: 'auto', cursor: removing === item.id ? 'default' : 'pointer', flexShrink: 0, opacity: 0.6 }}
                    title="Remove"
                  >
                    {removing === item.id ? <span className="spin">{I.refresh}</span> : I.trash}
                  </button>
                </div>
                <p style={{ fontSize: 11.5, color: 'var(--text-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 3 }}>
                  {item.prompt}
                </p>
                {item.output && (
                  <p style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'JetBrains Mono', marginTop: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', opacity: 0.8 }}>
                    {item.output.replace(/\n/g, ' ').slice(0, 100)}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ── Research card ─────────────────────────────────────────────────────────────

const FABRIC = 'C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/danielmiessler.Fabric_Microsoft.Winget.Source_8wekyb3d8bbwe/fabric.exe'
const YTDLP  = 'C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/yt-dlp.yt-dlp_Microsoft.Winget.Source_8wekyb3d8bbwe/yt-dlp.exe'

function ResearchCard({ delay }) {
  const api = window.claude
  const [url,     setUrl]     = useState('')
  const [running, setRunning] = useState(null)
  const [output,  setOutput]  = useState(null)

  const ACTIONS = [
    { label: 'Summarize',       accent: '#60A5FA', cmd: (u) => `curl -sL "${u}" | "${FABRIC}" --pattern summarize` },
    { label: 'Key Takeaways',   accent: '#34D399', cmd: (u) => `curl -sL "${u}" | "${FABRIC}" --pattern extract_wisdom` },
    { label: 'Create Quiz',     accent: '#A78BFA', cmd: (u) => `curl -sL "${u}" | "${FABRIC}" --pattern create_quiz` },
    { label: 'Find All Lies',   accent: '#F59E0B', cmd: (u) => `curl -sL "${u}" | "${FABRIC}" --pattern find_logical_fallacies` },
    { label: 'YT Transcript',   accent: '#EF4444', cmd: (u) => `"${YTDLP}" --write-auto-sub --sub-lang en --skip-download "${u}" -o "%(title)s.%(ext)s"` },
    { label: 'YT + Summarize',  accent: '#F472B6', cmd: (u) => `$f = "$env:TEMP\\yt-research"; if (!(Test-Path $f)) { New-Item -ItemType Directory $f | Out-Null }; Push-Location $f; "${YTDLP}" --write-auto-sub --sub-lang en --skip-download "${u}" -o "%(title)s.%(ext)s"; $vtt = Get-ChildItem *.vtt | Select-Object -First 1; if ($vtt) { markitdown $vtt.FullName | "${FABRIC}" --pattern summarize }; Pop-Location` },
  ]

  const run = async (action) => {
    const u = url.trim()
    if (!u) return
    setRunning(action.label); setOutput(null)
    const r = await api?.runCommand(action.cmd(u))
    setOutput({ label: action.label, text: (r?.stdout || r?.stderr || r?.error || '(no output)').trim() })
    setRunning(null)
  }

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.search} Research</span>
        {running && <div className="running-indicator"><span className="spin">{I.refresh}</span>{running}</div>}
      </div>

      <input
        className="graph-query-input"
        placeholder="Paste any URL — article, YouTube, docs, paper…"
        value={url}
        onChange={e => setUrl(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && run(ACTIONS[0])}
        style={{ marginBottom: 8 }}
      />

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {ACTIONS.map(a => (
          <button
            key={a.label}
            onClick={() => run(a)}
            disabled={!!running || !url.trim()}
            style={{
              padding: '4px 11px',
              borderRadius: 7,
              border: `1px solid ${a.accent}40`,
              background: `${a.accent}10`,
              color: a.accent,
              fontSize: 11,
              fontFamily: 'inherit',
              cursor: (running || !url.trim()) ? 'not-allowed' : 'pointer',
              opacity: (running || !url.trim()) ? 0.45 : 1,
              transition: 'opacity 150ms',
            }}
          >
            {a.label}
          </button>
        ))}
      </div>

      {output && (
        <div className="result-wrap" style={{ marginTop: 10 }}>
          <div className="result-label">{output.label}</div>
          <pre className="result-pre" style={{ maxHeight: 260, overflowY: 'auto' }}>{output.text.slice(0, 3000)}</pre>
        </div>
      )}
    </div>
  )
}

// ── Graphify ──────────────────────────────────────────────────────────────────

function parseReport(content) {
  if (!content) return null
  const nodesMatch = content.match(/(\d+) nodes · (\d+) edges/)
  const dateMatch  = content.match(/\((\d{4}-\d{2}-\d{2})\)/)
  const godNodes = []
  let inGod = false
  for (const line of content.split('\n')) {
    if (line.startsWith('## God Nodes')) { inGod = true; continue }
    if (inGod && line.startsWith('##')) break
    if (inGod) {
      const m = line.match(/^\d+\. `([^`]+)` - (\d+) edges/)
      if (m) godNodes.push({ name: m[1], edges: parseInt(m[2]) })
    }
  }
  return {
    nodes: nodesMatch ? parseInt(nodesMatch[1]) : 0,
    edges: nodesMatch ? parseInt(nodesMatch[2]) : 0,
    date:  dateMatch ? dateMatch[1] : '',
    godNodes: godNodes.slice(0, 5),
  }
}

const GRAPH_PROJECTS = ['Apex', 'Lead Gen']

const COMMUNITIES = {
  'Apex': [
    { label: 'UI Pages',   color: '#06B6D4', scope: 'in the UI pages and navigation layer,' },
    { label: 'AI Brain',   color: '#EF4444', scope: 'in the AI brain NL parsing logic,' },
    { label: 'Energy',     color: '#F97316', scope: 'in the energy physics model,' },
    { label: 'Dashboard',  color: '#F59E0B', scope: 'in the Today dashboard and vitality score,' },
    { label: 'Server',     color: '#3B82F6', scope: 'in the Express server and Google OAuth,' },
    { label: 'State',      color: '#22C55E', scope: 'in the central useAppState management,' },
  ],
  'Lead Gen': [
    { label: 'Discovery',  color: '#22C55E', scope: 'in the lead discovery and qualification system,' },
    { label: 'Follow-Up',  color: '#F59E0B', scope: 'in the drip email/SMS follow-up engine,' },
    { label: 'Calling',    color: '#EF4444', scope: 'in the Vapi AI calling engine,' },
    { label: 'AI+Mockup',  color: '#8B5CF6', scope: 'in Claude AI and Puppeteer mockup generation,' },
    { label: 'Website Gen',color: '#3B82F6', scope: 'in website generation and Vercel deployment,' },
    { label: 'Portal',     color: '#10B981', scope: 'in the client portal,' },
  ],
}

function GraphifyCard({ delay }) {
  const api = window.claude
  const [reports,      setReports]      = useState({})
  const [syncing,      setSyncing]      = useState({})
  const [running,      setRunning]      = useState({})
  const [query,        setQuery]        = useState('')
  const [queryProject, setQueryProject] = useState('Apex')
  const [queryScope,   setQueryScope]   = useState(null)
  const [queryResult,  setQueryResult]  = useState(null)
  const [querying,     setQuerying]     = useState(false)

  useEffect(() => {
    const loadAll = async () => {
      const results = {}
      await Promise.all(GRAPH_PROJECTS.map(async (name) => {
        const r = await api?.getGraphReport(name)
        if (r?.ok) results[name] = parseReport(r.content)
      }))
      setReports(results)
    }
    loadAll()
  }, [])

  const syncToVault = async (name) => {
    setSyncing(s => ({ ...s, [name]: true }))
    await api?.syncGraphVault(name)
    setSyncing(s => ({ ...s, [name]: false }))
  }

  const reRunGraphify = async (name) => {
    setRunning(s => ({ ...s, [name]: true }))
    await api?.runGraphify(name)
    const r = await api?.getGraphReport(name)
    if (r?.ok) setReports(s => ({ ...s, [name]: parseReport(r.content) }))
    setRunning(s => ({ ...s, [name]: false }))
  }

  const runQuery = async () => {
    if (!query.trim()) return
    setQuerying(true); setQueryResult(null)
    const q = queryScope ? `${queryScope.scope} ${query.trim()}` : query.trim()
    const r = await api?.queryGraph({ projectName: queryProject, question: q })
    setQueryResult(r?.output || r?.error || 'no result')
    setQuerying(false)
  }

  const communities = COMMUNITIES[queryProject] ?? []

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.graph} Graphify</span>
        <span className="badge">2 graphs</span>
      </div>

      <div className="graph-projects-grid">
        {GRAPH_PROJECTS.map(name => {
          const r = reports[name]
          return (
            <div key={name} className="graph-project-row">
              <div className="graph-project-meta">
                <span className="graph-project-name">{name}</span>
                {r ? (
                  <span className="graph-stats mono">
                    {r.nodes} nodes · {r.edges} edges · {r.date}
                  </span>
                ) : (
                  <span className="graph-stats" style={{ color: 'var(--text-3)' }}>loading…</span>
                )}
              </div>
              {r?.godNodes?.length > 0 && (
                <div className="graph-god-nodes">
                  {r.godNodes.slice(0, 3).map((n, i) => (
                    <span key={i} className="graph-god-node mono">{n.name} ({n.edges})</span>
                  ))}
                </div>
              )}
              <div className="graph-actions">
                <button className="btn-sm" onClick={() => api?.openGraphHtml(name)} style={{ cursor: 'pointer' }}>
                  {I.ext} Open Visual
                </button>
                <button className="btn-sm" onClick={() => syncToVault(name)} disabled={syncing[name]} style={{ cursor: 'pointer' }}>
                  {syncing[name] ? <span className="spin">{I.refresh}</span> : I.folder}
                  {syncing[name] ? 'Syncing…' : 'Sync to Vault'}
                </button>
                <button className="btn-sm btn-sm-ghost" onClick={() => reRunGraphify(name)} disabled={running[name]} title="Re-run graphify --update" style={{ cursor: 'pointer' }}>
                  {running[name] ? <span className="spin">{I.refresh}</span> : I.refresh}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="graph-query-section">
        <div className="graph-query-row">
          <select
            className="graph-project-select"
            value={queryProject}
            onChange={e => { setQueryProject(e.target.value); setQueryScope(null); setQueryResult(null) }}
          >
            {GRAPH_PROJECTS.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <input
            className="graph-query-input"
            placeholder={queryScope ? `Ask about ${queryScope.label}…` : 'Query graph… (e.g. "how does auth work")'}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && runQuery()}
          />
          <button className="btn-sm" onClick={runQuery} disabled={querying || !query.trim()} style={{ cursor: 'pointer' }}>
            {querying ? <span className="spin">{I.refresh}</span> : I.zap}
          </button>
        </div>

        {communities.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
            {communities.map(c => {
              const active = queryScope?.label === c.label
              return (
                <button
                  key={c.label}
                  onClick={() => setQueryScope(s => s?.label === c.label ? null : c)}
                  title={`Scope query to: ${c.scope.replace(/,$/, '')}`}
                  style={{
                    padding: '3px 10px',
                    borderRadius: 20,
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                    border: `1px solid ${active ? c.color : c.color + '33'}`,
                    background: active ? c.color + '22' : c.color + '0D',
                    color: active ? c.color : c.color + 'BB',
                    cursor: 'pointer',
                    transition: 'all 150ms',
                  }}
                >
                  {c.label}
                </button>
              )
            })}
            {queryScope && (
              <button
                onClick={() => setQueryScope(null)}
                style={{
                  padding: '3px 9px',
                  borderRadius: 20,
                  fontSize: 10,
                  color: 'var(--text-3)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  cursor: 'pointer',
                }}
              >
                × clear
              </button>
            )}
          </div>
        )}

        {queryScope && (
          <p style={{ fontSize: 10, color: queryScope.color + 'CC', marginTop: 5, letterSpacing: '0.02em' }}>
            Scoped: {queryScope.scope.replace(/,$/, '')}
          </p>
        )}

        {queryResult && (
          <pre className="graph-query-result">{queryResult.slice(0, 1200)}</pre>
        )}
      </div>
    </div>
  )
}

// ── Session takeaway ──────────────────────────────────────────────────────────

function TakeawayCard({ vault, delay }) {
  const loading = vault === undefined

  const lines = vault?.lastTakeaway?.split('\n') ?? []
  const title = lines[0]?.replace(/^#+\s*/, '') ?? ''
  const body  = lines.slice(2).join('\n').trim()

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.report} Last Session</span>
      </div>
      {loading ? (
        <>
          <Skeleton h={14} w="90%" />
          <div style={{ marginTop: 8 }}><Skeleton h={14} w="75%" /></div>
          <div style={{ marginTop: 6 }}><Skeleton h={14} w="60%" /></div>
        </>
      ) : (
        <>
          <div className="takeaway-header-row">
            <span className="takeaway-quote-mark">"</span>
            <p className="takeaway-title">{title}</p>
          </div>
          <p className="takeaway-body">{body.slice(0, 500)}{body.length > 500 ? '…' : ''}</p>
        </>
      )}
    </div>
  )
}

// ── Quick actions ─────────────────────────────────────────────────────────────

function QuickActions({ vault, delay }) {
  const api = window.claude
  const [result,  setResult]  = useState(null)
  const [running, setRunning] = useState(null)

  const run = async (label, cmd) => {
    setRunning(label); setResult(null)
    const r = await api?.runCommand(cmd)
    setResult({ label, output: (r?.stdout || r?.stderr || r?.error || 'done').trim() })
    setRunning(null)
  }

  const actions = [
    { label: 'Open Apex',        icon: I.folder,   fn: () => api?.openPath('C:/Users/olive/apex') },
    { label: 'Open Lead Gen',    icon: I.folder,   fn: () => api?.openPath('C:/Users/olive/lead-gen-agency') },
    { label: 'Open Vault',       icon: I.folder,   fn: () => api?.openPath('C:/Users/olive/OneDrive/Desktop/CLAUDE') },
    { label: 'Obsidian',         icon: I.ext,      fn: () => api?.openObsidian(null) },
    { label: "Today's Log",      icon: I.edit,     fn: () => api?.openObsidian(`Daily Notes/${new Date().toISOString().split('T')[0]}.md`) },
    { label: 'Credit report',    icon: I.report,   fn: () => run('Credit report', '"C:/Users/olive/tools/claude-squad-bin/codeburn.cmd" report') },
    { label: 'Apex graph',       icon: I.graph,    fn: () => api?.openGraphHtml('Apex') },
    { label: 'Lead Gen graph',   icon: I.graph,    fn: () => api?.openGraphHtml('Lead Gen') },
    { label: 'NotebookLM',       icon: I.ext,      fn: () => api?.runCommand('start https://notebooklm.google.com') },
    { label: 'Queue status',     icon: I.queue,    fn: () => run('Queue status', `node "C:/Users/olive/tools/claude-queue/queue.js" list`) },
  ]

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.zap} Quick Actions</span>
        {running && (
          <div className="running-indicator">
            <span className="spin">{I.refresh}</span>
            {running}
          </div>
        )}
      </div>

      <div className="action-grid">
        {actions.map(a => (
          <button
            key={a.label}
            className="action-btn"
            onClick={a.fn}
            disabled={!!running}
            style={{ cursor: running ? 'not-allowed' : 'pointer' }}
          >
            {a.icon}
            <span>{a.label}</span>
          </button>
        ))}
      </div>

      {result && (
        <div className="result-wrap">
          <div className="result-label">{result.label}</div>
          <pre className="result-pre">{result.output.slice(0, 900)}</pre>
        </div>
      )}
    </div>
  )
}

// ── Vault search ─────────────────────────────────────────────────────────────

function VaultSearchCard({ delay }) {
  const api = window.claude
  const [query,   setQuery]   = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef(null)

  const search = async (q) => {
    if (!q.trim()) { setResults(null); return }
    setLoading(true)
    const escaped = q.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
    const r = await api?.runCommand(
      `rg -l -i --glob "*.md" "${escaped}" "C:\\Users\\olive\\OneDrive\\Desktop\\CLAUDE"`
    )
    const files = (r?.stdout || '').trim().split('\n').filter(Boolean)
    setResults(files.slice(0, 12).map(f => ({
      full: f,
      rel: f.replace(/^.*CLAUDE[\\\/]/, '').replace(/\\/g, '/').replace(/\.md$/, ''),
    })))
    setLoading(false)
  }

  const handleChange = (e) => {
    setQuery(e.target.value)
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => search(e.target.value), 360)
  }

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.search} Vault Search</span>
        {results !== null && <span className="badge">{results.length} notes</span>}
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: results?.length ? 10 : 0 }}>
        <input
          className="graph-query-input"
          style={{ flex: 1 }}
          placeholder="Search vault notes… (ripgrep, case-insensitive)"
          value={query}
          onChange={handleChange}
        />
        {loading && <span className="spin" style={{ alignSelf: 'center', color: 'var(--text-3)' }}>{I.refresh}</span>}
      </div>
      {results?.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {results.map((f, i) => (
            <button
              key={i}
              className="action-btn"
              onClick={() => api?.openObsidian(`${f.rel}.md`)}
              style={{ justifyContent: 'flex-start', padding: '6px 8px', gap: 8 }}
            >
              {I.folder}
              <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-2)' }}>{f.rel}</span>
            </button>
          ))}
        </div>
      )}
      {results?.length === 0 && query.trim() && !loading && (
        <p style={{ fontSize: 11, color: 'var(--text-3)', padding: '6px 0' }}>No notes match "{query}"</p>
      )}
    </div>
  )
}

// ── Processes (pm2) ───────────────────────────────────────────────────────────

function ProcessCard({ delay }) {
  const api = window.claude
  const [procs,   setProcs]   = useState(null)
  const [acting,  setActing]  = useState(null)

  const load = useCallback(async () => {
    const r = await api?.getPm2Status()
    setProcs(r?.ok ? r.processes : [])
  }, [])

  useEffect(() => { load() }, [load])

  const action = async (name, act) => {
    setActing(name)
    await api?.pm2Action({ name, action: act })
    setTimeout(() => { load(); setActing(null) }, 1200)
  }

  const statusColor = (s) =>
    s === 'online' ? '#22C55E' : s === 'stopped' ? '#F59E0B' : '#EF4444'

  const fmtMem = (b) => b ? `${Math.round(b / (1024 * 1024))} MB` : '—'

  if (!procs) return null
  if (procs.length === 0) return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.cpu} Processes</span>
        <span className="badge">pm2</span>
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-3)', padding: '4px 0' }}>No pm2 processes running.</p>
    </div>
  )

  return (
    <div className="card" style={{ animationDelay: `${delay}ms` }}>
      <div className="card-header">
        <span className="section-label">{I.cpu} Processes</span>
        <span className="badge badge-green">{procs.filter(p => p.status === 'online').length} online</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {procs.map(p => (
          <div key={p.name} className="git-row">
            <div className="git-row-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: statusColor(p.status), display: 'inline-block', flexShrink: 0 }} />
                <span className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>{p.name}</span>
                <span style={{ fontSize: 10, color: statusColor(p.status) }}>{p.status}</span>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                {p.status === 'online'
                  ? <button className="btn-sm" onClick={() => action(p.name, 'restart')} disabled={acting === p.name} style={{ cursor: 'pointer', padding: '2px 8px', fontSize: 10 }}>{acting === p.name ? <span className="spin">{I.refresh}</span> : 'restart'}</button>
                  : <button className="btn-sm" onClick={() => action(p.name, 'start')} disabled={acting === p.name} style={{ cursor: 'pointer', padding: '2px 8px', fontSize: 10 }}>start</button>
                }
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: 10, color: 'var(--text-3)', marginTop: 3, paddingLeft: 14 }}>
              <span>CPU: <span className="mono">{p.cpu ?? 0}%</span></span>
              <span>RAM: <span className="mono">{fmtMem(p.mem)}</span></span>
              {p.restarts > 0 && <span style={{ color: '#F59E0B' }}>restarts: {p.restarts}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Dock ──────────────────────────────────────────────────────────────────────

// type: 'view' switches content in Command Center; type: 'launch' opens external
const DOCK_ITEMS = [
  { id: 'dashboard', label: 'Home',     accent: '#22C55E', icon: I.monitor, type: 'view' },
  { id: 'tools',     label: 'Tools',    accent: '#34D399', icon: I.term16,  type: 'view' },
  { id: 'vault',     label: 'Vault',    accent: '#A78BFA', icon: I.book,    type: 'view' },
  { id: '_sep1' },
  { id: 'apex',      label: 'Apex',     accent: '#6366F1', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>, type: 'launch',
    action: async (api) => { await api?.launchApex() } },
  { id: 'lead-gen',  label: 'Lead Gen', accent: '#22C55E', icon: I.network, type: 'launch',
    action: async (api) => { await api?.launchLeadGen() } },
  { id: 'business',  label: 'Business', accent: '#A855F7', icon: I.briefcase, type: 'launch',
    action: async (api) => { await api?.launchApp('business-manager') } },
  { id: 'finance',   label: 'Finance',  accent: '#F59E0B', icon: I.dollar,   type: 'launch',
    action: async (api) => { await api?.launchApp('finance-manager') } },
]

function LeadGenStatus() {
  const api = window.claude
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const check = async () => {
      const s = await api?.getLeadGenStatus()
      setStatus(s)
    }
    check()
    const t = setInterval(check, 8000)
    return () => clearInterval(t)
  }, [])

  if (!status) return null
  return (
    <span style={{
      fontSize: 8,
      letterSpacing: '0.08em',
      padding: '1px 5px',
      borderRadius: 3,
      background: status.running ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)',
      color: status.running ? '#22C55E' : 'var(--text-3)',
      border: `1px solid ${status.running ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.08)'}`,
    }}>
      {status.running ? 'LIVE' : 'OFF'}
    </span>
  )
}

function DockBar({ view, onView }) {
  const api    = window.claude
  const [busy,   setBusy]   = useState(null)
  const [err,    setErr]    = useState(null)
  const [notice, setNotice] = useState(null)

  const click = async (item) => {
    if (item.type === 'view') { onView(item.id); return }
    setBusy(item.id); setErr(null); setNotice(null)
    if (item.id === 'apex') setNotice('Apex launching — takes ~15s...')
    try {
      const res = await item.action(api)
      if (res?.error) setErr(res.error)
    } catch (e) { setErr(e.message) }
    const clearMs = item.id === 'apex' ? 15000 : 3000
    setTimeout(() => { setBusy(null); setNotice(null) }, clearMs)
  }

  return (
    <nav className="dock">
      {DOCK_ITEMS.map(item => {
        if (item.id.startsWith('_sep')) return <span key={item.id} className="dock-sep" />
        const isCur  = item.type === 'view' && view === item.id
        const isBusy = busy === item.id
        return (
          <button
            key={item.id}
            className={`dock-item${isCur ? ' dock-item-current' : ''}${isBusy ? ' dock-item-active' : ''}`}
            onClick={() => click(item)}
            title={item.type === 'launch' ? `Open ${item.label}` : item.label}
            style={{ '--dock-accent': item.accent, cursor: 'pointer' }}
          >
            <span className="dock-icon" style={{ color: isCur || isBusy ? item.accent : undefined }}>
              {isBusy ? <span className="spin">{I.refresh}</span> : item.icon}
            </span>
            <span className="dock-label" style={{ color: isCur || isBusy ? item.accent : undefined }}>
              {isBusy && item.id === 'apex' ? 'Starting...' : item.label}
            </span>
            {item.id === 'lead-gen' && <LeadGenStatus />}
          </button>
        )
      })}
      {notice && !err && <span style={{ fontSize: 10, color: 'var(--text-3)', marginLeft: 8, whiteSpace: 'nowrap' }}>{notice}</span>}
      {err    && <span style={{ fontSize: 10, color: '#EF4444', marginLeft: 8 }}>{err.slice(0, 60)}</span>}
    </nav>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [credits,   setCredits]   = useState(undefined)
  const [vault,     setVault]     = useState(undefined)
  const [tools,     setTools]     = useState(undefined)
  const [gitStatus, setGitStatus] = useState(undefined)
  const [sysStats,  setSysStats]  = useState(undefined)
  const [apiKeys,   setApiKeys]   = useState(undefined)
  const [loading,   setLoading]   = useState(false)
  const [time,      setTime]      = useState(new Date())
  const [view,      setView]      = useState('dashboard')

  const loadKeys = useCallback(async () => {
    const k = await window.claude?.getApiKeys()
    if (k) setApiKeys(k)
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    const api = window.claude
    if (!api) { setLoading(false); return }
    const [c, v, t, g, s, k] = await Promise.all([
      api.getCredits(),
      api.getVaultData(),
      api.getToolStatus(),
      api.getGitStatus(),
      api.getSystemStats(),
      api.getApiKeys(),
    ])
    setCredits(c); setVault(v); setTools(t); setGitStatus(g); setSysStats(s); setApiKeys(k)
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
    const tick = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(tick)
  }, [load])

  const renderView = () => {
    switch (view) {
      case 'tools':
        return (
          <>
            <ResearchCard delay={0} />
            <QueueCard delay={60} />
            <TerminalLaunchCard delay={120} />
            <div className="grid-2">
              <ToolsCard    tools={tools}     delay={180}  />
              <GitStatusCard gitStatus={gitStatus} delay={240} />
            </div>
            <AppLauncherCard delay={300} />
            <ProcessCard delay={340} />
            <ApiKeysCard apiKeys={apiKeys} delay={380} onRefresh={loadKeys} />
          </>
        )
      case 'vault':
        return (
          <>
            <GraphifyCard delay={0} />
            <div className="grid-2">
              <TodaysLogCard    delay={60} />
              <QuickCaptureCard delay={120} />
            </div>
            <VaultSearchCard delay={160} />
            <TakeawayCard vault={vault} delay={200} />
          </>
        )
      default: // dashboard
        return (
          <>
            <div className="grid-3">
              <CreditCard        credits={credits} delay={0}   />
              <SystemMonitorCard sysStats={sysStats} delay={60}  />
              <FocusTimerCard                        delay={120} />
            </div>
            <div className="grid-2">
              <TakeawayCard vault={vault} delay={160} />
              <QuickActions vault={vault} delay={200} />
            </div>
            <ProjectsCard projects={PROJECTS} delay={240} />
            <TodaysLogCard delay={280} />
          </>
        )
    }
  }

  return (
    <div className="app">
      <TitleBar time={time} onRefresh={load} loading={loading} />
      <main className="content" style={{ paddingBottom: 64 }}>
        {renderView()}
      </main>
      <DockBar view={view} onView={setView} />
    </div>
  )
}
