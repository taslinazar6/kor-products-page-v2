import { useState, useRef, useEffect } from 'react'

const ROW1 = [
  { name: 'Black Mirror',  logo: '/IP Partners/Black Mirror.png' },
  { name: 'Richie Hawtin', logo: '/IP Partners/Richie Hawtin.png' },
  { name: 'mau5trap',      logo: '/IP Partners/Deadmau5.png' },
  { name: 'Imogen Heap',   logo: '/IP Partners/Imogen Heap.png', keepScale: true },
]

const ROW2 = [
  { name: 'Banijay',       logo: '/IP Partners/Banijay.png' },
  { name: 'Beatport',      logo: '/IP Partners/Beatport.png' },
  { name: 'Revelator',     logo: '/IP Partners/Revelator.png', imgOffset: '3px' },
  { name: '',              logo: '' },
]

function PartnerCard({ partner, style }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={{
        ...s.card,
        ...style,
        background: hovered ? '#0629DB' : '#080808',
        transition: 'background 0.25s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {partner.logo && (
        <img
          src={partner.logo}
          alt={partner.name}
          style={{
            ...s.img,
            transform: partner.keepScale ? 'scale(1.2)' : 'scale(1.5)',
            ...(partner.imgOffset ? { position: 'relative', top: partner.imgOffset } : {}),
          }}
        />
      )}
    </div>
  )
}

export default function Community() {
  const row1Ref = useRef(null)
  const [cardWidth, setCardWidth] = useState(null)

  useEffect(() => {
    const measure = () => {
      if (!row1Ref.current) return
      const firstCard = row1Ref.current.firstElementChild
      if (firstCard) setCardWidth(firstCard.offsetWidth)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section style={s.section}>
      <h2 style={s.title}>Our IP Partners</h2>

      {/* Row 1 — 4 cards, fills full width */}
      <div ref={row1Ref} style={s.row1}>
        {ROW1.map((p, i) => (
          <PartnerCard key={i} partner={p} style={{ flex: 1 }} />
        ))}
      </div>

      {/* Row 2 — 3 cards, same width as row 1 cards, centered */}
      <div style={s.row2}>
        {ROW2.map((p, i) => (
          <PartnerCard
            key={i}
            partner={p}
            style={cardWidth ? { width: cardWidth, flexShrink: 0 } : { flex: 1 }}
          />
        ))}
      </div>
    </section>
  )
}

const s = {
  section: {
    background: '#FFFFFF',
    padding: '138px 92px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: '46px',
  },
  title: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    fontWeight: 400,
    color: '#080808',
    letterSpacing: '0.01em',
    lineHeight: 1.1,
    textAlign: 'center',
    marginBottom: '20px',
  },
  row1: {
    display: 'flex',
    gap: '46px',
    width: '100%',
  },
  row2: {
    display: 'flex',
    gap: '46px',
    justifyContent: 'center',
    width: '100%',
  },
  card: {
    height: '278px',
    borderRadius: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'default',
    overflow: 'hidden',
    padding: '0px',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    display: 'block',
    transform: 'scale(1.2)',
    filter: 'brightness(0) invert(1)',
  },
}
