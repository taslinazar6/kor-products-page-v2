import '../styles/kor.css'

export default function KORHero() {
  return (
    <section className="kor-hero">

      {/* ── Spline via local iframe — isolates WebGL from page compositor ── */}
      <div className="kor-spline-frame">
        <iframe
          src="/spline-embed.html"
          title="KOR 3D"
          style={{ width: '100%', height: '100%', border: 'none', background: 'transparent' }}
          allowTransparency="true"
        />
      </div>

      {/* ── LEFT: Copy sits on top ── */}
      <div className="kor-hero-left">
        <h1 className="kor-headline">
          The Intelligence OS<br />
          for Entertainment
        </h1>

        <p className="kor-subhead">
          KOR is a protocol enabling AI agents, creators, artists, and platforms to develop, distribute,<br />
          and monetize content — with rights, attribution, and revenue share built in from the start.
        </p>

        <div className="kor-ctas">
          <a href="#waitlist" className="kor-btn kor-btn-dark">
            Join the TGE waitlist
          </a>
          <a href="#whitepaper" className="kor-btn kor-btn-outline">
            Read the whitepaper
          </a>
        </div>
      </div>

    </section>
  )
}

function SplinePlaceholder() {
  return (
    <div className="kor-spline-placeholder">
      <div className="kor-spline-placeholder-inner">
        <div className="kor-placeholder-cards">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="kor-placeholder-card"
              style={{ '--i': i }}
            />
          ))}
        </div>
        <p className="kor-placeholder-label">3D card stack · Spline scene</p>
        <p className="kor-placeholder-hint">
          Paste your <code>scene.splinecode</code> URL in <code>KORHero.jsx</code>
        </p>
      </div>
    </div>
  )
}
