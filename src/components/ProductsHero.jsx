export default function ProductsHero() {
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
}
