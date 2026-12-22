import { useState } from 'react'
import { CULTURE_FEATURE, CULTURE_STORIES } from '../data/destinations'
import { PhotoCredit } from './PhotoCredit'

export function CultureJournal() {
  const [featureOpen, setFeatureOpen] = useState(false)
  const [openStories, setOpenStories] = useState<Record<string, boolean>>({})

  const toggleStory = (id: string) => setOpenStories((p) => ({ ...p, [id]: !p[id] }))

  return (
    <section id="culture" className="section culture-section on-dark" aria-labelledby="culture-heading">
      <div className="shell">
        <div className="kicker-row mono">[4] Living culture &amp; table · সংস্কৃতি</div>
        <div className="section-head-split">
          <h2 id="culture-heading" className="display-xl" style={{ color: 'var(--on-dark)' }}>
            Not just places — <span className="italic" style={{ color: 'var(--accent-on-dark)' }}>a way of living</span>
          </h2>
          <p className="lead">
            Bengal’s culture is woven, carved, sung and shared at the table. It lives in loom sheds, ferry decks, monsoon kitchens and the joyful disorder of New Year streets.
          </p>
        </div>

        <div className="culture-grid">
          <article>
            <div className="culture-feature-img" data-cursor="Look closer">
              <img src={CULTURE_FEATURE.image} alt="Aerial view of red chillies drying in geometric patterns" loading="lazy" />
              <PhotoCredit src={CULTURE_FEATURE.image} />
            </div>
            <div className="culture-feature-body">
              <div className="mono" style={{ color: 'var(--accent-on-dark)' }}>{CULTURE_FEATURE.kicker}</div>
              <div className="bn" style={{ fontSize: '1.3rem', color: 'rgba(250,246,236,0.8)', marginTop: 8 }} lang="bn">{CULTURE_FEATURE.bn}</div>
              <h3 className="culture-story-title" style={{ marginTop: 4 }}>{CULTURE_FEATURE.title}</h3>
              <p className="culture-body-text">{CULTURE_FEATURE.summary}</p>
              <button type="button" className="fold-btn" onClick={() => setFeatureOpen((o) => !o)} aria-expanded={featureOpen} aria-controls="culture-feature-more">
                {featureOpen ? 'Close story −' : 'Read the story +'}
              </button>
              {featureOpen && (
                <div id="culture-feature-more" className="fold-panel">
                  {CULTURE_FEATURE.more.map((p, i) => (
                    <p key={i} style={{ marginBottom: 12 }}>{p}</p>
                  ))}
                </div>
              )}
            </div>
          </article>

          <div className="culture-list">
            {CULTURE_STORIES.map((s) => {
              const open = !!openStories[s.id]
              return (
                <article key={s.id} className="culture-item">
                  <div className="culture-item-head">
                    <div className="culture-item-thumb">
                      <img src={s.image} alt={s.title} loading="lazy" />
                    </div>
                    <div>
                      <div className="mono" style={{ color: 'var(--accent-on-dark)', fontSize: 10 }}>{s.kicker}</div>
                      <h3 className="culture-item-title" style={{ marginTop: 6 }}>{s.title}</h3>
                    </div>
                  </div>
                  <p className="culture-body-text" style={{ marginTop: 14 }}>{s.summary}</p>
                  <button type="button" className="fold-btn" onClick={() => toggleStory(s.id)} aria-expanded={open} aria-controls={`story-more-${s.id}`}>
                    {open ? 'Read less −' : 'Continue reading +'}
                  </button>
                  {open && (
                    <div id={`story-more-${s.id}`} className="fold-panel">
                      <p>{s.more}</p>
                      {s.extraImage && (
                        <div style={{ position: 'relative', marginTop: 16, borderRadius: 14, overflow: 'hidden', aspectRatio: '16 / 10' }}>
                          <img src={s.extraImage} alt={`${s.title} — detail`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <PhotoCredit src={s.extraImage} />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>

        <div className="unesco-strip" aria-label="UNESCO intangible cultural heritage of Bangladesh">
          <span className="mono" style={{ color: 'var(--on-dark)' }}>UNESCO intangible heritage:</span>
          <span className="pill-tag" style={{ border: '1px solid var(--line-on-dark)', color: 'var(--on-dark)' }}>Baul songs · 2008</span>
          <span className="pill-tag" style={{ border: '1px solid var(--line-on-dark)', color: 'var(--on-dark)' }}>Jamdani weaving · 2013</span>
          <span className="pill-tag" style={{ border: '1px solid var(--line-on-dark)', color: 'var(--on-dark)' }}>Mangal Shobhajatra · 2016</span>
          <span className="pill-tag" style={{ border: '1px solid var(--line-on-dark)', color: 'var(--on-dark)' }}>Shital Pati · 2017</span>
          <span className="pill-tag" style={{ border: '1px solid var(--line-on-dark)', color: 'var(--on-dark)' }}>Dhaka rickshaw art · 2023</span>
        </div>
      </div>
    </section>
  )
}
