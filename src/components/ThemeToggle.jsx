import { useRef } from 'react'
import { animate } from 'animejs'

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  const iconRef = useRef(null)

  const handleClick = () => {
    animate(iconRef.current, {
      rotate: '+=180',
      ease: 'outBack',
      duration: 400,
    })
    onToggle()
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Alternar tema"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text transition active:scale-90 hover:border-accent hover:text-heading"
    >
      <span ref={iconRef} className="flex">
        {isDark ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
    </button>
  )
}
