import dynamic from 'next/dynamic';

import StarfieldBg from '@/components/layout/StarfieldBg';
import NoiseOverlay from '@/components/layout/NoiseOverlay';
import Navigation from '@/components/layout/Navigation';
import HeroSection from '@/components/ui/HeroSection';
import FilterPanel from '@/components/ui/FilterPanel';
import ParticleTooltip from '@/components/ui/ParticleTooltip';
import WalletCard from '@/components/ui/WalletCard';
import BottomHUD from '@/components/layout/BottomHUD';

// Dynamic import for the Three.js canvas — avoids SSR issues with WebGL
const BitcoinSphere = dynamic(
  () => import('@/components/sphere/BitcoinSphere'),
  { ssr: false },
);

export default function HomePage() {
  return (
    <>
      {/* z-0: Animated starfield (fixed, fills viewport) */}
      <StarfieldBg />

      {/* z-10: 3% grain noise overlay */}
      <NoiseOverlay />

      {/* z-50: Navigation shell */}
      <Navigation />

      {/* ── Sphere hero section ─────────────────────────────────────── */}
      {/*
        100vh section containing:
        - Three.js canvas (absolute fill)
        - Hero text overlay
        - Filter category buttons
        - Particle tooltip (near hovered particle)
        - Wallet side panel (slides in on click)
        - Bottom HUD stats bar
      */}
      <section
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Three.js canvas — transparent so starfield shows through */}
        <BitcoinSphere />

        {/* Hero text centered over the sphere */}
        <HeroSection />

        {/* Category filter buttons above the HUD */}
        <FilterPanel />

        {/* Tooltip appears near hovered particle */}
        <ParticleTooltip />

        {/* Side panel slides in on particle click */}
        <WalletCard />

        {/* HUD: supply bar, tx count, block height, halving countdown */}
        <BottomHUD />

        {/* Scroll indicator */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '1.25rem',
            right: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.375rem',
            zIndex: 25,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '1px',
              height: '36px',
              background:
                'linear-gradient(to bottom, rgba(247,201,72,0.5), rgba(247,201,72,0))',
              animation: 'hud-scroll-pulse 2s ease-in-out infinite',
            }}
          />
        </div>
      </section>

      <style>{`
        @keyframes hud-scroll-pulse {
          0%, 100% { opacity: 0.4; transform: scaleY(0.85); }
          50%       { opacity: 1;   transform: scaleY(1); }
        }
      `}</style>
    </>
  );
}
