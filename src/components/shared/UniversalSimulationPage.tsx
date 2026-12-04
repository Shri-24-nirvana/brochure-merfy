import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { getScenarioById } from '@/scenarios/registry';
import { ChevronLeft, ArrowUpRight, CheckCircle2, Layers, ShieldCheck, BarChart3 } from 'lucide-react';

interface UniversalSimulationPageProps {
  scenarioId: string;
}

export default function StaticBlueprintPage({ scenarioId }: UniversalSimulationPageProps) {
  const scenario = getScenarioById(scenarioId);
  const cfg = scenario?.config;

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/scenarios/${scenarioId}`}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-merfy-slate hover:text-orange-500 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to {scenario?.name || 'Dossier'}</span>
          </Link>

          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-[11px] font-extrabold uppercase tracking-wider">
            OPERATIONAL BLUEPRINT · {scenario?.domain}
          </span>
        </div>

        <section className="space-y-2 border-b border-slate-200 pb-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-merfy-navy">
            {scenario?.name || scenarioId} — Floor Blueprint
          </h1>
          <p className="text-sm sm:text-base text-merfy-slate max-w-3xl leading-relaxed">
            {scenario?.description}
          </p>
        </section>

        {/* Static 2D System Schematic (No 3D animations) */}
        <section className="brochure-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-500">
              System Flow Architecture · {scenario?.role}
            </span>
            <span className="font-mono text-xs font-bold text-indigo-600">
              Key Metric: {scenario?.keyMetric}
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-6">
            <svg viewBox="0 0 820 210" className="w-full h-auto" fill="none" role="img" aria-label="Operational Flow Schematic">
              <rect x="6" y="6" width="808" height="198" rx="14" stroke="#CBD5E1" strokeDasharray="5 5" />

              <rect x="34" y="42" width="204" height="126" rx="14" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2" />
              <text x="136" y="72" textAnchor="middle" fill="#3B82F6" fontSize="10" fontWeight="800">01 · CAPITAL &amp; SUPPLY</text>
              <text x="136" y="102" textAnchor="middle" fill="#161F3D" fontSize="16" fontWeight="800">Opening Buffer</text>
              <text x="136" y="128" textAnchor="middle" fill="#5A647B" fontSize="11" fontFamily="monospace">
                ${cfg?.initialBusiness.startingCash.toLocaleString() || '100,000'} Cash
              </text>
              <text x="136" y="148" textAnchor="middle" fill="#5A647B" fontSize="11" fontFamily="monospace">
                {cfg?.inventoryParams.initialRawMaterials.toLocaleString() || '6,000'} Units Raw
              </text>

              <line x1="238" y1="105" x2="306" y2="105" stroke="#F97316" strokeWidth="2.5" />
              <polygon points="300,99 310,105 300,111" fill="#F97316" />

              <rect x="310" y="42" width="204" height="126" rx="14" fill="#FFF7ED" stroke="#F97316" strokeWidth="2" />
              <text x="412" y="72" textAnchor="middle" fill="#F97316" fontSize="10" fontWeight="800">02 · LIVING FLOOR</text>
              <text x="412" y="102" textAnchor="middle" fill="#161F3D" fontSize="16" fontWeight="800">Throughput Line</text>
              <text x="412" y="128" textAnchor="middle" fill="#5A647B" fontSize="11" fontFamily="monospace">
                {cfg?.productionParams.baseProductionCapacity.toLocaleString() || '800'} / day Baseline
              </text>
              <text x="412" y="148" textAnchor="middle" fill="#5A647B" fontSize="11" fontFamily="monospace">
                {cfg?.machines.length || 1} Active Station(s)
              </text>

              <line x1="514" y1="105" x2="582" y2="105" stroke="#10B981" strokeWidth="2.5" />
              <polygon points="576,99 586,105 576,111" fill="#10B981" />

              <rect x="586" y="42" width="200" height="126" rx="14" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
              <text x="686" y="72" textAnchor="middle" fill="#10B981" fontSize="10" fontWeight="800">03 · ASSESSMENT</text>
              <text x="686" y="102" textAnchor="middle" fill="#161F3D" fontSize="16" fontWeight="800">Delivery &amp; Audit</text>
              <text x="686" y="128" textAnchor="middle" fill="#5A647B" fontSize="11" fontFamily="monospace">
                {cfg?.initialOrders.length || 1}+ Client Contracts
              </text>
              <text x="686" y="148" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace" fontWeight="700">
                Executive Scorecard
              </text>
            </svg>
          </div>
        </section>

        {cfg && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="brochure-card p-6 border-l-4 border-l-blue-500 space-y-3">
              <div className="flex items-center space-x-2 font-extrabold text-merfy-navy">
                <BarChart3 className="w-4 h-4 text-blue-500" />
                <span>Unit Economics</span>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <dt className="text-merfy-slate">Variable Cost / Unit</dt>
                  <dd className="font-mono font-bold text-merfy-navy">${cfg.productionParams.productionCostPerUnit.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <dt className="text-merfy-slate">Input Unit Cost</dt>
                  <dd className="font-mono font-bold text-merfy-navy">${cfg.inventoryParams.rawMaterialUnitCost.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-merfy-slate">Fixed Daily Overhead</dt>
                  <dd className="font-mono font-bold text-merfy-navy">${cfg.initialBusiness.fixedDailyOverhead}</dd>
                </div>
              </dl>
            </div>

            <div className="brochure-card p-6 border-l-4 border-l-purple-500 space-y-3">
              <div className="flex items-center space-x-2 font-extrabold text-merfy-navy">
                <Layers className="w-4 h-4 text-purple-500" />
                <span>Capacity &amp; CapEx</span>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <dt className="text-merfy-slate">Expansion Cost</dt>
                  <dd className="font-mono font-bold text-merfy-navy">${cfg.productionParams.additionalMachineCost.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <dt className="text-merfy-slate">Incremental Output</dt>
                  <dd className="font-mono font-bold text-merfy-navy">+{cfg.productionParams.additionalMachineCapacity}/d</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-merfy-slate">Reorder Threshold</dt>
                  <dd className="font-mono font-bold text-merfy-navy">{cfg.inventoryParams.rawMaterialReorderThreshold.toLocaleString()} un.</dd>
                </div>
              </dl>
            </div>

            <div className="brochure-card p-6 border-l-4 border-l-emerald-500 space-y-3">
              <div className="flex items-center space-x-2 font-extrabold text-merfy-navy">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Audit Outcomes</span>
              </div>
              <ul className="space-y-1.5 text-xs text-merfy-slate">
                {cfg.learningObjectives.slice(0, 3).map((obj, i) => (
                  <li key={i} className="flex items-start space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/simulation/results"
                className="inline-flex items-center space-x-1 text-xs font-extrabold text-orange-500 hover:underline pt-1"
              >
                <span>View Sample Audit Report</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </main>

      <BrochureFooter />
    </div>
  );
}
