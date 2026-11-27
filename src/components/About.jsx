import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const SKILLS = [
  { icon: 'code', title: 'HTML & CSS', note: 'Semantic markup, modern layouts, careful spacing.' },
  { icon: 'braces', title: 'JavaScript', note: 'Interactive interfaces with clean, readable logic.' },
  { icon: 'terminal', title: 'Python', note: 'Small scripts and tools that remove repetitive work.' },
  { icon: 'globe', title: 'Web Development', note: 'End-to-end builds: design, code, launch.' },
  { icon: 'sparkles', title: 'AI Integrations', note: 'Assistants and automations built into real sites.' },
  { icon: 'chat', title: 'English & Burmese', note: 'Content and communication in both languages.' },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.16), transparent 70%)' }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="eyebrow">About</span>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.12] text-mist sm:text-[2.6rem]">
              A Little About Me
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
              I&apos;m a passionate developer interested in creating modern websites, solving
              problems through technology, and helping businesses bring their ideas online.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 backdrop-blur-sm">
              <p className="text-[13px] leading-[1.85] text-muted">
                I care about how a site actually feels — the spacing, the weight of a headline, how
                quickly it loads on a phone with a weak connection. Small decisions, repeated
                carefully, are what make a website feel considered.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                  Open for freelance projects
                </span>
                <span className="chip">Remote · Worldwide</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {SKILLS.map((skill, index) => (
            <Reveal key={skill.title} delay={index * 70}>
              <div className="group card-lift glass relative h-full overflow-hidden rounded-2xl p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse at 20% 0%, rgba(167,139,250,0.14), transparent 62%)',
                  }}
                />
                <div className="relative flex items-start gap-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-neon transition-all duration-500 group-hover:border-neon/35 group-hover:text-mist group-hover:shadow-[0_0_22px_-6px_rgba(167,139,250,0.9)]">
                    <Icon name={skill.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="font-display text-[14px] font-semibold text-mist">{skill.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.65] text-muted">{skill.note}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
