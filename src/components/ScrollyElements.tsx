import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const CHAPTERS = [
  {
    id: 'water',
    bn: 'জল',
    word: 'Water',
    sub: 'A wetland without a horizon',
    desc: 'In the monsoon, Sunamganj’s haors rise until earth and sky blur into one continuous sheet of reflected light. Boats become roads, rooftops become islands, and life simply floats.',
    image: 'images/hero-tanguar.webp',
    placeId: 'tanguar',
    placeName: 'Tanguar Haor',
  },
  {
    id: 'forest',
    bn: 'বন',
    word: 'Forest',
    sub: 'The mangrove that breathes with the tide',
    desc: 'Twice a day the sea enters the Sundarbans and twice a day it leaves. Roots filter salt, mud becomes ground, and the largest mangrove forest on Earth holds its own quiet law.',
    image: 'images/hero-sundarbans.webp',
    placeId: 'sundarbans',
    placeName: 'The Sundarbans',
  },
  {
    id: 'cloud',
    bn: 'মেঘ',
    word: 'Cloud',
    sub: 'An island above an ocean of mist',
    desc: 'High on the Rangamati ridges, mornings begin with a horizon that has vanished into white. Peaks emerge one by one as the sun lifts a sea of cloud into gold.',
    image: 'images/hero-sajek.webp',
    placeId: 'sajek',
    placeName: 'Sajek Valley',
  },
  {
    id: 'earth',
    bn: 'মাটি',
    word: 'Earth',
    sub: 'Clay that remembers empires',
    desc: 'Delta clay, fired in kilns over a thousand years ago, still holds the curve of an elephant’s back and the symmetry of a Pala mandala at Somapura Mahavihara.',
    image: 'images/hero-paharpur.webp',
    placeId: 'paharpur',
    placeName: 'Somapura Mahavihara',
  },
]

export function ScrollyElements({ onOpenPlace }: { onOpenPlace: (id: string) => void }) {
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        ticking = false
        const el = trackRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > window.innerHeight) return
        const scrollable = rect.height - window.innerHeight
        const p = scrollable > 0 ? Math.min(0.999, Math.max(0, -rect.top / scrollable)) : 0
        const idx = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length))
        setActive((prev) => (prev === idx ? prev : idx))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jumpTo = (i: number) => {
    const el = trackRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const scrollable = el.offsetHeight - window.innerHeight
    const target = top + (i * 0.25 + 0.03) * scrollable
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section className="scrolly-wrap on-dark" aria-label="Four elemental landscapes of Bangladesh">
      <div ref={trackRef} className="scrolly-desktop">
        <div className="scrolly-stage">
          <div className="scrolly-bg" aria-hidden="true">
            {CHAPTERS.map((c, i) => (
              <div
                key={c.id}
                className={`scrolly-bg-layer ${i === active ? 'active' : ''}`}
                style={{ transform: i === active ? 'scale(1.04)' : 'scale(1)' }}
              >
                <img src={c.image} alt="" loading="lazy" />
              </div>
            ))}
          </div>

          <div className="shell scrolly-content">
            <div className="mono" style={{ color: 'rgba(250,246,236,0.75)', marginBottom: 30 }}>
              Four elemental moods · Scroll to move through the delta
            </div>
            <div className="scrolly-chapters" aria-live="polite">
              {CHAPTERS.map((c, i) => (
                <div key={c.id} className={`scrolly-chapter ${i === active ? 'active' : ''}`} aria-hidden={i !== active}>
                  <div className="scrolly-bn" lang="bn">{c.bn}</div>
                  <h2 className="scrolly-title">{c.word}</h2>
                  <p className="scrolly-sub">{c.sub}</p>
                  <p className="scrolly-desc">{c.desc}</p>
                  <div className="scrolly-actions">
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() => onOpenPlace(c.placeId)}
                      tabIndex={i === active ? 0 : -1}
                    >
                      Explore {c.placeName} <ArrowUpRight size={16} />
                    </button>
                    <span className="mono" style={{ color: 'rgba(250,246,236,0.75)' }}>Chapter {i + 1} of {CHAPTERS.length}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="scrolly-nav" role="group" aria-label="Jump to elemental chapter">
            {CHAPTERS.map((c, i) => (
              <button key={c.id} type="button" className={`scrolly-nav-btn ${i === active ? 'active' : ''}`} onClick={() => jumpTo(i)} aria-current={i === active}>
                <span>{c.word}</span>
                <span className="bar" />
              </button>
            ))}
          </div>

          <div className="scrolly-progress-hint shell">
            <span>BANGLADESH · LAND OF RIVERS</span>
            <span>{String(active + 1).padStart(2, '0')} — 0{CHAPTERS.length}</span>
          </div>
        </div>
      </div>

      <div className="shell scrolly-mobile">
        <div className="mono" style={{ color: 'var(--on-dark-muted)' }}>Four elemental moods · বাংলাদেশ</div>
        {CHAPTERS.map((c) => (
          <article key={c.id} className="scrolly-mobile-card">
            <div className="img-wrap">
              <img src={c.image} alt={`${c.word} — ${c.placeName}`} loading="lazy" />
            </div>
            <div className="scrolly-bn" lang="bn">{c.bn}</div>
            <h2 className="display-lg" style={{ color: 'var(--on-dark)' }}>{c.word}</h2>
            <p className="scrolly-sub">{c.sub}</p>
            <p className="scrolly-desc">{c.desc}</p>
            <button type="button" className="btn btn-light" style={{ marginTop: 20 }} onClick={() => onOpenPlace(c.placeId)}>
              Explore {c.placeName} <ArrowUpRight size={16} />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
