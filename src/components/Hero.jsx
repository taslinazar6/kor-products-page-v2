export default function Hero() {
  return (
    <section style={s.section}>
      <div style={s.content}>
        <h1 style={s.headline}>Five Products. One Protocol.</h1>
        <p style={s.subtext}>
          Each product solves a distinct problem for a specific type of creator. Every one runs on KOR — shared infrastructure for AI, data, rights, and distribution across the stack.
        </p>
      </div>
    </section>
  )
}

const s = {
  section: {
    height: 'calc(100vh / 0.72)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#FFFFFF',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    maxWidth: '900px',
    padding: '0 80px',
  },
  headline: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '92px',
    fontWeight: 400,
    lineHeight: 1.05,
    letterSpacing: '0.01em',
    color: '#080808',
    margin: 0,
    whiteSpace: 'nowrap',
  },
  subtext: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '26.4px',
    lineHeight: 1.485,
    color: '#080808',
    margin: '33.6px 0 0',
    fontWeight: 400,
  },
}
