export default function Section3({ sectionRef }) {
  return (
    <section ref={sectionRef} style={s.section}>
      <div style={s.content}>
        <h2 style={s.title}>Coming Soon</h2>
        <p style={s.sub}>More products launching on the KOR protocol.</p>
      </div>
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    zIndex: 1,
    background: '#FFFFFF',
    height: 'var(--hero-height, 100vh)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '24px',
  },
  title: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '92px',
    fontWeight: 400,
    lineHeight: 1.05,
    letterSpacing: '0.01em',
    color: '#080808',
  },
  sub: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '22px',
    fontWeight: 400,
    lineHeight: 1.6,
    color: 'rgba(8,8,8,0.55)',
  },
}
