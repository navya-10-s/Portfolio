import { useState } from 'react'
import { FiMail, FiPhone, FiCopy, FiCheck } from 'react-icons/fi'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { personal } from '../data/portfolioData'
import useReveal from '../hooks/useReveal'

// Small inline "copy to clipboard" control with a brief confirmation state
function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable — fail silently, the link itself still works
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      title={copied ? 'Copied!' : `Copy ${label}`}
      className="text-slate-400 dark:text-slate-500 hover:text-accent transition-colors"
    >
      {copied ? <FiCheck className="text-accent" /> : <FiCopy />}
    </button>
  )
}

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" className="py-24 px-6 border-t border-slate-100 dark:border-slate-800">
      <div ref={ref} className="reveal max-w-content mx-auto text-center">
        {/* <p className="section-eyebrow mb-3 justify-center flex">let's talk</p> */}
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink dark:text-white mb-3">
          Let's Work Together
        </h2>
        <p className="text-slate-650 dark:text-slate-300 max-w-md mx-auto mb-10">
          Open to frontend and full-stack opportunities.
        </p>

        <a
          href={`mailto:${personal.email}`}
          className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3.5 rounded-md text-sm font-medium hover:bg-accent-light transition-colors"
        >
          <FiMail /> Say Hello
        </a>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-650 dark:text-slate-300">
          <span className="inline-flex items-center gap-2">
            <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-2 hover:text-accent transition-colors">
              <FiMail /> {personal.email}
            </a>
            <CopyButton value={personal.email} label="email" />
          </span>

          <span className="inline-flex items-center gap-2">
            <a href={`tel:${personal.phone}`} className="inline-flex items-center gap-2 hover:text-accent transition-colors">
              <FiPhone /> {personal.phone}
            </a>
            <CopyButton value={personal.phone} label="phone number" />
          </span>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-accent transition-colors"
          >
            <FaLinkedin /> LinkedIn
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-accent transition-colors"
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
