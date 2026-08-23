import { education } from '../data/portfolioData'
import useReveal from '../hooks/useReveal'

function EducationItem({ item }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="reveal border border-slate-200 dark:border-slate-700 rounded-lg p-6">
      <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-1">{item.period}</p>
      <h3 className="font-display font-semibold text-lg text-ink dark:text-white mb-1">{item.school}</h3>
      <p className="text-slate-650 dark:text-slate-300 text-sm">{item.degree}</p>
      <p className="text-accent dark:text-accent-light text-sm font-medium mt-2">{item.detail}</p>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-content mx-auto">
        {/* <p className="section-eyebrow mb-3">education</p> */}
        <h2 className="font-display font-semibold text-3xl text-ink dark:text-white mb-10">Education</h2>

        <div className="grid sm:grid-cols-2 gap-5">
          {education.map((item, i) => (
            <EducationItem key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
