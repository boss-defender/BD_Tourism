import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Bookmark, Compass, MapPin, Navigation, X } from 'lucide-react'
import { DESTINATIONS, type GalleryItem } from '../data/destinations'
import { PhotoCredit } from './PhotoCredit'
import { useOverlayFocus } from '../hooks/useOverlayFocus'
import type { LightboxState } from './Lightbox'

interface Props {
  placeId: string | null
  onClose: () => void
  onSwitchPlace: (id: string) => void
  savedIds: string[]
  onToggleSave: (id: string) => void
  onOpenLightbox: (lb: LightboxState) => void
}

export function DestinationDrawer({ placeId, onClose, onSwitchPlace, savedIds, onToggleSave, onOpenLightbox }: Props) {
  const open = placeId !== null
  const [displayedId, setDisplayedId] = useState<string>(placeId ?? 'sundarbans')
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useOverlayFocus({ open, onClose, containerRef })

  useEffect(() => {
    if (placeId) {
      setDisplayedId(placeId)
      scrollRef.current?.scrollTo({ top: 0 })
    }
  }, [placeId])

  const place = useMemo(() => DESTINATIONS.find((d) => d.id === displayedId) ?? DESTINATIONS[0], [displayedId])
  const isSaved = savedIds.includes(place.id)

  const gallery = useMemo(() => {
    const list: GalleryItem[] = [{ src: place.image, caption: `${place.name} — ${place.tagline}` }]
    const seen = new Set([place.image])
    for (const g of place.gallery) {
      if (!seen.has(g.src)) {
        seen.add(g.src)
        list.push(g)
      }
    }
    return list
  }, [place])

  const related = useMemo(() => {
    const sameRegion = DESTINATIONS.filter((d) => d.id !== place.id && d.division === place.division)
    const sameMood = DESTINATIONS.filter((d) => d.id !== place.id && d.category === place.category && !sameRegion.includes(d))
    return [...sameRegion, ...sameMood].slice(0, 4)
  }, [place])

  return (
    <>
      <div className={`overlay-backdrop ${open ? 'open' : ''}`} style={{ zIndex: 'calc(var(--z-drawer) + 4)' }} onClick={onClose} aria-hidden="true" />
      <div
        ref={containerRef}
        className={`drawer ${open ? 'open' : ''}`}
        style={{ zIndex: 'calc(var(--z-drawer) + 5)' }}
        role="dialog"
        aria-modal="true"
        aria-label={`${place.name} travel guide`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="drawer-topbar">
          <span className="pill-tag pill-glass" style={{ background: 'rgba(16,41,30,0.65)' }}>{place.badge ?? place.categoryLabel}</span>
          <button type="button" className="drawer-close-float" onClick={onClose} data-autofocus>
            <X size={16} /> Close
          </button>
        </div>

        <div ref={scrollRef} className="drawer-scroll">
          <div className="drawer-hero" data-cursor="View full size">
            <button
              type="button"
              style={{ position: 'absolute', inset: 0, width: '100%', border: 0, padding: 0, background: 'none', cursor: 'zoom-in' }}
              onClick={() => onOpenLightbox({ items: gallery, index: 0, title: place.name })}
              aria-label={`Open full-size photo of ${place.name}`}
            >
              <img src={place.image} alt={`${place.name} — ${place.tagline}`} />
            </button>
            <div className="drawer-hero-grad" style={{ pointerEvents: 'none' }} />
            <div className="drawer-hero-caption" style={{ pointerEvents: 'none' }}>
              <span className="mono" style={{ opacity: 0.85 }}>{place.district}</span>
            </div>
            <PhotoCredit src={place.image} />
          </div>

          <div className="drawer-body">
            <div className="drawer-bn-title" lang="bn">{place.bn}</div>
            <h2 className="drawer-title">{place.name}</h2>
            <div className="drawer-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><MapPin size={14} /> {place.division} Division</span>
              <span>{place.lat.toFixed(3)}° N, {place.lng.toFixed(3)}° E</span>
            </div>

            <p className="drawer-lead">{place.tagline}</p>
            {place.story.map((p, i) => (
              <p key={i} className="drawer-p">{p}</p>
            ))}

            <div className="facts-grid">
              <div>
                <div className="atlas-mini-label">Best season</div>
                <div className="fact-val">{place.bestSeason}</div>
              </div>
              <div>
                <div className="atlas-mini-label">Suggested stay</div>
                <div className="fact-val">{place.stay}</div>
              </div>
              <div>
                <div className="atlas-mini-label">Nearest hub</div>
                <div className="fact-val">{place.nearestHub}</div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <div className="atlas-mini-label">Getting there</div>
                <div className="fact-val" style={{ lineHeight: 1.5 }}>{place.gettingThere}</div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <div className="atlas-mini-label">Signature note</div>
                <div className="fact-val" style={{ lineHeight: 1.5 }}>{place.signatureFact}</div>
              </div>
            </div>

            <h3 className="display-md" style={{ marginTop: 30 }}>Signature experiences</h3>
            <ul className="exp-list">
              {place.experiences.map((exp, i) => (
                <li key={exp} className="exp-item">
                  <span className="exp-num">0{i + 1}</span>
                  <span>{exp}</span>
                </li>
              ))}
            </ul>

            <h3 className="display-md" style={{ marginTop: 32 }}>Field photography</h3>
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginTop: 6 }}>Select any frame to view full size with photographer credits.</p>
            <div className="gallery-grid">
              {gallery.slice(1).map((g, idx) => (
                <button
                  key={g.src}
                  type="button"
                  className="gallery-btn"
                  onClick={() => onOpenLightbox({ items: gallery, index: idx + 1, title: place.name })}
                  aria-label={`View photo: ${g.caption}`}
                >
                  <img src={g.src} alt={g.caption} loading="lazy" />
                </button>
              ))}
            </div>

            <div className="tip-box">
              <div className="mono" style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Compass size={13} /> Local &amp; responsible travel note
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, marginTop: 8, color: 'var(--ink)' }}>{place.tip}</p>
            </div>

            <h3 className="display-md" style={{ marginTop: 32 }}>Pair with nearby &amp; kindred places</h3>
            <div className="journey-stops" style={{ marginTop: 14 }}>
              {related.map((r) => (
                <button key={r.id} type="button" className="mini-chip" style={{ fontSize: 13, padding: '8px 14px' }} onClick={() => onSwitchPlace(r.id)}>
                  {r.name} →
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="drawer-footer">
          <button type="button" className={`btn ${isSaved ? 'btn-primary' : 'btn-forest'}`} onClick={() => onToggleSave(place.id)} aria-pressed={isSaved}>
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? 'Saved in my trip' : 'Save to my journey'}
          </button>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <a
              className="btn btn-outline"
              href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={14} /> Google Maps <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
