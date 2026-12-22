import { useEffect, useRef, type RefObject } from 'react'

let scrollLocks = 0
const overlayStack: symbol[] = []

export function lockBodyScroll() {
  scrollLocks += 1
  document.body.classList.add('no-scroll')
}

export function unlockBodyScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1)
  if (scrollLocks === 0) document.body.classList.remove('no-scroll')
}

const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

function visibleFocusables(el: HTMLElement): HTMLElement[] {
  return Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (node) => node.offsetParent !== null || node.getClientRects().length > 0,
  )
}

interface Options {
  open: boolean
  onClose: () => void
  containerRef: RefObject<HTMLElement | null>
}

export function useOverlayFocus({ open, onClose, containerRef }: Options) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const token = Symbol('overlay')
    overlayStack.push(token)
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    lockBodyScroll()

    const focusTimer = window.setTimeout(() => {
      const el = containerRef.current
      if (!el) return
      const preferred = el.querySelector<HTMLElement>('[data-autofocus]')
      const focusables = visibleFocusables(el)
      if (preferred) preferred.focus()
      else if (focusables[0]) focusables[0].focus()
      else {
        el.tabIndex = -1
        el.focus()
      }
    }, 30)

    const handleKeyDown = (e: KeyboardEvent) => {
      if (overlayStack[overlayStack.length - 1] !== token) return
      if (e.key === 'Escape') {
        e.stopPropagation()
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab') return
      const el = containerRef.current
      if (!el) return
      const focusables = visibleFocusables(el)
      if (focusables.length === 0) {
        e.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement | null
      if (e.shiftKey && (active === first || !el.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !el.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown, true)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown, true)
      const idx = overlayStack.indexOf(token)
      if (idx !== -1) overlayStack.splice(idx, 1)
      unlockBodyScroll()
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true })
      }
    }
  }, [open, containerRef])
}
