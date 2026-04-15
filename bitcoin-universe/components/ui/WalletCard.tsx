'use client';

import { useEffect, useRef } from 'react';
import { useSphereStore } from '@/hooks/useSphereInteraction';
import {
  formatBtc,
  formatUsd,
  formatLastActive,
  truncateAddress,
} from '@/lib/format-btc';
import { CATEGORY_HEX, CATEGORY_LABELS } from '@/lib/particle-data';

// Module-level reference set by BitcoinSphere (same pattern as tooltip)
let _panelParticles: {
  category: string;
  btcAmount: number;
  address: string;
  lastActive: Date | null;
}[] = [];

export function setPanelParticles(
  p: { category: string; btcAmount: number; address: string; lastActive: Date | null }[],
) {
  _panelParticles = p;
}

const BTC_PRICE = 85000;

function CopyButton({ text }: { text: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      if (ref.current) {
        ref.current.textContent = 'Copied!';
        setTimeout(() => {
          if (ref.current) ref.current.textContent = 'Copy';
        }, 1500);
      }
    });
  };
  return (
    <button
      ref={ref}
      onClick={copy}
      style={{
        marginLeft: '0.5rem',
        padding: '0.1875rem 0.5rem',
        borderRadius: '4px',
        border: '1px solid rgba(247,201,72,0.25)',
        background: 'rgba(247,201,72,0.06)',
        color: '#F7C948',
        fontFamily: 'var(--font-data)',
        fontSize: '0.5625rem',
        letterSpacing: '0.06em',
        cursor: 'pointer',
        transition: 'background 150ms',
      }}
    >
      Copy
    </button>
  );
}

export default function WalletCard() {
  const { selectedIndex, setSelected } = useSphereStore();
  const panelRef = useRef<HTMLDivElement>(null);

  const isOpen = selectedIndex !== null && !!_panelParticles[selectedIndex!];

  // Slide-in animation via CSS transform
  useEffect(() => {
    if (!panelRef.current) return;
    panelRef.current.style.transform = isOpen
      ? 'translateX(0)'
      : 'translateX(100%)';
  }, [isOpen]);

  const p = isOpen ? _panelParticles[selectedIndex!] : null;
  const hex   = p ? (CATEGORY_HEX[p.category as keyof typeof CATEGORY_HEX] ?? '#fff') : '#fff';
  const label = p ? (CATEGORY_LABELS[p.category as keyof typeof CATEGORY_LABELS] ?? p.category) : '';

  return (
    <div
      ref={panelRef}
      style={{
        position: 'absolute',
        top: '64px', // below nav
        right: 0,
        bottom: 0,
        width: '320px',
        zIndex: 35,
        background: 'rgba(10, 8, 6, 0.92)',
        borderLeft: '1px solid rgba(247, 201, 72, 0.12)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        transform: 'translateX(100%)',
        transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      }}
      aria-hidden={!isOpen}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 1.25rem 0',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-data)',
            fontSize: '0.6875rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          Wallet Details
        </span>
        <button
          onClick={() => setSelected(null)}
          aria-label="Close wallet panel"
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.04)',
            color: 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      {p && (
        <div style={{ padding: '1.25rem', flex: 1 }}>
          {/* Category badge */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
                padding: '0.3125rem 0.75rem',
                borderRadius: '100px',
                background: hex + '22',
                border: `1px solid ${hex}55`,
                fontFamily: 'var(--font-data)',
                fontSize: '0.625rem',
                fontWeight: 500,
                color: hex,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: hex,
                }}
              />
              {label}
            </span>
          </div>

          {/* BTC Balance */}
          <div style={{ marginBottom: '0.25rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-data)',
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
                margin: '0 0 0.25rem',
              }}
            >
              Balance
            </p>
            <p
              style={{
                fontFamily: 'var(--font-data)',
                fontSize: '1.75rem',
                fontWeight: 600,
                color: '#F7C948',
                margin: 0,
                letterSpacing: '-0.02em',
              }}
            >
              {formatBtc(p.btcAmount)}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-data)',
                fontSize: '0.875rem',
                color: 'rgba(255,255,255,0.4)',
                margin: '0.125rem 0 0',
              }}
            >
              {formatUsd(p.btcAmount, BTC_PRICE)}
            </p>
          </div>

          <hr
            style={{
              border: 'none',
              borderTop: '1px solid rgba(247,201,72,0.08)',
              margin: '1.25rem 0',
            }}
          />

          {/* Address */}
          <div style={{ marginBottom: '1rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-data)',
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
                margin: '0 0 0.375rem',
              }}
            >
              Address
            </p>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <code
                style={{
                  fontFamily: 'var(--font-data)',
                  fontSize: '0.6875rem',
                  color: 'rgba(255,255,255,0.7)',
                  wordBreak: 'break-all',
                  lineHeight: 1.5,
                }}
              >
                {truncateAddress(p.address, 10, 8)}
              </code>
              <CopyButton text={p.address} />
            </div>
          </div>

          {/* Last Active */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-data)',
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
                margin: '0 0 0.25rem',
              }}
            >
              Last Active
            </p>
            <p
              style={{
                fontFamily: 'var(--font-data)',
                fontSize: '0.8125rem',
                color: 'rgba(255,255,255,0.6)',
                margin: 0,
              }}
            >
              {formatLastActive(p.lastActive)}
            </p>
          </div>

          {/* Explorer link */}
          <a
            href={`https://www.blockchain.com/explorer/addresses/btc/${p.address}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.375rem',
              padding: '0.75rem',
              borderRadius: '8px',
              border: '1px solid rgba(247,201,72,0.2)',
              background: 'rgba(247,201,72,0.04)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: '#F7C948',
              textDecoration: 'none',
              transition: 'background 200ms',
            }}
          >
            View on Explorer
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2 10L10 2M10 2H5M10 2V7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
}
