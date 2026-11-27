import Icon from './Icon.jsx'

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
]

const PROJECT_LINKS = [
  { label: 'Restaurant Website', href: '#projects' },
  { label: 'Local Service Business', href: '#projects' },
]

const SOCIALS = ['Instagram', 'LinkedIn', 'GitHub', 'Dribbble']

export default function Footer() {
  return (
    <footer className="relative z-10 mt-10 overflow-hidden border-t border-white/[0.06] pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-40%] left-1/2 h-[520px] w-[min(900px,120vw)] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.18), transparent 68%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5" aria-label="Aurel — back to top">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-white/10 bg-gradient-to-br from-neon/25 to-electric/15 text-neon shadow-[0_0_22px_-6px_rgba(167,139,250,0.85)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.6 21.4 12 12 21.4 2.6 12 12 2.6Zm0 5.1L7.7 12 12 16.3 16.3 12 12 7.7Z" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-semibold tracking-wide text-mist">
                aurel<span className="text-neon">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-[1.8] text-muted">
              Independent web developer building modern websites and digital experiences for small
              businesses — in English and Burmese.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <span
                  key={social}
                  className="chip border-dashed text-muted/80"
                  title="Placeholder — add your profile link"
                >
                  <Icon name="link" className="h-3 w-3" />
                  {social}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-muted transition-colors duration-300 hover:text-mist"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
              Projects
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PROJECT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-muted transition-colors duration-300 hover:text-mist"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#contact"
                  className="text-[13px] text-muted transition-colors duration-300 hover:text-mist"
                >
                  Start a project
                </a>
              </li>
              <li>
                <span className="text-[13px] text-muted/70">[ your email here ]</span>
              </li>
              <li>
                <span className="text-[13px] text-muted/70">[ your social links ]</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] py-7 sm:flex-row sm:items-center">
          <p className="text-[11.5px] text-muted/70">
            © {new Date().getFullYear()} aurel. Design concept portfolio.
          </p>
          <p className="text-[11.5px] text-muted/70">Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
