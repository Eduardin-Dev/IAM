import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { competencies } from '../data/profile'

export default function About() {
  const ref = useRevealOnScroll()

  return (
    <section id="about" ref={ref} className="mx-auto max-w-5xl px-6 pb-20 pt-8 sm:pt-20">
      <h2 className="reveal mb-10 font-mono text-sm uppercase tracking-widest text-accent">
        Sobre / Competências
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {competencies.map((c, i) => (
          <div
            key={c.title}
            className="reveal group relative overflow-hidden rounded-lg border border-border bg-surface p-6 transition-all duration-300 active:scale-[0.98] hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.22)]"
          >
            <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border font-mono text-xs text-text-muted transition-all duration-300 group-hover:rotate-12 group-hover:border-accent group-hover:bg-accent-soft group-hover:text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mb-2 text-lg font-medium text-heading">{c.title}</h3>
            <p className="text-sm leading-relaxed text-text-muted">{c.description}</p>
            <span className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </div>
        ))}
      </div>
    </section>
  )
}
