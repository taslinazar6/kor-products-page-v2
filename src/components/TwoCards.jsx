import { useState, useEffect, useRef } from 'react'

// ─── Exact copy of v1 PacerSection card internals ────────────────────────────
const TITLE = 'Pacer'
const SUB_LINES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing.',
  'Sed do eiusmod tempor incididunt ut labore et dolore.',
]

function PacerCard({ revealed }) {
  const [hovered, setHovered] = useState(false)

  const titleChars = TITLE.split('').map((char, i) => (
    <span key={i} style={{
      display: 'inline-block',
      opacity: 0,
      animation: revealed
        ? `pacerFadeUp 0.39s cubic-bezier(0.22,1,0.36,1) forwards ${(i * 0.08).toFixed(2)}s`
        : 'none',
    }}>{char}</span>
  ))

  const titleDone = TITLE.length * 0.08 + 0.32
  const subStyle = {
    opacity: 0,
    animation: revealed ? `pacerFade 0.6s ease forwards ${titleDone.toFixed(2)}s` : 'none',
  }
  const btnStyle = {
    ...s.btn,
    ...(hovered ? s.btnHover : {}),
    opacity: 0,
    animation: revealed ? `pacerFade 0.6s ease forwards ${titleDone.toFixed(2)}s` : 'none',
  }

  return (
    <div style={s.card}>
      <div style={{
        ...s.glow,
        transform: revealed ? 'scaleY(1)' : 'scaleY(0)',
        animation: revealed ? 'glowRise 2s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
      }} />

      <div style={s.left}>
        <h2 style={s.title}>{titleChars}</h2>
        <p style={{ ...s.sub, ...subStyle }}>{SUB_LINES.join(' ')}</p>
        <a
          href="#"
          style={btnStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          Learn More
        </a>
      </div>

      <div style={s.right}>
        <spline-viewer
          url="https://prod.spline.design/43c6ekqM4s4vL15H/scene.splinecode"
          background="transparent"
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            pointerEvents: 'none',
            transform: revealed ? undefined : 'translateX(770px) translateY(470px) scale(1.62)',
            transformOrigin: 'center center',
            animation: revealed ? 'splineSlideInPacer 2.5s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
          }}
        />
      </div>
    </div>
  )
}

// ─── Two cards horizontal scroll ─────────────────────────────────────────────
export default function TwoCards() {
  const containerRef = useRef(null)
  const slideRef = useRef(null)
  const currentXRef = useRef(0)
  const targetXRef = useRef(0)
  const rafRef = useRef(null)
  const [translateX, setTranslateX] = useState(0)
  const [revealed, setRevealed] = useState([false, false])

  useEffect(() => {
    // Keyframes — same names as v1 PacerSection so they reuse if already injected
    if (!document.querySelector('style[data-pacer-anim]')) {
      const style = document.createElement('style')
      style.setAttribute('data-pacer-anim', '1')
      style.textContent = `
        @keyframes pacerFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pacerFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes splineSlideInPacer {
          from { transform: translateX(770px) translateY(470px) scale(1.62); }
          to   { transform: translateX(270px) translateY(470px) scale(1.62); }
        }
        @keyframes glowRise {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
      `
      document.head.appendChild(style)
    }

    if (!document.querySelector('script[data-spline-viewer]')) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js'
      s.setAttribute('data-spline-viewer', '1')
      document.head.appendChild(s)
    }

    const handleScroll = () => {
      if (!containerRef.current) return
      const containerTop = containerRef.current.offsetTop
      const containerHeight = containerRef.current.offsetHeight
      const viewportHeight = window.innerHeight
      const maxScroll = containerHeight - viewportHeight
      const scrolled = window.scrollY - containerTop
      const progress = Math.max(0, Math.min(1, scrolled / maxScroll))

      // Measure the true layout width of one slide (accounts for CSS zoom)
      const slideWidth = slideRef.current ? slideRef.current.offsetWidth : window.innerWidth
      targetXRef.current = progress * slideWidth

      const activeCard = Math.round(progress)
      setRevealed(prev => {
        if (prev[activeCard]) return prev
        const next = [...prev]
        next[activeCard] = true
        return next
      })
    }

    const animate = () => {
      currentXRef.current += (targetXRef.current - currentXRef.current) * 0.09
      setTranslateX(currentXRef.current)
      rafRef.current = requestAnimationFrame(animate)
    }

    // Reveal card 0 after script has had time to register the custom element
    const revealTimer = setTimeout(() => {
      setRevealed(prev => { const n = [...prev]; n[0] = true; return n })
    }, 400)

    window.addEventListener('scroll', handleScroll, { passive: true })
    rafRef.current = requestAnimationFrame(animate)
    return () => {
      clearTimeout(revealTimer)
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div ref={containerRef} style={{ height: '3600px', position: 'relative', background: '#000000' }}>
      <div style={{
        position: 'sticky',
        top: 0,
        height: '1800px',
        overflow: 'hidden',
        background: '#000000',
      }}>
        {/* Track: two slides each 100% wide — same as v1 sections */}
        <div style={{
          display: 'flex',
          width: '200%',
          height: '100%',
          transform: `translateX(-${translateX}px)`,
          willChange: 'transform',
        }}>
          {[0, 1].map(i => (
            <div key={i} ref={i === 0 ? slideRef : undefined} style={{
              width: '50%',
              flexShrink: 0,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 60px',
            }}>
              <PacerCard revealed={revealed[i]} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Styles — verbatim from v1 PacerSection ──────────────────────────────────
const s = {
  card: {
    position: 'relative',
    width: '75%',
    height: '1050px',
    background: '#000000',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '0 80px',
    gap: '60px',
  },
  glow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '35%',
    background: 'radial-gradient(ellipse 60% 100% at 50% 100%, rgba(29,55,188,0.6) 0%, rgba(20,38,132,0.3) 35%, rgba(10,19,75,0.12) 60%, transparent 80%)',
    pointerEvents: 'none',
    zIndex: 0,
    transformOrigin: 'bottom center',
  },
  left: {
    position: 'relative',
    zIndex: 2,
    flex: '0 0 auto',
    width: '640px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '28px',
    marginLeft: '200px',
  },
  title: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '112px',
    fontWeight: 400,
    lineHeight: 1,
    letterSpacing: '0.01em',
    color: '#FFFFFF',
  },
  sub: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '27.5px',
    fontWeight: 400,
    lineHeight: 1.6,
    color: '#FFFFFF',
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '100px',
    padding: '13px 26px',
    fontSize: 'var(--ui-font-size, 22px)',
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontWeight: 400,
    color: '#FFFFFF',
    background: '#0629DB',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'background 0.2s ease, color 0.2s ease',
    whiteSpace: 'nowrap',
    border: 'none',
  },
  btnHover: {
    background: '#FFFFFF',
    color: '#000000',
  },
  right: {
    position: 'relative',
    zIndex: 1,
    flex: 1,
    height: '100%',
  },
}
