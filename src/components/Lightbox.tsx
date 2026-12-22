import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../data/destinations'
import { getPhotoCredit } from './PhotoCredit'
import { useOverlayFocus } from '../hooks/useOverlayFocus'

export interface LightboxState {
  items: GalleryItem[]
  index: number
  title: string
}

interface Props {
  state: LightboxState | null
  onClose: () => void
  onChangeIndex: (idx: number) => void
}

export function Lightbox({ state, onClose, onChangeIndex }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const open = state !== null
  useOverlayFocus({ open, onClose, containerRef: ref })

  const count = state?.items.length ?? 0

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (!state) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        onChangeIndex((state.index + 1) % state.items.length)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onChangeIndex((state.index - 1 + state.items.length) % state.items.length)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, state, onChangeIndex])

  if (!state || !state.items[state.index]) return null
  const current = state.items[state.index]
  const credit = getPhotoCredit(current.src)

  return (
    <>
      <div className="overlay-backdrop open" style={{ zIndex: 88 }} onClick={onClose} aria-hidden="true" />
      <div ref={ref} className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo gallery — ${state.title}`}>
        <div className="lightbox-top">
          <div>
            <div className="mono" style={{ color: 'var(--accent-on-dark)' }}>{state.title}</div>
            <div className="mono" style={{ color: 'var(--on-dark-muted)', marginTop: 2 }}>Photo {state.index + 1} of {count} · Use ← → keys</div>
          </div>
          <button type="button" className="hero-mini-btn" onClick={onClose} aria-label="Close photo viewer" data-autofocus style={{ width: 46, height: 46 }}>
            <X size={20} />
          </button>
        </div>

        <div className="lightbox-stage">
          {count > 1 && (
            <button type="button" className="lightbox-arrow prev" onClick={() => onChangeIndex((state.index - 1 + count) % count)} aria-label="Previous photo">
              <ChevronLeft size={22} />
            </button>
          )}
          <img className="lightbox-img" src={current.src} alt={current.caption} />
          {count > 1 && (
            <button type="button" className="lightbox-arrow next" onClick={() => onChangeIndex((state.index + 1) % count)} aria-label="Next photo">
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        <div className="lightbox-bottom">
          <div className="lightbox-cap-wrap">
            <div className="lightbox-cap">{current.caption}</div>
            {credit && (
              <div className="lightbox-credit">
                Photo: {credit.artist} · {credit.license} ·{' '}
                <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">Source page ↗</a>
              </div>
            )}
          </div>
          <button type="button" className="btn btn-glass" onClick={onClose}>Done</button>
        </div>
      </div>
    </>
  )
}
