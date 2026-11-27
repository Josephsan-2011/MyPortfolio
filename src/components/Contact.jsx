import { useState } from 'react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const PROJECT_TYPES = [
  'Business website',
  'Website redesign',
  'AI integration / chatbot',
  'English & Burmese content',
  'Website maintenance',
  'Something else',
]

const INITIAL_FORM = {
  name: '',
  business: '',
  email: '',
  type: PROJECT_TYPES[0],
  description: '',
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))

  const onSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 -z-10 h-[520px] w-[min(980px,120vw)] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.16), transparent 66%)' }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.1] text-mist sm:text-[2.6rem]">
              Have an Idea?
              <span className="block gradient-text">Let&apos;s Build It.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
              Whether you need a new website, a redesign, or a digital solution, I&apos;d love to
              hear about your project.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 space-y-3">
              <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 text-muted">
                  <Icon name="mail" className="h-4 w-4 text-neon/80" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Email</span>
                </div>
                <p className="mt-2 font-mono text-[12.5px] text-mist/80">[ your email here ]</p>
                <p className="mt-1 text-[11px] text-muted/75">Placeholder — add your real address</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-muted">
                    <Icon name="pin" className="h-4 w-4 text-electric/80" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Based in</span>
                  </div>
                  <p className="mt-2 font-mono text-[12.5px] text-mist/80">[ your city ]</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-muted">
                    <Icon name="chat" className="h-4 w-4 text-accent/80" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Languages</span>
                  </div>
                  <p className="mt-2 text-[12.5px] text-mist/80">English &amp; Burmese</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={90}>
          <div className="glass relative overflow-hidden rounded-3xl p-5 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full blur-[60px]"
              style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.22), transparent 70%)' }}
            />

            {sent ? (
              <div className="relative flex min-h-[380px] flex-col items-start justify-center">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-neon/30 bg-neon/10 text-neon shadow-[0_0_34px_-10px_rgba(167,139,250,0.9)]">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-mist">
                  Your inquiry is ready to send.
                </h3>
                <p className="mt-3 max-w-sm text-[13px] leading-[1.8] text-muted">
                  This form isn&apos;t connected to an inbox yet. Add a form endpoint — Formspree,
                  Netlify Forms, or your own API — and these fields will be delivered straight to
                  you.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_FORM)
                    setSent(false)
                  }}
                  className="btn btn-ghost mt-6 !py-2.5 !text-[13px]"
                >
                  Write another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative space-y-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your name"
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                    >
                      Business name
                    </label>
                    <input
                      id="contact-business"
                      name="business"
                      type="text"
                      autoComplete="organization"
                      value={form.business}
                      onChange={update('business')}
                      placeholder="Optional"
                      className="field-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    className="field-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                  >
                    Project type
                  </label>
                  <div className="relative">
                    <select
                      id="contact-type"
                      name="type"
                      value={form.type}
                      onChange={update('type')}
                      className="field-input appearance-none pr-10"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#11111c] text-mist">
                          {type}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                  >
                    Project description
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={5}
                    required
                    value={form.description}
                    onChange={update('description')}
                    placeholder="What are you building, and what should the site help you do?"
                    className="field-input resize-none"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-full !py-3">
                  Send Project Inquiry
                  <Icon name="arrowRight" className="h-4 w-4" />
                </button>

                <p className="text-center text-[11px] text-muted/75">
                  No spam, no newsletters — just a reply about your project.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
