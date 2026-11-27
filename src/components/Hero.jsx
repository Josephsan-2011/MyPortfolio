import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import HeroVisual from './HeroVisual.jsx'

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40 lg:pb-32 lg:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[420px] w-[min(900px,110vw)] -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(167,139,250,0.18), transparent 68%)',
          filter: 'blur(30px)',
        }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8">
        <div className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-accent to-electric shadow-[0_0_10px_1px_rgba(167,139,250,0.8)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
                Independent Web Developer
              </span>
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 max-w-[17ch] font-display text-[2.2rem] font-semibold leading-[1.08] text-mist sm:text-[3rem] lg:text-[3.5rem]">
              Building <span className="gradient-text">Digital Experiences</span> That Feel{' '}
              <span className="gradient-text">Different.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-muted sm:text-base">
              I design and develop modern websites and digital experiences that help businesses
              establish a stronger online presence.
            </p>
          </Reveal>

          <Reveal delay={230}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#projects" className="btn btn-primary w-full sm:w-auto">
                Explore My Work
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn btn-ghost w-full sm:w-auto">
                Let&apos;s Work Together
              </a>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted">
              <span className="inline-flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span
                    className="absolute inset-0 rounded-full bg-electric"
                    style={{ animation: 'pulseDot 2.8s ease-out infinite' }}
                  />
                  <span className="relative h-2 w-2 rounded-full bg-electric" />
                </span>
                Available for new projects
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-white/10 sm:block" />
              <span className="inline-flex items-center gap-2">
                <Icon name="translate" className="h-3.5 w-3.5 text-muted/70" />
                English &amp; Burmese
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={220} className="mt-6 lg:mt-0">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  )
}
