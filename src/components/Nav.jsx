import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate } from 'animejs'
import { useTheme } from '../hooks/useTheme'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#about', label: 'Sobre' },
  { href: '#experience', label: 'Experiência' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projetos' },
  { href: '#contact', label: 'Contato' },
]

export default function Nav() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    if (menuOpen) {
      panel.style.display = 'block'
      animate(panel, {
        opacity: [0, 1],
        translateY: [-8, 0],
        scale: [0.97, 1],
        ease: 'outQuad',
        duration: 220,
      })
    } else {
      animate(panel, {
        opacity: [1, 0],
        translateY: [0, -8],
        scale: [1, 0.97],
        ease: 'outQuad',
        duration: 180,
        onComplete: () => {
          panel.style.display = 'none'
        },
      })
    }
  }, [menuOpen])

  return (
    <div className="sticky top-4 z-50 mx-auto w-full max-w-3xl px-4">
      <nav className="relative flex items-center justify-between gap-4 rounded-full border border-border bg-surface/80 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-lg">
        <Link to="/" className="font-mono text-sm font-medium tracking-wide text-heading">
          eduardo<span className="text-accent">.dev</span>
        </Link>
        <ul className="hidden gap-6 text-sm text-text-muted sm:flex">
          {links
            .filter((l) => l.href !== '#contact')
            .map((link) => (
              <li key={link.href}>
                <Link to={`/${link.href}`} className="transition hover:text-heading">
                  {link.label}
                </Link>
              </li>
            ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            to="/#contact"
            className="hidden rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-contrast transition hover:opacity-90 sm:inline-block"
          >
            Contato
          </Link>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Alternar menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-heading transition active:scale-90 hover:border-accent sm:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        <div
          ref={panelRef}
          style={{ display: 'none' }}
          className="absolute left-0 right-0 top-[calc(100%+8px)] rounded-2xl border border-border bg-surface/95 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-lg sm:hidden"
        >
          <ul className="flex flex-col text-sm text-text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  to={`/${link.href}`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-2.5 transition active:scale-95 hover:bg-surface-2 hover:text-heading"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  )
}
