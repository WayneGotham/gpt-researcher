'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/',         label: 'Universe'  },
  { href: '/supply',   label: 'Supply'    },
  { href: '/timeline', label: 'Timeline'  },
  { href: '/about',    label: 'About'     },
] as const;

function BitcoinLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="12.5" stroke="#F7C948" strokeWidth="1.5" />
      <text
        x="14"
        y="19.5"
        textAnchor="middle"
        fill="#F7C948"
        fontSize="14"
        fontWeight="700"
        fontFamily="Georgia, serif"
      >
        ₿
      </text>
    </svg>
  );
}

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'var(--glass-bg)',
        borderBottom: '1px solid var(--glass-border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* ── Logo + Wordmark ─────────────────────────────────────────── */}
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            textDecoration: 'none',
          }}
        >
          <BitcoinLogo />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.125rem',
              fontWeight: 600,
              color: '#F7C948',
              letterSpacing: '-0.01em',
            }}
          >
            Bitcoin Universe
          </span>
        </Link>

        {/* ── Nav Links ───────────────────────────────────────────────── */}
        <ul
          role="list"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    display: 'block',
                    padding: '0.5rem 0.875rem',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.01em',
                    textDecoration: 'none',
                    transition: 'color 200ms, background 200ms',
                    color: isActive ? '#F7C948' : 'rgba(255, 255, 255, 0.55)',
                    background: isActive
                      ? 'rgba(247, 201, 72, 0.08)'
                      : 'transparent',
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ── BTC Price Pill (stub — wired in Phase 3) ────────────────── */}
        <div
          aria-label="Live Bitcoin price"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
            fontFamily: 'var(--font-data)',
            fontSize: '0.8125rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#3ABFA8',
              display: 'inline-block',
            }}
          />
          <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>BTC</span>
          <span style={{ color: '#F7C948' }}>$--</span>
        </div>
      </nav>
    </header>
  );
}
