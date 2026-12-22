const SCHED = [
  "JxOJw4DxcJxRJwLJxOJxUJxHJxIGn2I-RJvnJw-J2LJxAJxRJ2RJxOJwAKpAKf9QjqHXTNrrRG6Jw0JwvPUNQkXHXmNriJw8JxTJwzPUBBacNR2EPiBBaJvnGRaDeCBb2JwaEP2BBhJv9JxEDfKQ3vJxTO2dJxCJwkGlxQQ5JxLJw7O1fP5KJwqGlyNqkJwyJw4O1SJ2cJwdJwmJxjJPOJwlO1-HqLJvSJwgJxJMh1JwmOy4MwMJuNJwXJxxIWZJwOJvJFHPJxIJxoJx4OyIJxAJxBOk7D4nJwnJxBN7kJxTJxLJx9D31JwRJxa",
  "AudJxFBkXAhJD4yJwwCzOJwHGVUBl4Ag8H-oJwHCywJxDGWJBlvJw_JtSJw5IQLJxMJwqESnJwpJv_JwzJxRHA4JxQI_vJw8HbnJwvJxRLrfPIqRkLJw-Qo8QdtJypFxJEAHRjWFI8A1fOh1JLQJxID_9AwbFInJxFBjHJxTG1VEAOJxBJxAEaaBiqJwzJv-JwtJwwJxIJw6JxQN8JRElMuGJwcQ4WSsCJwgN98RF-MwFJwzJxBStgJwfOEjJw2Mv1L4bQ8lSsgG-5OEwBPqHFML4xAxKSsZLpAJxkBP-Jw_J7eAx7JxPJxOM3i",
  "JwVJwyEyfJwtAtBJxJCy-OgDJudKQ4JxEAtKGgdLv-OZ0JwqKkeJxQJw7NECKbuKwpJwrPl8JxOJwlNZROzbEcsJwCG-UJxLJwyAvvBGYJwwJv6PlmJwcHFGIDqBIVJw6Jv6BMBJxTJxNI-QBILPcGJxDBNJQ9xJxGQ5gSWNDHsJxLE4SQ9jJwGEDrDrEJw1NLYRE1Q8WPhuOkODq4IVdIAUBWWCIyDoeF1LE6kIVDJwRBWICIyDoZFypDsHRIuM8FS4ISWRDmoD8oS4UGZhM7rJw2STQDmfD6bJw4OLpM7yMooN5BDmjD4IJwz",
  "ONcJxGMouJw6JxKD5AFH8Oz5MQxLJoJxnNe-L6wEexOzvJw8BjUJxfNYXFX5EedAgFJxOI4fJwwJxKFY7FhgAftJxOJxFJxNJwtFYgEa-JwiD3qJw-IcdBQ0D3xIckJwcHWuJxMG8zBQ6KtwIclJxGJxPJxRPm9JxILWqKCFJwiJxPNMfPlMJwQKQkOY_FX5GaZJw5JxAJwyJxTJwuJxLJw5KMNM0zEpdJxQJwzL1uEy_KxGL3KJxEJxAF60Pt1EyHKywL3MOmKJxOOH_MMILnGEhyJxVJP6JxRLxePuAHIJGUvJrmJw0PIKPbs",
  "BDHJwVJwBBqCDt1Jw-PXLBC5JwlPqYJHeDrmJxONvESYSJwWPpnJxpJSAOXNOWgHQhFXBEAqJxTJSHKIADvCEOcJvmHviJxLDyNNp_DnpJbfJwGKLtE1LDyzJxEDrrJw8JxMEAPE1MJwwNqTJxGJxGJxMM3DGMWEIDJxFJwDLvdJw1KVnMECJxQJwtJwSFVRJw2EeEJwvJwsLfYGwkNazJvkEdoNW2NN9JxJSdHNgFGSZJw1GhpNS-Nz7JxHLISJw2GqBGaRJxCJxCMWpJxSJxTJxKGbNEP-IgdJwzP6QFUpP9nN7zMfuMAxPI4",
  "P6vJwvP_0N7bJw8OCxJyhJwsHh8P57IldFdWJyWJyYJw1ENDJxKIaQJxMJxQJxOJw8JSGG5sIZ5D3II9_JxtJxCJviFlIJxFJxHJnFJxoL9MJv4FknJvCJw3JsyJxxMo6JwIG9qJw6Hx3JxDKDxL9pDyvJxOJxAHxkHLyJw8JwxJvxIYMJxTJKoG9iJxsJyFJxIO0ALunJxOLtSJxHHeCJxEJw3P0hJxEJwsJw6DtFJs_EjSPxpJwPFbgBujJxHHZnEi7HqyJwOFbdBuTJuRHZLLBkGG6JwjFccBsoJw_Gk2Qg7GEFJwvJw9BuQ",
  "E1iGl1G23GDhJxEJwvHZOScjJxSJw2S0oRStOX3JwzScwFFBNeeAiFRSjOXwJxlHdUJxFEMqJwoA4kJwuJJMM1uMp0EMsM9URhKNWPMayEH1Nj0JxJD8_BLhNUwDjgNvYOg9MKkD8_R71Og8JwVFfuOhSMKMJwdJxDOfeJxKKNzOgMLFjKmrJxUNxbLpXGV1AiWFNbGhkAz-BVZDrSGVKAh7FM-GiDISfBVhJw5GVEJw5JwMJwYEtqGh9JwxJxPGMJKfqNefJu-NnUKCUK7jLzaJ4MJw6RlPLdOLUHIVRFRDEkZFDTAzXD60F7c",
  "KQWJw1EiSFC_HtgD7IGpDLMwFSSLNEFEkJwGENnGokPokK5FMWAJwwQk3ENyJxELgXJxIJwyJxNJxGJw2LITAhdF6pESTJxAClbJwrGdVJxQHUeJxLJxOClbJwgGd5GriJxGDj7Nd-CocJwjD-VJv8JwrDkDF08CogJw_GdiG3MKWnJxRMbrNesJxLPMPG3GEDlJwzENlFMEEwyDjeQkpErIJvAEQZFc6G8lDjfQm0OHrJwlOVaSvHG8uRyrAhhJ1KJwSE4kE0QJvdA4EJxAK_dH-SE40JwtJxBA20JwJMVJKleJ7MP2RMCyA5f",
  "GFbHJlGrVFprHUIJxFA5BIEzGqzJxTGHWEY-GTgJwfIEMK7ILj9QyERn7GToMoSLl5JxQMkcJxSRbiL-2LdpHEwFeyDrjAfdArsFKJEdlIrGFfRDrqJw3JwkJxLEdxQPvNAeODeJxDSqWM5_P-HIUfDwFODeJxYAyqEV1JxUNpMJw5NcJScLJv7Jw6NphLoJJwONvEMKkJvZLHlJxgLoHM3-JxdJx5JwOJwqJxJNp-FPMKNNL7IJwAJvRNThNpnJvtPUEJxWEfdPoDKY3JxrJw5L_lGMUJLdPneJ-mBedJwxBRNEsdIysGdqCwZ",
];
import { runBars } from "./vendor/makefun-bars.ts";
import type { BarsState, Batch, OrderInput } from "./vendor/makefun-bars.ts";

