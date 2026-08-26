import { Link } from 'react-router-dom'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { projects, education } from '../data/profile'
import renascerGleba2 from '../assets/renascer-gleba-2.webp'

const images = {
  'renascer-gleba-2.webp': renascerGleba2,
}

const gradients = [
  'from-[#ff8a4c] to-[#6b3a1e]',
  'from-[#ffb347] to-[#7a3b12]',
]

export default function Projects() {
  const ref = useRevealOnScroll()

  return (
    <section id="projects" ref={ref} className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="reveal mb-10 font-mono text-sm uppercase tracking-widest text-accent">
        Projetos & Voluntariado
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => {
          const CardTag = p.link ? Link : 'div'
          const cardProps = p.link ? { to: p.link } : {}

          return (
            <CardTag
              key={p.name}
              {...cardProps}
              className="reveal group overflow-hidden rounded-xl border border-border bg-surface transition active:scale-[0.98] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
            >
              {p.image ? (
                <div className="h-32 overflow-hidden">
                  <img
                    src={images[p.image]}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  className={`flex h-32 items-center justify-center bg-gradient-to-br font-mono text-xs text-white/70 ${gradients[i % gradients.length]}`}
                >
                  {'{ ' + p.name + ' }'}
                </div>
              )}
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium text-heading">{p.name}</h3>
                  <span className="font-mono text-xs text-text-muted">{p.period}</span>
                </div>
                <p className="mt-1 text-xs text-accent">{p.role}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-muted">
                  {p.description}
                </p>
                {p.link && (
                  <p className="mt-4 font-mono text-xs text-accent transition sm:opacity-0 sm:group-hover:opacity-100">
                    Ver projeto →
                  </p>
                )}
              </div>
            </CardTag>
          )
        })}
      </div>

      <h2 className="reveal mb-6 mt-16 font-mono text-sm uppercase tracking-widest text-accent">
        Formação Acadêmica
      </h2>
      <div className="space-y-4">
        {education.map((e) => (
          <div
            key={e.course}
            className="reveal flex flex-wrap items-baseline justify-between gap-x-4 border-b border-border pb-4"
          >
            <div>
              <p className="text-sm font-medium text-heading">{e.course}</p>
              <p className="text-xs text-text-muted">{e.institution}</p>
            </div>
            <span className="font-mono text-xs text-text-muted">{e.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
