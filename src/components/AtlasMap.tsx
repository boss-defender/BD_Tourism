import { useMemo, useState } from 'react'
import { ArrowUpRight, Bookmark, Maximize2, Minimize2 } from 'lucide-react'
import mapData from '../data/mapData.json'
import { DESTINATIONS } from '../data/destinations'
import { PhotoCredit } from './PhotoCredit'

interface MapData {
  viewBox: string
  lonMin: number
  latMin: number
  cosLat: number
  scale: number
  offX: number
  offY: number
  height: number
  divisions: { name: string; d: string; cx: number; cy: number }[]
  rivers: { name: string; width: number; d: string }[]
  labels: { text: string; x: number; y: number; kind: string }[]
}

const MAP = mapData as MapData

const DIV_LABEL_POS: Record<string, [number, number]> = {
  Rangpur: [89.22, 25.78],
  Rajshahi: [88.9, 24.42],
  Mymensingh: [90.35, 24.82],
  Sylhet: [91.82, 24.92],
  Dhaka: [90.02, 23.92],
  Khulna: [89.35, 22.55],
  Barishal: [90.4, 22.78],
  Chattogram: [91.78, 23.05],
}

function project(lng: number, lat: number): [number, number] {
  const x = MAP.offX + (lng - MAP.lonMin) * MAP.cosLat * MAP.scale
  const y = MAP.height - (MAP.offY + (lat - MAP.latMin) * MAP.scale)
  return [x, y]
}

interface Props {
  selectedId: string
  onSelect: (id: string) => void
  onOpenPlace: (id: string) => void
  savedIds: string[]
  onToggleSave: (id: string) => void
}

