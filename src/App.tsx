import { useCallback, useEffect, useRef, useState } from 'react'
import { Bookmark } from 'lucide-react'
import { DESTINATIONS } from './data/destinations'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { DestinationsExplorer } from './components/DestinationsExplorer'
import { ScrollyElements } from './components/ScrollyElements'
import { AtlasMap } from './components/AtlasMap'
import { Journeys } from './components/Journeys'
import { CultureJournal } from './components/CultureJournal'
import { SeasonPlanner } from './components/SeasonPlanner'
import { FieldNotes } from './components/FieldNotes'
import { Footer } from './components/Footer'
import { DestinationDrawer } from './components/DestinationDrawer'
import { SavedTripDrawer } from './components/SavedTripDrawer'
import { CreditsModal } from './components/CreditsModal'
import { Lightbox, type LightboxState } from './components/Lightbox'
import { CursorLabel } from './components/CursorLabel'

const STORAGE_KEY = 'bd-atlas-saved-v1'
const VALID_IDS = new Set(DESTINATIONS.map((d) => d.id))

function readInitialSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x): x is string => typeof x === 'string' && VALID_IDS.has(x))
  } catch {
    return []
  }
}

function readInitialHashPlace(): string | null {
  const h = window.location.hash
  if (h.startsWith('#place=')) {
    const id = decodeURIComponent(h.slice(7))
    if (VALID_IDS.has(id)) return id
  }
  return null
}

