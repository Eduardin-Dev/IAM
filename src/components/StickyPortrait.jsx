import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Portrait from './Portrait'

export default function StickyPortrait() {
  const [visible, setVisible] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) {
      // No hero section on this page (e.g. project detail pages) — show right away.
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      threshold: 0,
    })
    observer.observe(hero)

    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <div
        className={`fixed bottom-5 right-5 z-40 transition-all duration-500 xl:hidden ${
          visible ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'
        }`}
      >
        <Portrait className="h-14 w-14 rounded-full border-2 border-border shadow-[0_10px_30px_rgba(0,0,0,0.35)]" />
      </div>

      <div
        className={`fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${
          visible ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <Portrait className="h-20 w-20 rounded-2xl border-2 border-border shadow-[0_20px_40px_rgba(0,0,0,0.35)]" />
      </div>
    </>
  )
}
