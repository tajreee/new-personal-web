/**
 * Mock analytics source. Generates realistic, deterministic visitor data so
 * the dashboard looks alive without a backend.
 *
 * The `AnalyticsSource` interface is the seam: swap this implementation for a
 * real one (Vercel Analytics / Umami / a custom serverless counter) later
 * without touching the dashboard components.
 */

export type VisitorPoint = { date: string; visitors: number; views: number };
export type Referrer = { source: string; visitors: number; pct: number };
export type DeviceShare = { device: "Desktop" | "Mobile" | "Tablet"; pct: number };

export interface AnalyticsSource {
  getVisitorSeries(days: number): VisitorPoint[];
  getReferrers(): Referrer[];
  getDeviceBreakdown(): DeviceShare[];
  getSummary(): {
    totalVisitors: number;
    today: number;
    avgPerDay: number;
    trendPct: number; // vs previous period
  };
}

/** Seeded PRNG (mulberry32) so numbers are stable between renders. */
function rng(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildSeries(days: number): VisitorPoint[] {
  const rand = rng(20260612);
  const out: VisitorPoint[] = [];
  const now = new Date("2026-06-12T00:00:00Z");
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setUTCDate(now.getUTCDate() - i);
    const dow = d.getUTCDay();
    const weekend = dow === 0 || dow === 6 ? 0.7 : 1;
    // gentle upward trend + weekly wobble + noise
    const trend = 1 + (days - i) / (days * 2.2);
    const base = 40 * trend * weekend;
    const noise = 0.75 + rand() * 0.6;
    const visitors = Math.max(8, Math.round(base * noise));
    const views = Math.round(visitors * (1.8 + rand() * 1.1));
    out.push({ date: d.toISOString().slice(0, 10), visitors, views });
  }
  return out;
}

const FULL = buildSeries(90);

export const analytics: AnalyticsSource = {
  getVisitorSeries(days) {
    return FULL.slice(Math.max(0, FULL.length - days));
  },

  getReferrers() {
    const raw: Omit<Referrer, "pct">[] = [
      { source: "Direct", visitors: 612 },
      { source: "GitHub", visitors: 388 },
      { source: "LinkedIn", visitors: 274 },
      { source: "Google", visitors: 196 },
      { source: "X / Twitter", visitors: 121 },
    ];
    const total = raw.reduce((s, r) => s + r.visitors, 0);
    return raw.map((r) => ({ ...r, pct: Math.round((r.visitors / total) * 100) }));
  },

  getDeviceBreakdown() {
    return [
      { device: "Desktop", pct: 58 },
      { device: "Mobile", pct: 36 },
      { device: "Tablet", pct: 6 },
    ];
  },

  getSummary() {
    const last30 = this.getVisitorSeries(30);
    const prev30 = FULL.slice(FULL.length - 60, FULL.length - 30);
    const sum = (a: VisitorPoint[]) => a.reduce((s, p) => s + p.visitors, 0);
    const cur = sum(last30);
    const prev = sum(prev30) || 1;
    return {
      totalVisitors: cur,
      today: last30[last30.length - 1]?.visitors ?? 0,
      avgPerDay: Math.round(cur / 30),
      trendPct: Math.round(((cur - prev) / prev) * 100),
    };
  },
};
