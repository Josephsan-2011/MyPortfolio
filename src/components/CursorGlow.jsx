import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    let frame = 0
    let targetX = 0
    let targetY = 0
    let currentX = window.innerWidth / 2
    let currentY = window.innerHeight / 3

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (el.dataset.visible !== 'true') {
        el.dataset.visible = 'true'
        el.style.opacity = '1'
      }
    }

    const render = () => {
      currentX += (targetX - currentX) * 0.075
      currentY += (targetY - currentY) * 0.075
      el.style.transform = `translate3d(${currentX - 320}px, ${currentY - 320}px, 0)`
      frame = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    frame = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[640px] w-[640px] rounded-full opacity-0 transition-opacity duration-700 md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(167,139,250,0.13) 0%, rgba(96,165,250,0.07) 34%, transparent 66%)',
      }}
    />
  )
}
