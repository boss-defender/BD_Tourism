import { useEffect, useRef } from 'react'

export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    let targetX = -200
    let targetY = -200
    let curX = -200
    let curY = -200
    let visible = false
    let raf = 0

    const tick = () => {
      curX += (targetX - curX) * 0.2
      curY += (targetY - curY) * 0.2
      if (ref.current) {
        ref.current.style.left = `${curX}px`
        ref.current.style.top = `${curY}px`
      }
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!visible) {
        curX = targetX
        curY = targetY
      }
    }
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null
      if (target) {
        visible = true
        if (labelRef.current) labelRef.current.textContent = target.getAttribute('data-cursor') || 'Open'
        ref.current?.classList.add('visible')
      } else if (visible) {
        visible = false
        ref.current?.classList.remove('visible')
      }
    }
    const onLeave = () => {
      visible = false
      ref.current?.classList.remove('visible')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="glass-cursor" aria-hidden="true">
      <span ref={labelRef}>Open</span>
    </div>
  )
}
