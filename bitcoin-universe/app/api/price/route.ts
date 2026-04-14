import { NextResponse } from 'next/server';

// Phase 1: Stub route — returns null price placeholder
// Phase 3: Replace with CoinGecko fetch + 30s cache revalidation
export async function GET() {
  return NextResponse.json(
    {
      price: null,
      currency: 'USD',
      timestamp: new Date().toISOString(),
      source: 'stub',
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
    }
  );
}
