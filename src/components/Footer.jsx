const socials = [
  { label: '{GitHub}', href: 'https://github.com/Eduardin-Dev' },
  {
    label: '{LinkedIn}',
    href: 'https://www.linkedin.com/in/eduardo-adriano-dos-santos-301a721a8',
  },
  { label: '{Email}', href: 'mailto:eduardo.santos.itpro@gmail.com' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 text-center">
      <div className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-sm">
        {socials.map((s) =>
          s.href ? (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-text-muted transition active:scale-95 hover:text-accent"
            >
              {s.label}
            </a>
          ) : (
            <span key={s.label} className="text-text-muted/50" title="Link a definir">
              {s.label}
            </span>
          ),
        )}
      </div>
      <p className="text-xs text-text-muted">
        © {new Date().getFullYear()} Eduardo Adriano dos Santos · Feito com React, Tailwind CSS e
        Anime.js
      </p>
    </footer>
  )
}
