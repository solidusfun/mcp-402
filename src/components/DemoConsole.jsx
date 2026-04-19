import { useState, useRef, useEffect } from 'react'
import { Play, RotateCcw, Zap, Radio, Activity, TrendingUp } from 'lucide-react'

const AGENTS = {
  aria: { name: 'Aria', role: 'Research Agent', glyph: '◈', color: '#3af0c8', addr: '7xKz...9mPq' },
  vex: { name: 'Vex', role: 'Market Trader', glyph: '◇', color: '#a855f7', addr: 'BnR4...kL3x' },
  lumen: { name: 'Lumen', role: 'Translator', glyph: '◉', color: '#e879f9', addr: 'Qw9T...m2Nv' },
}

const APIS = [
  { id: 'oracle', name: 'SOL/USD Oracle', endpoint: 'api.oracle.fun/price/sol', price: 0.0004, lat: [380, 460], resp: () => `{ price: ${(142 + Math.random() * 4).toFixed(2)}, staleness: 1.2s }` },
  { id: 'search', name: 'Web Search', endpoint: 'api.serper.fun/search', price: 0.002, lat: [620, 750], resp: () => `{ hits: 10, top: "colosseum.com/frontier" }` },
  { id: 'translate', name: 'LLM Translate', endpoint: 'api.lingo.fun/tr', price: 0.008, lat: [820, 960], resp: () => `{ tokens: 142, conf: 0.98 }` },
  { id: 'compute', name: 'GPU Compute', endpoint: 'api.compute.fun/run', price: 0.015, lat: [1100, 1400], resp: () => `{ flops: "2.4TF", out: "0x9a..." }` },
  { id: 'image', name: 'Image Gen', endpoint: 'api.nebula.fun/gen', price: 0.02, lat: [1900, 2300], resp: () => `{ ipfs: "Qm7xK...", size: "1024" }` },
]

const HEX = '0123456789abcdef'
const rand = (len) => Array.from({ length: len }, () => HEX[Math.floor(Math.random() * 16)]).join('')
const txHash = () => `${rand(4)}...${rand(3)}`

const INITIAL_BAL = { aria: 5.00, vex: 12.50, lumen: 3.25 }
const INITIAL_REP = { aria: 847, vex: 1205, lumen: 432 }

