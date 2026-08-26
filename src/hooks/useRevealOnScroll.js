import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

export function useRevealOnScroll({ targets = '.reveal', delay = 0 } = {}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const els = root.querySelectorAll(targets)
    if (!els.length) return

    els.forEach((el) => {
      el.style.opacity = '0'
    })

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(root.querySelectorAll(targets), {
              opacity: [0, 1],
              translateY: [24, 0],
              ease: 'outQuad',
              duration: 700,
              delay: stagger(90, { start: delay }),
            })
            obs.disconnect()
          }
        })
      },
      { threshold: 0.2 },
    )

    observer.observe(root)
    return () => observer.disconnect()
  }, [targets, delay])

  return containerRef
}
