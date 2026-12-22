export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={className} width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="41" cy="22" r="11" fill="#C95C2B" />
      <path d="M12 40c10-9 17 7 27-2 6-5 9-3 13-1" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M10 50c12-9 19 7 29-1 6-5 10-4 15-2" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" opacity="0.72" />
      <path d="M19 29c5-4 8-3 12-1" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}

export function RiverGlyph({ className = 'marquee-sep' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 12" fill="none" aria-hidden="true">
      <path d="M1 4c4-4 7 4 11 0s7 4 11 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 9c4-3 7 3 11 0s6 2 10 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}
