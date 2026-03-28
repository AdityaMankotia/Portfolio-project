import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/playground', label: 'Playground' },
  { to: '/about', label: 'About' },
]

const mono: React.CSSProperties = { fontFamily: '"JetBrains Mono", monospace' }
const display: React.CSSProperties = { fontFamily: '"Syne", sans-serif' }

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [location])

  // Detect scroll for background blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: '57px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          borderBottom: `1px solid ${scrolled ? '#1e1e1e' : 'transparent'}`,
          background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
        }}
      >
        {/* Logo */}
        <NavLink
          to="/"
          style={{
            ...display,
            fontSize: '18px',
            fontWeight: 800,
            color: '#efefef',
            textDecoration: 'none',
            letterSpacing: '-0.02em',
          }}
        >
          AM<span style={{ color: '#e8ff47' }}>.</span>
        </NavLink>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                ...mono,
                fontSize: '12px',
                color: isActive ? '#e8ff47' : '#444',
                textDecoration: 'none',
                padding: '6px 14px',
                position: 'relative',
                transition: 'color 0.15s',
                letterSpacing: '0.03em',
              })}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                if (!el.classList.contains('active')) el.style.color = '#efefef'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                if (!el.classList.contains('active')) el.style.color = '#444'
              }}
            >
              {({ isActive }) => (
                <>
                  {label}
                  {/* Active underline dot */}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-1px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        background: '#e8ff47',
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* CTA button */}
          <a
            href="mailto:adityamankotia20@gmail.com"
            style={{
              ...mono,
              fontSize: '12px',
              fontWeight: 500,
              padding: '6px 16px',
              marginLeft: '12px',
              border: '1px solid #1e1e1e',
              color: '#555',
              textDecoration: 'none',
              transition: 'color 0.15s, border-color 0.15s',
              letterSpacing: '0.03em',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLElement).style.color = '#e8ff47'
              ;(e.currentTarget as HTMLElement).style.borderColor = '#e8ff4760'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLElement).style.color = '#555'
              ;(e.currentTarget as HTMLElement).style.borderColor = '#1e1e1e'
            }}
          >
            Hire me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
          }}
          className="mobile-menu-btn"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              style={{
                display: 'block',
                width: '22px',
                height: '1px',
                background: '#efefef',
                transition: 'transform 0.2s, opacity 0.2s',
                transform:
                  menuOpen
                    ? i === 0 ? 'translateY(6px) rotate(45deg)'
                    : i === 2 ? 'translateY(-6px) rotate(-45deg)'
                    : 'scaleX(0)'
                    : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        style={{
          position: 'fixed',
          top: '57px',
          left: 0,
          right: 0,
          zIndex: 99,
          background: '#0a0a0a',
          borderBottom: menuOpen ? '1px solid #1e1e1e' : 'none',
          maxHeight: menuOpen ? '300px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
        }}
        className="mobile-menu"
      >
        <div style={{ padding: '16px 32px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                ...mono,
                fontSize: '14px',
                color: isActive ? '#e8ff47' : '#555',
                textDecoration: 'none',
                padding: '10px 0',
                borderBottom: '1px solid #1a1a1a',
                transition: 'color 0.15s',
              })}
            >
              {label}
            </NavLink>
          ))}
          <a
            href="mailto:adityamankotia20@gmail.com"
            style={{
              ...mono,
              fontSize: '14px',
              color: '#e8ff47',
              textDecoration: 'none',
              padding: '10px 0',
              marginTop: '4px',
            }}
          >
            Hire me ↗
          </a>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 640px) {
          .mobile-menu-btn { display: flex !important; }
          nav > div:nth-child(2) { display: none !important; }
        }
      `}</style>
    </>
  )
}