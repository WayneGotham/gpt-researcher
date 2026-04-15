'use client';

// Floating hero overlay — positioned over the sphere canvas.
// Phase 3 wires in the live BTC price pill.
export default function HeroSection() {
  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 22,
        textAlign: 'center',
        pointerEvents: 'none',
        // Keep text out of sphere center — push slightly upward
        marginTop: '-80px',
        width: '100%',
        padding: '0 1.5rem',
      }}
    >
      {/* Eyebrow */}
      <p
        style={{
          fontFamily: 'var(--font-data)',
          fontSize: '0.6875rem',
          fontWeight: 500,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(247, 201, 72, 0.55)',
          margin: '0 0 1rem',
          animation: 'hero-fade-up 1200ms cubic-bezier(0.16,1,0.3,1) 200ms both',
        }}
      >
        21,000,000 BTC &middot; Total Supply
      </p>

      {/* Main headline */}
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 6vw, 6rem)',
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: '#ffffff',
          margin: '0 auto 1rem',
          animation: 'hero-fade-up 1200ms cubic-bezier(0.16,1,0.3,1) 400ms both',
        }}
      >
        Bitcoin{' '}
        <em
          style={{
            fontStyle: 'italic',
            background: 'linear-gradient(135deg, #F7C948 0%, #C8961A 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Universe
        </em>
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: 'var(--font-data)',
          fontSize: '0.75rem',
          fontWeight: 400,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'rgba(255, 255, 255, 0.35)',
          margin: '0 auto',
          animation: 'hero-fade-up 1200ms cubic-bezier(0.16,1,0.3,1) 600ms both',
        }}
      >
        Every satoshi. Every wallet. All 21 million.
      </p>

      {/* Live price pill stub — wired in Phase 3 */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.375rem',
          marginTop: '1.25rem',
          padding: '0.3125rem 0.875rem',
          borderRadius: '100px',
          background: 'rgba(58, 191, 168, 0.08)',
          border: '1px solid rgba(58, 191, 168, 0.25)',
          fontFamily: 'var(--font-data)',
          fontSize: '0.6875rem',
          fontWeight: 500,
          letterSpacing: '0.06em',
          color: 'rgba(255,255,255,0.5)',
          animation: 'hero-fade-up 1200ms cubic-bezier(0.16,1,0.3,1) 800ms both',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#3ABFA8',
            animation: 'live-pulse 2s ease-in-out infinite',
          }}
        />
        BTC <span style={{ color: '#F7C948', marginLeft: '0.25rem' }}>$--,---</span>
      </div>

      <style>{`
        @keyframes hero-fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes live-pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
