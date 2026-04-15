import type { Metadata, Viewport } from 'next';
import { Playfair_Display, DM_Mono, DM_Sans } from 'next/font/google';
import './globals.css';

// ── Google Fonts via next/font ─────────────────────────────────────────────
// Downloaded at build time and self-hosted — no runtime Google DNS lookup.
// The `variable` option injects a CSS custom property onto the element where
// the font's className is applied. Applying all three to <html> makes the
// variables globally available to all components.

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '900'],
  style: ['normal', 'italic'],
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
  weight: ['300', '400', '500'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

// ── Viewport ───────────────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor: '#050403',
};

// ── Metadata ───────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: 'Bitcoin Universe',
    template: '%s | Bitcoin Universe',
  },
  description:
    'An immersive visualization of the entire Bitcoin supply — every coin, every holder, rendered in the dark.',
  openGraph: {
    title: 'Bitcoin Universe',
    description: 'An immersive visualization of the entire Bitcoin supply.',
    type: 'website',
  },
};

// ── Root Layout ────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmMono.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
