import { useState, useEffect, useRef } from 'react'

const PRODUCTS = [
  {
    title: 'Pacer',
    sub: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Sed do eiusmod tempor incididunt ut labore et dolore.',
    url: 'https://prod.spline.design/43c6ekqM4s4vL15H/scene.splinecode',
    animKey: 'pacer',
    splineFrom: 'translateX(800px) translateY(380px) scale(1.4256)',
    splineTo:   'translateX(300px) translateY(380px) scale(1.4256)',
  },
  {
    title: 'Korus',
    sub: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Sed do eiusmod tempor incididunt ut labore et dolore.',
    url: 'https://prod.spline.design/nmDNs0Cw7d3EfssD/scene.splinecode',
    animKey: 'korus',
    splineFrom: 'translateX(800px) translateY(370px) scale(1.3464)',
    splineTo:   'translateX(300px) translateY(370px) scale(1.3464)',
  },
  {
    title: 'VRSNS',
    sub: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Sed do eiusmod tempor incididunt ut labore et dolore.',
    url: 'https://prod.spline.design/Wc83wCvI1X9o4iw9/scene.splinecode',
    animKey: 'vrsns',
    splineFrom: 'translateX(890px) translateY(375px) scale(1.3464)',
    splineTo:   'translateX(390px) translateY(375px) scale(1.3464)',
  },
  {
    title: 'KOR Hubs',
    sub: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Sed do eiusmod tempor incididunt ut labore et dolore.',
    url: 'https://prod.spline.design/WeTvJkEPtbgHm2tP/scene.splinecode',
    animKey: 'korhubs',
    splineFrom: 'translateX(900px) translateY(415px) scale(1.3936)',
    splineTo:   'translateX(400px) translateY(415px) scale(1.3936)',
  },
  {
    title: 'Streamline',
    sub: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Sed do eiusmod tempor incididunt ut labore et dolore.',
    url: 'https://prod.spline.design/5Z3kPX6GHc5DIwpe/scene.splinecode',
    animKey: 'streamline',
    splineFrom: 'translateX(890px) translateY(420px) scale(1.584)',
    splineTo:   'translateX(390px) translateY(420px) scale(1.584)',
  },
]

