import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        aria-label="Primary"
        className={`mx-auto max-w-6xl rounded-2xl border px-3 py-2.5 transition-all duration-500 sm:rounded-full sm:px-4 ${
          scrolled
            ? 'border-white/10 bg-[#0b0b12]/80 shadow-[0_24px_60px_-38px_rgba(0,0,0,1)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-[#0b0b12]/35 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex items-center gap-2.5 rounded-full px-1 py-1"
            aria-label="Aurel — back to top"
          >
            <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-white/10 bg-gradient-to-br from-neon/25 to-electric/15 text-neon shadow-[0_0_22px_-6px_rgba(167,139,250,0.85)] transition-shadow duration-500 group-hover:shadow-[0_0_26px_-4px_rgba(167,139,250,1)]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
                <path d="M12 2.6 21.4 12 12 21.4 2.6 12 12 2.6Zm0 5.1L7.7 12 12 16.3 16.3 12 12 7.7Z" />
              </svg>
            </span>
            <span className="font-display text-[15px] font-semibold tracking-wide text-mist">
              aurel<span className="text-neon">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-mist focus-visible:text-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#contact" className="btn btn-primary hidden !px-5 !py-2.5 !text-[13px] sm:inline-flex">
              Let&apos;s Talk
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-mist transition-colors duration-300 hover:border-neon/40 hover:text-neon md:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`overflow-hidden transition-all duration-500 md:hidden ${
            open ? 'mt-2 max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <ul className="flex flex-col gap-1 border-t border-white/[0.06] pt-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-white/[0.04] hover:text-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full !py-3 text-sm"
              >
                Let&apos;s Talk
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
