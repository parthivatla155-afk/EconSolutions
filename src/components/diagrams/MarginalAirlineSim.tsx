import { useState } from 'react';
import type { MarginalSimConfig } from '../../types/quiz';

interface Props {
  config: MarginalSimConfig;
}

export function MarginalAirlineSim({ config }: Props) {
  const [offer, setOffer] = useState(config.offeredPrice);

  const avgCost = Math.round(config.totalCost / config.seats);
  const netGain = offer - config.marginalCost;
  const shouldSell = netGain > 0;
  const maxBar = 10000;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Interactive Marginal Decision Explorer
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Drag the standby offer to test when SKY Airlines should accept vs. reject a ticket.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOffer(config.offeredPrice)}
          className="text-xs font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          Reset to ₹{config.offeredPrice.toLocaleString('en-IN')}
        </button>
      </div>

      {/* Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="standby-offer" className="font-medium text-slate-700">
            Standby Passenger Offer (Marginal Benefit)
          </label>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            ₹{offer.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          id="standby-offer"
          type="range"
          min={0}
          max={maxBar}
          step={250}
          value={offer}
          onChange={(e) => setOffer(Number(e.target.value))}
          className="w-full accent-blue-700 cursor-pointer"
        />
        <div className="flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
          <span>₹0</span>
          <span>MC = ₹1,000</span>
          <span>Offer = ₹5,000</span>
          <span>AC = ₹7,500</span>
          <span>₹10,000</span>
        </div>
      </div>

      {/* Comparative Bars */}
      <div className="space-y-3 pt-1">
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-700 font-medium">Marginal Benefit (Ticket Offer)</span>
            <span className="font-mono tabular-nums text-slate-900">₹{offer.toLocaleString('en-IN')}</span>
          </div>
          <div className="h-3 w-full rounded bg-slate-100 overflow-hidden">
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${(offer / maxBar) * 100}%`,
                backgroundColor: shouldSell ? '#047857' : '#BE123C',
              }}
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-700 font-medium">Marginal Cost (Refreshment) — Relevant</span>
            <span className="font-mono tabular-nums text-slate-900">₹{config.marginalCost.toLocaleString('en-IN')}</span>
          </div>
          <div className="h-3 w-full rounded bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-blue-700"
              style={{ width: `${(config.marginalCost / maxBar) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Average Cost per Seat — Sunk / Irrelevant</span>
            <span className="font-mono tabular-nums text-slate-500">₹{avgCost.toLocaleString('en-IN')}</span>
          </div>
          <div className="h-3 w-full rounded bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-slate-300"
              style={{ width: `${(avgCost / maxBar) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Decision Output */}
      <div
        className={`rounded-md border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm ${
          shouldSell
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
            : netGain === 0
            ? 'border-slate-200 bg-slate-50 text-slate-800'
            : 'border-rose-200 bg-rose-50 text-rose-900'
        }`}
      >
        <span className="font-semibold">
          {shouldSell
            ? 'Decision: Sell the ticket (MB > MC)'
            : netGain === 0
            ? 'Decision: Break-even / Indifferent (MB = MC)'
            : 'Decision: Do not sell (MB < MC)'}
        </span>
        <span className="font-mono text-xs font-semibold tabular-nums">
          Net Gain = {netGain >= 0 ? '+' : '−'}₹{Math.abs(netGain).toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
}