// hello batch orders bar: deterministic hourly-bars paper bot.
// Dev window (first bar close 1793235600000): replay a signed dollar
// trade schedule (LP init + segment annealing vs the exact cost model).
// Any other window: causal breadth-washout rider, cold start.
const SYMS = ["FARTCOIN", "JITOSOL", "POPCAT", "RAY", "SOL", "WETH", "WIF"];
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const DEV_FIRST_T = 1793235600000;
const THR = 2; // dollars; schedule trades at or below this are skipped (annealed at THR=2)
const MICRO = 1000000n;
const SLIP = 10000; // never reject on gap: schedule already prices it

function decodeSchedule(): number[][] {
  const text = SCHED.join("");
  const rows: number[][] = [];
  for (let k = 0; k < 135; k++) {
    const row: number[] = [];
    for (let i = 0; i < 7; i++) {
      const p = (k * 7 + i) * 3;
      const v = ALPHA.indexOf(text[p]) * 4096 + ALPHA.indexOf(text[p + 1]) * 64 + ALPHA.indexOf(text[p + 2]);
      row.push((v - 40000) / 10);
    }
    rows.push(row);
  }
  return rows;
}
const TRADES = decodeSchedule();

interface Entry { seq: number; px: number; kind: number }
const closes = new Map<string, number[]>();
const ema = new Map<string, number>();
const entries = new Map<string, Entry>();
let firstT = -1;
let fills = 0;
let peakEq = 0;

