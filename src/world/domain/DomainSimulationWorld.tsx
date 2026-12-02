'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SimulationState } from '@/types/simulation';
import { Truck } from 'lucide-react';

interface DomainSimulationWorldProps {
  domain: string;
  state: SimulationState;
  onSelectMachine: (id: string) => void;
  selectedMachineId: string | null;
  onQuickAction?: () => void;
}

export const DomainSimulationWorld: React.FC<DomainSimulationWorldProps> = ({
  domain,
  state,
}) => {
  const { business, production, inventory, orders, status } = state;
  const isRunning = status === 'RUNNING';

  // Common wrapper for the 2.168:1 edge-to-edge stage (clears top-left HUD & right edge strip)
  const shellClass =
    'relative w-full h-full overflow-hidden flex flex-col justify-between px-[2.5cqw] pr-[8.5cqw] pt-[14cqh] pb-[2.5cqh] select-none';

  if (domain === 'Retail') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-emerald-50 to-slate-100`}>
        <div className="grid grid-cols-4 gap-2">
          {['Beverages', 'Fresh Produce', 'Packaged Goods', 'Endcaps'].map((aisle, i) => (
            <div key={aisle} className="bg-white rounded-2xl border border-emerald-200 p-2.5 shadow-sm space-y-1.5">
              <div className="flex items-center justify-between text-xs font-black text-slate-800">
                <span>Aisle {i + 1}</span>
                <span className="text-emerald-700 font-mono">94%</span>
              </div>
              <div className="text-xs text-slate-600 font-semibold truncate">{aisle}</div>
              <div className="h-[10cqh] bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-around px-1">
                {[...Array(5)].map((_, j) => (
                  <motion.div
                    key={j}
                    className="w-2.5 h-[7cqh] rounded-sm bg-emerald-500/85"
                    animate={isRunning ? { scaleY: [1, 0.88, 1] } : {}}
                    transition={{ duration: 1.4 + j * 0.2, repeat: Infinity }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border-2 border-emerald-200 p-3 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-black text-slate-800">
            <span>🛒 Active Checkout Lanes</span>
            <span className="text-emerald-700 font-mono">{production.currentHourlyRate} items/hr</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map(lane => (
              <div key={lane} className="bg-emerald-50 rounded-xl p-2 border border-emerald-200 flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
                  L{lane}
                </div>
                <div className="text-xs font-bold text-slate-700">
                  <div>Basket: $42.50</div>
                  <div className="text-emerald-700 font-mono">{isRunning ? 'Scanning' : 'Standby'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (domain === 'Marketing') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-pink-50 to-slate-100`}>
        <div className="space-y-2 bg-white rounded-2xl border-2 border-pink-200 p-3 shadow-sm">
          <div className="text-xs font-black text-slate-800">📊 Omnichannel Conversion Funnel</div>
          {[
            { stage: '1. Impressions', count: '1,420,000', width: '100%', color: 'from-pink-400 to-rose-400' },
            { stage: '2. Clicks (4.1%)', count: '58,400', width: '74%', color: 'from-pink-500 to-rose-500' },
            { stage: '3. Add to Cart', count: '8,920', width: '48%', color: 'from-indigo-500 to-purple-500' },
            { stage: '4. Conversions', count: `${inventory.finishedGoods.quantity} Orders`, width: '28%', color: 'from-emerald-500 to-teal-500' },
          ].map(f => (
            <div key={f.stage} className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>{f.stage}</span>
                <span className="font-mono">{f.count}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                <div className={`h-full rounded-full bg-gradient-to-r ${f.color}`} style={{ width: f.width }} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            { ch: 'Meta Ads', spend: '40%', roas: '4.1x' },
            { ch: 'Google', spend: '30%', roas: '4.8x' },
            { ch: 'TikTok', spend: '20%', roas: '3.2x' },
            { ch: 'Creators', spend: '10%', roas: '2.9x' },
          ].map(c => (
            <div key={c.ch} className="bg-white rounded-xl p-2 border border-pink-200 text-center">
              <div className="text-xs font-black text-slate-800">{c.ch}</div>
              <div className="text-xs font-mono font-bold text-pink-600">{c.spend} · {c.roas}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (domain === 'Logistics') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-cyan-50 to-slate-100`}>
        <div className="grid grid-cols-4 gap-2.5 my-auto">
          {['Northern', 'Metro Hub', 'Coastal Port', 'Southern'].map((hub, i) => (
            <div key={hub} className="bg-white rounded-2xl border-2 border-cyan-200 p-3 shadow-sm space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-600 text-white flex items-center justify-center font-black text-xs">
                H{i + 1}
              </div>
              <div className="text-xs font-black text-slate-900 truncate">{hub}</div>
              <div className="text-xs text-slate-600 font-mono">{420 + i * 180} pallets</div>
              {isRunning && (
                <motion.div
                  className="flex items-center space-x-1 text-xs font-bold text-cyan-700"
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <Truck className="w-4 h-4" />
                  <span>Transit</span>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-cyan-200 p-2.5 flex items-center justify-between text-xs font-mono font-bold">
          <span className="text-slate-700 font-sans">Fleet Corridors:</span>
          <span className="text-emerald-700">Route 101 Clear</span>
          <span className="text-cyan-700">4B On Time</span>
          <span className="text-indigo-700">Port Rail Active</span>
        </div>
      </div>
    );
  }

  if (domain === 'Human Resources') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-purple-50 to-slate-100`}>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { dept: 'Platform Eng', count: '24 / 28', pct: 86, color: 'from-purple-500 to-indigo-500' },
            { dept: 'AI / ML', count: '18 / 20', pct: 90, color: 'from-indigo-500 to-blue-500' },
            { dept: 'Design & Prod', count: '12 / 12', pct: 100, color: 'from-emerald-500 to-teal-500' },
          ].map(p => (
            <div key={p.dept} className="bg-white rounded-2xl border border-purple-200 p-3 space-y-2 shadow-sm">
              <div className="flex justify-between text-xs font-black text-slate-900">
                <span>{p.dept}</span>
                <span className="font-mono text-purple-700">{p.count}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${p.color}`} style={{ width: `${p.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-purple-200 p-3 grid grid-cols-4 gap-2 text-center text-xs">
          <div className="bg-purple-50 rounded-xl p-2"><div className="font-mono font-black text-purple-700 text-sm">240</div><div className="text-slate-600 font-bold">Screened</div></div>
          <div className="bg-indigo-50 rounded-xl p-2"><div className="font-mono font-black text-indigo-700 text-sm">52</div><div className="text-slate-600 font-bold">Tech Round</div></div>
          <div className="bg-blue-50 rounded-xl p-2"><div className="font-mono font-black text-blue-700 text-sm">18</div><div className="text-slate-600 font-bold">Offers Out</div></div>
          <div className="bg-emerald-50 rounded-xl p-2"><div className="font-mono font-black text-emerald-700 text-sm">14</div><div className="text-slate-600 font-bold">Hired</div></div>
        </div>
      </div>
    );
  }

  if (domain === 'Finance') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-amber-50 to-slate-100`}>
        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="bg-white rounded-2xl border border-amber-200 p-3 space-y-1 shadow-sm">
            <div className="text-xs font-bold text-slate-600">Operating Cash</div>
            <div className="text-lg font-black text-emerald-700 font-mono">${Math.round(business.cash).toLocaleString()}</div>
            <div className="text-xs text-emerald-700 font-semibold">Liquid Reserves</div>
          </div>
          <div className="bg-white rounded-2xl border border-amber-200 p-3 space-y-1 shadow-sm">
            <div className="text-xs font-bold text-slate-600">Receivables</div>
            <div className="text-lg font-black text-indigo-700 font-mono">${Math.round(business.revenue * 0.4).toLocaleString()}</div>
            <div className="text-xs text-slate-600 font-semibold">Net 30 Terms</div>
          </div>
          <div className="bg-white rounded-2xl border border-amber-200 p-3 space-y-1 shadow-sm">
            <div className="text-xs font-bold text-slate-600">Liabilities</div>
            <div className="text-lg font-black text-amber-700 font-mono">${Math.round(business.expenses * 0.3).toLocaleString()}</div>
            <div className="text-xs text-slate-600 font-semibold">Payables Due</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-amber-200 p-3 space-y-2 shadow-sm">
          <div className="flex justify-between text-xs font-bold text-slate-800">
            <span>Debt Service Coverage Ratio (DSCR)</span>
            <span className="font-mono text-emerald-700 font-black">2.45x (Safe &gt; 1.35x)</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" style={{ width: '85%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (domain === 'Sales') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-indigo-50 to-slate-100`}>
        <div className="grid grid-cols-4 gap-2 my-auto">
          {[
            { stage: 'Discovery', deals: 8, arr: '$320k', color: 'border-indigo-200 bg-white' },
            { stage: 'Tech Demo', deals: 5, arr: '$450k', color: 'border-purple-200 bg-white' },
            { stage: 'Proposal', deals: 4, arr: '$380k', color: 'border-amber-200 bg-white' },
            { stage: 'Closed Won', deals: orders.filter(o => o.status === 'FULFILLED').length + 2, arr: '$300k', color: 'border-emerald-200 bg-white' },
          ].map(col => (
            <div key={col.stage} className={`rounded-2xl border-2 p-3 space-y-1 shadow-sm ${col.color}`}>
              <div className="text-xs font-black text-slate-900">{col.stage}</div>
              <div className="text-base font-black font-mono text-indigo-700">{col.arr}</div>
              <div className="text-xs text-slate-600 font-semibold">{col.deals} Deals</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-indigo-200 p-3 space-y-2 shadow-sm">
          <div className="flex justify-between text-xs font-bold text-slate-800">
            <span>Quarterly Quota Attainment</span>
            <span className="font-mono text-indigo-700 font-black">92% of $1.2M</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: '92%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (domain === 'Operations') {
    const isProducing = isRunning && production.activeMachinesCount > 0;
    return (
      <div className={`${shellClass} bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 text-white`}>
        <div className="grid grid-cols-12 gap-3 items-center my-auto">
          <div className="col-span-4 bg-slate-800/90 border border-orange-500/40 rounded-2xl p-3 flex flex-col items-center">
            <span className="text-xs font-black text-orange-400 uppercase mb-1">🔥 Furnace Core</span>
            <div className="relative w-20 h-20 rounded-t-full bg-gradient-to-b from-slate-700 to-orange-950 border-2 border-orange-500 flex items-end justify-center overflow-hidden p-1">
              <div className="w-full h-10 rounded-b-lg bg-gradient-to-t from-orange-600 via-amber-500 to-yellow-300" />
            </div>
            <span className="text-xs font-mono font-bold text-amber-300 mt-1">{isProducing ? '1,640°C' : '420°C'}</span>
          </div>

          <div className="col-span-5 bg-slate-800/90 border border-slate-700 rounded-2xl p-3 space-y-2">
            <span className="text-xs font-black text-slate-200">⚙ Continuous Slab Caster</span>
            <div className="relative h-12 bg-slate-950 rounded-xl border border-slate-700 flex items-center px-2 overflow-hidden">
              <motion.div
                className="h-6 w-28 rounded bg-gradient-to-r from-red-600 via-orange-500 to-amber-300 flex items-center justify-center font-mono font-black text-xs text-slate-950"
                animate={isProducing ? { x: [0, 48, 0] } : {}}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                Slab
              </motion.div>
            </div>
            <div className="flex justify-between text-xs font-mono text-slate-300">
              <span>OEE 89%</span>
              <span>Yield 94%</span>
            </div>
          </div>

          <div className="col-span-3 bg-slate-800/90 border border-slate-700 rounded-2xl p-3 flex flex-col items-center">
            <span className="text-xs font-black text-slate-200 mb-2">Coils</span>
            <div className="w-10 h-10 rounded-full border-4 border-slate-400 bg-slate-700" />
            <span className="text-xs font-mono font-bold text-emerald-400 mt-2">
              {inventory.finishedGoods.quantity.toLocaleString()} T
            </span>
          </div>
        </div>

        <div className="bg-slate-800/90 rounded-2xl border border-orange-500/30 p-2.5 flex items-center justify-between text-xs font-bold">
          <span>Safety: <strong className="text-emerald-400 font-mono">100% Free</strong></span>
          <span>PM Window: <strong className="text-amber-400 font-mono">Day 14</strong></span>
          <span>Speed: <strong className="text-orange-400 font-mono">1.8 m/min</strong></span>
        </div>
      </div>
    );
  }

  if (domain === 'Hospitality') {
    return (
      <div className={`${shellClass} bg-gradient-to-b from-teal-50 to-slate-100`}>
        <div className="bg-white rounded-2xl border-2 border-teal-200 p-3 space-y-2 shadow-sm">
          <div className="flex justify-between text-xs font-black text-slate-800">
            <span>🏨 Suite Matrix</span>
            <span className="font-mono text-teal-700">88% Occupied (264 / 300)</span>
          </div>
          <div className="grid grid-cols-10 gap-1">
            {[...Array(20)].map((_, i) => {
              const occ = i % 7 !== 0;
              return (
                <div
                  key={i}
                  className={`h-8 rounded-lg border flex items-center justify-center text-xs font-mono font-bold ${
                    occ ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  {101 + i}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white rounded-2xl border border-teal-200 p-2.5 text-center">
            <div className="text-xs font-black text-slate-900">Ocean Ballroom</div>
            <div className="text-xs font-mono text-emerald-700 font-bold">100% Booked · $42k</div>
          </div>
          <div className="bg-white rounded-2xl border border-teal-200 p-2.5 text-center">
            <div className="text-xs font-black text-slate-900">Palm Pavilion</div>
            <div className="text-xs font-mono text-emerald-700 font-bold">92% Booked · $28k</div>
          </div>
          <div className="bg-white rounded-2xl border border-teal-200 p-2.5 text-center">
            <div className="text-xs font-black text-slate-900">Azure Lounge</div>
            <div className="text-xs font-mono text-emerald-700 font-bold">84% Capacity</div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
