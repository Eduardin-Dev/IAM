export default function Terminal({ className = '' }) {
  return (
    <div
      className={`w-full max-w-sm overflow-hidden rounded-xl border border-border bg-surface shadow-[0_20px_50px_rgba(0,0,0,0.3)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-text-muted">eduardo — zsh</span>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-[13px] leading-relaxed">
        <p className="text-text-muted">
          <span className="text-accent">~</span> $ whoami
        </p>
        <p className="text-text">Engenheiro de Software Pleno</p>
        <p className="text-text-muted">
          <span className="text-accent">~</span> $ ls stack/
        </p>
        <p className="text-text">TypeScript · NestJS · React · Next.js</p>
        <p className="text-text-muted">
          <span className="text-accent">~</span> $ cat status.txt
        </p>
        <p className="text-text">
          construindo na <span className="text-heading">Bilion</span>
          <span className="ml-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success align-middle" />
        </p>
      </div>
    </div>
  )
}
