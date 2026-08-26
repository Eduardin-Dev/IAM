import { useEffect, useRef } from 'react'
import { animate } from 'animejs'
import { projects, skills, languages } from '../data/profile'

const techCount = Object.values(skills).flat().length

const stats = [
  '2+ Anos de Experiência',
  'Desenvolvimento Full Stack',
  `${techCount}+ Tecnologias`,
  `${projects.length} Projetos Autorais`,
  'Scrum & Kanban',
  `${languages.length} Idiomas`,
]

export default function StatsTicker({ speed = 20000 }) {
  const trackRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    animRef.current = animate(track, {
      translateX: ['0%', '-50%'],
      duration: speed,
      ease: 'linear',
      loop: true,
    })

    return () => animRef.current?.pause()
  }, [speed])

  return (
    <div className="marquee-mask overflow-hidden border-y border-border bg-surface">
      <div ref={trackRef} className="flex w-max items-center gap-10 py-4">
        {[...stats, ...stats].map((s, i) => (
          <div key={i} className="flex flex-none items-center gap-10 whitespace-nowrap">
            <span className="font-mono text-sm text-heading">{s}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </div>
  )
}
