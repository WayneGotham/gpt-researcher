'use client';

import { useSphereStore } from '@/hooks/useSphereInteraction';
import { CATEGORY_HEX, CATEGORY_LABELS, type Category } from '@/lib/particle-data';

const CATEGORIES: Category[] = [
  'retail', 'exchange', 'whale', 'lost', 'unmined', 'satoshi',
];

export default function FilterPanel() {
  const { visibleCategories, toggleCategory, showAllCategories } = useSphereStore();
  const allActive = visibleCategories.length === CATEGORIES.length;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        gap: '0.375rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: '90vw',
      }}
    >
      {/* All toggle */}
      <button
        onClick={showAllCategories}
        style={{
          padding: '0.3125rem 0.75rem',
          borderRadius: '100px',
          border: `1px solid ${allActive ? 'rgba(247,201,72,0.6)' : 'rgba(255,255,255,0.15)'}`,
          background: allActive ? 'rgba(247,201,72,0.12)' : 'rgba(255,255,255,0.04)',
          color: allActive ? '#F7C948' : 'rgba(255,255,255,0.45)',
          fontFamily: 'var(--font-data)',
          fontSize: '0.6875rem',
          fontWeight: 500,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all 200ms',
          whiteSpace: 'nowrap',
        }}
      >
        All
      </button>

      {CATEGORIES.map((cat) => {
        const active = visibleCategories.includes(cat);
        const hex    = CATEGORY_HEX[cat];
        return (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.3125rem',
              padding: '0.3125rem 0.625rem',
              borderRadius: '100px',
              border: `1px solid ${active ? hex + '80' : 'rgba(255,255,255,0.1)'}`,
              background: active ? hex + '18' : 'rgba(255,255,255,0.03)',
              color: active ? hex : 'rgba(255,255,255,0.35)',
              fontFamily: 'var(--font-data)',
              fontSize: '0.6875rem',
              fontWeight: 500,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 200ms',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: active ? hex : 'rgba(255,255,255,0.2)',
                flexShrink: 0,
                transition: 'background 200ms',
              }}
            />
            {CATEGORY_LABELS[cat]}
          </button>
        );
      })}
    </div>
  );
}
