import { useState, useEffect, useRef } from 'react'

const TITLE = 'Pacer'
const SUB_LINES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing.',
  'Sed do eiusmod tempor incididunt ut labore et dolore.',
]

export default function PacerSection({ sectionRef }) {
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)

  // Inject keyframe CSS once
  useEffect(() => {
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
        @keyframes splineSlideIn {
          from { transform: translateX(770px) translateY(470px) scale(1.584); }
          to   { transform: translateX(270px) translateY(470px) scale(1.584); }
        }
        @keyframes splineSlideInPacer {
          from { transform: translateX(770px) translateY(380px) scale(1.4256); }
          to   { transform: translateX(260px) translateY(380px) scale(1.4256); }
        }
        @keyframes glowRise {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
      `
      document.head.appendChild(style)
    }
  }, [])

  // Load Spline viewer script
  useEffect(() => {
    if (!document.querySelector('script[data-spline-viewer]')) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js'
      s.setAttribute('data-spline-viewer', '1')
      document.head.appendChild(s)
    }
  }, [])

  // Trigger animation on section enter
  useEffect(() => {
    if (!sectionRef?.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.5 }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [sectionRef])

  // Title: letter by letter, 0.12s stagger
  const titleChars = TITLE.split('').map((char, i) => (
    <span
      key={i}
      style={{
        display: 'inline-block',
        opacity: 0,
        animation: visible ? `pacerFadeUp 0.39s cubic-bezier(0.22,1,0.36,1) forwards ${(i * 0.08).toFixed(2)}s` : 'none',
      }}
    >
      {char}
    </span>
  ))

  // Subtitle + button: fade in together after title
  const titleDone = TITLE.length * 0.08 + 0.32
  const subStyle = {
    opacity: 0,
    animation: visible ? `pacerFade 0.6s ease forwards ${titleDone.toFixed(2)}s` : 'none',
  }
  const btnStyle = {
    ...s.btn,
    ...(hovered ? s.btnHover : {}),
    opacity: 0,
    animation: visible ? `pacerFade 0.6s ease forwards ${titleDone.toFixed(2)}s` : 'none',
  }

  return (
    <section ref={sectionRef} style={s.section}>
      <div style={s.card}>

        {/* Bottom glow */}
        <div style={{
          ...s.glow,
          transform: visible ? 'scaleY(1)' : 'scaleY(0)',
          animation: visible ? 'glowRise 2s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
        }} />

        {/* Left — text */}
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

        {/* Right — Spline */}
        <div style={s.right}>
          <spline-viewer
            url="https://prod.spline.design/43c6ekqM4s4vL15H/scene.splinecode"
            background="transparent"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              pointerEvents: 'none',
              transform: visible ? undefined : 'translateX(770px) translateY(380px) scale(1.4256)',
              transformOrigin: 'center center',
              animation: visible ? 'splineSlideInPacer 2.5s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
            }}
          />
        </div>

      </div>
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    zIndex: 10,
    background: '#000000',
    height: '1700px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 60px',
  },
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
