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
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.08 }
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

// ── Project data ─────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'kanban',
    number: '01',
    title: 'Kanban Task Board',
    description:
      'Interactive workflow board with drag-and-drop task management, dynamic DOM updates, and a modular column-based UI architecture.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    highlights: ['Drag-and-drop API', 'Dynamic DOM', 'Modular architecture'],
    github: 'https://github.com',
    snippet: `// Move a task between columns
function moveTask(taskId, targetColumn) {
  const task = tasks.find(t => t.id === taskId)
  task.column = targetColumn
  renderBoard()
}

console.log('Task moved successfully')`,
  },
  {
    id: 'imdb',
    number: '02',
    title: 'IMDB Movie Explorer',
    description:
      'Movie discovery UI integrating external movie APIs for real-time data fetching, search, filtering, and fully responsive UI components.',
    tags: ['React', 'REST APIs', 'JavaScript'],
    highlights: ['Real-time search', 'API integration', 'Responsive UI'],
    github: 'https://github.com',
    snippet: `// Search movies with debounce
async function searchMovies(query) {
  const res = await fetch(
    \`https://api.movies.com/search?q=\${query}\`
  )
  const data = await res.json()
  return data.results
}`,
  },
  {
    id: 'portfolio',
    number: '03',
    title: 'Portfolio Playground',
    description:
      'This portfolio — React + TypeScript frontend with a Java Spring Boot backend running a Docker-sandboxed code execution engine.',
    tags: ['React', 'TypeScript', 'Java', 'Spring Boot', 'Docker'],
    highlights: ['Live code execution', 'Docker sandbox', 'Full stack'],
    github: 'https://github.com',
    snippet: `// You're looking at it right now.
// Try editing and running this code!

function buildSomethingCool() {
  return 'Ship it. 🚀'
}

console.log(buildSomethingCool())`,
  },
]

// ── Styles ───────────────────────────────────────────────────────
const mono: React.CSSProperties = { fontFamily: '"JetBrains Mono", monospace' }
const display: React.CSSProperties = { fontFamily: '"Syne", sans-serif' }

// ── Project card ─────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number]
  index: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <FadeUp delay={index * 120}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          border: `1px solid ${hovered ? '#2a2a2a' : '#1e1e1e'}`,
          background: hovered ? '#111' : 'transparent',
          transition: 'border-color 0.2s, background 0.2s',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px',
          alignItems: 'start',
        }}
      >
        {/* Left: info */}
        <div>
          {/* Number + title */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '16px' }}>
            <span style={{ ...mono, fontSize: '11px', color: '#2a2a2a' }}>{project.number}</span>
            <h3 style={{ ...display, fontSize: '22px', fontWeight: 700, color: '#efefef', lineHeight: 1.1 }}>
              {project.title}
            </h3>
          </div>

          {/* Description */}
          <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.75, marginBottom: '20px' }}>
            {project.description}
          </p>

          {/* Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '24px' }}>
            {project.highlights.map(h => (
              <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#e8ff47', flexShrink: 0 }} />
                <span style={{ ...mono, fontSize: '12px', color: '#444' }}>{h}</span>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '28px' }}>
            {project.tags.map(tag => (
              <span
                key={tag}
                style={{
                  ...mono,
                  fontSize: '11px',
                  color: '#333',
                  padding: '3px 10px',
                  border: '1px solid #1e1e1e',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link
              to={`/playground?project=${project.id}`}
              style={{
                ...mono,
                fontSize: '12px',
                fontWeight: 500,
                padding: '8px 18px',
                background: hovered ? '#e8ff47' : 'transparent',
                color: hovered ? '#0a0a0a' : '#e8ff47',
                border: '1px solid #e8ff4760',
                textDecoration: 'none',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              ▶ Run code
            </Link>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              style={{
                ...mono,
                fontSize: '12px',
                color: '#333',
                textDecoration: 'none',
                transition: 'color 0.15s',
                borderBottom: '1px solid #2a2a2a',
                paddingBottom: '2px',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#efefef')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#333')}
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Right: code preview */}
        <div
          style={{
            background: '#0d0d0d',
            border: '1px solid #1e1e1e',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Fake window chrome */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
            {['#333', '#333', '#333'].map((c, i) => (
              <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c }} />
            ))}
          </div>
          <pre
            style={{
              ...mono,
              fontSize: '12px',
              color: '#444',
              lineHeight: 1.7,
              margin: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {project.snippet.split('\n').map((line, i) => {
              // Simple syntax colouring
              const isComment = line.trim().startsWith('//')
              const isKeyword = /\b(function|const|let|var|return|async|await)\b/.test(line)
              return (
                <div
                  key={i}
                  style={{
                    color: isComment ? '#2a2a2a' : isKeyword ? '#555' : '#3a3a3a',
                  }}
                >
                  {line || ' '}
                </div>
              )
            })}
          </pre>

          {/* Fade-out overlay at bottom */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '48px',
              background: 'linear-gradient(transparent, #0d0d0d)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
    </FadeUp>
  )
}

// ── Page ─────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <main style={{ minHeight: '100vh', padding: '120px 64px 120px', maxWidth: '1100px', margin: '0 auto' }}>

      {/* Header */}
      <FadeUp delay={0}>
        <p style={{ ...mono, fontSize: '12px', color: '#e8ff47', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
          Selected work
        </p>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '64px' }}>
          <h1 style={{ ...display, fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            Projects
          </h1>
          <p style={{ ...mono, fontSize: '12px', color: '#333' }}>
            {PROJECTS.length} projects · click any to run live
          </p>
        </div>
      </FadeUp>

      {/* Project cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Footer CTA */}
      <FadeUp delay={400} style={{ marginTop: '80px', paddingTop: '48px', borderTop: '1px solid #1e1e1e', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ ...mono, fontSize: '12px', color: '#333' }}>More projects on GitHub</p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          style={{
            ...mono,
            fontSize: '12px',
            fontWeight: 500,
            padding: '10px 24px',
            border: '1px solid #1e1e1e',
            color: '#555',
            textDecoration: 'none',
            transition: 'color 0.15s, border-color 0.15s',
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
          View GitHub ↗
        </a>
      </FadeUp>

    </main>
  )
}