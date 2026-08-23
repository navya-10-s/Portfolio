import { useEffect, useRef, useState } from 'react'
import { FiGithub, FiExternalLink, FiImage } from 'react-icons/fi'
import projects from '../data/projects'
import { SKILL_FOCUS_EVENT } from '../utils/events'
import useReveal from '../hooks/useReveal'

// Subtle mouse-tracked tilt — capped low so it reads as a nudge, not a gimmick.
function useTilt() {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(600px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-4px)`
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (el) el.style.transform = ''
  }

  return { ref, handleMouseMove, handleMouseLeave }
}

// Top-of-card screenshot, fixed 16:9, with a graceful fallback if the
// image path in projects.js doesn't resolve to a real file yet.
function ProjectImage({ src, alt }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className="w-full aspect-video rounded-t-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-b border-slate-200 dark:border-slate-700">
        <div className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500">
          <FiImage className="text-2xl" />
          <span className="font-mono text-xs">Project Preview</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full aspect-video overflow-hidden rounded-t-lg bg-slate-100 dark:bg-slate-800">
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />
    </div>
  )
}

// GitHub / Live Demo buttons — each hides itself when its URL is empty,
// and the whole row falls back to a quiet "Links coming soon" note.
function ProjectLinks({ github, liveDemo }) {
  if (!github && !liveDemo) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Links coming soon</p>
  }

  return (
    <div className="flex items-center gap-4 text-sm">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-ink dark:text-white hover:text-accent transition-colors"
        >
          <FiGithub /> GitHub
        </a>
      )}
      {liveDemo && (
        <a
          href={liveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-ink dark:text-white hover:text-accent transition-colors"
        >
          <FiExternalLink /> Live Demo
        </a>
      )}
    </div>
  )
}

function ProjectCard({ project, highlighted }) {
  const revealRef = useReveal()
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTilt()

  // Combine the two refs onto the same node
  const setRefs = (node) => {
    revealRef.current = node
    tiltRef.current = node
  }

  return (
    <div
      ref={setRefs}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`reveal group border rounded-lg bg-white dark:bg-slate-900/60 overflow-hidden transition-[transform,box-shadow,border-color] duration-200 ease-out will-change-transform ${
        highlighted
          ? 'border-accent shadow-md ring-1 ring-accent/30'
          : 'border-slate-200 dark:border-slate-700 hover:border-accent hover:shadow-md'
      }`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <ProjectImage src={project.image} alt={`${project.title} screenshot`} />

      <div className="p-6">
        <h3 className="font-display font-semibold text-xl text-ink dark:text-white mb-2">{project.title}</h3>
        <p className="text-slate-650 dark:text-slate-300 text-sm leading-relaxed mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((t) => (
            <span
              key={t}
              className={`font-mono text-xs px-2.5 py-1 rounded transition-colors ${
                highlighted && project.technologies.includes(t)
                  ? 'bg-accent text-white'
                  : 'bg-accent-soft dark:bg-accent/15 text-accent dark:text-accent-light'
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        <ProjectLinks github={project.github} liveDemo={project.liveDemo} />
      </div>
    </div>
  )
}

export default function Projects() {
  const [focusedTech, setFocusedTech] = useState(null)

  useEffect(() => {
    const onFocus = (e) => {
      setFocusedTech(e.detail)
      // Clear the highlight after a few seconds so it reads as a pointer, not a filter
      const timer = setTimeout(() => setFocusedTech(null), 2600)
      return () => clearTimeout(timer)
    }
    window.addEventListener(SKILL_FOCUS_EVENT, onFocus)
    return () => window.removeEventListener(SKILL_FOCUS_EVENT, onFocus)
  }, [])

  return (
    <section id="projects" className="py-20 px-6 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-content mx-auto">
        {/* <p className="section-eyebrow mb-3">projects</p> */}
        <h2 className="font-display font-semibold text-3xl text-ink dark:text-white mb-10">Projects</h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              highlighted={focusedTech ? project.technologies.includes(focusedTech) : false}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
