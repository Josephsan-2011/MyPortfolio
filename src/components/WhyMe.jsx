import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const POINTS = [
  {
    icon: 'paint',
    title: 'Modern visual design',
    note: 'Clean, current design that makes a small business look established.',
  },
  {
    icon: 'chat',
    title: 'Personalized service',
    note: 'You talk to the person building the site — no account managers in between.',
  },
  {
    icon: 'device',
    title: 'Mobile-first development',
    note: 'Designed for phones first, then scaled up properly.',
  },
  {
    icon: 'braces',
    title: 'Clear communication',
    note: 'Plain-language updates at every stage, without the jargon.',
  },
  {
    icon: 'translate',
    title: 'English & Burmese',
    note: 'Content and conversation in both languages.',
  },
  {
    icon: 'sparkles',
    title: 'Attention to detail',
    note: 'Spacing, motion and loading speed all considered — not just the homepage.',
  },
]

export default function WhyMe() {
  return (
    <section id="why" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-14%] top-1/3 -z-10 h-[440px] w-[440px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.15), transparent 70%)' }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="eyebrow">Why Work With Me</span>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.12] text-mist sm:text-[2.6rem]">
              Small Details.
              <span className="block gradient-text">Big Difference.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
              Most websites do the same thing. The difference lives in the small decisions — how a
              page loads, how a heading sits, how easy it is to send a message. That is where I
              spend my time.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-8 hidden items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-4 backdrop-blur-sm sm:flex">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-neon">
                <Icon name="star" className="h-4 w-4" />
              </span>
              <p className="text-[12.5px] leading-relaxed text-muted">
                One developer, start to finish — from first sketch to launch and updates.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {POINTS.map((point, index) => (
            <Reveal key={point.title} delay={index * 65}>
              <div className="group card-lift relative h-full overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors duration-500 hover:border-neon/25">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-neon transition-colors duration-500 group-hover:text-mist">
                  <Icon name={point.icon} className="h-4 w-4" />
                </span>
                <h3 className="mt-3.5 font-display text-[13.5px] font-semibold text-mist">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.7] text-muted">{point.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
