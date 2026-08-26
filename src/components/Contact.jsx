import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { profile } from '../data/profile'

export default function Contact() {
  const ref = useRevealOnScroll()

  return (
    <section id="contact" ref={ref} className="mx-auto max-w-5xl px-6 py-24 text-center">
      <h2 className="reveal mb-4 font-mono text-sm uppercase tracking-widest text-accent">
        Contato
      </h2>
      <p className="reveal mb-8 text-2xl font-medium text-heading sm:text-3xl">
        Vamos conversar sobre o próximo projeto?
      </p>
      <div className="reveal flex flex-col items-center gap-2 text-sm text-text-muted">
        <a
          href={`mailto:${profile.email}`}
          className="transition active:scale-95 hover:text-heading"
        >
          {profile.email}
        </a>
        <span>{profile.phone}</span>
        <span>{profile.location}</span>
      </div>
    </section>
  )
}
