import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'

const FAQS = [
  {
    q: 'When is the single best time to visit Bangladesh?',
    a: 'For a first trip combining nature, heritage and comfortable weather, November to February is the sweet spot: clear skies, mild days, misty mornings and calm coastal conditions. Choose July to September instead if you specifically dream of flooded haors, boat-only villages, monsoon hilsa and thunderous waterfalls — and pack flexible days.',
  },
  {
    q: 'How many days should I allow?',
    a: 'Five to seven days is enough for one strong region — for example Sundarbans plus Bagerhat and Kuakata, or Sreemangal plus Tanguar Haor. Ten to fourteen days lets you combine the hills or Sundarbans with coastal Bangladesh and Old Dhaka without rushing through twelve-hour travel days.',
  },
  {
    q: 'Are there special permits for Sajek, Bandarban or the Sundarbans?',
    a: 'Yes — always verify current rules before departure. Sundarbans forest entry requires Forest Department permits arranged through licensed boat operators. Interior Hill Tracts routes around Sajek and Bandarban can have special restrictions and documentation requirements, particularly for foreign passport holders. Saint Martin’s Island sailings and visitor quotas are set seasonally by authorities and may pause outside peak winter months. Check official district administration notices and your home country’s latest travel advisory.',
  },
  {
    q: 'Can I travel independently, or do I need a tour?',
    a: 'Independent travel works well between Dhaka, Sreemangal, Sylhet, Chattogram and Cox’s Bazar using trains, buses, domestic flights and ride-hailing apps. For the Sundarbans, interior Hill Tracts treks, and remote haor villages, a licensed local operator or registered local guide makes travel safer, smoother and far more rewarding — and channels money into local communities.',
  },
  {
    q: 'What should I pack for delta and hill travel?',
    a: 'Light breathable cottons, a modest outfit that covers shoulders and knees for mosques and rural villages, quick-dry footwear with grip, sunscreen and strong mosquito repellent. For monsoon or haor trips add a dry bag, compact rain shell and waterproof pouch for your phone. For winter hill viewpoints, bring a warm fleece or light jacket — Sajek and Bandarban mornings can feel genuinely chilly.',
  },
]

export function FieldNotes() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <section id="notes" className="section notes-section" aria-labelledby="notes-heading" style={{ background: 'var(--bg-subtle)' }}>
      <div className="shell">
        <div className="kicker-row mono">[6] Field notes · যাত্রার আগে</div>
        <div className="section-head-split">
          <h2 id="notes-heading" className="display-xl">
            Good journeys start with <span className="italic" style={{ color: 'var(--accent)' }}>good homework</span>
          </h2>
          <p className="lead">
            Practical, honest guidance on money, transport and etiquette. Schedules, permits and advisories change — always confirm official rules close to your travel dates.
          </p>
        </div>

        <div className="notes-grid">
          <div className="notes-cards">
            <div className="note-block">
              <h3 className="note-title">Visas &amp; entry</h3>
              <p className="note-text">Visa-on-arrival and e-visa eligibility vary by nationality and port of entry. Confirm requirements directly with your nearest Bangladesh diplomatic mission or the official visa portal well ahead of flying.</p>
              <a className="note-link" href="https://www.visa.gov.bd/" target="_blank" rel="noopener noreferrer">
                Official visa portal <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="note-block">
              <h3 className="note-title">Money &amp; payments</h3>
              <p className="note-text">The currency is the Bangladeshi Taka (BDT). Mobile wallets such as bKash and Nagad are ubiquitous in towns, alongside cards at mid-range and upscale hotels — but carry clean cash for boats, village shops and remote hill stays.</p>
            </div>

            <div className="note-block">
              <h3 className="note-title">Trains, launches &amp; roads</h3>
              <p className="note-text">Padma Bridge has transformed access to the southwest. Bangladesh Railway trains, domestic flights to Cox’s Bazar/Sylhet/Chattogram and classic overnight river launches each have their charm — book trains ahead for weekends.</p>
              <a className="note-link" href="https://eticket.railway.gov.bd/" target="_blank" rel="noopener noreferrer">
                Bangladesh Railway e-ticket <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="note-block">
              <h3 className="note-title">Travel gently</h3>
              <p className="note-text">Ask permission before photographing people, dress modestly at religious sites, avoid single-use plastic in haors and mangroves, and never take coral or shells from Saint Martin’s. Check current advisories for remote border regions.</p>
              <a className="note-link" href="https://whc.unesco.org/en/statesparties/bd/" target="_blank" rel="noopener noreferrer">
                UNESCO sites in Bangladesh <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx
                return (
                  <div key={item.q} className="faq-item">
                    <h3>
                      <button type="button" className="faq-q" onClick={() => setOpenFaq(open ? null : idx)} aria-expanded={open} aria-controls={`faq-a-${idx}`}>
                        <span>{item.q}</span>
                        {open ? <Minus size={20} style={{ color: 'var(--accent)', flexShrink: 0 }} /> : <Plus size={20} style={{ color: 'var(--accent)', flexShrink: 0 }} />}
                      </button>
                    </h3>
                    <div id={`faq-a-${idx}`} className="faq-a" hidden={!open}>
                      {item.a}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