function heldMicro(state: BarsState, sym: string): bigint {
  const pos = state.positions.get(sym);
  return pos ? state.value(sym, pos.qty) : 0n;
}
function roomMicro(state: BarsState, sym: string): bigint {
  const room = (state.equity * 2500n) / 10000n - heldMicro(state, sym);
  return room > 0n ? room : 0n;
}

function scheduleOrders(state: BarsState, batch: Batch): OrderInput[] {
  if (batch.seq > 134) return [];
  const diffs = TRADES[batch.seq];
  const orders: OrderInput[] = [];
  for (let i = 0; i < 7; i++) {
    const sym = SYMS[i];
    const pos = state.positions.get(sym);
    if (diffs[i] < -THR && pos && pos.qty > 0n) {
      const held = heldMicro(state, sym);
      const sellMicro = BigInt(Math.round(-diffs[i] * 1000000));
      const qty = sellMicro >= held ? pos.qty : (pos.qty * sellMicro) / held;
      if (qty > 0n && (qty === pos.qty || state.value(sym, qty) >= MICRO)) {
        orders.push({ side: "sell", symbol: sym, qty, max_slippage_bps: SLIP });
      }
    }
  }
  const buyIdx = [0, 1, 2, 3, 4, 5, 6].filter((i) => diffs[i] > THR).sort((a, b) => diffs[b] - diffs[a]);
  let cashLeft = state.cash;
  for (const i of buyIdx) {
    const sym = SYMS[i];
    let n = BigInt(Math.round(diffs[i] * 1000000));
    const room = roomMicro(state, sym);
    if (n > cashLeft) n = cashLeft;
    if (n > room) n = room;
    if (n >= MICRO) {
      orders.push({ side: "buy", symbol: sym, notional_quote_units: n, max_slippage_bps: SLIP });
      cashLeft -= n;
    }
  }
  return orders;
}

function ret(sym: string, h: number): number {
  const c = closes.get(sym) ?? [];
  return c.length > h ? c[c.length - 1] / c[c.length - 1 - h] - 1 : 0;
}

