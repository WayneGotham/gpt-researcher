// Server component — no browser APIs needed

export default function NoiseOverlay() {
  return (
    <>
      {/* Hidden SVG defining the fractal noise filter */}
      <svg
        aria-hidden="true"
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      >
        <defs>
          <filter id="noise-filter" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            {/* Desaturate to pure greyscale grain */}
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      {/* Full-screen overlay applying the filter at 3% opacity */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
          opacity: 0.03,
          filter: 'url(#noise-filter)',
          width: '100%',
          height: '100%',
        }}
      />
    </>
  );
}
