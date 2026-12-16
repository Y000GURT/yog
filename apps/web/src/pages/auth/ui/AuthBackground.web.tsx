import { useEffect, useRef } from 'react'

import './auth-background.css'

export function AuthBackground() {
  const lightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const light = lightRef.current
    if (!light) return

    const motion = window.matchMedia(
      '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
    )

    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== 'mouse') return

      const x = (event.clientX / window.innerWidth - 0.5) * 8
      const y = (event.clientY / window.innerHeight - 0.5) * 8
      light.style.transform = `translate(${x}%, ${y}%)`
    }

    const reset = () => {
      light.style.transform = ''
    }

    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) reset()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave)
    window.addEventListener('blur', reset)
    motion.addEventListener('change', reset)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', reset)
      motion.removeEventListener('change', reset)
    }
  }, [])

  return (
    <div aria-hidden="true" className="auth-background">
      <div ref={lightRef} className="auth-light" />
    </div>
  )
}
