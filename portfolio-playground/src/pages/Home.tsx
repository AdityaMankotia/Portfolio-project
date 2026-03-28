import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

// ── Typewriter hook ──────────────────────────────────────────────
function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(i => i + 1), speed)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(i => i - 1), speed / 2)
    } else {
      setDeleting(false)
      setWordIndex(i => (i + 1) % words.length)
    }

    setDisplayed(current.slice(0, charIndex))
    return () => clearTimeout(timeout)
  }, [charIndex, deleting, wordIndex, words, speed, pause])

  return displayed
}

// ── Cursor follower ──────────────────────────────────────────────
function CursorDot() {
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!dot.current) return
      dot.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div
      ref={dot}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#e8ff47',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'transform 0.08s linear',
        mixBlendMode: 'difference',
      }}
    />
  )
}

// ── Noise texture overlay ────────────────────────────────────────
function NoiseOverlay() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
      }}
    />
  )
}

// ── Scrolling ticker ─────────────────────────────────────────────
const TICKER_ITEMS = [
  'React', 'TypeScript', 'Java', 'Spring Boot', 'Docker',
  'PostgreSQL', 'Redux', 'REST APIs', 'CI/CD', 'Jest',
  'Tailwind', 'Micro Frontends', 'RBAC', 'Monaco Editor',
]

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTop: '1px solid #1e1e1e',
        overflow: 'hidden',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          gap: 0;
          animation: ticker 30s linear infinite;
          white-space: nowrap;
          will-change: transform;
        }
        .ticker-track:hover { animation-play-state: paused; }
      `}</style>
      <div className="ticker-track">
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '11px',
              color: '#2a2a2a',
              padding: '0 24px',
              borderRight: '1px solid #1e1e1e',
              letterSpacing: '0.05em',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Fade-up animation helper ─────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  style = {},
}: {
  children: React.ReactNode
  delay?: number
  style?: React.CSSProperties
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ── Stats ────────────────────────────────────────────────────────
const STATS = [
  { value: '3+', label: 'Years experience' },
  { value: '2', label: 'Product companies' },
  { value: '10+', label: 'Production apps' },
]

// ── Main component ───────────────────────────────────────────────
export default function Home() {
  const role = useTypewriter([
    'Software Engineer',
    'Frontend Specialist',
    'React + TypeScript',
    'Full Stack (in progress)',
  ])

  return (
    <>
      <CursorDot />
      <NoiseOverlay />

      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 64px 80px',
          maxWidth: '960px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Role typewriter */}
        <FadeUp delay={100}>
          <p
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '12px',
              color: '#e8ff47',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '24px',
              minHeight: '18px',
            }}
          >
            {role}
            <span
              style={{
                display: 'inline-block',
                width: '2px',
                height: '14px',
                background: '#e8ff47',
                marginLeft: '3px',
                verticalAlign: 'middle',
                animation: 'blink 1s step-end infinite',
              }}
            />
            <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
          </p>
        </FadeUp>

        {/* Name */}
        <FadeUp delay={250}>
          <h1
            style={{
              fontFamily: '"Syne", sans-serif',
              fontSize: 'clamp(52px, 8vw, 88px)',
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              marginBottom: '32px',
            }}
          >
            Aditya
            <br />
            <span style={{ color: '#2a2a2a' }}>Mankotia</span>
          </h1>
        </FadeUp>

        {/* Bio */}
        <FadeUp delay={400}>
          <p
            style={{
              fontSize: '17px',
              color: '#666',
              maxWidth: '520px',
              lineHeight: 1.7,
              marginBottom: '40px',
            }}
          >
            Frontend engineer building scalable UIs with React & TypeScript.
            This portfolio runs a{' '}
            <span style={{ color: '#efefef' }}>live code playground</span>
            {' '}— edit and execute code directly in the browser, backed by a
            Java sandbox.
          </p>
        </FadeUp>

        {/* CTAs */}
        <FadeUp delay={550} style={{ marginBottom: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <Link
              to="/playground"
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '13px',
                fontWeight: 500,
                padding: '12px 28px',
                background: '#e8ff47',
                color: '#0a0a0a',
                textDecoration: 'none',
                display: 'inline-block',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.03)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px #e8ff4740'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
              }}
            >
              Open Playground →
            </Link>
            <Link
              to="/projects"
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '13px',
                color: '#444',
                textDecoration: 'none',
                borderBottom: '1px solid #2a2a2a',
                paddingBottom: '2px',
                transition: 'color 0.15s, border-color 0.15s',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.color = '#efefef'
                ;(e.currentTarget as HTMLElement).style.borderColor = '#efefef'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.color = '#444'
                ;(e.currentTarget as HTMLElement).style.borderColor = '#2a2a2a'
              }}
            >
              View Projects
            </Link>
          </div>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={700}>
          <div
            style={{
              display: 'flex',
              gap: '0',
              borderTop: '1px solid #1e1e1e',
              borderBottom: '1px solid #1e1e1e',
              marginBottom: '0',
            }}
          >
            {STATS.map((s, i) => (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  padding: '20px 24px',
                  borderRight: i < STATS.length - 1 ? '1px solid #1e1e1e' : 'none',
                }}
              >
                <div
                  style={{
                    fontFamily: '"Syne", sans-serif',
                    fontSize: '28px',
                    fontWeight: 800,
                    color: '#e8ff47',
                    lineHeight: 1,
                    marginBottom: '6px',
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '11px',
                    color: '#444',
                    letterSpacing: '0.04em',
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Social links */}
        <FadeUp delay={850}>
          <div
            style={{
              position: 'fixed',
              bottom: '48px',
              left: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              zIndex: 10,
            }}
          >
            {[
              { label: 'GH', href: 'https://github.com' },
              { label: 'LI', href: 'https://linkedin.com' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '11px',
                  color: '#333',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  transition: 'color 0.15s',
                  writingMode: 'vertical-rl',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#e8ff47')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#333')}
              >
                {label}
              </a>
            ))}
            <div style={{ width: '1px', height: '48px', background: '#1e1e1e', margin: '0 auto' }} />
          </div>
        </FadeUp>
      </main>

      {/* Scrolling ticker pinned to bottom */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 2, background: '#0a0a0a' }}>
        <Ticker />
      </div>
    </>
  )
}