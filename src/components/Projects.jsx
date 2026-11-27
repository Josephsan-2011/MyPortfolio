import { useState } from 'react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import ProjectModal from './ProjectModal.jsx'
import { RestaurantMock, ServiceMock } from './ProjectMockups.jsx'

const PROJECTS = [
  {
    id: 'restaurant',
    index: '01',
    slug: 'restaurant-concept',
    title: 'Restaurant Website',
    description:
      'An elegant restaurant experience built around the menu: warm photography, a digital food menu, location details, and a switch between English and Burmese. An optional AI assistant answers the questions guests ask every day.',
    tags: ['React', 'Tailwind CSS', 'Bilingual UI', 'AI FAQ Assistant'],
    features: [
      'Elegant homepage with full-bleed food photography',
      'Digital food menu with categories and prices',
      'Business information, contact and location',
      'English and Burmese language options',
      'Optional AI-powered FAQ assistant',
    ],
    Mock: RestaurantMock,
  },
  {
    id: 'service',
    index: '02',
    slug: 'service-business-concept',
    title: 'Local Service Business Website',
    description:
      'A trust-first website concept for a local service company: clear services, transparent pricing, proof of work, and a short appointment inquiry that is easy to finish on a phone.',
    tags: ['React', 'Tailwind CSS', 'Inquiry Form', 'Local SEO'],
    features: [
      'Professional homepage with a clear call to action',
      'Services and pricing sections',
      'Image gallery of recent work',
      'Appointment inquiry form',
      'Contact information and opening hours',
      'Customer review section with clearly labeled sample content',
    ],
    Mock: ServiceMock,
  },
]

function ProjectCard({ project, position, onOpen }) {
  const Mock = project.Mock
  const reverse = position % 2 === 1

  return (
    <article className="group glass relative overflow-hidden rounded-[26px] p-3 transition-[border-color,box-shadow] duration-500 hover:border-white/[0.12] hover:shadow-[0_50px_120px_-60px_rgba(167,139,250,0.55)] sm:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[26px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: 'radial-gradient(ellipse at 30% 0%, rgba(167,139,250,0.1), transparent 60%)' }}
      />

      <div className="relative grid items-center gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:gap-7">
        <button
          type="button"
          onClick={() => onOpen(project, 'demo')}
          aria-label={`Open the ${project.title} demo preview`}
          className={`relative block w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#05050a] text-left focus-visible:outline-offset-4 ${
            reverse ? 'lg:order-2' : ''
          }`}
        >
          <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
            <Mock />
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center bg-transparent opacity-0 transition-all duration-500 group-hover:bg-[#05050a]/40 group-hover:opacity-100"
          >
            <span className="flex translate-y-2 items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0b13]/85 px-4 py-2 text-[11px] font-medium text-mist backdrop-blur-md transition-transform duration-500 group-hover:translate-y-0">
              <Icon name="arrowUpRight" className="h-3.5 w-3.5 text-neon" />
              Open demo preview
            </span>
          </span>
        </button>

        <div className={`px-2 pb-3 lg:px-3 ${reverse ? 'lg:order-1' : ''}`}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-neon/80">
              Project {project.index}
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
          </div>

          <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-snug text-mist sm:text-[1.6rem]">
            {project.title}
          </h3>
          <p className="mt-3 text-[13px] leading-[1.8] text-muted">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpen(project, 'demo')}
              className="btn btn-primary flex-1 !px-4 !py-2.5 !text-[12.5px]"
            >
              View Live Demo
              <Icon name="arrowUpRight" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpen(project, 'details')}
              className="btn btn-ghost flex-1 !px-4 !py-2.5 !text-[12.5px]"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)

  const open = (project, tab) => setActive({ project, tab })

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-24 -z-10 h-[460px] w-[520px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.14), transparent 70%)' }}
      />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Selected Work</span>
          <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.12] text-mist sm:text-[2.6rem]">
            Featured Projects
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">
            Two self-initiated demonstration concepts that show how I approach layout, motion and
            detail. These are concept builds — not real client projects.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {PROJECTS.map((project, position) => (
            <Reveal key={project.id} delay={position * 100}>
              <ProjectCard project={project} position={position} onOpen={open} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <ProjectModal
          project={active.project}
          initialTab={active.tab}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  )
}