export default function DemoConsole() {
  const [agent, setAgent] = useState('aria')
  const [balance, setBalance] = useState(INITIAL_BAL)
  const [reputation, setReputation] = useState(INITIAL_REP)
  const [log, setLog] = useState([])
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState('demo') // demo | live
  const [stats, setStats] = useState({ calls: 0, spent: 0, avgMs: 0 })
  const logRef = useRef(null)

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [log])

  const print = (type, text) => setLog(l => [...l, { type, text, id: Date.now() + Math.random() }])
  const wait = (ms) => new Promise(r => setTimeout(r, ms))

  const callAPI = async (api) => {
    if (running) return
    if (mode === 'live') {
      print('err', `✗ live mode requires devnet wallet — coming soon. switch to demo.`)
      return
    }
    if (balance[agent] < api.price) {
      print('err', `✗ insufficient: $${balance[agent].toFixed(4)} < $${api.price.toFixed(4)}`)
      return
    }
    setRunning(true)
    const t0 = Date.now()
    const a = AGENTS[agent]

    print('cmd', `$ ${a.name.toLowerCase()} → GET ${api.endpoint}`)
    await wait(180 + Math.random() * 80)
    print('info', `← HTTP/1.1 402 Payment Required`)
    print('dim', `  X-Payment: solana:USDC:${api.price.toFixed(4)}`)
    await wait(140 + Math.random() * 80)
    print('sig', `⟳ signing with session key sK_${a.addr.slice(0, 4)}`)
    await wait(90 + Math.random() * 60)
    print('sig', `⟳ broadcasting...`)
    const settleMs = 350 + Math.floor(Math.random() * 150)
    await wait(settleMs)
    print('ok', `✓ settled · tx ${txHash()} · ${settleMs}ms`)
    await wait(api.lat[0] + Math.random() * (api.lat[1] - api.lat[0]))
    print('ok', `✓ 200 OK · ${api.resp()}`)
    const total = Date.now() - t0
    print('dim', `  +1 rep · -$${api.price.toFixed(4)} · total ${total}ms`)
    print('blank', '')

    setBalance(b => ({ ...b, [agent]: b[agent] - api.price }))
    setReputation(r => ({ ...r, [agent]: r[agent] + 1 }))
    setStats(s => ({
      calls: s.calls + 1,
      spent: s.spent + api.price,
      avgMs: Math.round((s.avgMs * s.calls + total) / (s.calls + 1)),
    }))
    setRunning(false)
  }

  const multiHop = async () => {
    if (running) return
    if (mode === 'live') {
      print('err', `✗ live mode requires devnet wallet — coming soon.`)
      return
    }
    const chain = [APIS[0], APIS[1], APIS[3]]
    const total = chain.reduce((s, a) => s + a.price, 0)
    if (balance[agent] < total) {
      print('err', `✗ insufficient for multi-hop: $${balance[agent].toFixed(4)} < $${total.toFixed(4)}`)
      return
    }
    setRunning(true)
    const t0 = Date.now()
    const a = AGENTS[agent]

    print('cmd', `$ ${a.name.toLowerCase()} → multi-hop [${chain.map(c => c.name).join(' → ')}]`)
    print('dim', `  atomic bundle · total $${total.toFixed(4)}`)
    await wait(180)
    for (let i = 0; i < chain.length; i++) {
      print('info', `  ⧖ hop ${i + 1}/3 · ${chain[i].endpoint} · pending`)
      await wait(280)
    }
    await wait(500)
    const elapsed = Date.now() - t0
    print('ok', `✓ all hops settled atomically · tx ${txHash()} · ${elapsed}ms`)
    print('dim', `  +3 rep · -$${total.toFixed(4)}`)
    print('blank', '')

    setBalance(b => ({ ...b, [agent]: b[agent] - total }))
    setReputation(r => ({ ...r, [agent]: r[agent] + 3 }))
    setStats(s => ({
      calls: s.calls + 3,
      spent: s.spent + total,
      avgMs: Math.round((s.avgMs * s.calls + elapsed) / (s.calls + 3)),
    }))
    setRunning(false)
  }

  const reset = () => {
    setLog([])
    setBalance(INITIAL_BAL)
    setReputation(INITIAL_REP)
    setStats({ calls: 0, spent: 0, avgMs: 0 })
  }

  const a = AGENTS[agent]

  return (
    <section id="demo">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-eyebrow">// live sandbox</div>
          <h2>Try it. Right now.</h2>
          <p>
            Pick an agent. Call a priced API. Watch the 402 challenge, settlement,
            and 200 response run end-to-end. Reputation and balance update live.
          </p>
        </div>

        <div className="demo-wrap reveal d1">
          {/* Top bar: mode toggle + agent picker */}
          <div className="demo-topbar">
            <div className="mode-toggle">
              <button
                className={mode === 'demo' ? 'mode-btn active' : 'mode-btn'}
                onClick={() => setMode('demo')}
              >
                <Radio size={12} /> Demo
              </button>
              <button
                className={mode === 'live' ? 'mode-btn active' : 'mode-btn'}
                onClick={() => setMode('live')}
              >
                <Activity size={12} /> Live
              </button>
            </div>
            <div className="agent-tabs">
              {Object.entries(AGENTS).map(([id, A]) => (
                <button
                  key={id}
                  className={agent === id ? 'agent-tab active' : 'agent-tab'}
                  onClick={() => setAgent(id)}
                  style={agent === id ? { borderColor: A.color, color: A.color } : {}}
                >
                  <span className="agent-glyph" style={{ color: A.color }}>{A.glyph}</span>
                  {A.name}
                </button>
              ))}
            </div>
            <button className="reset-btn" onClick={reset} disabled={running}>
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          <div className="demo-grid">
            {/* Left: agent card + APIs */}
            <div className="demo-left">
              <div className="agent-card" style={{ borderColor: a.color + '40' }}>
                <div className="agent-head">
                  <div className="agent-avatar" style={{ color: a.color, borderColor: a.color + '50' }}>
                    {a.glyph}
                  </div>
                  <div>
                    <div className="agent-name">{a.name}</div>
                    <div className="agent-role">{a.role} · {a.addr}</div>
                  </div>
                </div>
                <div className="agent-stats">
                  <div className="agent-stat">
                    <div className="stat-label">BALANCE</div>
                    <div className="stat-val" style={{ color: a.color }}>
                      ${balance[agent].toFixed(4)}
                    </div>
                  </div>
                  <div className="agent-stat">
                    <div className="stat-label">REPUTATION</div>
                    <div className="stat-val" style={{ color: a.color }}>
                      {reputation[agent]}
                    </div>
                  </div>
                </div>
              </div>

              <div className="api-list">
                <div className="list-label">PRICED APIs</div>
                {APIS.map(api => (
                  <button
                    key={api.id}
                    className="api-row"
                    onClick={() => callAPI(api)}
                    disabled={running || balance[agent] < api.price}
                  >
                    <div className="api-info">
                      <div className="api-name">{api.name}</div>
                      <div className="api-endpoint">{api.endpoint}</div>
                    </div>
                    <div className="api-price">
                      <div className="price">${api.price.toFixed(4)}</div>
                      <Play size={10} />
                    </div>
                  </button>
                ))}
                <button
                  className="api-row multi"
                  onClick={multiHop}
                  disabled={running}
                >
                  <div className="api-info">
                    <div className="api-name">
                      <Zap size={12} style={{ display: 'inline', marginRight: 6 }} />
                      Multi-hop atomic
                    </div>
                    <div className="api-endpoint">oracle → search → compute · all or nothing</div>
                  </div>
                  <div className="api-price">
                    <div className="price">$0.0174</div>
                    <Play size={10} />
                  </div>
                </button>
              </div>

              <div className="session-stats">
                <div className="ss-item">
                  <div className="ss-label">CALLS</div>
                  <div className="ss-val">{stats.calls}</div>
                </div>
                <div className="ss-item">
                  <div className="ss-label">SPENT</div>
                  <div className="ss-val">${stats.spent.toFixed(4)}</div>
                </div>
                <div className="ss-item">
                  <div className="ss-label">AVG MS</div>
                  <div className="ss-val">{stats.avgMs || '—'}</div>
                </div>
              </div>
            </div>

            {/* Right: terminal */}
            <div className="demo-terminal">
              <div className="demo-terminal-bar">
                <div className="terminal-dots">
                  <span /><span /><span />
                </div>
                <div className="demo-terminal-title">
                  {running ? (
                    <><TrendingUp size={11} style={{ display: 'inline', marginRight: 6 }} />EXECUTING</>
                  ) : (
                    `solidus console · ${mode}-mode`
                  )}
                </div>
                <div className="terminal-live">
                  <span className={`live-dot ${running ? 'live' : ''}`} />
                  {running ? 'busy' : 'idle'}
                </div>
              </div>
              <div className="demo-terminal-body" ref={logRef}>
                {log.length === 0 ? (
                  <div className="empty-state">
                    <div className="dim">// ready. select a priced API above.</div>
                    <div className="dim">// agent: {a.name.toLowerCase()} · mode: {mode}</div>
                    <div className="dim">// session: fresh</div>
                    <div>&nbsp;</div>
                    <div className="blink">_</div>
                  </div>
                ) : (
                  log.map(line => (
                    <div key={line.id} className={`log-line log-${line.type}`}>
                      {line.text || '\u00A0'}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
