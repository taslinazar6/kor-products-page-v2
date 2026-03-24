import { useState } from 'react'
import '../styles/kor.css'

const NAV_ITEMS = [
  { label: 'Protocol',   hasDropdown: true },
  { label: 'Developers', hasDropdown: true },
  { label: 'Ecosystem',  hasDropdown: true },
  { label: 'Resources',  hasDropdown: false },
]

export default function KORNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="kor-nav">
      {/* Logo */}
      <a href="/" className="kor-logo">KOR</a>

      {/* Desktop links */}
      <ul className="kor-nav-links">
        {NAV_ITEMS.map(({ label, hasDropdown }) => (
          <li key={label}>
            <a href="#" className="kor-nav-link">
              {label}
              {hasDropdown && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.4"
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a href="#waitlist" className="kor-btn kor-btn-dark kor-nav-cta">
        Join the TGE waitlist
      </a>

      {/* Mobile hamburger */}
      <button
        className="kor-nav-hamburger"
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="kor-mobile-menu">
          {NAV_ITEMS.map(({ label }) => (
            <a key={label} href="#" className="kor-mobile-link">{label}</a>
          ))}
          <a href="#waitlist" className="kor-btn kor-btn-dark" style={{ marginTop: '8px' }}>
            Join the TGE waitlist
          </a>
        </div>
      )}
    </nav>
  )
}
