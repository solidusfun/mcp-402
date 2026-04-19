export default function Stats() {
  const stats = [
    { v: '430ms', l: 'p50 settle time' },
    { v: '$0.0004', l: 'avg tx cost' },
    { v: '99.97%', l: 'success rate' },
    { v: '24/7', l: 'agent economy' },
  ]

  return (
    <section id="stats">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-eyebrow">// the network</div>
          <h2>Numbers that keep agents solvent.</h2>
        </div>
        <div className="stats reveal d1">
          {stats.map((s) => (
            <div key={s.l} className="stat">
              <div className="value">{s.v}</div>
              <div className="label">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
