import { useEffect, useRef } from 'react'

import './auth-background.css'

export function AuthBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const motion = window.matchMedia(
      '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let width = 0
    let height = 0
    let frame = 0
    let intensity = 0
    let cursor = { x: 0, y: 0 }
    let target: typeof cursor | null = null

    function scheduleDraw() {
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    function draw() {
      frame = 0
      if (!context || !width || !height) return

      const desiredIntensity = target ? 1 : 0
      intensity += (desiredIntensity - intensity) * 0.26
      if (Math.abs(desiredIntensity - intensity) < 0.01) {
        intensity = desiredIntensity
      }
      if (target) {
        cursor.x += (target.x - cursor.x) * 0.55
        cursor.y += (target.y - cursor.y) * 0.55
      }

      const interactionRadius = Math.min(
        300,
        Math.max(190, Math.min(width, height) * 0.34),
      )
      const spacing = Math.ceil(
        Math.max(24, Math.sqrt((width * height) / 3600)),
      )
      context.clearRect(0, 0, width, height)

      if (intensity > 0) {
        const glow = context.createRadialGradient(
          cursor.x,
          cursor.y,
          0,
          cursor.x,
          cursor.y,
          interactionRadius * 0.6,
        )
        glow.addColorStop(0, 'rgba(120, 72, 230, 0.016)')
        glow.addColorStop(0.25, 'rgba(120, 72, 230, 0.014)')
        glow.addColorStop(0.55, 'rgba(120, 72, 230, 0.008)')
        glow.addColorStop(0.8, 'rgba(120, 72, 230, 0.002)')
        glow.addColorStop(1, 'rgba(120, 72, 230, 0)')
        context.globalAlpha = intensity
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
      }

      context.fillStyle = '#cbb0ff'
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const dx = x - cursor.x
          const dy = y - cursor.y
          const distance = Math.hypot(dx, dy)
          const influence =
            Math.max(0, 1 - distance / interactionRadius) ** 2 * intensity
          const displacement = (influence * 24) / Math.max(distance, 1)
          const size = 1.5 + influence * 3.5
          const wave = Math.sin(x / 170 + y / 210)
          context.globalAlpha = 0.065 + wave * 0.022 + influence * 0.28
          context.fillRect(
            x + dx * displacement - size / 2,
            y + dy * displacement - size / 2,
            size,
            size,
          )
        }
      }
      context.globalAlpha = 1

      if (
        intensity !== desiredIntensity ||
        (target && Math.hypot(target.x - cursor.x, target.y - cursor.y) > 0.35)
      ) {
        scheduleDraw()
      }
    }

    function move(event: PointerEvent) {
      if (!canvas || !motion.matches || event.pointerType !== 'mouse') return

      const bounds = canvas.getBoundingClientRect()
      target = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      if (intensity === 0) cursor = { ...target }
      scheduleDraw()
    }

    function reset() {
      target = null
      if (!motion.matches) intensity = 0
      scheduleDraw()
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) reset()
    }

    const observer = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      const scale = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      scheduleDraw()
    })

    observer.observe(canvas)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave)
    window.addEventListener('blur', reset)
    motion.addEventListener('change', reset)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', reset)
      motion.removeEventListener('change', reset)
    }
  }, [])

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="auth-background" />
  )
}
