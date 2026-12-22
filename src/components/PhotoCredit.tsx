import creditsJson from '../data/imageCredits.json'

export interface PhotoCreditInfo {
  title: string
  artist: string
  license: string
  licenseUrl: string
  sourceUrl: string
  isCommons: boolean
}

const credits = creditsJson as Record<string, PhotoCreditInfo>

export function getPhotoCredit(src: string): PhotoCreditInfo | undefined {
  return credits[src]
}

function shortArtist(artist: string): string {
  const clean = artist.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim()
  if (clean.length <= 22) return clean
  return clean.slice(0, 20).trimEnd() + '…'
}

export function PhotoCredit({ src, dark = true }: { src: string; dark?: boolean }) {
  const info = getPhotoCredit(src)
  if (!info) return null
  const label = info.isCommons ? `${shortArtist(info.artist)} · ${info.license.split(' ').slice(0, 2).join(' ')}` : info.artist
  return (
    <a
      href={info.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="photo-credit-chip"
      style={dark ? undefined : { background: 'rgba(250,246,236,0.9)', color: 'var(--ink)' }}
      title={`Photo: ${info.artist} — ${info.license} (opens source page)`}
      onClick={(e) => e.stopPropagation()}
      aria-label={`Photo credit: ${info.artist}, ${info.license}. Opens source page in a new tab.`}
    >
      {label}
    </a>
  )
}

export function allCredits(): [string, PhotoCreditInfo][] {
  return Object.entries(credits).sort((a, b) => a[1].title.localeCompare(b[1].title))
}
