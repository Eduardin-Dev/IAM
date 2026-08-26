import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { animate, stagger } from 'animejs'
import { renascerGleba2 } from '../data/renascerGleba2'
import ImageMarquee from '../components/ImageMarquee'

const images = import.meta.glob('../assets/renascer/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

function resolveImage(filename) {
  const entry = Object.entries(images).find(([path]) => path.endsWith(filename))
  return entry ? entry[1] : null
}

export default function RenascerGleba2() {
  const rootRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    animate(rootRef.current.querySelectorAll('.reveal'), {
      opacity: [0, 1],
      translateY: [16, 0],
      ease: 'outQuad',
      duration: 600,
      delay: stagger(70),
    })
  }, [])

  return (
    <div ref={rootRef} className="mx-auto max-w-4xl px-6 py-16">
      <Link
        to="/#projects"
        className="reveal mb-8 inline-flex items-center gap-2 font-mono text-sm text-text-muted transition active:scale-95 hover:text-accent"
      >
        ← Voltar aos projetos
      </Link>

      <p className="reveal font-mono text-xs uppercase tracking-widest text-accent">
        {renascerGleba2.subtitle}
      </p>
      <h1 className="reveal mt-3 text-3xl font-semibold tracking-tight text-heading sm:text-5xl">
        {renascerGleba2.title}
      </h1>
      <p className="reveal mt-3 text-sm text-text-muted">
        {renascerGleba2.period} · {renascerGleba2.location}
      </p>

      <p className="reveal mt-8 max-w-2xl text-base leading-relaxed text-text">
        {renascerGleba2.intro}
      </p>

      <ImageMarquee images={renascerGleba2.gallery} resolveImage={resolveImage} />

      <div className="mt-16 space-y-12">
        {renascerGleba2.programs.map((program) => (
          <div key={program.title} className="reveal border-t border-border pt-8">
            <h2 className="text-xl font-medium text-heading">{program.title}</h2>
            <p className="mt-1 font-mono text-xs text-accent">{program.audience}</p>
            <p className="mt-4 text-sm leading-relaxed text-text">{program.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">{program.outcome}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {program.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-text"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="reveal mt-16 border-t border-border pt-8 text-base leading-relaxed text-text">
        {renascerGleba2.closing}
      </p>

      <Link
        to="/#projects"
        className="reveal mt-12 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-heading transition active:scale-95 hover:border-accent"
      >
        ← Voltar aos projetos
      </Link>
    </div>
  )
}
