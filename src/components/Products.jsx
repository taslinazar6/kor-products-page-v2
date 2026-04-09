import { useState } from 'react'

const PRODUCTS = [
  { name: 'Pacer',      icon: '/Icons/Pacer icon.svg',     description: 'Your AI-powered music career manager. Strategy, content marketing, and release planning in one place.', href: '#' },
  { name: 'KORUS',     icon: '/Icons/korus-logo 1.png',   description: 'Remix music from the world\'s biggest artists - licensed, ethical, and powered by AI.', href: '#' },
  { name: 'VRSNS',     icon: '/Icons/Vrsns.svg',           description: 'Create content and publish it across every platform.', href: '#' },
  { name: 'KOR Hubs',  icon: '/Icons/Hubs icon.svg',      description: 'Launch your own community. Monetize it from day one.', href: '#' },
  { name: 'Streamline',icon: null,                        description: 'The AI command center for live streamers. Content, audience growth, and monetization across every platform.', href: '#' },
]

function ProductBtn({ href }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      style={{
        ...s.btn,
        background: hovered ? '#080808' : '#0629DB',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      View Product
    </a>
  )
}

function ProductCard({ name, icon, description, href }) {
  return (
    <div style={s.card}>
      {icon
        ? <img src={icon} alt={name} style={s.iconImg} />
        : <div style={s.iconPlaceholder} />
      }
      <h3 style={s.productName}>{name}</h3>
      <p style={s.productDesc}>{description}</p>
      <ProductBtn href={href} />
    </div>
  )
}

export default function Products() {
  return (
    <section style={s.section}>
      <div style={s.divider} />
      <h2 style={s.title}>Five products. Already live.</h2>
      <div style={s.cardsContainer}>
        <div style={s.grid}>
          {PRODUCTS.map((p) => <ProductCard key={p.name} {...p} />)}
        </div>
      </div>
    </section>
  )
}

const s = {
  section: {
    position: 'relative',
    background: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    padding: '120px 100px 220px 130px',
  },
  cardsContainer: {
    paddingLeft: '110px',
    width: '100%',
  },
  divider: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '1px',
    background: 'rgba(8,8,8,0.1)',
  },
  title: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    fontWeight: 400,
    color: '#080808',
    textAlign: 'center',
    alignSelf: 'stretch',
    letterSpacing: '0.01em',
    lineHeight: 1.1,
    marginBottom: '120px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '0 40px',
    width: '100%',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
    gap: '20px',
    justifyContent: 'flex-start',
    height: '100%',
  },
  iconImg: {
    height: '48px',
    width: 'auto',
    objectFit: 'contain',
    flexShrink: 0,
  },
  iconPlaceholder: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: '#080808',
    flexShrink: 0,
  },
  productName: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    fontWeight: 500,
    color: '#080808',
    letterSpacing: '0.01em',
    lineHeight: 1.1,
  },
  productDesc: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '20.2px',
    fontWeight: 400,
    color: '#080808',
    lineHeight: 1.35,
    maxWidth: '240px',
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '100px',
    border: 'none',
    padding: '13px 26px',
    marginTop: 'auto',
    fontSize: '22px',
    minWidth: '210px',
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontWeight: 400,
    color: '#FFFFFF',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'background 0.2s ease',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.1px',
  },
}
