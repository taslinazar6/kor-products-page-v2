const STATS = [
  { value: '1M+',  label: 'Lifetime Sign Ups' },
  { value: '285k', label: 'NFTs Minted' },
  { value: '1k+',  label: 'IP Partners' },
  { value: '$2M+', label: 'Gross Revenue' },
]

export default function Stats() {
  return (
    <section style={s.section}>

      {/* Header — outside container, independently centered */}
      <div style={s.header}>
        <h2 style={s.headline}>
          KOR is building the infrastructure for<br />
          the next generation of creative economies.
        </h2>
      </div>

      {/* Metric boxes */}
      <div style={s.container}>
        <div style={s.grid}>
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{ ...s.box, ...(i === 1 ? { transform: 'translateX(-20px)' } : {}) }}
            >
              <span style={s.value}>{stat.value}</span>
              <span style={s.label}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    zIndex: 2,
    background: '#080808',
    padding: '120px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  container: {
    width: '100%',
    padding: '0 25px 0 155px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    textAlign: 'center',
    marginBottom: '80px',
    width: '100%',
  },
  headline: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    fontWeight: 400,
    lineHeight: 1.15,
    letterSpacing: '0.01em',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    justifyItems: 'start',
    width: '100%',
  },
  box: {
    padding: '48px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    textAlign: 'left',
    gap: '16px',
  },
  value: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '130px',
    fontWeight: 400,
    lineHeight: 1,
    letterSpacing: '-0.02em',
    color: '#FFFFFF',
  },
  label: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '23.8px',
    fontWeight: 400,
    color: '#FFFFFF',
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
  },
}
