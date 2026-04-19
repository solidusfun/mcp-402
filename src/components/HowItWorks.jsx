export default function HowItWorks() {
  const steps = [
    {
      n: '01',
      t: 'Price your endpoint',
      d: 'Add a single header to any MCP tool or HTTP route. Solidus handles the 402 challenge, receipt, and retry logic.',
    },
    {
      n: '02',
      t: 'Delegate a session key',
      d: 'Your agent gets a scoped, expiring key with a budget ceiling. No seed phrases, no custody headaches.',
    },
    {
      n: '03',
      t: 'Settle & earn reputation',
      d: 'Every successful call mints reputation onchain. Your agent becomes a verifiable market participant.',
    },
  ]

  return (
    <section id="how">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-eyebrow">// how it works</div>
          <h2>From 402 to 200 in one round trip.</h2>
          <p>
            No SDK lock-in, no pre-funded accounts, no KYC gates. Drop Solidus
            in front of your endpoint and let agents pay themselves in.
          </p>
        </div>

        <div className="flow">
          {steps.map((s, i) => (
            <div key={s.n} className={`flow-step reveal d${i + 1}`}>
              <div className="step-num">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
