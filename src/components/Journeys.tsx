import { useState } from 'react'
import { BookmarkPlus, Map, Minus, Plus } from 'lucide-react'
import { DESTINATIONS, JOURNEYS } from '../data/destinations'

interface Props {
  onOpenPlace: (id: string) => void
  onAddJourney: (ids: string[], title: string) => void
  onViewOnMap: (id: string) => void
}

export function Journeys({ onOpenPlace, onAddJourney, onViewOnMap }: Props) {
  const [openDays, setOpenDays] = useState<Record<string, boolean>>(() => ({
    'mangrove-heritage-loop-0': true,
    'tea-cloud-wetland-0': true,
    'coral-coast-frontier-0': true,
  }))

  const toggleDay = (key: string) => setOpenDays((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <section id="journeys" className="section journeys-section" aria-labelledby="journeys-heading" style={{ background: 'var(--bg-subtle)' }}>
      <div className="shell">
        <div className="kicker-row mono">[3] Signature itineraries · ভ্রমণপথ</div>
        <div className="section-head-split">
          <h2 id="journeys-heading" className="display-xl">
            Three routes to travel <span className="italic" style={{ color: 'var(--accent)' }}>slowly</span>
          </h2>
          <p className="lead">
            Hand-built loops that make geographic sense — pairing river days with hills and heritage. Open each day’s plan, or add the whole route to your travel sketchbook in one tap.
          </p>
        </div>

        <div className="journeys-grid">
          {JOURNEYS.map((j) => {
            const places = j.placeIds.map((id) => DESTINATIONS.find((d) => d.id === id)!).filter(Boolean)
            return (
              <article key={j.id} className="journey-card">
                <div className="mono" style={{ color: 'var(--accent)' }}>{j.label}</div>
                <h3 className="journey-title" style={{ marginTop: 8 }}>{j.title}</h3>
                <div className="journey-hero" data-cursor="Explore route">
                  <img src={j.image} alt={`${j.title} route landscape`} loading="lazy" />
                </div>
                <div className="journey-meta mono" style={{ fontSize: 10.5 }}>
                  <span>{j.daysCount}</span>
                  <span>·</span>
                  <span>{j.pace}</span>
                  <span>·</span>
                  <span>{j.season}</span>
                </div>
                <p className="journey-summary">{j.summary}</p>
                <div className="journey-stops" aria-label={`Destinations in ${j.title}`}>
                  {places.map((p) => (
                    <button key={p.id} type="button" className="mini-chip" onClick={() => onOpenPlace(p.id)}>
                      {p.name}
                    </button>
                  ))}
                </div>

                <div className="journey-days">
                  {j.days.map((d, idx) => {
                    const key = `${j.id}-${idx}`
                    const isOpen = !!openDays[key]
                    return (
                      <div key={key} className="day-row">
                        <button type="button" className="day-trigger" onClick={() => toggleDay(key)} aria-expanded={isOpen} aria-controls={`panel-${key}`}>
                          <span><span className="mono" style={{ color: 'var(--accent)', marginRight: 10 }}>{d.day}</span> {d.title}</span>
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </button>
                        <div id={`panel-${key}`} className="day-panel" role="region" hidden={!isOpen}>
                          {d.detail}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <p style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 14 }}>{j.budget} — planning estimate only, not a booking quote.</p>

                <div className="journey-actions">
                  <button type="button" className="btn btn-primary" onClick={() => onAddJourney(j.placeIds, j.title)}>
                    <BookmarkPlus size={16} /> Add route to my trip
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => onViewOnMap(j.placeIds[0])}>
                    <Map size={15} /> See on map
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
