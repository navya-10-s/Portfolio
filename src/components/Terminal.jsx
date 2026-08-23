import { useEffect, useRef, useState } from 'react'
import { navLinks, personal } from '../data/portfolioData'

const COMMANDS = ['help', 'about', 'experience', 'projects', 'skills', 'education', 'certifications', 'contact', 'resume', 'whoami', 'clear']

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase()

  if (cmd === '') return null

  if (cmd === 'help') {
    return `available: ${COMMANDS.join(', ')}`
  }

  if (cmd === 'whoami') {
    return `${personal.name} — ${personal.title}`
  }

  if (cmd === 'resume') {
    window.open(personal.resumeFile, '_blank')
    return 'opening resume...'
  }

  if (cmd === 'clear') {
    return 'CLEAR'
  }

  const match = navLinks.find((l) => l.href.slice(1) === cmd)
  if (match) {
    const el = document.getElementById(cmd)
    el?.scrollIntoView({ behavior: 'smooth' })
    return `navigating to ${match.label.toLowerCase()}...`
  }

  return `command not found: ${cmd} — try "help"`
}

export default function Terminal() {
  const [history, setHistory] = useState([
    { input: null, output: `type "help" to see available commands` },
  ])
  const [value, setValue] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = runCommand(value)

    if (result === 'CLEAR') {
      setHistory([])
    } else if (result !== null) {
      setHistory((h) => [...h, { input: value, output: result }])
    }
    setValue('')
  }

  return (
    <div className="mt-8 max-w-xl border border-slate-200 dark:border-slate-700 rounded-lg bg-ink overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800/60 border-b border-slate-700">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
        <span className="ml-3 font-mono text-xs text-slate-400">guest@navyanshi-portfolio</span>
      </div>

      <div ref={scrollRef} className="px-4 py-3 max-h-36 overflow-y-auto font-mono text-xs leading-relaxed">
        {history.map((line, i) => (
          <div key={i} className="mb-1">
            {line.input !== null && (
              <p className="text-slate-400">
                <span className="text-accent-light">$</span> {line.input}
              </p>
            )}
            <p className="text-slate-200">{line.output}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-2.5 border-t border-slate-700">
        <span className="font-mono text-xs text-accent-light">$</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="text"
          placeholder="try 'help'"
          aria-label="Portfolio terminal command input"
          className="flex-1 bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-500 outline-none"
          autoComplete="off"
          spellCheck="false"
        />
      </form>
    </div>
  )
}