function ProductCard({ product, scrollRoot }) {
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { root: scrollRoot?.current ?? null, threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [scrollRoot])

  const titleChars = product.title.split('').map((char, i) => (
    <span
      key={i}
      style={{
        display: 'inline-block',
        opacity: 0,
        animation: visible
          ? `pacerFadeUp 0.39s cubic-bezier(0.22,1,0.36,1) forwards ${(i * 0.08).toFixed(2)}s`
          : 'none',
      }}
    >
      {char}
    </span>
  ))

  const titleDone = product.title.length * 0.08 + 0.32
  const fadeStyle = {
    opacity: 0,
    animation: visible ? `pacerFade 0.6s ease forwards ${titleDone.toFixed(2)}s` : 'none',
  }

  return (
    <div ref={cardRef} style={s.card}>
      {/* Gradient glow */}
      <div style={{
        ...s.glow,
        transform: visible ? 'scaleY(1)' : 'scaleY(0)',
        animation: visible ? 'glowRise 2s cubic-bezier(0.22,1,0.36,1) forwards' : 'none',
      }} />

      {/* Left — text */}
      <div style={s.left}>
        <h2 style={s.title}>{titleChars}</h2>
        <p style={{ ...s.sub, ...fadeStyle }}>{product.sub}</p>
        <a
          href="#"
          style={{
            ...s.btn,
            ...(hovered ? s.btnHover : {}),
            ...fadeStyle,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          Learn More
        </a>
      </div>

      {/* Right — Spline */}
      <div style={s.right}>
        <div style={{
          width: '100%',
          height: '100%',
          transformOrigin: 'center center',
          animation: `splineSlide_${product.animKey} 2.5s cubic-bezier(0.22,1,0.36,1) both`,
          animationPlayState: visible ? 'running' : 'paused',
        }}>
          <spline-viewer
            url={product.url}
            background="transparent"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default function HorizontalProducts() {
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  // One scroll = one card, with ease
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let locked = false
    let accDelta = 0
    let timer = null

    const onWheel = (e) => {
      e.preventDefault()
      if (locked) return

      accDelta += e.deltaY + e.deltaX
      clearTimeout(timer)

      timer = setTimeout(() => {
        if (Math.abs(accDelta) < 5) { accDelta = 0; return }

        locked = true
        const cardWidth = CARD_WIDTH + 32
        const direction = accDelta > 0 ? 1 : -1
        const currentIndex = Math.round(el.scrollLeft / cardWidth)
        const targetIndex = Math.max(0, Math.min(PRODUCTS.length - 1, currentIndex + direction))
        const targetLeft = targetIndex * cardWidth
        accDelta = 0

        // Custom eased scroll
        const startLeft = el.scrollLeft
        const distance = targetLeft - startLeft
        const duration = 900
        const startTime = performance.now()

        const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

        const animate = (now) => {
          const elapsed = now - startTime
          const progress = Math.min(elapsed / duration, 1)
          el.scrollLeft = startLeft + distance * easeInOutCubic(progress)
          if (progress < 1) requestAnimationFrame(animate)
          else { el.scrollLeft = targetLeft; locked = false }
        }
        requestAnimationFrame(animate)
      }, 30)
    }

    const onScroll = () => {
      const cardWidth = CARD_WIDTH + 32
      const idx = Math.round(el.scrollLeft / cardWidth)
      setActiveIndex(idx)
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Inject keyframes
  useEffect(() => {
    if (!document.querySelector('style[data-horiz-anim]')) {
      const style = document.createElement('style')
      style.setAttribute('data-horiz-anim', '1')
      const slideKeyframes = PRODUCTS.map(p => `
        @keyframes splineSlide_${p.animKey} {
          from { transform: ${p.splineFrom}; }
          to   { transform: ${p.splineTo}; }
        }
      `).join('\n')

      style.textContent = `
        @keyframes pacerFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pacerFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes glowRise {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
        .horiz-scroll::-webkit-scrollbar { display: none; }
        .horiz-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        ${slideKeyframes}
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

  return (
    <section style={s.section}>
      <div ref={scrollRef} className="horiz-scroll" style={s.scrollTrack}>
        {PRODUCTS.map((p) => (
          <ProductCard key={p.title} product={p} scrollRoot={scrollRef} />
        ))}
      </div>

      {/* Scroll dots */}
      <div style={s.dots}>
        {PRODUCTS.map((_, i) => (
          <div
            key={i}
            onClick={() => {
              scrollRef.current?.scrollTo({ left: i * (CARD_WIDTH + 32), behavior: 'smooth' })
              setActiveIndex(i)
            }}
            style={{
              ...s.dot,
              background: i === activeIndex ? '#FFFFFF' : 'rgba(255,255,255,0.3)',
              width: i === activeIndex ? '24px' : '8px',
            }}
          />
        ))}
      </div>
    </section>
  )
}

const CARD_WIDTH = 1750
const CARD_HEIGHT = 1050

const s = {
  section: {
    background: '#000000',
    padding: '120px 100px',
    overflow: 'hidden',
  },
  scrollTrack: {
    display: 'flex',
    flexDirection: 'row',
    gap: '32px',
    overflowX: 'auto',
    paddingBottom: '20px',
  },
  dots: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '32px',
  },
  dot: {
    height: '8px',
    borderRadius: '100px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  card: {
    position: 'relative',
    flex: `0 0 ${CARD_WIDTH}px`,
    width: `${CARD_WIDTH}px`,
    height: `${CARD_HEIGHT}px`,
    background: '#000000',
    borderRadius: '24px',
    border: '2px solid rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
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
    width: '520px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '28px',
    marginLeft: '220px',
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
    fontSize: '22px',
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
