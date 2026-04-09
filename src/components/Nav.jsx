import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Ecosystem', hasDropdown: true },
  { label: 'Developer', hasDropdown: true },
  { label: 'Resources', hasDropdown: false },
]

const ChevronIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'inline-block', marginLeft: '4px', verticalAlign: 'middle', opacity: 0.5 }}
  >
    <path
      d="M2.5 4.5L6 8L9.5 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function Nav() {
  const [hovered, setHovered] = useState(null)

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <a href="/" style={styles.logoLink} aria-label="KOR">
          <img
            src="/KOR_Logotype_KOR White (1).png"
            alt="KOR"
            style={styles.logoImg}
          />
        </a>

        {/* Right side — links + CTA grouped together */}
        <div style={styles.rightGroup}>
          <ul style={styles.linkList}>
            {NAV_LINKS.map((link) => (
              <li key={link.label} style={styles.linkItem}>
                <a
                  href="#"
                  style={{
                    ...styles.link,
                    opacity: hovered === link.label ? 1 : 0.7,
                  }}
                  onMouseEnter={() => setHovered(link.label)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronIcon />}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            style={{
              ...styles.ctaButton,
              ...(hovered === 'cta' ? styles.ctaButtonHover : {}),
            }}
            onMouseEnter={() => setHovered('cta')}
            onMouseLeave={() => setHovered(null)}
          >
            Go To Mainnet
          </a>
        </div>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'relative',
    background: '#FFFFFF',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 80px 20px 130px',
    height: '110px',
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    flex: '0 0 auto',
    textDecoration: 'none',
  },
  logoImg: {
    height: '64px',
    width: 'auto',
    display: 'block',
    filter: 'brightness(0)',
  },
  linkList: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  linkItem: {
    display: 'flex',
    alignItems: 'center',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    color: '#080808',
    fontSize: 'var(--ui-font-size, 22px)',
    fontWeight: 400,
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    transition: 'opacity 0.15s ease',
    whiteSpace: 'nowrap',
  },
  rightGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flex: '0 0 auto',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flex: '0 0 auto',
  },
  loginLink: {
    color: '#FFFFFF',
    fontSize: '17px',
    fontWeight: 400,
    textDecoration: 'none',
    transition: 'opacity 0.15s ease',
    whiteSpace: 'nowrap',
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0629DB',
    color: '#FFFFFF',
    fontSize: 'var(--ui-font-size, 22px)',
    fontWeight: 400,
    padding: '13px 26px',
    borderRadius: '100px',
    textDecoration: 'none',
    border: 'none',
    transition: 'background 0.2s ease, color 0.2s ease, transform 0.1s ease',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.1px',
    minWidth: '210px',
  },
  ctaButtonHover: {
    background: '#080808',
    color: '#FFFFFF',
    transform: 'translateY(-1px)',
  },
}
