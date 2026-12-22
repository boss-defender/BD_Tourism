import { useRef } from 'react'
import { ArrowDown, ArrowUp, Bookmark, Download, MapPin, Trash2, X } from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { useOverlayFocus } from '../hooks/useOverlayFocus'

interface Props {
  open: boolean
  onClose: () => void
  savedIds: string[]
  onToggleSave: (id: string) => void
  onMove: (id: string, dir: -1 | 1) => void
  onClear: () => void
  onOpenPlace: (id: string) => void
  onExport: () => void
}

export function SavedTripDrawer({ open, onClose, savedIds, onToggleSave, onMove, onClear, onOpenPlace, onExport }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  useOverlayFocus({ open, onClose, containerRef })

  const places = savedIds.map((id) => DESTINATIONS.find((d) => d.id === id)!).filter(Boolean)
  const minDays = places.reduce((sum, p) => sum + p.daysMin, 0)

  return (
    <>
      <div className={`overlay-backdrop ${open ? 'open' : ''}`} style={{ zIndex: 'calc(var(--z-drawer) - 1)' }} onClick={onClose} aria-hidden="true" />
      <div
        ref={containerRef}
        className={`drawer saved-drawer ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="My saved journey"
        aria-hidden={!open}
        inert={!open}
        style={{ zIndex: 'calc(var(--z-drawer) + 1)' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 22px', borderBottom: '1px solid var(--line)', flexShrink: 0 }}>
          <div>
            <div className="mono" style={{ color: 'var(--accent)' }}>Travel sketchbook</div>
            <h2 className="display-md" style={{ marginTop: 2 }}>My saved journey</h2>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close saved journey" data-autofocus>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-scroll" style={{ padding: '22px' }}>
          <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', lineHeight: 1.6 }}>
            Saved in this browser’s local storage (not synced across devices; clearing browser data resets it). Reorder places into your preferred route and export an offline trip brief.
          </p>

          {places.length === 0 ? (
            <div className="empty-state" style={{ marginTop: 24 }}>
              <Bookmark size={28} style={{ margin: '0 auto 12px', color: 'var(--accent)' }} />
              <h3 className="display-md">Your sketchbook is empty</h3>
              <p className="lead" style={{ margin: '10px auto 22px', fontSize: 15 }}>Tap the bookmark icon on any place card or open a story to start collecting destinations.</p>
              <button type="button" className="btn btn-forest" onClick={() => { onClose(); document.getElementById('places')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Browse destinations
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBlock: '20px 16px', padding: '12px 14px', background: 'var(--bg-subtle)', borderRadius: 12 }}>
                <span style={{ fontSize: 13.5 }}><strong>{places.length}</strong> places · approx. <strong>{minDays}</strong> minimum days on-site</span>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>+ travel days</span>
              </div>

              <div className="saved-list">
                {places.map((p, idx) => (
                  <div key={p.id} className="saved-item">
                    <img src={p.image} alt={p.name} />
                    <div>
                      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-muted)' }}>{idx + 1}. {p.division} · {p.bestSeason}</div>
                      <div className="serif" style={{ fontSize: '1.4rem', lineHeight: 1.15, marginTop: 2 }}>{p.name}</div>
                      <div className="saved-item-controls">
                        <button type="button" className="small-act" onClick={() => onOpenPlace(p.id)}>Open story</button>
                        <button type="button" className="small-act" onClick={() => onMove(p.id, -1)} disabled={idx === 0} aria-label={`Move ${p.name} earlier`} style={idx === 0 ? { opacity: 0.4 } : undefined}>
                          <ArrowUp size={12} />
                        </button>
                        <button type="button" className="small-act" onClick={() => onMove(p.id, 1)} disabled={idx === places.length - 1} aria-label={`Move ${p.name} later`} style={idx === places.length - 1 ? { opacity: 0.4 } : undefined}>
                          <ArrowDown size={12} />
                        </button>
                        <button type="button" className="small-act" onClick={() => onToggleSave(p.id)} aria-label={`Remove ${p.name} from trip`}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
                <button type="button" className="btn-text" onClick={onClear} style={{ color: 'var(--accent)' }}>
                  <Trash2 size={14} /> Clear all
                </button>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <MapPin size={12} /> Offline-ready brief
                </span>
              </div>
            </>
          )}
        </div>

        <div className="drawer-footer">
          <button type="button" className="btn btn-primary" onClick={onExport} disabled={places.length === 0} style={places.length === 0 ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}>
            <Download size={15} /> Download trip brief
          </button>
          <button type="button" className="btn btn-outline" onClick={onClose}>Done</button>
        </div>
      </div>
    </>
  )
}
