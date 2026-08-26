import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import { profile } from '../data/profile'
import Terminal from './Terminal'
import Portrait from './Portrait'

export default function Hero() {
  const rootRef = useRef(null)

  useEffect(() => {
    animate(rootRef.current.querySelectorAll('.hero-in'), {
      opacity: [0, 1],
      translateY: [20, 0],
      ease: 'outQuad',
      duration: 800,
      delay: stagger(120, { start: 150 }),
    })

    animate('.hero-float', {
      translateY: [0, -12, 0],
      ease: 'inOutSine',
      duration: 4200,
      delay: stagger(400, { start: 1200 }),
      loop: true,
    })

    animate('.scroll-cue', {
      translateY: [0, 6, 0],
      ease: 'inOutSine',
      duration: 1600,
      loop: true,
    })

    const parallaxEls = [...rootRef.current.querySelectorAll('.parallax-el')].map((el) => ({
      el,
      speed: parseFloat(el.dataset.speed || '0'),
    }))

    if (parallaxEls.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let rafId = null
      const updateParallax = () => {
        const y = window.scrollY
        parallaxEls.forEach(({ el, speed }) => {
          el.style.transform = `translateY(${y * speed}px)`
        })
        rafId = null
      }
      const onScroll = () => {
        if (rafId == null) rafId = requestAnimationFrame(updateParallax)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative mx-auto grid max-w-5xl gap-16 overflow-hidden px-6 pb-12 pt-16 sm:pb-24 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8"
    >
      <div className="relative z-10">
        <div className="hero-in mb-4 lg:hidden">
          <Portrait className="h-16 w-16 rounded-full border-2 border-border shadow-lg" />
        </div>
        <p className="hero-in mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-success">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
          disponível para novos projetos
        </p>
        <h1 className="hero-in text-4xl font-semibold leading-[1.05] tracking-tight text-heading sm:text-6xl">
          {profile.name}
        </h1>
        <h2 className="hero-in mt-4 text-lg text-text-muted sm:text-xl">{profile.role}</h2>
        <p className="hero-in mt-6 max-w-xl text-base leading-relaxed text-text">
          {profile.summary}
        </p>
        <div className="hero-in mt-8 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-contrast transition active:scale-95 hover:opacity-90"
          >
            Entrar em contato
          </a>
          <a
            href="#projects"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium text-heading transition active:scale-95 hover:border-accent"
          >
            Ver projetos
          </a>
        </div>

        <div className="hero-in mt-10 flex flex-wrap items-center gap-3 lg:hidden">
          <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            <span className="font-mono text-[11px] text-text-muted">
              construindo na <span className="text-heading">Bilion</span>
            </span>
          </div>
          <div className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-heading">
            {'</> TypeScript'}
          </div>
        </div>

        <div className="hero-in mt-10 flex justify-center lg:hidden">
          <svg
            className="scroll-cue text-text-muted"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 4v15M6 13l6 6 6-6" />
          </svg>
        </div>
      </div>

      <div className="relative hidden h-[360px] lg:block">
        <div className="parallax-el absolute left-0 top-0 rotate-[-4deg]" data-speed="0.08">
          <div className="hero-in">
            <div className="hero-float">
              <Portrait className="h-48 w-32 rounded-xl border border-border shadow-[0_20px_50px_rgba(0,0,0,0.35)]" />
            </div>
          </div>
        </div>

        <div className="parallax-el absolute right-0 top-16 rotate-[3deg]" data-speed="0.16">
          <div className="hero-in">
            <div className="hero-float">
              <Terminal />
            </div>
          </div>
        </div>

        <div className="parallax-el absolute -bottom-2 left-44 rotate-[-6deg]" data-speed="0.11">
          <div className="hero-in">
            <div className="hero-float rounded-xl border border-border bg-surface px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
              <p className="font-mono text-[11px] text-text-muted">experiência</p>
              <p className="text-2xl font-semibold text-heading">
                2+ <span className="text-sm font-normal text-text-muted">anos</span>
              </p>
            </div>
          </div>
        </div>

        <div className="parallax-el absolute -top-2 right-12 rotate-[8deg]" data-speed="0.2">
          <div className="hero-in">
            <div className="hero-float rounded-xl border border-border bg-surface px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
              <p className="font-mono text-xs text-heading">{'</> TypeScript'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
