import { useEffect } from 'react'

const SPLINES = [
  { url: 'https://prod.spline.design/hUbP43Beg-TBSclU/scene.splinecode',  style: { transform: 'translateX(50px) translateY(20px) scale(0.633)',  transformOrigin: 'top left' } },
  { url: 'https://prod.spline.design/c84Z3m-kBEqd3SWl/scene.splinecode', style: { transform: 'translateX(40px) translateY(50px) scale(0.528)', transformOrigin: 'top left' } },
  { url: 'https://prod.spline.design/QvgehZk3Vlbk8Jun/scene.splinecode',  style: { transform: 'translateX(45px) translateY(30px) scale(0.597)', transformOrigin: 'top left' } },
  { url: 'https://prod.spline.design/oWLpmQ0cLqxcJg8U/scene.splinecode',  style: { transform: 'translateX(45px) translateY(50px) scale(0.563)', transformOrigin: 'top left' } },
  { url: 'https://prod.spline.design/tQbJ32j-lpdah1ip/scene.splinecode',  style: { transform: 'translateX(50px) translateY(40px) scale(0.563)', transformOrigin: 'top left' } },
]

export default function ProductsHero() {
  useEffect(() => {
    if (!document.querySelector('script[data-spline-viewer]')) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js'
      s.setAttribute('data-spline-viewer', '1')
      document.head.appendChild(s)
    }
  }, [])

  return (
    <section style={s.section}>
      <div style={s.content}>
        <h1 style={s.headline}>
          Five Products. One Protocol.
        </h1>
        <p style={s.subtext}>
          Each product solves a distinct problem for a specific type of creator.<br />
          Every one runs on KOR — shared infrastructure for AI, data, rights,<br />
          and distribution across the stack.
        </p>

        {/* 5 Spline objects in a row */}
        <div style={s.splineRow}>
          {SPLINES.map((sp, i) => (
            <div key={i} style={s.splineBox}>
              <spline-viewer
                url={sp.url}
                background="#FFFFFF"
                style={{
                  display: 'block',
                  width: '400px',
                  height: '400px',
                  pointerEvents: 'none',
                  mixBlendMode: 'multiply',
                  ...sp.style,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    height: '1700px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#FFFFFF',
    overflow: 'hidden',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    transform: 'translateY(calc(var(--hero-content-ty, 0px) - 180px))',
    padding: '0 80px',
  },
  headline: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '92px',
    fontWeight: 400,
    lineHeight: 1.05,
    letterSpacing: '0.01em',
    color: '#080808',
  },
  subtext: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '26.4px',
    lineHeight: 1.485,
    color: '#080808',
    margin: '33.6px 0 0',
    fontWeight: 400,
  },
  splineRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0px',
    marginTop: '80px',
    transform: 'translateX(-30px)',
  },
  splineBox: {
    width: '340px',
    height: '360px',
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0,
  },
}
