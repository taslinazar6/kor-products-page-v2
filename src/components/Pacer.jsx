import { useEffect, useState } from 'react'

export default function Pacer() {
  const [hover, setHover] = useState(false)

  useEffect(() => {
    if (!document.querySelector('script[data-spline-viewer]')) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js'
      s.setAttribute('data-spline-viewer', '1')
      document.head.appendChild(s)
    }
  }, [])

  return (
    <>
      <div style={s.divider} />
      <section style={s.section}>
        <div style={s.group}>

          {/* Left — title + description */}
          <div style={s.left}>
            <span style={s.name}>Pacer</span>
            <p style={s.desc}>
              Your AI-powered music career manager.<br />
              Strategy, content marketing, and release<br />
              planning in one place.
            </p>
            <button
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              style={{
                ...s.btn,
                background: hover ? '#FFFFFF' : '#0629DB',
                color: hover ? '#080808' : '#FFFFFF',
                transform: hover ? 'translateY(-1px)' : 'none',
              }}
            >
              Go to Product
            </button>
          </div>


        </div>

        {/* 3D graphic — top right */}
        <spline-viewer
          url="https://prod.spline.design/43c6ekqM4s4vL15H/scene.splinecode?v=2"
          background="#080808"
          style={{
            display: 'block',
            position: 'absolute',
            top: '490px',
            right: '0px',
            width: '800px',
            height: '800px',
            pointerEvents: 'none',
            transform: 'scale(1.722)',
            transformOrigin: '53% 42%',
          }}
        />
      </section>
    </>
  )
}

const s = {
  divider: {
    width: '100%',
    height: '1px',
    background: '#222222',
  },
  section: {
    height: '1700px',
    background: '#080808',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  group: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '100px',
  },
  left: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '28px',
    maxWidth: '520px',
    transform: 'translateX(-600px) translateY(250px)',
  },
  name: {
    fontFamily: "'Reckless', Georgia, serif",
    fontSize: '92px',
    fontWeight: 400,
    color: '#FFFFFF',
    lineHeight: 1.05,
    letterSpacing: '0.01em',
    display: 'block',
  },
  desc: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '26px',
    fontWeight: 400,
    color: '#AAAAAA',
    lineHeight: 1.6,
    margin: 0,
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '13px 20px',
    background: '#0629DB',
    color: '#FFFFFF',
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontSize: '22px',
    fontWeight: 400,
    border: 'none',
    borderRadius: '100px',
    cursor: 'pointer',
    transition: 'background 0.2s ease, transform 0.1s ease',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.1px',
    minWidth: 'unset',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: '1230px',
    width: 'auto',
    objectFit: 'contain',
    borderRadius: '24px',
  },
}
