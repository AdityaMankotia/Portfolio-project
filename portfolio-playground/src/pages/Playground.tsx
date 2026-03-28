import { useState, useCallback, useEffect } from 'react'
import Editor from '@monaco-editor/react'

type Language = 'javascript' | 'java' | 'python'

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
]

const STARTER: Record<Language, string> = {
  javascript: `// JavaScript playground
function greet(name) {
  return \`Hello, \${name}!\`
}

console.log(greet('World'))
console.log('Sum:', 1 + 2 + 3)
`,
  java: `// Java playground
public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
    int sum = 0;
    for (int i = 1; i <= 5; i++) sum += i;
    System.out.println("Sum 1-5: " + sum);
  }
}
`,
  python: `# Python playground
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
print("Sum:", sum(range(1, 6)))
`,
}

// Mock runner — swap this single function for your real Java API call later
async function runCode(code: string, language: Language) {
  await new Promise((r) => setTimeout(r, 500 + Math.random() * 400))
  const ms = Math.floor(Math.random() * 80) + 15
  return {
    stdout: `Hello, World!\nSum: 6\n\n[${language}] Process exited with code 0`,
    stderr: '',
    runtime_ms: ms,
  }
}

type OutputState =
  | { status: 'idle' }
  | { status: 'running' }
  | { status: 'success'; stdout: string; stderr: string; runtime_ms: number }
  | { status: 'error'; message: string }

export default function Playground() {
  const [language, setLanguage] = useState<Language>('javascript')
  const [code, setCode] = useState(STARTER['javascript'])
  const [output, setOutput] = useState<OutputState>({ status: 'idle' })

  const handleRun = useCallback(async () => {
    if (output.status === 'running') return
    setOutput({ status: 'running' })
    try {
      const result = await runCode(code, language)
      setOutput({
        status: 'success',
        stdout: result.stdout,
        stderr: result.stderr,
        runtime_ms: result.runtime_ms,
      })
    } catch {
      setOutput({ status: 'error', message: 'Execution failed. Please try again.' })
    }
  }, [code, language, output.status])

  // Ctrl+Enter to run
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        handleRun()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleRun])

  const switchLanguage = (lang: Language) => {
    setLanguage(lang)
    setCode(STARTER[lang])
    setOutput({ status: 'idle' })
  }

  return (
    <main className="flex flex-col" style={{ height: '100vh', paddingTop: '57px' }}>

      {/* ── Toolbar ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          height: '48px',
          borderBottom: '1px solid #1e1e1e',
          background: '#111111',
          flexShrink: 0,
        }}
      >
        {/* Language tabs */}
        <div style={{ display: 'flex', gap: '2px' }}>
          {LANGUAGES.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => switchLanguage(id)}
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '12px',
                padding: '6px 16px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s',
                background: language === id ? '#e8ff47' : 'transparent',
                color: language === id ? '#0a0a0a' : '#555555',
                fontWeight: language === id ? 500 : 400,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right side: shortcut hint + run button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#333' }}>
            Ctrl+Enter to run
          </span>
          <button
            onClick={handleRun}
            disabled={output.status === 'running'}
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '13px',
              fontWeight: 500,
              padding: '7px 20px',
              border: 'none',
              cursor: output.status === 'running' ? 'not-allowed' : 'pointer',
              background: output.status === 'running' ? '#333' : '#e8ff47',
              color: output.status === 'running' ? '#555' : '#0a0a0a',
              transition: 'all 0.15s',
            }}
          >
            {output.status === 'running' ? '● Running...' : '▶ Run'}
          </button>
        </div>
      </div>

      {/* ── Editor + Output split ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* Editor */}
        <div style={{ flex: 1, borderRight: '1px solid #1e1e1e', overflow: 'hidden' }}>
          <Editor
            height="100%"
            language={language}
            value={code}
            onChange={(val) => setCode(val ?? '')}
            theme="vs-dark"
            options={{
              fontSize: 14,
              fontFamily: '"JetBrains Mono", monospace',
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              padding: { top: 20, bottom: 20 },
              lineNumbersMinChars: 3,
              renderLineHighlight: 'line',
              tabSize: 2,
              wordWrap: 'on',
            }}
          />
        </div>

        {/* Output panel */}
        <div
          style={{
            width: '380px',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            background: '#0f0f0f',
          }}
        >
          {/* Panel header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              height: '40px',
              borderBottom: '1px solid #1e1e1e',
              flexShrink: 0,
            }}
          >
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#333', letterSpacing: '0.08em' }}>
              OUTPUT
            </span>
            {output.status === 'success' && (
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#e8ff47' }}>
                {output.runtime_ms}ms
              </span>
            )}
          </div>

          {/* Output content */}
          <div style={{ flex: 1, padding: '16px', overflow: 'auto', fontFamily: '"JetBrains Mono", monospace', fontSize: '13px', lineHeight: 1.7 }}>
            {output.status === 'idle' && (
              <p style={{ color: '#333' }}>Hit ▶ Run or press Ctrl+Enter to execute your code.</p>
            )}
            {output.status === 'running' && (
              <p style={{ color: '#555' }}>Executing...</p>
            )}
            {output.status === 'success' && (
              <>
                {output.stdout && (
                  <pre style={{ color: '#4ade80', whiteSpace: 'pre-wrap', margin: 0 }}>{output.stdout}</pre>
                )}
                {output.stderr && (
                  <pre style={{ color: '#f87171', whiteSpace: 'pre-wrap', marginTop: '12px' }}>{output.stderr}</pre>
                )}
              </>
            )}
            {output.status === 'error' && (
              <pre style={{ color: '#f87171', whiteSpace: 'pre-wrap', margin: 0 }}>{output.message}</pre>
            )}
          </div>

          {/* Status bar */}
          <div
            style={{
              padding: '6px 16px',
              borderTop: '1px solid #1e1e1e',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background:
                  output.status === 'success' ? '#4ade80'
                  : output.status === 'error' ? '#f87171'
                  : output.status === 'running' ? '#e8ff47'
                  : '#333',
                transition: 'background 0.2s',
              }}
            />
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#333' }}>
              {output.status === 'idle' && 'Ready'}
              {output.status === 'running' && 'Running'}
              {output.status === 'success' && 'Exited with code 0'}
              {output.status === 'error' && 'Execution failed'}
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}