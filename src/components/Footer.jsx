import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'
import { personal } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800 py-10 px-6">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-ink dark:text-white">{personal.name}</p>
          <p className="text-sm text-slate-650 dark:text-slate-400">{personal.title}</p>
        </div>

        <div className="flex items-center gap-5 text-lg text-slate-650 dark:text-slate-300">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <FaLinkedin />
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors">
            <FaGithub />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email" className="hover:text-accent transition-colors">
            <FiMail />
          </a>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-8 font-mono">
        © {new Date().getFullYear()} {personal.name}. Built with React &amp; Tailwind CSS.
      </p>
    </footer>
  )
}
