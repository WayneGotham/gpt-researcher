'use client';

import { useSphereStore } from '@/hooks/useSphereInteraction';
import { truncateAddress, formatBtc, formatUsd } from '@/lib/format-btc';
import { CATEGORY_HEX, CATEGORY_LABELS } from '@/lib/particle-data';

// Module-level stable reference to particles (set by BitcoinSphere)
let _tooltipParticles: { category: string; btcAmount: number; address: string }[] = [];
export function setTooltipParticles(
  p: { category: string; btcAmount: number; address: string }[],
) {
  _tooltipParticles = p;
}

const BTC_PRICE = 85000; // fallback price; Phase 3 wires in live price

export default function ParticleTooltip() {
  const { hoveredIndex, hoveredScreenPos } = useSphereStore();

  if (hoveredIndex === null || !hoveredScreenPos || !_tooltipParticles[hoveredIndex]) {
    return null;
  }

  const p       = _tooltipParticles[hoveredIndex];
  const hex     = CATEGORY_HEX[p.category as keyof typeof CATEGORY_HEX] ?? '#fff';
  const label   = CATEGORY_LABELS[p.category as keyof typeof CATEGORY_LABELS] ?? p.category;

  // Offset tooltip slightly from particle so it doesn't cover it
  const left = hoveredScreenPos.x + 16;
  const top  = hoveredScreenPos.y - 16;

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        zIndex: 40,
        pointerEvents: 'none',
        // Glassmorphism card
        background: 'rgba(10, 8, 6, 0.88)',
        border: '1px solid rgba(247, 201, 72, 0.18)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRadius: '8px',
        padding: '0.625rem 0.875rem',
        minWidth: '180px',
        maxWidth: '220px',
      }}
    >
      {/* Address */}
      <p
        style={{
          fontFamily: 'var(--font-data)',
          fontSize: '0.6875rem',
          color: 'rgba(255,255,255,0.5)',
          margin: '0 0 0.375rem',
          letterSpacing: '0.04em',
        }}
      >
        {truncateAddress(p.address)}
      </p>

      {/* BTC Balance */}
      <p
        style={{
          fontFamily: 'var(--font-data)',
          fontSize: '1rem',
          fontWeight: 600,
          color: '#F7C948',
          margin: '0 0 0.1875rem',
          letterSpacing: '-0.01em',
        }}
      >
        {formatBtc(p.btcAmount)}
      </p>

      {/* USD Value */}
      <p
        style={{
          fontFamily: 'var(--font-data)',
          fontSize: '0.75rem',
          color: 'rgba(255,255,255,0.4)',
          margin: '0 0 0.5rem',
        }}
      >
        {formatUsd(p.btcAmount, BTC_PRICE)}
      </p>

      {/* Category badge */}
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.25rem',
          padding: '0.1875rem 0.5rem',
          borderRadius: '100px',
          background: hex + '22',
          border: `1px solid ${hex}55`,
          fontFamily: 'var(--font-data)',
          fontSize: '0.5625rem',
          fontWeight: 500,
          color: hex,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        <span
          style={{
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            background: hex,
          }}
        />
        {label}
      </span>
    </div>
  );
}
