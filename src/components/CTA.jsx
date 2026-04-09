import { useState } from 'react'

export default function CTA() {
  const [hovered, setHovered] = useState(false)

  return (
    <section style={s.section}>
      <div style={s.content}>
        <h2 style={s.title}>KOR is live. The token is coming.</h2>

        <a
          href="#"
          style={{ ...s.btn, ...(hovered ? s.btnHover : {}) }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          Follow Us
        </a>
      </div>
    </section>
  )
}

const s = {
  section: {
    background: '#080808',
    padding: '140px 80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '32px',
  },
  title: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    fontWeight: 400,
    color: '#FFFFFF',
    letterSpacing: '0.01em',
    lineHeight: 1.1,
  },
  subtext: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '21px',
    fontWeight: 400,
    color: '#FFFFFF',
    lineHeight: 1.6,
    whiteSpace: 'nowrap',
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0629DB',
    color: '#FFFFFF',
    borderRadius: '100px',
    padding: '13px 26px',
    fontSize: '22px',
    minWidth: '210px',
    fontWeight: 400,
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    textDecoration: 'none',
    letterSpacing: '-0.1px',
    transition: 'background 0.2s ease, color 0.2s ease, transform 0.1s ease',
    cursor: 'pointer',
    border: 'none',
  },
  btnHover: {
    background: '#080808',
    color: '#FFFFFF',
    transform: 'translateY(-1px)',
  },
}
