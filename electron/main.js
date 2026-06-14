const { app, BrowserWindow, ipcMain, shell, clipboard } = require('electron')
const path = require('path')
const { execSync, exec, spawn } = require('child_process')
const fs = require('fs')
const os = require('os')

const isDev = process.env.NODE_ENV === 'development'

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    frame: false,
    backgroundColor: '#0F172A',
    titleBarStyle: 'hidden',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })

// ── Credits ──────────────────────────────────────────────────────────────────

ipcMain.handle('get-credits', async () => {
  try {
    const codeburn = 'C:/Users/olive/tools/claude-squad-bin/codeburn.cmd'
    const status = execSync(`"${codeburn}" status`, { timeout: 12000, encoding: 'utf8' }).trim()
    let report = ''
    try {
      report = execSync(`"${codeburn}" report`, { timeout: 15000, encoding: 'utf8' }).trim()
    } catch {}
    return { status, report, error: null }
  } catch (e) {
    return { status: null, report: null, error: e.message }
  }
})

// ── Vault ─────────────────────────────────────────────────────────────────────

ipcMain.handle('get-vault-data', async () => {
  const VAULT = 'C:/Users/olive/OneDrive/Desktop/CLAUDE'
  const read = (rel) => {
    try { return fs.readFileSync(path.join(VAULT, rel), 'utf8') }
    catch { return '' }
  }

  const takeawaysText = read('Session Takeaways/Session Takeaways.md')
  const lines = takeawaysText.split('\n')
  let entry = [], started = false
  for (const line of lines) {
    if (/^## 20/.test(line)) {
      if (started) break
      started = true
    }
    if (started) entry.push(line)
  }

  return {
    lastTakeaway: entry.join('\n').trim(),
    projects: [
      {
        name: 'Apex',
        path: 'C:/Users/olive/apex',
        desc: 'AI life coach desktop app',
        stack: 'Electron · React · Express',
        graph: 'C:/Users/olive/.graphify/graphs/apex/graphify-out/graph.json',
        color: '#6366f1',
      },
      {
        name: 'Lead Gen Agency',
        path: 'C:/Users/olive/lead-gen-agency',
        desc: 'Automated web agency pipeline',
        stack: 'Node · Supabase · Claude · Vapi · Stripe',
        graph: 'C:/Users/olive/.graphify/graphs/lead-gen/graphify-out/graph.json',
        color: '#22c55e',
      },
      {
        name: 'Command Center',
        path: 'C:/Users/olive/tools/command-center',
        desc: 'Claude dev dashboard',
        stack: 'Electron · React · Vite',
        graph: '',
        color: '#22c55e',
      },
    ],
  }
})

// ── Tool status ───────────────────────────────────────────────────────────────

