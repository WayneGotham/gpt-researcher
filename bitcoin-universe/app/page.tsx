import StarfieldBg from '@/components/layout/StarfieldBg';
import NoiseOverlay from '@/components/layout/NoiseOverlay';
import Navigation from '@/components/layout/Navigation';
import HeroSection from '@/components/ui/HeroSection';

// Server component — child components declare 'use client' as needed
export default function HomePage() {
  return (
    <>
      {/* z-0: Animated starfield (fixed, fills viewport) */}
      <StarfieldBg />

      {/* z-10: 3% grain noise overlay (fixed, non-interactive) */}
      <NoiseOverlay />

      {/* z-50: Navigation shell (fixed, top of screen) */}
      <Navigation />

      {/* z-20: Page content */}
      <main>
        <HeroSection />
      </main>
    </>
  );
}