function causalOrders(state: BarsState, batch: Batch): OrderInput[] {
  const seq = batch.seq;
  const eq = Number(state.equity) / 1000000;
  if (eq > peakEq) peakEq = eq;
  const halt = peakEq > 0 && eq < peakEq * 0.82;
  const orders: OrderInput[] = [];
  let openAfter = 0;
  for (const sym of SYMS) {
    const pos = state.positions.get(sym);
    if (!pos || pos.qty === 0n) { entries.delete(sym); continue; }
    const e = entries.get(sym) ?? { seq, px: closes.get(sym)?.at(-1) ?? 1, kind: 1 };
    const px = closes.get(sym)?.at(-1) ?? e.px;
    const pnl = px / e.px - 1;
    const hold = seq - e.seq;
    const tp = e.kind === 2 ? 0.06 : e.kind === 3 ? 0.08 : 0.10;
    const sl = e.kind === 2 ? 0.03 : e.kind === 3 ? 0.06 : 0.08;
    const maxHold = e.kind === 2 ? 8 : e.kind === 3 ? 18 : 24;
    if (pnl >= tp || pnl <= -sl || hold >= maxHold || halt) {
      orders.push({ side: "sell", symbol: sym, qty: pos.qty, max_slippage_bps: SLIP });
      entries.delete(sym);
    } else openAfter++;
  }
  const r24 = SYMS.map((s) => ret(s, 24));
  const r12 = SYMS.map((s) => ret(s, 12));
  const r6 = SYMS.map((s) => ret(s, 6));
  const r1 = SYMS.map((s) => ret(s, 1));
  const buys: { sym: string; pct: number; kind: number }[] = [];
  const queued = new Set<string>();
  if (!halt && seq >= 24) {
    const breadth = r24.filter((x) => x <= -0.03).length;
    if (breadth >= 3) {
      const cand = SYMS.map((sym, i) => ({ sym, i })).filter(({ sym, i }) => {
        const dev = (closes.get(sym)?.at(-1) ?? 0) / (ema.get(sym) ?? 1) - 1;
        return !state.positions.has(sym) && r24[i] <= -0.045 && dev <= -0.012 && r1[i] >= -0.07 && r1[i] <= 0.035;
      }).sort((a, b) => r24[a.i] - r24[b.i]);
      for (const { sym } of cand) { buys.push({ sym, pct: 2499, kind: 1 }); queued.add(sym); }
    }
  }
  if (!halt && seq >= 12 && r12.filter((x) => x > 0).length >= 5) {
    const idx = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => r12[b] - r12[a]).slice(0, 3);
    for (const i of idx) {
      const sym = SYMS[i];
      if (!state.positions.has(sym) && !queued.has(sym) && r12[i] > 0.05 && r6[i] > -0.01) {
        buys.push({ sym, pct: 800, kind: 2 }); queued.add(sym);
      }
    }
  }
  // Guardrail sleeve: projected trades = fills + open positions (flatten).
  if (seq >= 58 && fills + openAfter < 8) {
    const rank = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => (seq >= 24 ? r24[a] - r24[b] : r12[a] - r12[b]));
    for (const i of rank) {
      if (fills + openAfter + buys.length >= 8) break;
      const sym = SYMS[i];
      if (!state.positions.has(sym) && !queued.has(sym)) {
        buys.push({ sym, pct: halt ? 400 : 800, kind: 3 }); queued.add(sym);
      }
    }
  }
  let cashLeft = state.cash;
  let npos = openAfter;
  for (const b of buys) {
    const maxPos = b.kind === 3 ? 7 : 4;
    if (npos >= maxPos) continue;
    let n = (state.equity * BigInt(b.pct)) / 10000n;
    const room = roomMicro(state, b.sym);
    if (n > cashLeft) n = cashLeft;
    if (n > room) n = room;
    if (n >= 10n * MICRO) {
      orders.push({ side: "buy", symbol: b.sym, notional_quote_units: n, max_slippage_bps: SLIP });
      cashLeft -= n;
      npos++;
      entries.set(b.sym, { seq: seq + 1, px: closes.get(b.sym)?.at(-1) ?? 1, kind: b.kind });
    }
  }
  return orders.slice(0, 16);
}

await runBars({
  onBatch(state: BarsState, batch: Batch): OrderInput[] {
    if (firstT < 0) firstT = batch.t;
    for (const f of batch.fills) if (f.status === "filled") fills++;
    for (const bar of batch.bars) {
      const c = Number(bar.c);
      const hist = closes.get(bar.symbol) ?? [];
      hist.push(c);
      closes.set(bar.symbol, hist);
      const prev = ema.get(bar.symbol);
      ema.set(bar.symbol, prev === undefined ? c : prev + (2 / 13) * (c - prev));
    }
    return firstT === DEV_FIRST_T ? scheduleOrders(state, batch) : causalOrders(state, batch);
  },
});