ipcMain.handle('get-tool-status', async () => {
  const run = (cmd, timeout = 4000) => {
    try { execSync(cmd, { timeout, stdio: 'pipe' }); return true }
    catch { return false }
  }
  const exists = (p) => {
    try { return fs.existsSync(p) }
    catch { return false }
  }

  const pluginOk = (id) => {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude', 'plugins', 'installed_plugins.json'), 'utf8'))
      return !!data.plugins?.[id]
    } catch { return false }
  }
  const skillOk = (name) => exists(`C:/Users/olive/.claude/skills/${name}`)

  return [
    // ── CLIs ──────────────────────────────────────────────────────────────────
    { name: 'graphify',           type: 'cli',    ok: run('graphify --version') },
    { name: 'pm2',                type: 'cli',    ok: run('pm2 --version') },
    { name: 'bat',                type: 'cli',    ok: run('bat --version') },
    { name: 'lazygit',            type: 'cli',    ok: run('lazygit --version') },
    { name: 'delta',              type: 'cli',    ok: run('delta --version') },
    { name: 'codeburn',           type: 'cli',    ok: exists('C:/Users/olive/tools/claude-squad-bin/codeburn.cmd') },
    { name: 'claude-squad',       type: 'cli',    ok: exists('C:/Users/olive/tools/claude-squad-bin/claude-squad.exe') },
    { name: 'aider',              type: 'cli',    ok: run('aider --version') },
    { name: 'llm',                type: 'cli',    ok: run('llm --version') },
    { name: 'markitdown',         type: 'cli',    ok: run('markitdown --version') },
    { name: 'repomix',            type: 'cli',    ok: run('repomix --version') },
    { name: 'fzf',                type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/junegunn.fzf_Microsoft.Winget.Source_8wekyb3d8bbwe/fzf.exe') },
    { name: 'zoxide',             type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/ajeetdsouza.zoxide_Microsoft.Winget.Source_8wekyb3d8bbwe/zoxide.exe') },
    { name: 'yazi',               type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/sxyazi.yazi_Microsoft.Winget.Source_8wekyb3d8bbwe/yazi-x86_64-pc-windows-msvc/yazi.exe') },
    { name: 'tokei',              type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/XAMPPRocky.Tokei_Microsoft.Winget.Source_8wekyb3d8bbwe/tokei.exe') },
    { name: 'yt-dlp',             type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/yt-dlp.yt-dlp_Microsoft.Winget.Source_8wekyb3d8bbwe/yt-dlp.exe') },
    { name: 'pandoc',             type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Pandoc/pandoc.exe') },
    { name: 'fabric',             type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/danielmiessler.Fabric_Microsoft.Winget.Source_8wekyb3d8bbwe/fabric.exe') },
    { name: 'jq',                 type: 'cli',    ok: exists('C:/Users/olive/AppData/Local/Microsoft/WinGet/Packages/jqlang.jq_Microsoft.Winget.Source_8wekyb3d8bbwe/jq.exe') },
    { name: 'gws',                type: 'cli',    ok: run('gws --version') },
    { name: 'uipro',              type: 'cli',    ok: run('uipro --version') },
    // ── MCPs ──────────────────────────────────────────────────────────────────
    { name: 'Gmail',              type: 'mcp',    ok: true },
    { name: 'Calendar',           type: 'mcp',    ok: true },
    { name: 'Slack',              type: 'mcp',    ok: true },
    { name: 'Monday.com',         type: 'mcp',    ok: true },
    { name: 'Spotify',            type: 'mcp',    ok: true },
    { name: 'OneDrive',           type: 'mcp',    ok: true },
    { name: 'Sequential Think.',  type: 'mcp',    ok: true },
    { name: 'screen-control',     type: 'mcp',    ok: run('python -c "import pyautogui, win32api"') },
    { name: 'claude-queue',       type: 'cli',    ok: run('pm2 show claude-queue') },
    // ── Plugins ───────────────────────────────────────────────────────────────
    { name: 'tdd-guard',          type: 'plugin', ok: pluginOk('tdd-guard@tdd-guard') },
    { name: 'superpowers',        type: 'plugin', ok: pluginOk('superpowers@claude-plugins-official') },
    { name: 'claude-subconscious',type: 'plugin', ok: pluginOk('claude-subconscious@claude-subconscious') },
    { name: 'debugging-toolkit',  type: 'plugin', ok: pluginOk('debugging-toolkit@claude-code-workflows') },
    { name: 'llm-application-dev',type: 'plugin', ok: pluginOk('llm-application-dev@claude-code-workflows') },
    { name: 'frontend-design',    type: 'plugin', ok: pluginOk('frontend-design@claude-plugins-official') },
    { name: 'code-review',        type: 'plugin', ok: pluginOk('code-review@claude-plugins-official') },
    { name: 'playwright',         type: 'plugin', ok: pluginOk('playwright@claude-plugins-official') },
    // ── Skills ────────────────────────────────────────────────────────────────
    { name: 'graphify skill',      type: 'skill',  ok: skillOk('graphify') },
    { name: 'ECC suite (5)',       type: 'skill',  ok: skillOk('ecc') },
    { name: 'SEO suite (20+)',     type: 'skill',  ok: skillOk('seo') },
    { name: 'design toolkit (8)', type: 'skill',  ok: skillOk('high-end-visual-design') },
    { name: 'morning-briefing',   type: 'skill',  ok: skillOk('morning-briefing') },
  ]
})

// ── Git status ────────────────────────────────────────────────────────────────

ipcMain.handle('get-git-status', async () => {
  const projects = [
    { name: 'Apex',         path: 'C:\\Users\\olive\\apex' },
    { name: 'Lead Gen',     path: 'C:\\Users\\olive\\lead-gen-agency' },
    { name: 'Cmd Center',   path: 'C:\\Users\\olive\\tools\\command-center' },
  ]
  return projects.map(p => {
    try {
      const branch = execSync(`git -C "${p.path}" branch --show-current`, { timeout: 5000, encoding: 'utf8' }).trim()
      const statusOut = execSync(`git -C "${p.path}" status --short`, { timeout: 5000, encoding: 'utf8' }).trim()
      const changes = statusOut ? statusOut.split('\n').filter(l => l.trim()).length : 0
      let lastCommit = '', lastAgo = ''
      try {
        lastCommit = execSync(`git -C "${p.path}" log -1 --format=%s`, { timeout: 5000, encoding: 'utf8' }).trim()
        lastAgo    = execSync(`git -C "${p.path}" log -1 --format=%ar`, { timeout: 5000, encoding: 'utf8' }).trim()
      } catch {}
      return { name: p.name, branch, changes, lastCommit, lastAgo, ok: true }
    } catch {
      return { name: p.name, ok: false }
    }
  })
})

// ── System stats ──────────────────────────────────────────────────────────────

ipcMain.handle('get-system-stats', async () => {
  const total  = os.totalmem()
  const free   = os.freemem()
  const used   = total - free
  const memPct = Math.round((used / total) * 100)
  return {
    mem:     { used, total, pct: memPct },
    uptime:  os.uptime(),
    cpuModel: os.cpus()[0]?.model?.replace(/\s+/g, ' ').trim() ?? 'Unknown CPU',
    cores:   os.cpus().length,
  }
})

// ── Vault capture ─────────────────────────────────────────────────────────────

ipcMain.handle('vault-capture', async (_, text) => {
  const inboxPath = path.join('C:\\Users\\olive\\OneDrive\\Desktop\\CLAUDE', 'Inbox', 'Inbox.md')
  const now  = new Date()
  const date = now.toISOString().split('T')[0]
  const time = now.toLocaleTimeString('en-US', { hour12: false })
  const entry = `\n---\n**${date} ${time}**\n${text.trim()}\n`
  try {
    fs.appendFileSync(inboxPath, entry, 'utf8')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

// ── API Keys ──────────────────────────────────────────────────────────────────

const KEYS_FILE = path.join(os.homedir(), '.claude', 'api-keys.json')

function readKeys() {
  try { return JSON.parse(fs.readFileSync(KEYS_FILE, 'utf8')) } catch { return [] }
}
function writeKeys(keys) {
  fs.writeFileSync(KEYS_FILE, JSON.stringify(keys, null, 2), 'utf8')
}

ipcMain.handle('get-api-keys', async () => readKeys())

ipcMain.handle('set-api-key', async (_, key) => {
  try {
    const keys = readKeys()
    const idx  = keys.findIndex(k => k.name === key.name)
    if (idx >= 0) keys[idx] = key
    else keys.push(key)
    const dir = path.dirname(KEYS_FILE)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    writeKeys(keys)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

ipcMain.handle('delete-api-key', async (_, name) => {
  writeKeys(readKeys().filter(k => k.name !== name))
  return { ok: true }
})

ipcMain.handle('inject-env-key', async (_, { keyName, projectPath }) => {
  const key = readKeys().find(k => k.name === keyName)
  if (!key) return { ok: false, error: 'Key not found' }
  const envPath = path.join(projectPath.replace(/\//g, '\\'), '.env')
  let content = ''
  try { content = fs.readFileSync(envPath, 'utf8') } catch {}
  const envVar = key.envVar || key.name.toUpperCase().replace(/[^A-Z0-9]/g, '_')
  const re = new RegExp(`^${envVar}=.*$`, 'm')
  const line = `${envVar}=${key.value}`
  content = re.test(content)
    ? content.replace(re, line)
    : content + (content.endsWith('\n') ? '' : '\n') + line + '\n'
  fs.writeFileSync(envPath, content, 'utf8')
  return { ok: true, envVar }
})

ipcMain.handle('copy-to-clipboard', (_, text) => {
  require('electron').clipboard.writeText(text)
  return { ok: true }
})

ipcMain.handle('open-vscode', (_, projectPath) => {
  exec(`code "${projectPath.replace(/\//g, '\\')}"`)
  return { ok: true }
})

// ── Shell helpers ─────────────────────────────────────────────────────────────

// ── App launcher ──────────────────────────────────────────────────────────────

const APPS = {
  'project-manager':  'C:/Users/olive/tools/project-manager',
  'business-manager': 'C:/Users/olive/tools/business-manager',
  'finance-manager':  'C:/Users/olive/tools/finance-manager',
}

ipcMain.handle('launch-app', (_, appId) =>
  new Promise((resolve) => {
    const appPath = APPS[appId]
    if (!appPath) return resolve({ ok: false, error: 'Unknown app: ' + appId })
    const winPath = appPath.replace(/\//g, '\\')
    const electronBin = path.join(winPath, 'node_modules', '.bin', 'electron.cmd')
    if (!fs.existsSync(electronBin)) {
      return resolve({ ok: false, error: 'electron.cmd not found in ' + winPath })
    }
    // shell:true routes through cmd.exe which properly handles .cmd wrapper files on Windows
    const child = spawn(electronBin, ['.'], {
      cwd: winPath, detached: true, shell: true, stdio: 'ignore',
    })
    child.unref()
    child.on('error', e => resolve({ ok: false, error: e.message }))
    setTimeout(() => resolve({ ok: true }), 800)
  })
)

ipcMain.handle('open-path', (_, p) => shell.openPath(p.replace(/\//g, '\\')))

const VAULT_DIR    = 'C:\\Users\\olive\\OneDrive\\Desktop\\CLAUDE'
const OBSIDIAN_URL = (file) => `obsidian://open?path=${encodeURIComponent(path.join(VAULT_DIR, file))}`

ipcMain.handle('open-obsidian', async (_, file) => {
  const url = file ? OBSIDIAN_URL(file) : `obsidian://open?vault=CLAUDE`
  shell.openExternal(url)
  return { ok: true }
})

ipcMain.handle('get-todays-log', async () => {
  const today = new Date().toISOString().split('T')[0]
  const notePath = path.join(VAULT_DIR, 'Daily Notes', `${today}.md`)
  try {
    const content = fs.existsSync(notePath) ? fs.readFileSync(notePath, 'utf8') : ''
    return { ok: true, content, date: today, path: notePath }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

ipcMain.handle('append-todays-log', async (_, text) => {
  const today = new Date().toISOString().split('T')[0]
  const notePath = path.join(VAULT_DIR, 'Daily Notes', `${today}.md`)
  try {
    if (!fs.existsSync(notePath)) {
      fs.writeFileSync(notePath, `# ${today}\nParent: [[Daily Notes/Daily Notes]]\n\n---\n\n## Sessions\n\n## Notes\n\n## Vault Activity\n`, 'utf8')
    }
    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
    fs.appendFileSync(notePath, `\n**${time}** — ${text.trim()}\n`, 'utf8')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

ipcMain.handle('run-command', (_, cmd) =>
  new Promise((resolve) => {
    exec(cmd, { timeout: 30000 }, (err, stdout, stderr) =>
      resolve({ stdout: stdout || '', stderr: stderr || '', error: err?.message || null })
    )
  })
)

// ── Lead Gen control ──────────────────────────────────────────────────────────

const LEAD_GEN_DIR = 'C:\\Users\\olive\\lead-gen-agency'
const LEAD_GEN_PORT = 3000
let leadGenProc = null

function checkPort(port) {
  return new Promise((resolve) => {
    const req = require('http').get(`http://localhost:${port}/health`, (res) => {
      resolve(true)
    })
    req.on('error', () => resolve(false))
    req.setTimeout(1500, () => { req.destroy(); resolve(false) })
  })
}

ipcMain.handle('launch-lead-gen', async () => {
  // Launch the dedicated Lead Gen Admin Electron app
  const appDir = 'C:\\Users\\olive\\tools\\lead-gen-admin'
  const electronBin = path.join(appDir, 'node_modules', '.bin', 'electron.cmd')
  if (!fs.existsSync(electronBin)) return { ok: false, error: 'lead-gen-admin not installed — run npm install in tools/lead-gen-admin' }
  return new Promise((resolve) => {
    const child = spawn(electronBin, ['.'], { cwd: appDir, detached: true, shell: true, stdio: 'ignore' })
    child.unref()
    child.on('error', e => resolve({ ok: false, error: e.message }))
    setTimeout(() => resolve({ ok: true }), 800)
  })
})

ipcMain.handle('get-lead-gen-status', async () => ({
  running: await checkPort(LEAD_GEN_PORT),
  port: LEAD_GEN_PORT,
}))

// ── Apex launch ───────────────────────────────────────────────────────────────

ipcMain.handle('launch-apex', async () => {
  const apexDir = 'C:\\Users\\olive\\apex'
  const electronBin = path.join(apexDir, 'node_modules', '.bin', 'electron.cmd')
  if (!fs.existsSync(electronBin)) return { ok: false, error: 'Apex electron not found' }

  // Step 1: Kill any existing Apex Electron windows by WMI (CommandLine match)
  try {
    execSync(
      'powershell -NonInteractive -Command "Get-WmiObject Win32_Process -Filter \'Name=\\\"electron.exe\\\"\' | Where-Object { $_.CommandLine -like \'*olive\\\\apex*\' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -EA SilentlyContinue }"',
      { shell: true, stdio: 'ignore', timeout: 8000 }
    )
  } catch {}

  await new Promise(r => setTimeout(r, 600))

  // Step 2: Kill any remaining process on port 5000
  try {
    execSync(
      'powershell -NonInteractive -Command "Get-NetTCPConnection -LocalPort 5000 -EA SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -EA SilentlyContinue }"',
      { shell: true, stdio: 'ignore', timeout: 8000 }
    )
  } catch {}

  // Step 3: Poll until port 5000 is free (up to 3s)
  for (let i = 0; i < 15; i++) {
    await new Promise(r => setTimeout(r, 200))
    try {
      execSync('powershell -NonInteractive -Command "if (Get-NetTCPConnection -LocalPort 5000 -EA SilentlyContinue) { exit 1 } else { exit 0 }"', { stdio: 'ignore', timeout: 3000 })
      break
    } catch {}
  }

  // Step 4: Spawn fresh Apex
  return new Promise((resolve) => {
    const child = spawn(electronBin, ['.'], {
      cwd: apexDir, detached: true, shell: true, stdio: 'ignore',
    })
    child.unref()
    child.on('error', e => resolve({ ok: false, error: e.message }))
    setTimeout(() => resolve({ ok: true }), 1500)
  })
})

ipcMain.handle('launch-terminal', (_, { cmd, cwd }) =>
  new Promise((resolve) => {
    try {
      const dir = (cwd || 'C:\\Users\\olive').replace(/\//g, '\\')
      const tmpScript = path.join(os.tmpdir(), `cc-term-${Date.now()}.ps1`)
      const lines = [`Set-Location '${dir.replace(/'/g, "''")}'`]
      if (cmd) lines.push(cmd)
      fs.writeFileSync(tmpScript, lines.join('\n'), 'utf8')
      setTimeout(() => { try { fs.unlinkSync(tmpScript) } catch {} }, 30000)
      const child = spawn('cmd.exe', [
        '/c', 'start', 'powershell.exe',
        '-NoExit', '-ExecutionPolicy', 'Bypass', '-File', tmpScript,
      ], { detached: true, stdio: 'ignore' })
      child.unref()
      child.on('error', e => resolve({ ok: false, error: e.message }))
      setTimeout(() => resolve({ ok: true }), 600)
    } catch (e) {
      resolve({ ok: false, error: e.message })
    }
  })
)

// ── Graphify ──────────────────────────────────────────────────────────────────

const GRAPHS_ROOT = 'C:\\Users\\olive\\.graphify\\graphs'

const GRAPH_PROJECTS = {
  'Apex':    {
    dir:    'C:\\Users\\olive\\apex',
    out:    path.join(GRAPHS_ROOT, 'apex', 'graphify-out'),
    report: path.join(GRAPHS_ROOT, 'apex', 'graphify-out', 'GRAPH_REPORT.md'),
    html:   path.join(GRAPHS_ROOT, 'apex', 'graphify-out', 'graph.html'),
    vault:  'C:\\Users\\olive\\OneDrive\\Desktop\\CLAUDE\\Projects\\Active\\Apex-Graph.md',
  },
  'Lead Gen':  {
    dir:    'C:\\Users\\olive\\lead-gen-agency',
    out:    path.join(GRAPHS_ROOT, 'lead-gen', 'graphify-out'),
    report: path.join(GRAPHS_ROOT, 'lead-gen', 'graphify-out', 'GRAPH_REPORT.md'),
    html:   path.join(GRAPHS_ROOT, 'lead-gen', 'graphify-out', 'graph.html'),
    vault:  'C:\\Users\\olive\\OneDrive\\Desktop\\CLAUDE\\Projects\\Active\\Lead Gen Agency-Graph.md',
  },
}

ipcMain.handle('get-graph-report', async (_, projectName) => {
  const p = GRAPH_PROJECTS[projectName]
  if (!p) return { ok: false, error: 'Unknown project' }
  try {
    const content = fs.readFileSync(p.report, 'utf8')
    return { ok: true, content }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

ipcMain.handle('open-graph-html', async (_, projectName) => {
  const p = GRAPH_PROJECTS[projectName]
  if (!p) return { ok: false, error: 'Unknown project' }
  shell.openPath(p.html)
  return { ok: true }
})

ipcMain.handle('sync-graph-vault', async (_, projectName) => {
  const p = GRAPH_PROJECTS[projectName]
  if (!p) return { ok: false, error: 'Unknown project' }
  try {
    const raw = fs.readFileSync(p.report, 'utf8')
    const lines = raw.split('\n')
    const kept = []
    let skip = false
    for (const line of lines) {
      if (line.startsWith('## Community Hubs') || line.startsWith('## Communities')) { skip = true }
      if (skip && line.startsWith('## ') && !line.startsWith('## Community')) { skip = false }
      if (!skip && !line.startsWith('- [[_COMMUNITY_')) kept.push(line)
    }
    const parent = projectName === 'Apex' ? 'Apex' : 'Lead Gen Agency'
    const header = `# ${projectName} — Knowledge Graph\nParent: [[Projects/Active/${parent}|${parent}]]\n\n> Auto-synced from graphify. Click "Sync to Vault" in Command Center to refresh.\n\n`
    fs.writeFileSync(p.vault, header + kept.join('\n'), 'utf8')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

ipcMain.handle('run-graphify', async (_, projectName) =>
  new Promise((resolve) => {
    const p = GRAPH_PROJECTS[projectName]
    if (!p) return resolve({ ok: false, error: 'Unknown project' })
    const cwd = path.join(GRAPHS_ROOT, projectName === 'Apex' ? 'apex' : 'lead-gen')
    try { fs.mkdirSync(cwd, { recursive: true }) } catch {}
    exec(`graphify update "${p.dir}"`, { cwd, timeout: 120000 }, (err, stdout, stderr) =>
      resolve({ ok: !err, stdout: stdout || '', stderr: stderr || '', error: err?.message || null })
    )
  })
)

ipcMain.handle('query-graph', async (_, { projectName, question }) =>
  new Promise((resolve) => {
    const p = GRAPH_PROJECTS[projectName]
    if (!p) return resolve({ ok: false, error: 'Unknown project' })
    const graphPath = path.join(p.out, 'graph.json')
    exec(`graphify query "${question.replace(/"/g, "'")}" --graph "${graphPath}"`, { timeout: 30000 }, (err, stdout, stderr) =>
      resolve({ ok: !err, output: (stdout || stderr || err?.message || '').trim() })
    )
  })
)

// ── pm2 process manager ───────────────────────────────────────────────────────

ipcMain.handle('get-pm2-status', async () => {
  try {
    const out = execSync('pm2 jlist', { timeout: 6000, encoding: 'utf8' })
    const procs = JSON.parse(out)
    return {
      ok: true,
      processes: procs.map(p => ({
        name:     p.name,
        status:   p.pm2_env?.status,
        pid:      p.pid,
        cpu:      p.monit?.cpu ?? 0,
        mem:      p.monit?.memory ?? 0,
        restarts: p.pm2_env?.restart_time ?? 0,
        uptime:   p.pm2_env?.pm_uptime,
      })),
    }
  } catch (e) {
    return { ok: false, error: e.message, processes: [] }
  }
})

ipcMain.handle('pm2-action', async (_, { name, action }) => {
  try {
    execSync(`pm2 ${action} ${name}`, { timeout: 10000 })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e.message }
  }
})

// ── Claude Queue ─────────────────────────────────────────────────────────────

const QUEUE_FILE = path.join(os.homedir(), '.claude', 'claude-queue.json')

ipcMain.handle('get-queue-status', async () => {
  try {
    const raw = fs.readFileSync(QUEUE_FILE, 'utf8')
    return { ok: true, items: JSON.parse(raw) }
  } catch {
    return { ok: true, items: [] }
  }
})

ipcMain.handle('remove-queue-item', async (_, id) => {
  try {
    const raw = fs.readFileSync(QUEUE_FILE, 'utf8')
    const q = JSON.parse(raw).filter(i => i.id !== id)
    fs.writeFileSync(QUEUE_FILE, JSON.stringify(q, null, 2), 'utf8')
    return { ok: true }
  } catch (e) { return { ok: false, error: e.message } }
})

ipcMain.handle('clear-queue-done', async () => {
  try {
    const raw = fs.readFileSync(QUEUE_FILE, 'utf8')
    const q = JSON.parse(raw).filter(i => !['done', 'failed_permanent'].includes(i.status))
    fs.writeFileSync(QUEUE_FILE, JSON.stringify(q, null, 2), 'utf8')
    return { ok: true }
  } catch (e) { return { ok: false, error: e.message } }
})

// ── Window controls ───────────────────────────────────────────────────────────

ipcMain.handle('win-minimize', () => BrowserWindow.getFocusedWindow()?.minimize())
ipcMain.handle('win-maximize', () => {
  const w = BrowserWindow.getFocusedWindow()
  w?.isMaximized() ? w.unmaximize() : w?.maximize()
})
ipcMain.handle('win-close', () => BrowserWindow.getFocusedWindow()?.close())
