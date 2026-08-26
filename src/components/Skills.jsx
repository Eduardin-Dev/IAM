import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { skills, languages } from '../data/profile'

export default function Skills() {
  const ref = useRevealOnScroll()

  return (
    <section id="skills" ref={ref} className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="reveal mb-10 font-mono text-sm uppercase tracking-widest text-accent">
        Habilidades Técnicas
      </h2>
      <div className="grid gap-8 sm:grid-cols-2">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="reveal">
            <h3 className="mb-3 text-sm font-medium text-heading">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-text"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="reveal mt-10">
        <h3 className="mb-3 text-sm font-medium text-heading">Idiomas</h3>
        <div className="flex flex-wrap gap-4 text-sm text-text-muted">
          {languages.map((lang) => (
            <span key={lang.name}>
              <span className="text-text">{lang.name}</span> · {lang.level}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