interface ToastItem {
  id: number
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function App() {
  const [activePlaceId, setActivePlaceId] = useState<string | null>(() => readInitialHashPlace())
  const [savedOpen, setSavedOpen] = useState(false)
  const [creditsOpen, setCreditsOpen] = useState(false)
  const [mapSelectedId, setMapSelectedId] = useState<string>('sundarbans')
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const [savedIds, setSavedIds] = useState<string[]>(readInitialSaved)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const toastCounter = useRef(0)
  const toastTimers = useRef<Map<number, number>>(new Map())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // storage may be unavailable in private mode — app continues in memory
    }
  }, [savedIds])

  const dismissToast = useCallback((id: number) => {
    const t = toastTimers.current.get(id)
    if (t) window.clearTimeout(t)
    toastTimers.current.delete(id)
    setToasts((prev) => prev.filter((x) => x.id !== id))
  }, [])

  const pushToast = useCallback((message: string, actionLabel?: string, onAction?: () => void) => {
    const id = ++toastCounter.current
    setToasts((prev) => [...prev.slice(-1), { id, message, actionLabel, onAction }])
    const timer = window.setTimeout(() => dismissToast(id), 4800)
    toastTimers.current.set(id, timer)
  }, [dismissToast])

  useEffect(() => {
    const timers = toastTimers.current
    return () => { timers.forEach((t) => window.clearTimeout(t)) }
  }, [])

  useEffect(() => {
    if (activePlaceId) {
      const p = DESTINATIONS.find((d) => d.id === activePlaceId)
      document.title = p ? `${p.name} — Atlas of Bangladesh` : 'Atlas of Bangladesh'
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#place=${activePlaceId}`)
    } else {
      document.title = 'Bangladesh — Where Rivers Write the Map | Travel Atlas'
      if (window.location.hash.startsWith('#place=')) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
      }
    }
  }, [activePlaceId])

  const openPlace = useCallback((id: string) => {
    if (!VALID_IDS.has(id)) return
    setActivePlaceId(id)
  }, [])

  const closePlace = useCallback(() => setActivePlaceId(null), [])

  const toggleSave = useCallback((id: string) => {
    const place = DESTINATIONS.find((d) => d.id === id)
    if (!place) return
    const currentlySaved = savedIds.includes(id)
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    if (currentlySaved) {
      pushToast(`${place.name} removed from your journey`, 'Undo', () => {
        setSavedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
      })
    } else {
      pushToast(`${place.name} saved to your journey`, 'View trip', () => setSavedOpen(true))
    }
  }, [savedIds, pushToast])

  const addJourney = useCallback((ids: string[], title: string) => {
    const newOnes = ids.filter((id) => !savedIds.includes(id))
    if (newOnes.length === 0) {
      pushToast(`${title} is already in your journey`, 'View trip', () => setSavedOpen(true))
      return
    }
    setSavedIds((prev) => [...prev, ...ids.filter((id) => !prev.includes(id))])
    pushToast(`Added ${newOnes.length} new place${newOnes.length > 1 ? 's' : ''} from “${title}”`, 'View trip', () => setSavedOpen(true))
  }, [savedIds, pushToast])

  const moveSaved = useCallback((id: string, dir: -1 | 1) => {
    setSavedIds((prev) => {
      const idx = prev.indexOf(id)
      const target = idx + dir
      if (idx === -1 || target < 0 || target >= prev.length) return prev
      const next = [...prev]
      next[idx] = prev[target]
      next[target] = id
      return next
    })
  }, [])

  const clearSaved = useCallback(() => {
    if (savedIds.length === 0) return
    const backup = [...savedIds]
    setSavedIds([])
    pushToast('Cleared your saved journey', 'Undo', () => setSavedIds(backup))
  }, [savedIds, pushToast])

  const buildTripBrief = useCallback(() => {
    const places = savedIds.map((id) => DESTINATIONS.find((d) => d.id === id)!).filter(Boolean)
    const lines = [
      'BANGLADESH — PERSONAL TRAVEL BRIEF',
      `Generated on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`,
      'Source: Atlas of Bangladesh (self-contained travel guide)',
      '',
      `${places.length} saved destination${places.length === 1 ? '' : 's'} in your chosen order:`,
      '',
      ...places.flatMap((p, i) => [
        `${i + 1}. ${p.name.toUpperCase()} (${p.bn})`,
        `   Where: ${p.district}, ${p.division} Division — ${p.lat.toFixed(3)}°N, ${p.lng.toFixed(3)}°E`,
        `   Tagline: ${p.tagline}`,
        `   Best season: ${p.bestSeason} · Suggested stay: ${p.stay}`,
        `   Getting there: ${p.gettingThere}`,
        `   Nearest hub: ${p.nearestHub}`,
        `   Note: ${p.signatureFact}`,
        `   Google Maps: https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`,
        `   Responsible travel: ${p.tip}`,
        '',
      ]),
      'TRAVEL REMINDERS',
      '• Verify visas, permits and seasonal sailing/transport schedules with official Bangladesh authorities before departure.',
      '• Sundarbans visits require licensed operators and Forest Department permits.',
      '• Hill Tracts travel and Saint Martin’s Island access can be subject to special permissions or seasonal restrictions.',
      '• Dress modestly at religious sites, ask before photographing people, and leave no plastic behind in wetlands and forests.',
      '',
    ]
    return lines.join('\n')
  }, [savedIds])

  const exportTrip = useCallback(() => {
    if (savedIds.length === 0) return
    const text = buildTripBrief()
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'bangladesh-trip-brief.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.setTimeout(() => URL.revokeObjectURL(url), 2000)
    pushToast('Trip brief downloaded as bangladesh-trip-brief.txt')
  }, [savedIds.length, buildTripBrief, pushToast])

  const viewOnMap = useCallback((id: string) => {
    setMapSelectedId(id)
    const el = document.getElementById('atlas')
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
    }
  }, [])

  const changeLightboxIndex = useCallback((idx: number) => {
    setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
  }, [])

  const closeLightbox = useCallback(() => setLightbox(null), [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header savedCount={savedIds.length} onOpenSaved={() => setSavedOpen(true)} />

      <main id="main-content">
        <Hero onOpenPlace={openPlace} />
        <Manifesto />
        <DestinationsExplorer savedIds={savedIds} onToggleSave={toggleSave} onOpenPlace={openPlace} />
        <ScrollyElements onOpenPlace={openPlace} />
        <AtlasMap selectedId={mapSelectedId} onSelect={setMapSelectedId} onOpenPlace={openPlace} savedIds={savedIds} onToggleSave={toggleSave} />
        <Journeys onOpenPlace={openPlace} onAddJourney={addJourney} onViewOnMap={viewOnMap} />
        <CultureJournal />
        <SeasonPlanner onOpenPlace={openPlace} />
        <FieldNotes />
      </main>

      <Footer savedCount={savedIds.length} onOpenSaved={() => setSavedOpen(true)} onOpenCredits={() => setCreditsOpen(true)} />

      <button
        type="button"
        className={`floating-trip-btn ${savedIds.length > 0 && !activePlaceId && !savedOpen ? 'visible' : ''}`}
        onClick={() => setSavedOpen(true)}
        aria-label={`Open saved journey with ${savedIds.length} places`}
      >
        <Bookmark size={15} fill="currentColor" /> Trip ({savedIds.length})
      </button>

      <DestinationDrawer
        placeId={activePlaceId}
        onClose={closePlace}
        onSwitchPlace={openPlace}
        savedIds={savedIds}
        onToggleSave={toggleSave}
        onOpenLightbox={setLightbox}
      />

      <SavedTripDrawer
        open={savedOpen}
        onClose={() => setSavedOpen(false)}
        savedIds={savedIds}
        onToggleSave={toggleSave}
        onMove={moveSaved}
        onClear={clearSaved}
        onOpenPlace={openPlace}
        onExport={exportTrip}
      />

      <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      <Lightbox state={lightbox} onClose={closeLightbox} onChangeIndex={changeLightboxIndex} />

      <div className="toast-wrap" aria-live="polite" aria-atomic="false">
        {toasts.map((t) => (
          <div key={t.id} className="toast" role="status">
            <span>{t.message}</span>
            {t.actionLabel && t.onAction && (
              <button
                type="button"
                onClick={() => {
                  t.onAction?.()
                  dismissToast(t.id)
                }}
              >
                {t.actionLabel}
              </button>
            )}
            <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" style={{ padding: '6px 9px', background: 'transparent' }}>
              ✕
            </button>
          </div>
        ))}
      </div>

      <CursorLabel />
    </>
  )
}

export default App
