import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { experience } from '../data/profile'

const COLLAPSED_COUNT = 2

function JobEntry({ job }) {
  const [expanded, setExpanded] = useState(false)
  const listRef = useRef(null)
  const hasMore = job.points.length > COLLAPSED_COUNT
  const visiblePoints = expanded ? job.points : job.points.slice(0, COLLAPSED_COUNT)

  useEffect(() => {
    if (!expanded || !listRef.current) return
    const newItems = listRef.current.querySelectorAll('.extra-point')
    animate(newItems, {
      opacity: [0, 1],
      translateY: [8, 0],
      ease: 'outQuad',
      duration: 350,
      delay: stagger(60),
    })
  }, [expanded])

  return (
    <div className="reveal relative">
      <span className="absolute -left-[35px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-medium text-heading">
          {job.role} <span className="text-text-muted">· {job.company}</span>
        </h3>
        <span className="font-mono text-xs text-text-muted">{job.period}</span>
      </div>
      {job.location && (
        <p className="mt-1 text-xs text-text-muted">{job.location}</p>
      )}
      <ul ref={listRef} className="mt-3 space-y-2">
        {visiblePoints.map((point, i) => (
          <li
            key={i}
            className={`text-sm leading-relaxed text-text ${i >= COLLAPSED_COUNT ? 'extra-point' : ''}`}
          >
            <span className="text-accent">▸ </span>
            {point}
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 rounded-full px-2 py-1 font-mono text-xs text-accent transition active:scale-95"
        >
          {expanded ? '− ver menos' : `+ ver mais ${job.points.length - COLLAPSED_COUNT}`}
        </button>
      )}
    </div>
  )
}

export default function Experience() {
  const ref = useRevealOnScroll()

  return (
    <section id="experience" ref={ref} className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="reveal mb-10 font-mono text-sm uppercase tracking-widest text-accent">
        Experiência Profissional
      </h2>
      <div className="space-y-10 border-l border-border pl-8">
        {experience.map((job) => (
          <JobEntry key={`${job.company}-${job.period}`} job={job} />
        ))}
      </div>
    </section>
  )
}
