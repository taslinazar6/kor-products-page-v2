import { useState } from 'react'
import Globe from './Globe'

const BG_ORANGE = "/Section%203/abstract-orange-background-layout-designstudioroom-web-template-business-report-with-smooth-circle-g.jpg"

const FEATURES = [
  { id: 'ai-native',             label: 'AI-Native Creative Workflows', images: ['/Section%203/cropped/1.png', '/Section%203/cropped/2.png', '/Section%203/cropped/3.png'], bg: BG_ORANGE },
  { id: 'audience-intelligence', label: 'AI-Powered Audience Intelligence', globe: true },
  { id: 'cross-platform',        label: 'Cross-Platform Content Distribution', image: '/Section%203/4.jpg' },
  { id: 'remixing',              label: 'Permissioned Remixing & Collaboration', video: '/Section%203/Black%20Mirror.mp4' },
  { id: 'programmable-ip',       label: 'Programmable IP' },
]

export default function Features() {
  const [active, setActive] = useState(0)

  return (
    <section style={s.section}>
      <div style={s.grid}>

        {/* Left column — feature list */}
        <div style={s.leftCol}>
          <ul style={s.list}>
            {FEATURES.map((f, i) => (
              <li
                key={f.id}
                style={{
                  ...s.listItem,
                  ...(i === active ? s.listItemActive : s.listItemMuted),
                }}
                onClick={() => setActive(i)}
              >
                {f.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right column — large image placeholder */}
        <div style={s.rightCol}>
          <div style={s.imageStack}>
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                style={{
                  ...s.imagePlaceholder,
                  transform: `translateY(${(i - active) * 100}%)`,
                  background: f.bg ? `url(${f.bg}) center/cover no-repeat` : (f.video ? '#000000' : 'rgba(0,0,0,0.08)'),
                  border: (f.video || f.images || f.image || f.globe) ? 'none' : '1.5px dashed rgba(0,0,0,0.15)',
                }}
              >
                {f.images && (
                  <div style={s.phonesRow}>
                    {f.images.map((src, idx) => (
                      <img key={idx} src={src} alt="" style={s.phoneImg} />
                    ))}
                  </div>
                )}
                {f.image && (
                  <img src={f.image} alt="" style={s.fullImg} />
                )}
                {f.globe && <Globe />}
                {f.video && (
                  <video
                    src={f.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={s.video}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

const s = {
  section: {
    background: '#FFFFFF',
    minHeight: 'calc(100vh / 0.81)',
    display: 'flex',
    padding: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.4fr',
    width: '100%',
    flex: 1,
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '0 80px 0 130px',
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  listItem: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '48.4px',
    lineHeight: 1.2,
    letterSpacing: '0.01em',
    padding: '20px 0',
    whiteSpace: 'nowrap',
    transition: 'color 0.3s ease',
    userSelect: 'none',
    cursor: 'pointer',
  },
  listItemActive: {
    color: '#080808',
    fontWeight: 400,
  },
  listItemMuted: {
    color: 'rgba(8,8,8,0.22)',
    fontWeight: 400,
  },
  rightCol: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: '80px 130px 80px 0',
  },
  imageStack: {
    position: 'relative',
    width: '100%',
    height: '720px',
    borderRadius: '16px',
    overflow: 'hidden',
  },
  imagePlaceholder: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.08)',
    border: '1.5px dashed rgba(0,0,0,0.15)',
    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'hidden',
  },
  phonesRow: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '32px',
    padding: '24px 16px',
  },
  phoneImg: {
    height: '82.5%',
    width: 'auto',
    objectFit: 'contain',
    flexShrink: 1,
  },
  fullImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: 'scale(1.02)',
  },
  video: {
    position: 'absolute',
    left: '20%',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '70%',
    height: '90%',
    objectFit: 'cover',
    borderRadius: '8px',
  },
}
