import {
  FiCode, FiServer, FiDatabase, FiTool, FiCpu,
} from 'react-icons/fi'
import { skills } from '../data/portfolioData'
import projects from '../data/projects'
import { focusSkill } from '../utils/events'
import useReveal from '../hooks/useReveal'

const categoryIcons = {
  Frontend: FiCode,
  Backend: FiServer,
  Database: FiDatabase,
  Tools: FiTool,
  Other: FiCpu,
}

// Only skills that actually appear in a project's tech list are made
// clickable — clicking jumps to Projects and highlights the match.
const techInProjects = new Set(projects.flatMap((p) => p.technologies))

function SkillGroup({ group }) {
  const ref = useReveal()
  const Icon = categoryIcons[group.category] || FiCode

  return (
    <div ref={ref} className="reveal border border-slate-200 dark:border-slate-700 rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4 text-accent">
        <Icon className="text-lg" />
        <h3 className="font-display font-semibold text-ink dark:text-white">{group.category}</h3>
      </div>
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => {
          const clickable = techInProjects.has(item)

          if (!clickable) {
            return (
              <li
                key={item}
                className="font-mono text-xs px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300"
              >
                {item}
              </li>
            )
          }

          return (
            <li key={item}>
              <button
                type="button"
                onClick={() => {
                  focusSkill(item)
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="font-mono text-xs px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:border-accent hover:text-accent hover:bg-accent-soft dark:hover:bg-accent/15 transition-colors cursor-pointer"
                title={`See where ${item} is used`}
              >
                {item}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
      <div className="max-w-content mx-auto">
        {/* <p className="section-eyebrow mb-3">skills</p> */}
        <h2 className="font-display font-semibold text-3xl text-ink dark:text-white mb-2">Skills</h2>
        <p className="text-slate-650 dark:text-slate-400 text-sm mb-8">
          Highlighted skills are clickable — they'll jump to the project that uses them.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group) => (
            <SkillGroup key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}
