import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon.jsx'

export default function ProjectModal({ project, initialTab = 'demo', onClose }) {
  const [tab, setTab] = useState(initialTab)
  const closeRef = useRef(null)
  const Mock = project.Mock

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <button
        type="button"
        aria-label="Close project preview"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#04040a]/85 backdrop-blur-md"
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      />

      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0b0b13]/96 p-4 shadow-[0_60px_140px_-50px_rgba(0,0,0,1)] sm:p-6"
        style={{ animation: 'modalIn 0.38s cubic-bezier(0.16,1,0.3,1)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-neon/80">
              Project {project.index}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-xl font-semibold text-mist sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-colors duration-300 hover:border-neon/40 hover:text-mist"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Project view"
          className="mt-5 inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
        >
          {[
            { id: 'demo', label: 'Live Demo' },
            { id: 'details', label: 'Details' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-300 ${
                tab === item.id
                  ? 'bg-gradient-to-r from-neon/85 to-electric/85 text-[#0a0a11] shadow-[0_8px_22px_-12px_rgba(167,139,250,0.9)]'
                  : 'text-muted hover:text-mist'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {tab === 'demo' ? (
            <div>
              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05050a] shadow-[0_40px_80px_-50px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <span className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/18" />
                    <span className="h-2 w-2 rounded-full bg-white/12" />
                    <span className="h-2 w-2 rounded-full bg-white/8" />
                  </span>
                  <span className="ml-1 truncate rounded-full border border-white/[0.06] bg-black/30 px-2.5 py-1 font-mono text-[9px] text-muted/75">
                    demo preview · {project.slug}
                  </span>
                </div>
                <Mock />
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-muted">
                This is a self-initiated demonstration concept, not a live client site. Swap this
                preview for the URL of your deployed demo whenever it&apos;s ready.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-[13.5px] leading-[1.8] text-muted">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  What&apos;s inside
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-[12.5px] leading-snug text-muted">
                      <Icon name="check" className="mt-[3px] h-3.5 w-3.5 shrink-0 text-neon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
