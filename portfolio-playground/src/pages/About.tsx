import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// ── Fade-up on scroll ────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  style = {},
}: {
  children: React.ReactNode
  delay?: number
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTimeout(() => setVisible(true), delay); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ── Data ─────────────────────────────────────────────────────────
const SKILLS: { category: string; items: string[] }[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Redux', 'HTML5', 'CSS3', 'Tailwind', 'Micro Frontends'] },
  { category: 'Backend', items: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Redis'] },
  { category: 'Testing', items: ['Jest', 'React Testing Library', 'Unit Testing'] },
  { category: 'Tooling', items: ['Git', 'Docker', 'CI/CD', 'Postman', 'Chrome DevTools'] },
  { category: 'AI', items: ['Prompt Engineering', 'GenAI API Integration'] },
]

const TIMELINE = [
  {
    period: 'May 2025 – Present',
    role: 'Software Engineer I',
    company: 'MAQ Software',
    highlights: [
      'Micro frontend architecture with React + TypeScript',
      'AI-powered workflow automation (+20% efficiency)',
      'Automated UI testing with Jest & RTL',
    ],
  },
  {
    period: 'Jun 2022 – May 2025',
    role: 'Senior Analyst',
    company: 'eClerx',
    highlights: [
      'Enterprise dashboards with React, Redux, TypeScript',
      'Performance: lazy loading, code splitting, SEO',
      'Super Achiever Award 2023',
    ],
  },
  {
    period: 'Sep 2021 – Jun 2022',
    role: 'Frontend Developer Intern',
    company: 'eClerx',
    highlights: [
      'Responsive web apps with JS, HTML5, CSS3',
      'CRM UI with React + MySQL integrations',
      'Values Award 2022',
    ],
  },
]

const CONTACT = [
  { label: 'Email', value: 'adityamankotia20@gmail.com', href: 'mailto:adityamankotia20@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/aditya-mankotia', href: 'https://linkedin.com' },
  { label: 'GitHub', value: 'github.com/aditya-mankotia', href: 'https://github.com' },
]

// ── Styles ───────────────────────────────────────────────────────
const mono: React.CSSProperties = { fontFamily: '"JetBrains Mono", monospace' }
const display: React.CSSProperties = { fontFamily: '"Syne", sans-serif' }

export default function About() {
  return (
    <main style={{ minHeight: '100vh', padding: '120px 64px 120px', maxWidth: '960px', margin: '0 auto' }}>

      {/* ── Header ── */}
      <FadeUp delay={0}>
        <p style={{ ...mono, fontSize: '12px', color: '#e8ff47', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
          About me
        </p>
        <h1 style={{ ...display, fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '32px' }}>
          Engineer.<br />
          <span style={{ color: '#2a2a2a' }}>Builder.</span>
        </h1>
      </FadeUp>

      {/* ── Bio ── */}
      <FadeUp delay={150}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid #1e1e1e' }}>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.8 }}>
            I'm a Software Engineer with 3+ years building scalable frontend systems at product companies.
            Currently at <span style={{ color: '#efefef' }}>MAQ Software</span>, I architect micro frontends,
            integrate AI-powered services, and lead UI performance initiatives.
          </p>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.8 }}>
            This portfolio is part of my full-stack journey — built with{' '}
            <span style={{ color: '#efefef' }}>React + TypeScript</span> on the frontend and{' '}
            <span style={{ color: '#efefef' }}>Java (Spring Boot)</span> on the backend,
            featuring a live Docker-sandboxed code execution engine.
          </p>
        </div>
      </FadeUp>

      {/* ── Skills ── */}
      <FadeUp delay={200}>
        <p style={{ ...mono, fontSize: '11px', color: '#333', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
          Technical skills
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid #1e1e1e' }}>
          {SKILLS.map(({ category, items }, i) => (
            <FadeUp key={category} delay={250 + i * 60}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '32px' }}>
                <span style={{ ...mono, fontSize: '11px', color: '#e8ff47', width: '100px', flexShrink: 0, paddingTop: '4px' }}>
                  {category}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {items.map(skill => (
                    <span
                      key={skill}
                      style={{
                        ...mono,
                        fontSize: '12px',
                        color: '#555',
                        padding: '4px 12px',
                        border: '1px solid #1e1e1e',
                        background: '#111',
                        transition: 'color 0.15s, border-color 0.15s',
                        cursor: 'default',
                      }}
                      onMouseEnter={e => {
                        ;(e.currentTarget as HTMLElement).style.color = '#efefef'
                        ;(e.currentTarget as HTMLElement).style.borderColor = '#333'
                      }}
                      onMouseLeave={e => {
                        ;(e.currentTarget as HTMLElement).style.color = '#555'
                        ;(e.currentTarget as HTMLElement).style.borderColor = '#1e1e1e'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </FadeUp>

      {/* ── Experience timeline ── */}
      <FadeUp delay={300}>
        <p style={{ ...mono, fontSize: '11px', color: '#333', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '32px' }}>
          Experience
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid #1e1e1e' }}>
          {TIMELINE.map(({ period, role, company, highlights }, i) => (
            <FadeUp key={company + role} delay={350 + i * 100}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '200px 1fr',
                  gap: '32px',
                  padding: '28px 0',
                  borderTop: i === 0 ? '1px solid #1e1e1e' : 'none',
                  borderBottom: '1px solid #1e1e1e',
                }}
              >
                {/* Left: period */}
                <div>
                  <p style={{ ...mono, fontSize: '11px', color: '#333', lineHeight: 1.6 }}>{period}</p>
                </div>
                {/* Right: role + highlights */}
                <div>
                  <p style={{ ...display, fontSize: '18px', fontWeight: 700, color: '#efefef', marginBottom: '4px' }}>{role}</p>
                  <p style={{ ...mono, fontSize: '12px', color: '#e8ff47', marginBottom: '14px' }}>{company}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {highlights.map(h => (
                      <li key={h} style={{ fontSize: '14px', color: '#555', paddingLeft: '16px', position: 'relative' }}>
                        <span style={{ position: 'absolute', left: 0, color: '#2a2a2a' }}>—</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </FadeUp>

      {/* ── Contact ── */}
      <FadeUp delay={400}>
        <p style={{ ...mono, fontSize: '11px', color: '#333', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
          Get in touch
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {CONTACT.map(({ label, value, href }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 0',
                borderTop: i === 0 ? '1px solid #1e1e1e' : 'none',
                borderBottom: '1px solid #1e1e1e',
                textDecoration: 'none',
                transition: 'padding-left 0.2s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.paddingLeft = '12px')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.paddingLeft = '0px')}
            >
              <span style={{ ...mono, fontSize: '11px', color: '#333', letterSpacing: '0.08em' }}>{label}</span>
              <span style={{ ...mono, fontSize: '13px', color: '#555', transition: 'color 0.15s' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#e8ff47')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#555')}
              >
                {value} ↗
              </span>
            </a>
          ))}
        </div>
      </FadeUp>

      {/* ── CTA ── */}
      <FadeUp delay={500} style={{ marginTop: '64px' }}>
        <Link
          to="/playground"
          style={{
            ...mono,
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
          Try the Playground →
        </Link>
      </FadeUp>

    </main>
  )
}