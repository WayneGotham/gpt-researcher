import { create } from 'zustand';
import type { Category } from '@/lib/particle-data';

export interface ScreenPos {
  x: number;
  y: number;
}

interface SphereStore {
  // ── Hover state ────────────────────────────────────────────────────────
  hoveredIndex: number | null;
  hoveredScreenPos: ScreenPos | null;
  setHovered: (index: number | null) => void;
  setHoveredScreenPos: (pos: ScreenPos | null) => void;

  // ── Selection state (opens side panel) ────────────────────────────────
  selectedIndex: number | null;
  setSelected: (index: number | null) => void;

  // ── Category filter (empty array = all visible) ────────────────────────
  // Contains the categories that ARE visible (full opacity)
  visibleCategories: Category[];
  toggleCategory: (cat: Category) => void;
  showAllCategories: () => void;
}

const ALL_CATEGORIES: Category[] = [
  'retail', 'exchange', 'whale', 'lost', 'unmined', 'satoshi',
];

export const useSphereStore = create<SphereStore>((set, get) => ({
  // Hover
  hoveredIndex: null,
  hoveredScreenPos: null,
  setHovered: (index) => set({ hoveredIndex: index }),
  setHoveredScreenPos: (pos) => set({ hoveredScreenPos: pos }),

  // Selection
  selectedIndex: null,
  setSelected: (index) => set({ selectedIndex: index }),

  // Filters — start with all categories visible
  visibleCategories: [...ALL_CATEGORIES],
  toggleCategory: (cat) => {
    const { visibleCategories } = get();
    const isVisible = visibleCategories.includes(cat);

    if (visibleCategories.length === ALL_CATEGORIES.length && isVisible) {
      // All are visible → solo this category (hide all others)
      set({ visibleCategories: [cat] });
    } else if (!isVisible) {
      // Add this category back
      set({ visibleCategories: [...visibleCategories, cat] });
    } else if (visibleCategories.length === 1) {
      // Last one — restore all
      set({ visibleCategories: [...ALL_CATEGORIES] });
    } else {
      // Remove this category
      set({ visibleCategories: visibleCategories.filter((c) => c !== cat) });
    }
  },
  showAllCategories: () => set({ visibleCategories: [...ALL_CATEGORIES] }),
}));
