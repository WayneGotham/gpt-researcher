'use client';

import { useState, useEffect } from 'react';

// Calculate next halving date from the April 2024 halving
function getNextHalvingCountdown(): string {
  // Bitcoin halves every 210,000 blocks ≈ 4 years
  // Last halving: approximately April 20, 2024
  const lastHalving = new Date('2024-04-20T00:00:00Z');
  const msPerHalving = 4 * 365.25 * 24 * 60 * 60 * 1000;
  const nextHalving = new Date(lastHalving.getTime() + msPerHalving);
  const now = Date.now();
  const diff = nextHalving.getTime() - now;

  if (diff <= 0) return 'Halving occurred';

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${days}d ${hours}h ${mins}m`;
}

// Simulate a slowly incrementing transaction counter
let _baseTxns = 1200 + Math.floor(Math.random() * 200);

export default function BottomHUD() {
  const [txCount, setTxCount] = useState(_baseTxns);
  const [countdown, setCountdown] = useState(getNextHalvingCountdown());

  useEffect(() => {
    // Increment txns randomly every 8–15 seconds
    const txInterval = setInterval(() => {
      const increment = 1 + Math.floor(Math.random() * 5);
      _baseTxns += increment;
      setTxCount(_baseTxns);
    }, 8000 + Math.random() * 7000);

    // Update halving countdown every minute
    const halvingInterval = setInterval(() => {
      setCountdown(getNextHalvingCountdown());
    }, 60_000);

    return () => {
      clearInterval(txInterval);
      clearInterval(halvingInterval);
    };
  }, []);

  const minedPct = ((19870000 / 21000000) * 100).toFixed(1);
  const barFilled = Math.round((19870000 / 21000000) * 16);
  const bar = '█'.repeat(barFilled) + '░'.repeat(16 - barFilled);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 25,
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: '90vw',
        fontFamily: 'var(--font-data)',
        fontSize: '0.625rem',
        letterSpacing: '0.08em',
        color: 'rgba(255,255,255,0.3)',
        textTransform: 'uppercase',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {/* Supply bar */}
      <span>
        21,000,000 BTC &middot;{' '}
        <span style={{ color: 'rgba(247,201,72,0.6)', fontVariantNumeric: 'tabular-nums' }}>
          [{bar}]
        </span>{' '}
        <span style={{ color: '#F7C948' }}>{minedPct}%</span> mined
      </span>

      <span style={{ opacity: 0.25 }}>·</span>

      {/* Transaction counter */}
      <span>
        ↑{' '}
        <span
          style={{ color: '#F7C948', fontVariantNumeric: 'tabular-nums' }}
          key={txCount}
        >
          {txCount.toLocaleString()}
        </span>{' '}
        txns / 10 min
      </span>

      <span style={{ opacity: 0.25 }}>·</span>

      {/* Block height */}
      <span>
        Block{' '}
        <span style={{ color: '#F7C948' }}>#896,234</span>
      </span>

      <span style={{ opacity: 0.25 }}>·</span>

      {/* Halving countdown */}
      <span>
        Next halving{' '}
        <span style={{ color: '#F7C948' }}>{countdown}</span>
      </span>
    </div>
  );
}
