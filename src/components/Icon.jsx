const PATHS = {
  code: (
    <>
      <path d="m9.5 8-4 4 4 4" />
      <path d="m14.5 8 4 4-4 4" />
    </>
  ),
  braces: (
    <>
      <path d="M8.5 3.5c-2.2 0-3 1.1-3 3v2.4c0 1.3-.9 2.2-2 2.6v.9c1.1.4 2 1.3 2 2.6v2.5c0 1.9.8 3 3 3" />
      <path d="M15.5 3.5c2.2 0 3 1.1 3 3v2.4c0 1.3.9 2.2 2 2.6v.9c-1.1.4-2 1.3-2 2.6v2.5c0 1.9-.8 3-3 3" />
    </>
  ),
  terminal: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="3" />
      <path d="m7 9.5 2.5 2.5L7 14.5" />
      <path d="M12.5 15h5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11.5 3.2l1.55 4.03 4.03 1.55-4.03 1.55L11.5 14.4 9.95 10.33 5.92 8.78l4.03-1.55L11.5 3.2Z" />
      <path d="M18 14.6l.85 2.2 2.2.85-2.2.85-.85 2.2-.85-2.2-2.2-.85 2.2-.85.85-2.2Z" />
    </>
  ),
  chat: (
    <>
      <path d="M20 12.4a7.6 7.6 0 0 1-7.6 7.6H8.4L4 22.4l1.05-4.1A7.6 7.6 0 1 1 20 12.4Z" />
      <path d="M9 10.5h6" />
      <path d="M9 14h4" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9.2h18" />
      <path d="M9.2 9.2V20" />
    </>
  ),
  refresh: (
    <>
      <path d="M3.5 12a8.5 8.5 0 0 1 14.6-5.9L21 8.6" />
      <path d="M21 3.6v5h-5" />
      <path d="M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3 15.4" />
      <path d="M3 20.4v-5h5" />
    </>
  ),
  device: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.8" />
      <path d="M10.6 18.6h2.8" />
    </>
  ),
  translate: (
    <>
      <path d="M3.5 5.5h9" />
      <path d="M8 5.5c0 4.6-2 8.2-4.5 10.2" />
      <path d="M5.6 11.2c1.5 2.7 3.6 4.4 6.2 5.4" />
      <path d="M12.8 20.4 16.6 10l3.9 10.4" />
      <path d="M14.2 17h4.9" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </>
  ),
  robot: (
    <>
      <rect x="3.8" y="7.2" width="16.4" height="12.2" rx="3.4" />
      <path d="M12 3.4v3.8" />
      <path d="M9.2 12.8h.01" />
      <path d="M14.8 12.8h.01" />
      <path d="M9.4 16.2h5.2" />
    </>
  ),
  check: <path d="m4.6 12.6 4.9 4.9L19.4 6.6" />,
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  star: (
    <path d="m12 3.6 2.6 5.4 5.9.85-4.25 4.15 1 5.9L12 17.1l-5.25 2.8 1-5.9L3.5 9.85l5.9-.85L12 3.6Z" />
  ),
  bolt: <path d="M13 2.5 4.8 13.4H11l-1 8.1 8.2-10.9H12l1-8.1Z" />,
  paint: (
    <>
      <path d="M12 3.2a8.8 8.8 0 1 0 0 17.6c1.5 0 2.2-1 2.2-2.1 0-1.4-1.2-1.9-1.2-3 0-.9.7-1.6 1.7-1.6h1.6a4.5 4.5 0 0 0 4.5-4.5c0-3.5-3.9-6.4-8.8-6.4Z" />
      <path d="M7.8 10.4h.01" />
      <path d="M12 7.6h.01" />
      <path d="M16.2 9.6h.01" />
    </>
  ),
  link: (
    <>
      <path d="M10.2 13.8a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.3 1.3" />
      <path d="M13.8 10.2a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.3-1.3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.6" />
      <path d="m4.2 7.4 7.8 5.6 7.8-5.6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.2s7-6.2 7-11.2a7 7 0 1 0-14 0c0 5 7 11.2 7 11.2Z" />
      <circle cx="12" cy="9.8" r="2.5" />
    </>
  ),
}

export default function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] ?? PATHS.sparkles}
    </svg>
  )
}
