import { useState } from 'react'
import { ArrowUpRight, CloudRain, Sun } from 'lucide-react'
import { DESTINATIONS, MONTHS } from '../data/destinations'
import { PhotoCredit } from './PhotoCredit'

export function SeasonPlanner({ onOpenPlace }: { onOpenPlace: (id: string) => void }) {
  const [monthIdx, setMonthIdx] = useState(() => new Date().getMonth())
  const m = MONTHS[monthIdx]

  const jumpToMonthWithRating = (targetRating: number) => {
    const idx = MONTHS.findIndex((x, i) => x.rating === targetRating && i >= monthIdx) ?? -1
    if (idx >= 0) setMonthIdx(idx)
    else {
      const first = MONTHS.findIndex((x) => x.rating === targetRating)
      if (first >= 0) setMonthIdx(first)
    }
  }

  return (
    <section id="seasons" className="section season-section" aria-labelledby="seasons-heading">
      <div className="shell">
        <div className="kicker-row mono">[5] When to go · মৌসুমি আবহাওয়া</div>
        <div className="section-head-split">
          <h2 id="seasons-heading" className="display-xl">
            Follow the water’s <span className="italic" style={{ color: 'var(--accent)' }}>calendar</span>
          </h2>
          <p className="lead">
            Bangladesh has two dramatically different moods — clear winter gold and overflowing monsoon green. Pick a month to see what shines, what the skies are doing, and which places to prioritise.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
          <button type="button" className="btn btn-outline" style={{ minHeight: 42, padding: '8px 16px', fontSize: 13 }} onClick={() => setMonthIdx(10)}>
            <Sun size={14} /> Best all-round month (Nov)
          </button>
          <button type="button" className="btn btn-outline" style={{ minHeight: 42, padding: '8px 16px', fontSize: 13 }} onClick={() => jumpToMonthWithRating(2)}>
            <CloudRain size={14} /> Monsoon magic (Jun–Aug)
          </button>
          <button type="button" className="btn btn-outline" style={{ minHeight: 42, padding: '8px 16px', fontSize: 13 }} onClick={() => setMonthIdx(3)}>
            Festival season (Apr · Boishakh)
          </button>
        </div>

        <div className="month-grid" role="group" aria-label="Select a month to view travel conditions">
          {MONTHS.map((item, i) => (
            <button
              key={item.short}
              type="button"
              className={`month-btn ${i === monthIdx ? 'active' : ''}`}
              onClick={() => setMonthIdx(i)}
              aria-pressed={i === monthIdx}
              aria-label={`${item.full} — ${item.season}`}
            >
              <span>{item.short}</span>
              <span className="month-meter" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => <i key={n} className={n <= item.rating ? 'on' : ''} />)}
              </span>
            </button>
          ))}
        </div>

        <div className="season-panel" key={m.short}>
          <div className="season-visual">
            <img src={m.image} alt={`${m.full} landscape recommendation`} loading="lazy" />
            <span className="pill-tag pill-glass" style={{ position: 'absolute', top: 16, left: 16 }}>{m.season}</span>
            <PhotoCredit src={m.image} />
          </div>
          <div className="season-body atlas-fade">
            <div className="mono" style={{ color: 'var(--accent)' }}>{m.full} · Suitability {m.rating}/4</div>
            <h3 className="display-md" style={{ marginTop: 10 }}>{m.headline}</h3>
            <p style={{ marginTop: 16, fontWeight: 500, fontSize: 15 }}>{m.weather}</p>
            <p className="lead" style={{ marginTop: 10, fontSize: 15.5 }}>{m.note}</p>

            <p className="mono" style={{ color: 'var(--ink-muted)', marginTop: 26 }}>Best places this month — tap to open</p>
            <div className="season-recs">
              {m.placeIds.map((id) => {
                const p = DESTINATIONS.find((d) => d.id === id)!
                return (
                  <button key={id} type="button" className="season-rec-btn" onClick={() => onOpenPlace(p.id)}>
                    <img src={p.image} alt="" loading="lazy" />
                    <span style={{ flex: 1 }}>
                      <span style={{ display: 'block', fontWeight: 500, fontSize: 14.5 }}>{p.name}</span>
                      <span className="bn" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }} lang="bn">{p.bn}</span>
                    </span>
                    <ArrowUpRight size={15} style={{ color: 'var(--accent)' }} />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
