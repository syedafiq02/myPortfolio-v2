/** Fixed, low-cost ambient lighting behind the whole page. */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="ambient-orb drift-a"
        style={{ width: '60vw', height: '60vw', maxWidth: 900, maxHeight: 900, top: '-25vw', left: '-15vw', background: 'var(--ambient-1)' }}
      />
      <div
        className="ambient-orb drift-b"
        style={{ width: '50vw', height: '50vw', maxWidth: 760, maxHeight: 760, top: '10vh', right: '-20vw', background: 'var(--ambient-2)' }}
      />
      <div
        className="ambient-orb"
        style={{ width: '45vw', height: '45vw', maxWidth: 700, maxHeight: 700, bottom: '-20vw', left: '25vw', background: 'var(--ambient-3)' }}
      />
      <div
        className="media-grid absolute inset-0"
        style={{ maskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, #000 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, #000 30%, transparent 75%)' }}
      />
    </div>
  )
}
