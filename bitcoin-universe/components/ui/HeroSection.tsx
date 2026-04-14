'use client';

export default function HeroSection() {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 20,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '96px 1.5rem 4rem',
        textAlign: 'center',
      }}
    >
      {/* Eyebrow label */}
      <p
        style={{
          fontFamily: 'var(--font-data)',
          fontSize: '0.6875rem',
          fontWeight: 500,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(247, 201, 72, 0.55)',
          margin: '0 0 1.75rem',
        }}
      >
        21,000,000 BTC &middot; Total Supply
      </p>

      {/* Main headline */}
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: '#ffffff',
          maxWidth: '14ch',
          margin: '0 auto 1.5rem',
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
          fontSize: '0.8125rem',
          fontWeight: 400,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'rgba(255, 255, 255, 0.4)',
          maxWidth: '48ch',
          margin: '0 auto 0.75rem',
        }}
      >
        Every satoshi. Every wallet. All 21 million.
      </p>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.9375rem, 1.5vw, 1.125rem)',
          fontWeight: 400,
          lineHeight: 1.7,
          color: 'rgba(255, 255, 255, 0.45)',
          maxWidth: '52ch',
          margin: '0 auto 3rem',
        }}
      >
        An immersive 3D portrait of the entire Bitcoin supply — 19.87M mined,
        3.7M lost forever, 1.13M yet to exist.
      </p>

      {/* Ghost CTA — functional in Phase 2 */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.875rem 2rem',
          borderRadius: '8px',
          border: '1px solid rgba(247, 201, 72, 0.3)',
          background: 'rgba(247, 201, 72, 0.04)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.9375rem',
          fontWeight: 500,
          color: '#F7C948',
          letterSpacing: '0.01em',
          cursor: 'default',
          transition: 'border-color 300ms, background 300ms',
        }}
        role="button"
        aria-label="Explore visualization — available in Phase 2"
      >
        Explore the Universe
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-data)',
            fontSize: '0.5625rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          Scroll
        </span>
        {/* Animated gold line */}
        <div
          style={{
            width: '1px',
            height: '40px',
            background:
              'linear-gradient(to bottom, rgba(247,201,72,0.5), rgba(247,201,72,0))',
            animation: 'pulse-scroll 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes pulse-scroll {
          0%, 100% { opacity: 0.4; transform: scaleY(0.8); }
          50%       { opacity: 1;   transform: scaleY(1); }
        }
      `}</style>
    </section>
  );
}
