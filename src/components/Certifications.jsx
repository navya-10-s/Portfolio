import { FiAward, FiExternalLink } from 'react-icons/fi'
import { certifications } from '../data/portfolioData'
import useReveal from '../hooks/useReveal'

function CertItem({ cert }) {
  const ref = useReveal()

  const content = (
    <>
      <FiAward className="text-accent text-lg shrink-0 mt-0.5" />
      <div>
        <p className="font-medium text-ink dark:text-white text-sm">{cert.name}</p>
        <p className="text-slate-650 dark:text-slate-400 text-xs mt-0.5">{cert.issuer}</p>
      </div>
      {cert.url && <FiExternalLink className="ml-auto text-slate-400 shrink-0" />}
    </>
  )

  const className =
    'reveal flex items-start gap-3 border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:border-accent transition-colors'

  return cert.url ? (
    <a ref={ref} href={cert.url} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <div ref={ref} className={className}>
      {content}
    </div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
      <div className="max-w-content mx-auto">
        {/* <p className="section-eyebrow mb-3">certifications</p> */}
        <h2 className="font-display font-semibold text-3xl text-ink dark:text-white mb-10">Certifications</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <CertItem key={cert.name} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  )
}
