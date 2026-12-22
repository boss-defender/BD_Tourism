import { ArrowUp, Bookmark, Camera } from 'lucide-react'
import { BrandMark } from './BrandMark'

interface Props {
  onOpenSaved: () => void
  onOpenCredits: () => void
  savedCount: number
}

export function Footer({ onOpenSaved, onOpenCredits, savedCount }: Props) {
  return (
    <footer className="site-footer on-dark">
      <div className="shell">
        <div className="footer-top">
          <div>
            <div className="footer-bn" lang="bn">ভালো থাকবেন, বাংলাদেশ</div>
            <h2 className="display-xl" style={{ color: 'var(--on-dark)', maxWidth: '12ch' }}>
              See you where the <span className="italic" style={{ color: 'var(--accent-on-dark)' }}>rivers meet.</span>
            </h2>
            <p className="lead" style={{ marginTop: 22, maxWidth: '50ch' }}>
              Save the places that speak to you, order them into your own route, and download a clean trip brief to take offline. Everything is stored only in this browser.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
              <button type="button" className="btn btn-primary" onClick={onOpenSaved}>
                <Bookmark size={16} /> Open my journey ({savedCount})
              </button>
              <button type="button" className="btn btn-glass" onClick={onOpenCredits}>
                <Camera size={16} /> Photography &amp; licenses
              </button>
            </div>
          </div>

          <div>
            <p className="mono" style={{ color: 'var(--on-dark-muted)', marginBottom: 18 }}>Explore the atlas</p>
            <div className="footer-links">
              <a className="footer-link" href="#places">Places index</a>
              <a className="footer-link" href="#atlas">River atlas</a>
              <a className="footer-link" href="#journeys">Curated routes</a>
              <a className="footer-link" href="#culture">Culture &amp; table</a>
              <a className="footer-link" href="#seasons">Season planner</a>
              <a className="footer-link" href="#notes">Practical notes</a>
            </div>
            <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 10, color: 'var(--on-dark-muted)', fontSize: 13 }}>
              <BrandMark className="brand-mark" />
              <span>Independent editorial travel guide · Self-hosted photography</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Atlas of Bangladesh — craft, culture &amp; open photography credits.</span>
          <a href="#top" className="btn-text" style={{ color: 'var(--on-dark)' }}>
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
