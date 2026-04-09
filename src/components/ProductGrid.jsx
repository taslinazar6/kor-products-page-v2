import { useState } from 'react'

const PRODUCTS = [
  {
    name: 'Pacer',
    description: 'AI-powered analytics and intelligence for music, film, and gaming creators.',
    tag: 'Analytics',
    color: '#F5F5F5',
  },
  {
    name: 'Korus',
    description: 'A full-stack distribution and monetization pipeline built for the modern creator.',
    tag: 'Distribution',
    color: '#F5F5F5',
  },
  {
    name: 'VRSNS',
    description: 'Immersive experiences and virtual production tools for next-gen storytelling.',
    tag: 'Immersive',
    color: '#F5F5F5',
  },
  {
    name: 'KOR Hubs',
    description: 'Community infrastructure and creator hubs connecting talent with opportunity.',
    tag: 'Community',
    color: '#F5F5F5',
  },
  {
    name: 'Streamline',
    description: 'IP rights management made transparent, fast, and automated with AI.',
    tag: 'IP Rights',
    color: '#F5F5F5',
  },
]

function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={{
        ...s.card,
        background: product.color,
        boxShadow: hovered ? '0 16px 48px rgba(0,0,0,0.12)' : '0 2px 16px rgba(0,0,0,0.06)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={s.tag}>{product.tag}</div>
      <h2 style={s.name}>{product.name}</h2>
      <p style={s.desc}>{product.description}</p>
      <a href="#" style={{ ...s.btn, background: hovered ? '#0629DB' : '#080808' }}>
        Learn More
      </a>
    </div>
  )
}

export default function ProductGrid() {
  return (
    <section style={s.section}>
      <div style={s.grid}>
        {PRODUCTS.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </section>
  )
}

const s = {
  section: {
    background: '#FFFFFF',
    padding: '40px 130px 120px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },
  card: {
    borderRadius: '24px',
    padding: '48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease',
    cursor: 'pointer',
    border: '1px solid rgba(0,0,0,0.07)',
  },
  tag: {
    display: 'inline-block',
    background: '#080808',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '6px 14px',
    borderRadius: '100px',
    alignSelf: 'flex-start',
  },
  name: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '52px',
    fontWeight: 400,
    color: '#080808',
    lineHeight: 1.05,
    letterSpacing: '0.01em',
    marginTop: '8px',
  },
  desc: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '18px',
    fontWeight: 400,
    color: 'rgba(8,8,8,0.6)',
    lineHeight: 1.6,
    flex: 1,
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#FFFFFF',
    fontSize: '18px',
    fontWeight: 400,
    padding: '12px 28px',
    borderRadius: '100px',
    textDecoration: 'none',
    alignSelf: 'flex-start',
    transition: 'background 0.2s ease',
    marginTop: '8px',
  },
}
