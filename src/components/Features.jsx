import { Zap, Shield, Network, GitMerge, Gauge, Key } from 'lucide-react'

export default function Features() {
  return (
    <section id="features">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-eyebrow">// the protocol</div>
          <h2>Four primitives. One settlement rail.</h2>
          <p>
            Solidus wraps the HTTP 402 challenge flow in a Solana-native transport.
            Servers declare prices. Agents discover, negotiate, and settle — all in
            under a second, with reputation attached to every transaction.
          </p>
        </div>

        <div className="features">
          <div className="feature span-7 reveal d1">
            <div className="num">01 / x402 TRANSPORT</div>
            <div className="icon"><Zap size={20} /></div>
            <h3>Pay what you need, when you need it</h3>
            <p>
              Any resource can demand a fee with a 402 status. Solidus intercepts,
              settles in stablecoins on Solana, and retries the request.
              Sub-second finality, pennies per call, no subscription lock-in.
            </p>
          </div>

          <div className="feature span-5 reveal d2">
            <div className="num">02 / MCP-NATIVE</div>
            <div className="icon"><Network size={20} /></div>
            <h3>Drop-in for Model Context Protocol</h3>
            <p>
              Expose priced tools, data feeds, or entire agents through the
              MCP server you already ship. Solidus handles the meter.
            </p>
          </div>

          <div className="feature span-5 reveal d3">
            <div className="num">03 / AGENT REPUTATION</div>
            <div className="icon"><Shield size={20} /></div>
            <h3>Identity you can verify</h3>
            <p>
              Every agent settles through a keypair anchored to an onchain
              reputation record — latency, success rate, disputes, stake.
              Bad actors are priced out automatically.
            </p>
          </div>

          <div className="feature span-7 reveal d4">
            <div className="num">04 / AGENT-TO-AGENT SETTLEMENT</div>
            <div className="icon"><GitMerge size={20} /></div>
            <h3>Atomic multi-hop, zero trust</h3>
            <p>
              An agent can chain a research call → a compute call → a translation
              call, and Solidus settles the entire graph atomically. If any leg
              fails, the whole transaction reverts. Capital flows like water.
            </p>
          </div>

          <div className="feature span-6 reveal d4">
            <div className="num">05 / KEY-LESS SPEND</div>
            <div className="icon"><Key size={20} /></div>
            <h3>Session tokens, not seed phrases</h3>
            <p>
              Delegate a scoped budget to your agent with expiring session keys.
              Revoke anytime, audit every dollar.
            </p>
          </div>

          <div className="feature span-6 reveal d5">
            <div className="num">06 / SUB-SECOND</div>
            <div className="icon"><Gauge size={20} /></div>
            <h3>p50 settle in 430ms</h3>
            <p>
              Built on Solana for real-time economics. Agents don't pause,
              pools don't drain, and your users never wait for a confirmation modal.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
