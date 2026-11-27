import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const SERVICES = [
  {
    icon: 'layout',
    title: 'Business Website Development',
    note: 'A complete site that presents your business clearly and makes it easy for customers to get in touch.',
  },
  {
    icon: 'refresh',
    title: 'Website Redesign',
    note: 'Take an outdated site and rebuild it around how people actually use it today.',
  },
  {
    icon: 'device',
    title: 'Responsive Web Design',
    note: 'Layouts that hold together from a small phone screen to a wide desktop monitor.',
  },
  {
    icon: 'translate',
    title: 'English / Burmese Content',
    note: 'Bilingual pages and copy so both audiences read the same message without friction.',
  },
  {
    icon: 'wrench',
    title: 'Website Maintenance',
    note: 'Ongoing updates, small fixes and content changes so the site stays current.',
  },
  {
    icon: 'robot',
    title: 'AI Chatbot Integration',
    note: 'An assistant that answers common questions about services, hours or menu items.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[380px] w-[min(760px,100vw)] -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(167,139,250,0.14), transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Services</span>
          <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.12] text-mist sm:text-[2.6rem]">
            What I Can Build For You
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">
            Focused work, done properly — from a first website to the smaller pieces that keep it
            running well.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 70}>
              <div className="group card-lift glass relative h-full overflow-hidden rounded-2xl p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 0%, rgba(96,165,250,0.14), transparent 62%)',
                  }}
                />
                <div className="relative">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-neon transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-neon/35 group-hover:text-mist group-hover:shadow-[0_0_26px_-8px_rgba(167,139,250,0.95)]">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[15px] font-semibold leading-snug text-mist">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.75] text-muted">{service.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
