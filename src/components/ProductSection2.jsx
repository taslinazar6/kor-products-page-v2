import { useState, useEffect, useRef } from 'react'

const TITLE = 'Korus'
const SUB_LINES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing.',
  'Sed do eiusmod tempor incididunt ut labore et dolore.',
]

export default function ProductSection2({ sectionRef }) {
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)

  // Inject keyframe CSS once (shared with PacerSection)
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
        @keyframes glowRise {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
        @keyframes splineSlideInLeft {
          from { transform: translateX(-770px) translateY(470px) scale(1.584); }
          to   { transform: translateX(-270px) translateY(470px) scale(1.584); }
        }
      `
      document.head.appendChild(style)
    } else {
      // Append the left slide keyframe if not already there
      const existing = document.querySelector('style[data-pacer-anim]')
      if (existing && !existing.textContent.includes('splineSlideInLeft')) {
        existing.textContent += `
        @keyframes splineSlideInLeft {
          from { transform: translateX(-230px) translateY(370px) scale(1.3464); }
          to   { transform: translateX(270px) translateY(370px) scale(1.3464); }
        }`
      }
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

  // Title: letter by letter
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
        <img
          src="/Tech Stack/Gradient.png"
          alt=""
          style={{
            ...s.glow,
            objectFit: 'cover',
            transform: visible ? 'scaleY(1)' : 'scaleY(0)',
            animation: visible ? 'glowRise 2s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
          }}
        />

        {/* Left — Spline */}
        <div style={s.left}>
          <spline-viewer
            url="https://prod.spline.design/c84Z3m-kBEqd3SWl/scene.splinecode"
            background="#FFFFFF"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              pointerEvents: 'none',
              transform: visible ? undefined : 'translateX(-230px) translateY(370px) scale(1.3464)',
              transformOrigin: 'center center',
              animation: visible ? 'splineSlideInLeft 2.5s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
            }}
          />
        </div>

        {/* Right — text */}
        <div style={s.right}>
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

      </div>
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    zIndex: 9,
    background: '#FFFFFF',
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
    background: '#FFFFFF',
    borderRadius: '24px',
    border: '2px solid rgba(0,0,0,0.15)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '0 25px 0 135px',
    gap: '60px',
  },
  glow: {
    position: 'absolute',
    bottom: '-5px',
    left: 0,
    width: '100%',
    height: '60%',
    pointerEvents: 'none',
    zIndex: 0,
    transformOrigin: 'bottom center',
  },
  left: {
    position: 'relative',
    zIndex: 1,
    flex: 1,
    height: '100%',
    mixBlendMode: 'multiply',
  },
  right: {
    position: 'relative',
    zIndex: 2,
    flex: '0 0 auto',
    width: '640px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '28px',
    marginRight: '200px',
  },
  title: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '112px',
    fontWeight: 400,
    lineHeight: 1,
    letterSpacing: '0.01em',
    color: '#000000',
  },
  sub: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '27.5px',
    fontWeight: 400,
    lineHeight: 1.6,
    color: '#000000',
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
    background: '#000000',
    color: '#FFFFFF',
  },
}
