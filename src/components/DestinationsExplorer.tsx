import { useMemo, useState } from 'react'
import { ArrowUpRight, Bookmark, LayoutGrid, List, MapPin, RotateCcw, Search } from 'lucide-react'
import { CATEGORIES, DESTINATIONS, type CategoryId, type Destination } from '../data/destinations'
import { PhotoCredit } from './PhotoCredit'

interface Props {
  savedIds: string[]
  onToggleSave: (id: string) => void
  onOpenPlace: (id: string) => void
}

type SortMode = 'editorial' | 'name' | 'stay'

export function DestinationsExplorer({ savedIds, onToggleSave, onOpenPlace }: Props) {
  const [category, setCategory] = useState<CategoryId>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortMode>('editorial')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: DESTINATIONS.length }
    for (const c of CATEGORIES) {
      if (c.id !== 'all') m[c.id] = DESTINATIONS.filter((d) => d.category === c.id).length
    }
    return m
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = DESTINATIONS.filter((d) => {
      const inCat = category === 'all' || d.category === category
      if (!inCat) return false
      if (!q) return true
      const hay = `${d.name} ${d.bn} ${d.tagline} ${d.summary} ${d.district} ${d.division} ${d.categoryLabel} ${d.badge ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'stay') list = [...list].sort((a, b) => a.daysMin - b.daysMin)
    return list
  }, [category, query, sort])

  const spanMap = useMemo(() => {
    const m: Record<string, Destination['span']> = {}
    DESTINATIONS.forEach((d) => { m[d.id] = d.span })
    return m
  }, [])

  const isCustomOrder = category === 'all' && sort === 'editorial' && query.trim() === ''

  return (
    <section id="places" className="section explorer-section" aria-labelledby="places-heading">
      <div className="shell">
        <div className="kicker-row mono">[1] The index of places · ১২টি গন্তব্য</div>
        <div className="section-head-split">
          <h2 id="places-heading" className="display-xl">
            Twelve ways to fall for <span className="italic" style={{ color: 'var(--accent)' }}>the delta</span>
          </h2>
          <p className="lead" style={{ justifySelf: 'start' }}>
            From salt-tide mangroves to coral islets and medieval brick cities. Filter by mood or search a region — open any story for field notes, seasonal timing and photography.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-pills" role="group" aria-label="Filter places by category">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-pill ${category === c.id ? 'active' : ''}`}
                onClick={() => setCategory(c.id)}
                aria-pressed={category === c.id}
              >
                {c.label} <span className="count">{counts[c.id]}</span>
              </button>
            ))}
          </div>

          <div className="filter-tools">
            <label className="search-box">
              <Search size={15} aria-hidden="true" />
              <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>Search destinations</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search place, mood, district…"
                aria-label="Search destinations by name, district or mood"
              />
            </label>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortMode)} aria-label="Sort destinations">
              <option value="editorial">Curated order</option>
              <option value="name">Name A–Z</option>
              <option value="stay">Shortest stay first</option>
            </select>
            <div className="view-toggle" role="group" aria-label="Layout view">
              <button type="button" className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')} aria-pressed={view === 'grid'}>
                <LayoutGrid size={14} /> <span className="view-label">Grid</span>
              </button>
              <button type="button" className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} aria-pressed={view === 'list'}>
                <List size={14} /> <span className="view-label">List</span>
              </button>
            </div>
          </div>
        </div>

        <div className="results-bar" aria-live="polite">
          <span>Showing <strong>{filtered.length}</strong> of {DESTINATIONS.length} destinations</span>
          {(category !== 'all' || query || sort !== 'editorial') && (
            <button
              type="button"
              className="btn-text"
              onClick={() => { setCategory('all'); setQuery(''); setSort('editorial') }}
            >
              <RotateCcw size={13} /> Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3 className="display-md">No place matches that search yet</h3>
            <p className="lead" style={{ margin: '12px auto 24px' }}>Try “tea”, “UNESCO”, “beach” or “Sylhet” — or clear your filters to see all twelve destinations.</p>
            <button type="button" className="btn btn-forest" onClick={() => { setCategory('all'); setQuery(''); setSort('editorial') }}>
              Show all destinations
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="places-grid">
            {filtered.map((d, idx) => {
              const isSaved = savedIds.includes(d.id)
              const globalIdx = DESTINATIONS.findIndex((x) => x.id === d.id)
              return (
                <article
                  key={d.id}
                  className="place-card"
                  data-span={isCustomOrder ? spanMap[d.id] : undefined}
                  data-offset={isCustomOrder && idx % 2 === 1 ? 'true' : undefined}
                >
                  <div className="place-media" data-cursor="Open story">
                    <button type="button" className="place-media-open" onClick={() => onOpenPlace(d.id)} aria-label={`Open story: ${d.name}`}>
                      <img src={d.image} alt={`${d.name} — ${d.tagline}`} loading="lazy" />
                    </button>
                    <span className="pill-tag pill-glass place-tag-top">{d.badge ?? d.categoryLabel}</span>
                    <button
                      type="button"
                      className={`save-fab ${isSaved ? 'saved' : ''}`}
                      onClick={() => onToggleSave(d.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${d.name} from saved journey` : `Save ${d.name} to my journey`}
                      title={isSaved ? 'Saved to your journey' : 'Save to my journey'}
                    >
                      <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                    <span className="place-index-on-img">{String(globalIdx + 1).padStart(2, '0')}</span>
                    <PhotoCredit src={d.image} />
                  </div>
                  <div className="place-body">
                    <div className="place-title-row">
                      <h3 style={{ margin: 0 }}>
                        <button type="button" className="place-title-link" onClick={() => onOpenPlace(d.id)}>{d.name}</button>
                      </h3>
                      <span className="place-bn" lang="bn">{d.bn}</span>
                    </div>
                    <div className="place-meta">
                      <span>{d.division}</span>
                      <span>Best {d.bestSeason.split('(')[0].split('·')[0].trim()}</span>
                      <span>{d.stay}</span>
                    </div>
                    <p className="place-summary">{d.summary}</p>
                    <button type="button" className="btn-text" onClick={() => onOpenPlace(d.id)}>
                      Explore the story <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="places-list">
            {filtered.map((d) => {
              const isSaved = savedIds.includes(d.id)
              const globalIdx = DESTINATIONS.findIndex((x) => x.id === d.id)
              return (
                <div key={d.id} className="place-row">
                  <span className="mono" style={{ color: 'var(--accent)' }}>{String(globalIdx + 1).padStart(2, '0')}</span>
                  <button type="button" className="place-row-thumb" onClick={() => onOpenPlace(d.id)} style={{ border: 0, padding: 0, cursor: 'pointer' }} aria-label={`Open ${d.name}`}>
                    <img src={d.image} alt={d.name} loading="lazy" />
                  </button>
                  <div>
                    <button type="button" className="place-title-link" onClick={() => onOpenPlace(d.id)}>{d.name}</button>
                    <div className="bn" style={{ fontSize: 14, color: 'var(--ink-muted)' }} lang="bn">{d.bn}</div>
                    <div className="mono" style={{ marginTop: 6, color: 'var(--ink-muted)' }}>{d.division} · {d.bestSeason}</div>
                  </div>
                  <p className="place-summary" style={{ margin: 0 }}>{d.summary}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-outline" onClick={() => onOpenPlace(d.id)}>
                      Open <ArrowUpRight size={15} />
                    </button>
                    <button type="button" className={`btn-icon ${isSaved ? '' : ''}`} style={isSaved ? { background: 'var(--accent)', color: '#FFF9F2', borderColor: 'var(--accent)' } : undefined} onClick={() => onToggleSave(d.id)} aria-pressed={isSaved} aria-label={isSaved ? `Remove ${d.name} from saved` : `Save ${d.name}`}>
                      <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink-muted)', fontSize: 13.5 }}>
          <MapPin size={15} /> Prefer spatial browsing? Use the <a href="#atlas" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>interactive river atlas</a> to explore by division and river basin.
        </div>
      </div>
    </section>
  )
}
