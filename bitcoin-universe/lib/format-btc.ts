/** Truncate a wallet address to "1A3x...8Kpq" format */
export function truncateAddress(address: string, head = 6, tail = 4): string {
  if (address.length <= head + tail + 3) return address;
  return `${address.slice(0, head)}...${address.slice(-tail)}`;
}

/** Format a BTC amount with up to 8 decimal places, trimming trailing zeros */
export function formatBtc(amount: number): string {
  if (amount >= 1000) {
    return amount.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ₿';
  }
  if (amount >= 1) {
    return amount.toLocaleString('en-US', { maximumFractionDigits: 4 }) + ' ₿';
  }
  return amount.toFixed(8).replace(/\.?0+$/, '') + ' ₿';
}

/** Format USD value with appropriate abbreviation */
export function formatUsd(btcAmount: number, btcPrice: number): string {
  const usd = btcAmount * btcPrice;
  if (usd >= 1_000_000_000) {
    return '$' + (usd / 1_000_000_000).toFixed(2) + 'B';
  }
  if (usd >= 1_000_000) {
    return '$' + (usd / 1_000_000).toFixed(2) + 'M';
  }
  if (usd >= 1000) {
    return '$' + (usd / 1000).toFixed(1) + 'K';
  }
  return '$' + usd.toFixed(2);
}

/** Generate a realistic-looking Bitcoin address */
export function generateAddress(seed: number): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  // Deterministic from seed (not crypto-random — this is simulated data)
  let rng = seed;
  const next = () => {
    rng = (rng * 1664525 + 1013904223) & 0xffffffff;
    return Math.abs(rng);
  };
  const prefix = next() % 3 === 0 ? '3' : '1';
  const length = 26 + (next() % 8); // 26–33 chars after prefix
  let addr = prefix;
  for (let i = 0; i < length; i++) {
    addr += chars[next() % chars.length];
  }
  return addr;
}

/** Format a date as "Jan 2021" or "Active" */
export function formatLastActive(date: Date | null): string {
  if (!date) return 'Never (unmined)';
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  if (diffDays < 7) return 'Active recently';
  if (diffDays < 30) return `${Math.floor(diffDays)} days ago`;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}
