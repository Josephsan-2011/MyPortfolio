import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const PLANS = [
  {
    name: 'Starter',
    price: '$100–$150',
    suffix: 'one-time',
    blurb: 'A focused starting point for a new or very small business.',
    features: ['Basic website', 'Mobile-friendly design', 'Essential business information'],
    featured: false,
  },
  {
    name: 'Business',
    price: '$250–$400',
    suffix: 'one-time',
    blurb: 'A complete multi-page site built around how customers decide.',
    features: ['Multi-page website', 'Responsive design', 'Contact section', 'Basic SEO setup'],
    featured: true,
  },
  {
    name: 'Maintenance',
    price: '$20–$30',
    suffix: 'per month',
    blurb: 'Ongoing care so the site never drifts out of date.',
    features: ['Minor website updates', 'Basic maintenance', 'Content changes'],
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 -z-10 h-[420px] w-[min(820px,110vw)] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.13), transparent 68%)' }}
      />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Pricing</span>
          <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.12] text-mist sm:text-[2.6rem]">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">
            Starting points, not fixed boxes. Every project is scoped before anything is built.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 90} className="h-full">
              <div
                className={`card-lift relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
                  plan.featured
                    ? 'glow-border glass bg-[#121020]/90 shadow-[0_40px_100px_-60px_rgba(167,139,250,0.75)]'
                    : 'glass'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-6 rounded-full border border-neon/40 bg-[#150f24] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-neon">
                    Recommended
                  </span>
                )}

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-muted">
                    {plan.name}
                  </h3>
                  {index === 0 && <Icon name="bolt" className="h-4 w-4 text-neon/70" />}
                  {index === 2 && <Icon name="wrench" className="h-4 w-4 text-electric/70" />}
                </div>

                <div className="mt-5 flex items-end gap-1.5">
                  <span className="font-display text-[1.9rem] font-semibold leading-none text-mist sm:text-[2.1rem]">
                    {plan.price}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-muted/80">
                  {plan.suffix}
                </p>

                <p className="mt-4 text-[13px] leading-[1.7] text-muted">{plan.blurb}</p>

                <div className="my-5 h-px w-full bg-gradient-to-r from-white/12 via-white/[0.05] to-transparent" />

                <ul className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-snug text-muted">
                      <Icon name="check" className="mt-[2px] h-3.5 w-3.5 shrink-0 text-neon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`btn mt-7 w-full !py-2.5 !text-[13px] ${
                    plan.featured ? 'btn-primary' : 'btn-ghost'
                  }`}
                >
                  Start a project
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-7 text-center text-[12px] text-muted/80">
            Prices are starting estimates and depend on project requirements.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
