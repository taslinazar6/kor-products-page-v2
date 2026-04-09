import { useRef, useEffect, useState } from 'react'

const LOGOS = [
  { src: '/Investor Logos/BCAP White.png',            height: 62,  maxWidth: 242 },
  { src: '/Investor Logos/1kx.png',                   height: 71,  maxWidth: 276 },
  { src: '/Investor Logos/republic-crypto-logo.png',  height: 71,  maxWidth: 276 },
  { src: '/Investor Logos/Sfermion.png',              height: 62,  maxWidth: 242 },
  { src: '/Investor Logos/Animoca.png',               height: 82,  maxWidth: 312 },
  { src: '/Investor Logos/solanaLogo.png',            height: 62,  maxWidth: 242 },
  { src: '/Investor Logos/avalanche.png',             height: 56,  maxWidth: 219 },
  { src: '/Investor Logos/alumni-ventures.png',       height: 124, maxWidth: 483 },
  { src: '/Investor Logos/sevenx.png',                height: 56,  maxWidth: 219 },
]

const LOGOS_DOUBLED = [...LOGOS, ...LOGOS]

export default function Investors() {
  const triggerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = triggerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      // Only trigger when user has scrolled so section is well into view
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    // Section: white bg always visible
    <section style={s.section}>

      {/* Invisible trigger element at top of section */}
      <div ref={triggerRef} style={{ position: 'absolute', top: 0, height: '1px', width: '1px' }} />

      {/* Clip wrapper — hides logos when translated below */}
      <div style={s.clipper}>
        {/* Animated div — slides up on trigger */}
        <div style={{
          transform: visible ? 'translateY(0)' : 'translateY(200%)',
          transition: 'transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          {/* Marquee wrapper — clips horizontal overflow */}
          <div style={s.scrollWrapper}>
            <div style={s.scrollTrack}>
              {LOGOS_DOUBLED.map((logo, i) => (
                <div key={i} style={s.logoItem}>
                  <img
                    src={logo.src}
                    alt=""
                    style={{
                      ...s.logoImg,
                      height: `${logo.height}px`,
                      maxWidth: `${logo.maxWidth}px`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    background: '#FFFFFF',
    padding: '10px 0 60px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  clipper: {
    width: '100%',
    overflow: 'hidden', // clips the vertical slide
  },
  scrollWrapper: {
    width: '100%',
    overflow: 'hidden', // clips horizontal marquee
  },
  scrollTrack: {
    display: 'flex',
    alignItems: 'center',
    gap: '80px',
    width: 'max-content',
    animation: 'marquee 30s linear infinite',
  },
  logoItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  logoImg: {
    width: 'auto',
    objectFit: 'contain',
    filter: 'brightness(0)',
    opacity: 1,
  },
}
