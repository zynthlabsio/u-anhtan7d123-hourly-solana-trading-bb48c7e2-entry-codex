import { BPS, runBars, type Bar, type BarsState, type OrderInput } from './vendor/makefun-bars.ts';

// A deliberately small, cross-sectional mean-reversion system.  It only risks
// capital after a broad, continuing one-day selloff, then exits into a modest
// rebound rather than trying to forecast an extended trend.
const DAY_BARS = 24;
const SHORT_BARS = 6;
const DIP_BPS = -450n;
const CONTINUATION_BPS = -120n;
const PROFIT_BPS = 220n;
const LOSS_BPS = -450n;
const MAX_HOLD_BARS = 18;
const STAKE_BPS = 900n;
const SLIPPAGE_LIMIT_BPS = 125;

type PriceTape = { closes: bigint[] };
const history = new Map<string, PriceTape>();
const openedAt = new Map<string, number>();

function addClose(bar: Bar): PriceTape {
  let tape = history.get(bar.symbol);
  if (tape === undefined) {
    tape = { closes: [] };
    history.set(bar.symbol, tape);
  }
  tape.closes.push(BigInt(bar.c));
  if (tape.closes.length > DAY_BARS + 1) tape.closes.shift();
  return tape;
}

/** Return in bps, rounded toward zero. */
function changeBps(tape: PriceTape, bars: number): bigint | null {
  if (tape.closes.length < bars + 1) return null;
  const oldPrice = tape.closes[tape.closes.length - bars - 1]!;
  const newPrice = tape.closes[tape.closes.length - 1]!;
  return oldPrice === 0n ? null : ((newPrice - oldPrice) * BPS) / oldPrice;
}

function positionMoveBps(state: BarsState, symbol: string, held: { qty: bigint; cost: bigint }): bigint {
  if (held.cost === 0n) return 0n;
  return ((state.value(symbol, held.qty) - held.cost) * BPS) / held.cost;
}

function sellNow(state: BarsState, symbol: string, held: { qty: bigint; cost: bigint }): boolean {
  const move = positionMoveBps(state, symbol, held);
  const age = state.seq - (openedAt.get(symbol) ?? state.seq);
  return move >= PROFIT_BPS || move <= LOSS_BPS || age >= MAX_HOLD_BARS;
}

await runBars({
  onBatch(state, batch) {
    // The account already reflects this batch's fills. Track only confirmed
    // purchases; rejected attempts cannot create an artificial holding age.
    for (const fill of batch.fills) {
      if (fill.status !== 'filled') continue;
      if (fill.side === 'buy') openedAt.set(fill.symbol, state.seq);
      else openedAt.delete(fill.symbol);
    }
    for (const symbol of openedAt.keys()) if (!state.positions.has(symbol)) openedAt.delete(symbol);

    const updated = new Set<string>();
    for (const bar of batch.bars) {
      addClose(bar);
      updated.add(bar.symbol);
    }

    const exits: OrderInput[] = [];
    const opportunities: Array<{ symbol: string; severity: bigint }> = [];
    for (const { symbol } of state.hello.symbols) {
      if (!updated.has(symbol)) continue;
      const held = state.positions.get(symbol);
      if (held !== undefined) {
        if (sellNow(state, symbol, held)) {
          exits.push({ side: 'sell', symbol, qty: held.qty, max_slippage_bps: SLIPPAGE_LIMIT_BPS });
        }
        continue;
      }
      const tape = history.get(symbol)!;
      const oneDay = changeBps(tape, DAY_BARS);
      const recent = changeBps(tape, SHORT_BARS);
      if (oneDay !== null && recent !== null && oneDay <= DIP_BPS && recent <= CONTINUATION_BPS) {
        // Most oversold symbols first; the ordering is stable for ties.
        opportunities.push({ symbol, severity: oneDay + recent / 4n });
      }
    }

    opportunities.sort((a, b) => (a.severity < b.severity ? -1 : a.severity > b.severity ? 1 : a.symbol.localeCompare(b.symbol)));
    const orders = exits.slice(0, state.hello.caps.max_orders_per_bar);
    let remainingSlots = Math.max(0, state.hello.caps.max_open_positions - state.positions.size);
    let availableCash = state.cash;
    const normalStake = (state.equity * STAKE_BPS) / BPS;
    const minimum = BigInt(state.hello.fees.min_notional_quote_units);
    for (const candidate of opportunities) {
      if (remainingSlots === 0 || orders.length >= state.hello.caps.max_orders_per_bar) break;
      const weightCap = state.weightRoom(candidate.symbol);
      let amount = normalStake < weightCap ? normalStake : weightCap;
      if (amount > availableCash) amount = availableCash;
      if (amount < minimum) break;
      orders.push({ side: 'buy', symbol: candidate.symbol, notional_quote_units: amount, max_slippage_bps: SLIPPAGE_LIMIT_BPS });
      availableCash -= amount;
      remainingSlots--;
    }
    return orders;
  },
});
