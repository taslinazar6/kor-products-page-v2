import { useRef, useEffect, useState } from 'react'

export default function Statement() {
  const sectionRef = useRef(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (triggered) return
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      // Fire when the section's top edge has crossed 50% down the viewport
      if (rect.top < window.innerHeight * 0.5) {
        setTriggered(true)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [triggered])

  return (
    <section ref={sectionRef} style={s.section}>
      <div style={s.divider} />

      <p style={{
        ...s.text,
        transform: triggered ? 'translateY(-90px)' : 'translateY(0px)',
        transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        The creator economy is fragmented. Artists manage<br />
        dozens of disconnected tools. IP rights are manual,<br />
        opaque, and slow. AI is being bolted onto platforms that<br />
        weren't built for it. Revenue leaks at every step. KOR is the<br />
        connective layer that fixes this.
      </p>

      <div style={{
        ...s.placeholder,
        transform: triggered ? 'scale(1.5)' : 'scale(1)',
        transformOrigin: 'center center',
        transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)',
      }} />
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    background: '#080808',
    minHeight: '1250px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '258px 80px',
  },
  placeholder: {
    width: '480px',
    height: '280px',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: '12px',
    border: '1.5px dashed rgba(255,255,255,0.15)',
    marginTop: '100px',
  },
  divider: {
    position: 'absolute',
    top: 0,
    left: '80px',
    right: '80px',
    height: '1px',
    background: 'rgba(255,255,255,0.1)',
  },
  text: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    fontWeight: 400,
    WebkitTextStroke: '0.4px #FFFFFF',
    lineHeight: 1.26,
    letterSpacing: '0.01em',
    color: '#FFFFFF',
    textAlign: 'center',
  },
}
