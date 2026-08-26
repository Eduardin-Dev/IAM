import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

export default function ImageMarquee({ images, resolveImage, speed = 26000 }) {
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
    <div className="marquee-mask reveal -mx-6 mt-10 overflow-hidden sm:mx-0">
      <div ref={trackRef} className="flex w-max gap-3 px-6 sm:px-0">
        {[...images, ...images].map((img, i) => {
          const src = resolveImage(img.src)
          return (
            <div
              key={`${img.src}-${i}`}
              className="aspect-[3/4] w-40 flex-none overflow-hidden rounded-lg border border-border bg-surface sm:w-52"
            >
              {src && (
                <img
                  src={src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  loading={i < images.length ? 'eager' : 'lazy'}
                  draggable={false}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
