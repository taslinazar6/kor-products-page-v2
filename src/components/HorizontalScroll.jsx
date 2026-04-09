import { useState, useEffect, useRef } from 'react'

const PRODUCTS = [
  { title: 'Pacer',      url: 'https://prod.spline.design/43c6ekqM4s4vL15H/scene.splinecode' },
  { title: 'Korus',      url: 'https://prod.spline.design/c84Z3m-kBEqd3SWl/scene.splinecode' },
  { title: 'VRSNS',      url: 'https://prod.spline.design/iKefEXa0D3V2kKee/scene.splinecode' },
  { title: 'KOR Hubs',   url: 'https://prod.spline.design/oWLpmQ0cLqxcJg8U/scene.splinecode' },
  { title: 'Streamline', url: 'https://prod.spline.design/5Z3kPX6GHc5DIwpe/scene.splinecode' },
]
const N = PRODUCTS.length
const SUB = 'Lorem ipsum dolor sit amet, consectetur adipiscing. Sed do eiusmod tempor incididunt ut labore et dolore.'

// ─── Product card (same look as v1 PacerSection) ─────────────────────────────
function ProductCard({ product, index, revealed }) {
  const [hovered, setHovered] = useState(false)

  const titleChars = product.title.split('').map((char, i) =>
    char === ' ' ? (
      <span key={i} style={{ display: 'inline' }}> </span>
    ) : (
      <span key={i} style={{
        display: 'inline-block',
        opacity: 0,
        animation: revealed
          ? `hsFadeUp 0.39s cubic-bezier(0.22,1,0.36,1) forwards ${(i * 0.08).toFixed(2)}s`
          : 'none',
      }}>{char}</span>
    )
  )

  const titleDone = product.title.length * 0.08 + 0.32
  const fadeIn = {
    opacity: 0,
    animation: revealed ? `hsFade 0.6s ease forwards ${titleDone.toFixed(2)}s` : 'none',
  }

  return (
    <div style={c.card}>
      {/* Orange glow at bottom */}
      <div style={{
        ...c.glow,
        transform: revealed ? 'scaleY(1)' : 'scaleY(0)',
        animation: revealed ? 'hsGlowRise 2s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
      }} />

      {/* Left — text */}
      <div style={c.left}>
        <h2 style={c.title}>{titleChars}</h2>
        <p style={{ ...c.sub, ...fadeIn }}>{SUB}</p>
        <a
          href="#"
          style={{ ...c.btn, ...(hovered ? c.btnHover : {}), ...fadeIn }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          Learn More
        </a>
      </div>

      {/* Right — Spline */}
      <div style={c.right}>
        <spline-viewer
          url={product.url}
          background="transparent"
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            pointerEvents: 'none',
            transform: revealed ? undefined : 'translateX(770px) translateY(470px) scale(1.62)',
            transformOrigin: 'center center',
            animation: revealed
              ? `hsSlideIn_${index} 2.5s cubic-bezier(0.22,1,0.36,1) forwards`
              : 'none',
          }}
        />
      </div>
    </div>
  )
}

// ─── Horizontal carousel section ─────────────────────────────────────────────
export default function HorizontalScroll() {
  const containerRef = useRef(null)
  const firstCardRef = useRef(null)
  const currentXRef = useRef(0)
  const targetXRef = useRef(0)
  const rafRef = useRef(null)
  const [translateX, setTranslateX] = useState(0)
  const [revealedCards, setRevealedCards] = useState(new Set([0]))

  useEffect(() => {
    // Inject keyframes once
    if (!document.querySelector('style[data-hs-anim]')) {
      const style = document.createElement('style')
      style.setAttribute('data-hs-anim', '1')
      style.textContent = `
        @keyframes hsFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hsFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes hsGlowRise {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
        ${PRODUCTS.map((_, i) => `
          @keyframes hsSlideIn_${i} {
            from { transform: translateX(770px) translateY(470px) scale(1.62); }
            to   { transform: translateX(270px) translateY(470px) scale(1.62); }
          }
        `).join('')}
      `
      document.head.appendChild(style)
    }

    // Spline script
    if (!document.querySelector('script[data-spline-viewer]')) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js'
      s.setAttribute('data-spline-viewer', '1')
      document.head.appendChild(s)
    }

    const handleScroll = () => {
      if (!containerRef.current || !firstCardRef.current) return
      const containerTop = containerRef.current.offsetTop
      const containerHeight = containerRef.current.offsetHeight
      const viewportHeight = window.innerHeight
      const maxScroll = containerHeight - viewportHeight
      const scrolled = window.scrollY - containerTop
      const progress = Math.max(0, Math.min(1, scrolled / maxScroll))

      // Measure actual card width + gap in layout pixels
      const cardWidth = firstCardRef.current.offsetWidth
      const gap = 60
      const stepPx = cardWidth + gap

      targetXRef.current = progress * (N - 1) * stepPx

      const activeCard = Math.round(progress * (N - 1))
      setRevealedCards(prev => {
        if (prev.has(activeCard)) return prev
        const next = new Set(prev)
        next.add(activeCard)
        return next
      })
    }

    const animate = () => {
      currentXRef.current += (targetXRef.current - currentXRef.current) * 0.09
      setTranslateX(currentXRef.current)
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    rafRef.current = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div ref={containerRef} style={{ height: `${N * 100}vh`, position: 'relative', background: '#000000' }}>
      <div style={s.sticky}>
        {/* Track — starts offset so first card is centered */}
        <div style={{
          ...s.track,
          transform: `translateX(-${translateX}px)`,
        }}>
          {PRODUCTS.map((product, i) => (
            <div
              key={i}
              ref={i === 0 ? firstCardRef : undefined}
              style={s.cardWrap}
            >
              <ProductCard
                product={product}
                index={i}
                revealed={revealedCards.has(i)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = {
  sticky: {
    position: 'sticky',
    top: 0,
    height: '1800px',
    overflow: 'hidden',
    background: '#000000',
    display: 'flex',
    alignItems: 'center',
  },
  track: {
    display: 'flex',
    alignItems: 'center',
    gap: '60px',
    // Same centering offset as v1: section had 60px padding each side → card = calc(75vw - 90px)
    paddingLeft: '447px',
    paddingRight: '447px',
    willChange: 'transform',
    flexShrink: 0,
  },
  cardWrap: {
    flexShrink: 0,
    width: '2116px',
    height: '1050px',
  },
}

const c = {
  card: {
    position: 'relative',
    width: '100%',
    height: '100%',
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
