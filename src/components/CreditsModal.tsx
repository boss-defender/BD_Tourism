import { useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { allCredits } from './PhotoCredit'
import { useOverlayFocus } from '../hooks/useOverlayFocus'

interface Props {
  open: boolean
  onClose: () => void
}

export function CreditsModal({ open, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useOverlayFocus({ open, onClose, containerRef: ref })
  const rows = allCredits()

  return (
    <>
      <div className={`overlay-backdrop ${open ? 'open' : ''}`} style={{ zIndex: 'calc(var(--z-drawer) + 6)' }} onClick={onClose} aria-hidden="true" />
      <div className={`modal-center ${open ? 'open' : ''}`} style={{ zIndex: 'calc(var(--z-drawer) + 7)' }}>
        <div ref={ref} className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="credits-title" aria-hidden={!open} inert={!open}>
          <div className="modal-head">
            <div>
              <div className="mono" style={{ color: 'var(--accent)' }}>Open photography &amp; attribution</div>
              <h2 id="credits-title" className="display-md" style={{ marginTop: 4 }}>Photo credits &amp; licenses</h2>
            </div>
            <button type="button" className="btn-icon" onClick={onClose} aria-label="Close photo credits" data-autofocus>
              <X size={20} />
            </button>
          </div>
          <div className="modal-body">
            <p style={{ color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 14 }}>
              Most photographs are openly licensed works from Wikimedia Commons, reproduced under their Creative Commons terms (which require author attribution and, for CC BY-SA images, sharing adaptations under the same license). A small number of destination editorial photos are credited with links to their original publishers; verify reuse terms with the rights holder before commercial redistribution.
            </p>
            <p style={{ color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 18, fontSize: 12.5 }}>
              Map boundaries: geoBoundaries (CC0 1.0 public domain). Fonts: Instrument Serif, DM Sans &amp; IBM Plex Mono (SIL Open Font License 1.1 via Fontsource); Noto Serif Bengali (SIL OFL 1.1).
            </p>
            {rows.map(([rel, info]) => (
              <div key={rel} className="credit-row">
                <div style={{ flex: '1 1 320px' }}>
                  <strong style={{ fontSize: 13 }}>{info.title}</strong>
                  <div style={{ color: 'var(--ink-muted)', fontSize: 12.5, marginTop: 2 }}>By {info.artist} · {info.license}</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', fontSize: 12.5 }}>
                  {info.licenseUrl && (
                    <a href={info.licenseUrl} target="_blank" rel="noopener noreferrer">License terms</a>
                  )}
                  <a href={info.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    Source page <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="drawer-footer">
            <span className="mono" style={{ color: 'var(--ink-muted)' }}>Full attribution also recorded in CREDITS.md</span>
            <button type="button" className="btn btn-forest" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </>
  )
}