export function AtlasMap({ selectedId, onSelect, onOpenPlace, savedIds, onToggleSave }: Props) {
  const [division, setDivision] = useState<string | null>(null)
  const [zoomed, setZoomed] = useState(false)

  const divisions = useMemo(() => MAP.divisions.map((d) => d.name), [])
  const divisionCounts = useMemo(() => {
    const m: Record<string, number> = {}
    DESTINATIONS.forEach((d) => { m[d.division] = (m[d.division] || 0) + 1 })
    return m
  }, [])

  const selected = DESTINATIONS.find((d) => d.id === selectedId) ?? DESTINATIONS[0]
  const [px, py] = project(selected.lng, selected.lat)
  const visiblePlaces = useMemo(
    () => (division ? DESTINATIONS.filter((d) => d.division === division) : DESTINATIONS),
    [division],
  )

  const s = 1.5
  const zoomTransform = zoomed ? `translate(${410 - s * px}px, ${430 - s * py}px) scale(${s})` : undefined

  const handleDivision = (name: string) => {
    const next = division === name ? null : name
    setDivision(next)
    setZoomed(false)
    if (next) {
      const inDiv = DESTINATIONS.filter((d) => d.division === next)
      if (inDiv.length > 0 && selected.division !== next) onSelect(inDiv[0].id)
    }
  }

  const isSaved = savedIds.includes(selected.id)

  const graticules = useMemo(() => {
    const lines: string[] = []
    for (let lon = 88.5; lon < 92.5; lon += 1) {
      const [x1, y1] = project(lon, 20.7)
      const [x2, y2] = project(lon, 26.5)
      lines.push(`M${x1},${y1}L${x2},${y2}`)
    }
    for (let lat = 21; lat < 26.5; lat += 1) {
      const [x1, y1] = project(88.2, lat)
      const [x2, y2] = project(92.6, lat)
      lines.push(`M${x1},${y1}L${x2},${y2}`)
    }
    return lines.join(' ')
  }, [])

  return (
    <section id="atlas" className="section atlas-section" aria-labelledby="atlas-heading">
      <div className="shell">
        <div className="kicker-row mono">[2] The river atlas · নকশা</div>
        <div className="section-head-split">
          <h2 id="atlas-heading" className="display-xl">
            One delta, eight <span className="italic" style={{ color: 'var(--accent)' }}>divisions</span>
          </h2>
          <p className="lead">
            Click a division or a marker to explore by geography. Follow the Padma, Jamuna and Meghna downstream to the Bay of Bengal — then zoom in on any place that pulls you closer.
          </p>
        </div>

        <div className="atlas-layout">
          <div>
            <div className="map-frame">
              <div className="map-toolbar">
                <div className="mono" style={{ color: 'var(--ink-muted)' }}>
                  {division ? `${division} Division · ${visiblePlaces.length} featured` : 'All divisions · 12 featured places'}
                </div>
                <button type="button" className="btn btn-outline" style={{ minHeight: 40, padding: '7px 14px', fontSize: 12.5 }} onClick={() => setZoomed((z) => !z)}>
                  {zoomed ? <><Minimize2 size={14} /> Survey whole country</> : <><Maximize2 size={14} /> Zoom to {selected.name}</>}
                </button>
              </div>

              <div className="map-svg-wrap">
                <svg className="map-svg" viewBox={MAP.viewBox} role="group" aria-label="Interactive map of Bangladesh showing eight divisions and twelve featured tourist destinations">
                  <path d={graticules} stroke="#D3E1DA" strokeWidth="1" strokeDasharray="2 6" fill="none" aria-hidden="true" />

                  <g className="map-zoom-group" style={{ transform: zoomTransform }}>
                    {MAP.divisions.map((d) => {
                      const isSelected = division === d.name
                      return (
                        <path
                          key={d.name}
                          d={d.d}
                          className={`division-path ${isSelected ? 'selected' : ''}`}
                          fill={isSelected ? '#B8D3C0' : division ? '#DCE7DF' : '#D4E3D6'}
                          onClick={() => handleDivision(d.name)}
                          aria-label={`${d.name} Division`}
                        />
                      )
                    })}

                    {MAP.rivers.map((r) => (
                      <path key={r.name} d={r.d} stroke="#6B9BB0" strokeWidth={r.width} strokeLinecap="round" fill="none" opacity="0.72" pointerEvents="none" />
                    ))}

                    {MAP.labels.filter((l) => l.kind !== 'river').map((l) => (
                      <text
                        key={l.text}
                        x={l.x}
                        y={l.y}
                        textAnchor="middle"
                        style={{
                          fontFamily: l.kind === 'sea' ? 'var(--font-display)' : 'var(--font-mono)',
                          fontStyle: l.kind === 'sea' ? 'italic' : 'normal',
                          fontSize: l.kind === 'sea' ? 25 : 11,
                          letterSpacing: l.kind === 'sea' ? '0.28em' : '0.24em',
                          fill: l.kind === 'sea' ? '#3C6E7E' : '#7A8E84',
                          pointerEvents: 'none',
                        }}
                      >
                        {l.text}
                      </text>
                    ))}

                    {Object.entries(DIV_LABEL_POS).map(([name, [lng, lat]]) => {
                      const [lx, ly] = project(lng, lat)
                      return (
                        <text
                          key={name}
                          x={lx}
                          y={ly}
                          textAnchor="middle"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 9.5,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            fill: division === name ? '#A84317' : '#536B5E',
                            pointerEvents: 'none',
                          }}
                        >
                          {name.toUpperCase()}
                        </text>
                      )
                    })}

                    {MAP.labels.filter((l) => l.kind === 'river').map((l) => (
                      <text key={l.text} x={l.x} y={l.y} textAnchor="middle" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 15, fill: '#3E7386', pointerEvents: 'none' }}>
                        {l.text}
                      </text>
                    ))}

                    {/* Saint Martin's coral islet dot for geographic reference */}
                    <circle cx={project(92.32, 20.63)[0]} cy={project(92.32, 20.63)[1]} r={4} fill="#B9D3C4" stroke="#FAF6EC" strokeWidth={1} />

                    {DESTINATIONS.map((d) => {
                      const [x, y] = project(d.lng, d.lat)
                      const active = d.id === selected.id
                      const dimmed = (division !== null && d.division !== division) || false
                      const LABELS: Record<string, { short: string; dx: number; dy: number; end: boolean }> = {
                        sundarbans: { short: 'Sundarbans', dx: -13, dy: -4, end: true },
                        kuakata: { short: 'Kuakata', dx: 13, dy: 12, end: false },
                        bagerhat: { short: 'Bagerhat', dx: -13, dy: 4, end: true },
                        tanguar: { short: 'Tanguar Haor', dx: -12, dy: -10, end: true },
                        ratargul: { short: 'Ratargul', dx: 13, dy: 6, end: false },
                        sajek: { short: 'Sajek Valley', dx: -13, dy: 4, end: true },
                        bandarban: { short: 'Bandarban', dx: -13, dy: 4, end: true },
                        coxsbazar: { short: 'Cox’s Bazar', dx: -13, dy: 4, end: true },
                        saintmartin: { short: "St Martin's", dx: -13, dy: 4, end: true },
                        dhaka: { short: 'Dhaka', dx: 13, dy: 4, end: false },
                        paharpur: { short: 'Paharpur', dx: 13, dy: 4, end: false },
                        sreemangal: { short: 'Sreemangal', dx: 13, dy: 4, end: false },
                      }
                      const lbl = LABELS[d.id] ?? { short: d.name, dx: 13, dy: 4, end: false }
                      return (
                        <g
                          key={d.id}
                          className={`map-pin ${active ? 'active' : ''} ${dimmed ? 'dimmed' : ''}`}
                          role="button"
                          tabIndex={0}
                          aria-label={`${d.name} on map (${d.division})`}
                          aria-pressed={active}
                          onClick={(e) => { e.stopPropagation(); onSelect(d.id) }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              onSelect(d.id)
                            }
                          }}
                        >
                          <circle className="pin-halo" cx={x} cy={y} r={active ? 26 : 15} />
                          <circle cx={x} cy={y} r={18} fill="transparent" />
                          <circle className="pin-core" cx={x} cy={y} r={active ? 9 : 7} />
                          {(active || !dimmed) && (
                            <text x={x} y={y} dx={lbl.dx} dy={lbl.dy} textAnchor={lbl.end ? 'end' : 'start'}>
                              {lbl.short}
                            </text>
                          )}
                        </g>
                      )
                    })}

                    {/* Compass rose */}
                    <g transform="translate(746, 112)" aria-hidden="true" style={{ pointerEvents: 'none' }}>
                      <circle r={24} fill="#FAF6EC" stroke="#B7CABF" strokeWidth="1" />
                      <path d="M0,-17 L6,8 L0,4 L-6,8 Z" fill="#A84317" />
                      <text y="-28" textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#314B3E' }}>N</text>
                    </g>
                  </g>
                </svg>
              </div>

              <div className="map-legend" aria-label="Map legend">
                <span className="legend-item"><span className="legend-swatch" style={{ background: 'var(--accent)' }} /> Featured destination</span>
                <span className="legend-item"><span className="legend-swatch" style={{ background: '#6B9BB0' }} /> Major river system</span>
                <span className="legend-item">Click a division shape to filter</span>
              </div>
            </div>

            <div className="division-chips" role="group" aria-label="Filter map by division">
              <button type="button" className={`div-chip ${division === null ? 'active' : ''}`} onClick={() => { setDivision(null); setZoomed(false) }} aria-pressed={division === null}>
                All divisions (12)
              </button>
              {divisions.map((name) => {
                const count = divisionCounts[name] || 0
                return (
                  <button
                    key={name}
                    type="button"
                    className={`div-chip ${division === name ? 'active' : ''}`}
                    onClick={() => handleDivision(name)}
                    aria-pressed={division === name}
                    style={count === 0 && division !== name ? { opacity: 0.65 } : undefined}
                    title={count === 0 ? `${name} Division — no featured pins; still a beautiful region to explore` : `${count} featured places`}
                  >
                    {name}{count > 0 ? ` (${count})` : ''}
                  </button>
                )
              })}
            </div>

            <div style={{ marginTop: 18 }}>
              <p className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>Places in view — select to preview on the map</p>
              <div className="division-chips" style={{ marginTop: 0 }}>
                {visiblePlaces.map((d) => (
                  <button key={d.id} type="button" className={`div-chip ${d.id === selected.id ? 'active' : ''}`} onClick={() => onSelect(d.id)} aria-pressed={d.id === selected.id}>
                    {d.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="atlas-card" aria-live="polite" aria-label={`Selected place: ${selected.name}`}>
            <div key={selected.id} className="atlas-fade">
              <div className="atlas-card-media" data-cursor="Open story">
                <button type="button" onClick={() => onOpenPlace(selected.id)} style={{ position: 'absolute', inset: 0, width: '100%', border: 0, padding: 0, background: 'none', cursor: 'pointer' }} aria-label={`Open ${selected.name}`}>
                  <img src={selected.image} alt={`${selected.name} — ${selected.tagline}`} loading="lazy" />
                </button>
                <span className="pill-tag pill-glass" style={{ position: 'absolute', top: 14, left: 14, zIndex: 2, pointerEvents: 'none' }}>{selected.badge ?? selected.categoryLabel}</span>
                <PhotoCredit src={selected.image} />
              </div>
              <div className="atlas-card-body">
                <div className="mono" style={{ color: 'var(--accent)' }}>{selected.division} Division · {selected.district}</div>
                <h3 className="atlas-card-title">{selected.name}</h3>
                <div className="bn" style={{ color: 'var(--ink-muted)', fontSize: 15, marginTop: 4 }} lang="bn">{selected.bn}</div>
                <p style={{ fontSize: 15, lineHeight: 1.62, color: 'var(--ink-muted)', marginTop: 14 }}>{selected.summary}</p>
                <div className="atlas-facts-inline">
                  <div>
                    <div className="atlas-mini-label">Best time</div>
                    <div className="atlas-mini-val">{selected.bestSeason}</div>
                  </div>
                  <div>
                    <div className="atlas-mini-label">Suggested stay</div>
                    <div className="atlas-mini-val">{selected.stay}</div>
                  </div>
                </div>
                <div style={{ marginTop: 16, fontSize: 13, color: 'var(--ink-muted)' }}>{selected.signatureFact}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
                  <button type="button" className="btn btn-forest" onClick={() => onOpenPlace(selected.id)}>
                    Read full story <ArrowUpRight size={15} />
                  </button>
                  <button
                    type="button"
                    className={`btn ${isSaved ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => onToggleSave(selected.id)}
                    aria-pressed={isSaved}
                  >
                    <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? 'Saved' : 'Save place'}
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
