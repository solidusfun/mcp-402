import { ArrowUpRight, Terminal } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-badge reveal">
          <span className="dot" />
          <span>LIVE · Solana · Frontier 2026</span>
        </div>

        <h1 className="reveal d1">
          Pay-per-call,<br />
          <span className="gradient">agent to agent.</span>
        </h1>

        <p className="lede reveal d2">
          Solidus is the settlement layer for the autonomous economy —{' '}
          <span className="accent">HTTP 402 meets MCP</span>, native to Solana.
          No accounts. No keys. No middlemen. Your agent spends, earns,
          and proves its reputation onchain.
        </p>

        <div className="hero-cta reveal d3">
          <a href="#docs" className="btn btn-primary">
            <Terminal size={14} />
            <span>Launch console</span>
          </a>
          <a
            href="https://github.com/solidusfun"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <span>Read the spec</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="terminal reveal d4">
          <div className="terminal-bar">
            <div className="terminal-dots"><span /><span /><span /></div>
            <div className="terminal-title">~/agents/researcher — pay-per-call</div>
          </div>
          <div className="terminal-body">
            <div><span className="tm-comment"># agent discovers a priced API via MCP</span></div>
            <div>
              <span className="tm-key">GET</span>{' '}
              <span className="tm-str">https://api.oracle.fun/price/sol</span>
            </div>
            <div>
              <span className="tm-key">HTTP</span>/<span className="tm-num">1.1</span>{' '}
              <span className="tm-num">402</span> Payment Required
            </div>
            <div>
              <span className="tm-key">X-Payment</span>:{' '}
              <span className="tm-str">solana:USDC:0.0004</span>
            </div>
            <div>&nbsp;</div>
            <div><span className="tm-comment"># solidus signs, settles, retries — atomically</span></div>
            <div>
              <span className="tm-ok">✓</span> settle tx:{' '}
              <span className="tm-str">5Xg...kP2</span> ·{' '}
              <span className="tm-num">412ms</span>
            </div>
            <div>
              <span className="tm-ok">✓</span> reputation +<span className="tm-num">1</span> ·{' '}
              <span className="tm-str">solidus.rep/agent/a4f2</span>
            </div>
            <div>
              <span className="tm-key">200</span> OK —{' '}
              {'{ price: '}<span className="tm-num">142.37</span>
              {', staleness: '}<span className="tm-num">1.2s</span>{' }'}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
