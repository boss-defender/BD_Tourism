import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Compass, MapPin, Pause, Play } from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { PhotoCredit } from './PhotoCredit'
import { RiverGlyph } from './BrandMark'

const HERO_IDS = ['sundarbans', 'sajek', 'paharpur', 'tanguar']
const HERO_SLIDES = HERO_IDS.map((id) => DESTINATIONS.find((d) => d.id === id)!)

interface Props {
  onOpenPlace: (id: string) => void
}

export function Hero({ onOpenPlace }: Props) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => {
      setActive((a) => (a + 1) % HERO_SLIDES.length)
    }, 7500)
    return () => window.clearTimeout(timer)
  }, [active, paused, inView])

  const current = HERO_SLIDES[active]

  return (
    <section id="top" ref={sectionRef} className={`hero on-dark ${paused ? 'paused' : ''}`} aria-label="Featured landscapes of Bangladesh">
      <div className="hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((s, i) => (
          <div key={s.id} className={`hero-slide ${i === active ? 'active' : ''}`}>
            <img src={s.image} alt="" fetchPriority={i === 0 ? 'high' : 'auto'} loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>

      <div className="shell hero-body">
        <div className="hero-bn-watermark" aria-hidden="true">বাংলাদেশ</div>
        <div className="hero-grid">
          <div>
            <span className="pill-tag pill-glass">
              <Compass size={12} /> Bengal Delta · 23.68° N, 90.35° E
            </span>
            <h1 className="display-xxl">Bangladesh</h1>
            <p className="hero-subline">Where rivers write the map — and the map keeps moving.</p>
            <p className="hero-desc">
              An intimate atlas of mangrove waterways, cloud-filled valleys, emerald tea hills, terracotta temples and open Bay horizons. Explore twelve remarkable places and build your own slow journey.
            </p>
            <div className="hero-ctas">
              <a href="#places" className="btn btn-primary">
                Begin exploring <ArrowDown size={16} />
              </a>
              <a href="#atlas" className="btn btn-glass">
                <MapPin size={16} /> Open the river atlas
              </a>
            </div>
          </div>

          <div className="hero-now" aria-label="Featured place spotlight">
            <button
              type="button"
              className="hero-now-preview"
              onClick={() => onOpenPlace(current.id)}
              data-cursor="Open story"
              aria-label={`Open ${current.name}`}
            >
              <img src={current.image} alt={`${current.name} — ${current.tagline}`} />
              <span className="pill-tag pill-glass">Now showing</span>
            </button>
            <div className="hero-now-meta">
              <div className="mono" style={{ color: 'rgba(250,246,236,0.78)' }}>
                {String(active + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')} · {current.division}
              </div>
              <button
                type="button"
                onClick={() => onOpenPlace(current.id)}
                className="place-body-click"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', color: 'var(--on-dark)', marginTop: 2 }}
                aria-label={`Open details for ${current.name}`}
              >
                <span className="hero-now-title">{current.name}</span>
                <ArrowUpRight size={20} />
              </button>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, gap: 12 }}>
                <span className="bn" style={{ color: 'rgba(250,246,236,0.86)', fontSize: 13 }}>{current.bn}</span>
                <div className="hero-now-controls" style={{ marginTop: 0 }}>
                  <div className="hero-dots" role="group" aria-label="Hero slides">
                    {HERO_SLIDES.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`hero-dot ${i === active ? 'active' : ''}`}
                        onClick={() => setActive(i)}
                        aria-label={`Show ${s.name}`}
                        aria-current={i === active}
                      />
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="hero-mini-btn" style={{ width: 34, height: 34 }} onClick={() => setActive((active - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} aria-label="Previous featured place">
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      className="hero-mini-btn"
                      style={{ width: 34, height: 34 }}
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
                      aria-pressed={paused}
                    >
                      {paused ? <Play size={13} /> : <Pause size={13} />}
                    </button>
                    <button type="button" className="hero-mini-btn" style={{ width: 34, height: 34 }} onClick={() => setActive((active + 1) % HERO_SLIDES.length)} aria-label="Next featured place">
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee-band" aria-label="Jump to a destination">
        <div className="marquee-track">
          <div className="marquee-set">
            {DESTINATIONS.map((d) => (
              <button key={d.id} type="button" className="marquee-item" onClick={() => onOpenPlace(d.id)}>
                <span>{d.name}</span>
                <RiverGlyph />
              </button>
            ))}
          </div>
          <div className="marquee-set" aria-hidden="true">
            {DESTINATIONS.map((d) => (
              <span key={`${d.id}-clone`} className="marquee-item" style={{ cursor: 'default' }}>
                <span>{d.name}</span>
                <RiverGlyph />
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-credit-float">
        <PhotoCredit src={current.image} />
      </div>
    </section>
  )
}
