/**
 * Fixed, low-cost page backdrop: engineering grid + controlled cyan/blue light.
 * Everything is static except two slow, GPU-only orb drifts (disabled for
 * reduced motion via the global CSS rule).
 */
export function AmbientBackground() {
  const fadeMask = 'radial-gradient(ellipse 90% 70% at 50% 0%, #000 25%, transparent 80%)'
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="ambient-orb drift-a"
        style={{ width: '55vw', height: '55vw', maxWidth: 860, maxHeight: 860, top: '-28vw', left: '50%', marginLeft: '-27.5vw', background: 'var(--ambient-1)' }}
      />
      <div
        className="ambient-orb drift-b"
        style={{ width: '45vw', height: '45vw', maxWidth: 720, maxHeight: 720, top: '35vh', right: '-22vw', background: 'var(--ambient-2)' }}
      />
      <div
        className="ambient-orb"
        style={{ width: '40vw', height: '40vw', maxWidth: 640, maxHeight: 640, bottom: '-22vw', left: '-12vw', background: 'var(--ambient-3)' }}
      />
      {/* Full-page fine grid, fading out towards the bottom */}
      <div className="tech-grid absolute inset-0 opacity-70" style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }} />
      {/* Edge vignette keeps content readable over the grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,var(--bg)_100%)]" />
    </div>
  )
}
