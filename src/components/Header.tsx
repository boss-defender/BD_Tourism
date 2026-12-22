import { useEffect, useRef, useState } from 'react'
import { Bookmark, Menu, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { useOverlayFocus } from '../hooks/useOverlayFocus'

const NAV = [
  { id: 'places', idx: '1', label: 'Places' },
  { id: 'atlas', idx: '2', label: 'Atlas' },
  { id: 'journeys', idx: '3', label: 'Journeys' },
  { id: 'culture', idx: '4', label: 'Culture' },
  { id: 'seasons', idx: '5', label: 'When to go' },
  { id: 'notes', idx: '6', label: 'Field notes' },
]

interface Props {
  savedCount: number
  onOpenSaved: () => void
}

export function Header({ savedCount, onOpenSaved }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useOverlayFocus({ open: menuOpen, onClose: () => setMenuOpen(false), containerRef: menuRef })

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      setScrolled(y > 44)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="shell header-inner">
          <a href="#top" className="brand" aria-label="Bangladesh travel atlas — back to top">
            <BrandMark />
            <span className="brand-text">
              <span className="brand-name">Atlas of Bangladesh</span>
              <span className="brand-sub">বাংলাদেশ · Land of rivers</span>
            </span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="header-link">
                <span className="idx">[{item.idx}]</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button type="button" className="saved-pill" onClick={onOpenSaved} aria-label={`Open saved journey, ${savedCount} places saved`}>
              <Bookmark size={15} strokeWidth={1.8} fill={savedCount > 0 ? 'currentColor' : 'none'} />
              <span className="saved-label-text">My journey</span>
              <span className="saved-count">{savedCount}</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <div ref={menuRef} className={`mobile-menu ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal={menuOpen || undefined} aria-label="Site navigation" aria-hidden={!menuOpen}>
        <div className="mobile-menu-top">
          <a href="#top" className="brand" onClick={() => setMenuOpen(false)} style={{ color: 'var(--on-dark)' }}>
            <BrandMark />
            <span className="brand-text">
              <span className="brand-name">Atlas of Bangladesh</span>
              <span className="brand-sub">বাংলাদেশ</span>
            </span>
          </a>
          <button
            type="button"
            className="hero-mini-btn"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            data-autofocus
            style={{ width: 46, height: 46 }}
          >
            <X size={20} />
          </button>
        </div>
        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="mobile-nav-link" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <span>{item.label}</span>
              <span className="idx">[0{item.idx}]</span>
            </a>
          ))}
        </nav>
        <div className="mono" style={{ color: 'var(--on-dark-muted)', paddingBottom: 12 }}>
          23.68° N · 90.35° E — Delta of rivers, tea hills &amp; open sea
        </div>
      </div>
    </>
  )
}
