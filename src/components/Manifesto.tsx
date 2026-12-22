import { ArrowUpRight } from 'lucide-react'
import { PhotoCredit } from './PhotoCredit'

export function Manifesto() {
  return (
    <section className="section manifesto-section" aria-labelledby="manifesto-heading">
      <div className="shell">
        <div className="kicker-row mono">The delta in perspective · বাংলাদেশ</div>
        <div className="manifesto-grid">
          <div className="manifesto-left">
            <div>
              <p className="mono" style={{ color: 'var(--ink-muted)', lineHeight: 1.8 }}>
                Latitude 20°34′ – 26°38′ N
                <br />
                Three great rivers converge
                <br />
                Bay of Bengal to the south
              </p>
            </div>
            <div className="manifesto-photo">
              <img src="images/culture-lawachara.webp" alt="Sunbeams filtering through morning mist in Lawachara rainforest" loading="lazy" />
              <PhotoCredit src="images/culture-lawachara.webp" />
            </div>
          </div>

          <div className="manifesto-copy">
            <h2 id="manifesto-heading" className="manifesto-lead">
              Few countries are shaped as intimately by water. <span className="italic">Rivers arrive</span> carrying Himalayan snowmelt, carve channels through ancient brick cities, flood forests into mirrors and leave behind the <span className="italic">most fertile earth</span> on Earth.
            </h2>
            <p className="lead" style={{ marginTop: 26, maxWidth: '66ch' }}>
              Beyond the familiar postcard lies a country of astonishing variety — swimming tigers in tidal mangroves, hoolock gibbons singing above tea gardens, coral-stone islands far out in the Bay, and mosques whose brick domes have outlasted five centuries of monsoons.
            </p>
            <p className="lead" style={{ marginTop: 16, maxWidth: '66ch' }}>
              This guide is built for unhurried discovery: real photography, honest seasonal advice, cultural context, and tools to sketch a journey that respects both nature and the communities who call these landscapes home.
            </p>

            <div className="stats-grid" aria-label="Key facts about Bangladesh">
              <div className="stat-cell">
                <div className="stat-num">3</div>
                <div className="stat-label">UNESCO World Heritage Sites — Paharpur, Bagerhat &amp; Sundarbans</div>
              </div>
              <div className="stat-cell">
                <div className="stat-num">700<span className="italic" style={{ fontSize: '0.6em' }}>+</span></div>
                <div className="stat-label">Rivers, distributaries &amp; tributaries criss-crossing the delta</div>
              </div>
              <div className="stat-cell">
                <div className="stat-num">2</div>
                <div className="stat-label">Ramsar wetlands of international importance — Sundarbans &amp; Tanguar</div>
              </div>
              <div className="stat-cell">
                <div className="stat-num">120<span className="italic" style={{ fontSize: '0.6em' }}>km</span></div>
                <div className="stat-label">Approximate sweep of Cox’s Bazar’s celebrated unbroken beach</div>
              </div>
            </div>

            <a href="#places" className="btn btn-forest" style={{ marginTop: 32 }}>
              Explore all twelve places <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
