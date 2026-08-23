import { experience } from '../data/portfolioData'
import useReveal from '../hooks/useReveal'

function ExperienceItem({ item }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="reveal relative pl-8 pb-10 last:pb-0 border-l border-slate-200 dark:border-slate-700 last:border-transparent">
      <span className="absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full bg-accent border-4 border-accent-soft dark:border-accent/20" />

      <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-1">{item.period}</p>
      <h3 className="font-display font-semibold text-lg text-ink dark:text-white">{item.role}</h3>
      <p className="text-accent dark:text-accent-light text-sm font-medium mb-3">
        {item.company} {item.location && `· ${item.location}`}
      </p>

      <ul className="space-y-2">
        {item.bullets.map((bullet, i) => (
          <li key={i} className="text-slate-650 dark:text-slate-300 text-sm leading-relaxed flex gap-2">
            <span className="text-accent mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
      <div className="max-w-content mx-auto">
        {/* <p className="section-eyebrow mb-3">experience</p> */}
        <h2 className="font-display font-semibold text-3xl text-ink dark:text-white mb-10">Experience</h2>

        <div>
          {experience.map((item, i) => (
            <ExperienceItem key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
