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
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-12">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/scenarios/${scenarioId}`}
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-atelier-muted hover:text-atelier-forest transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to {scenario?.name || 'Dossier'}</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-atelier-gold font-semibold">
            ARCHITECTURE BLUEPRINT · {scenario?.domain.toUpperCase()}
          </span>
        </div>

        {/* Title & Summary */}
        <section className="space-y-4 border-b border-atelier-stone pb-8">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-atelier-forest tracking-tight">
            {scenario?.name || scenarioId} — Operational Blueprint
          </h1>
          <p className="text-base text-atelier-muted max-w-3xl leading-relaxed">
            {scenario?.description}
          </p>
        </section>

        {/* Static Architectural System Plate (Clean 2D SVG, zero 3D animations) */}
        <section className="bg-atelier-forest text-atelier-cream rounded-3xl p-6 sm:p-10 border border-atelier-gold/40 shadow-editorial-lg space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold">
              Static System Schematic · {scenario?.role}
            </span>
            <span className="font-mono text-xs text-atelier-cream/75">
              Target Metric: {scenario?.keyMetric}
            </span>
          </div>

          <div className="bg-atelier-moss/60 border border-white/10 rounded-2xl p-5 sm:p-8">
            <svg viewBox="0 0 820 220" className="w-full h-auto" fill="none" role="img" aria-label="Operational Flow Blueprint">
              <rect x="6" y="6" width="808" height="208" rx="14" stroke="#B8893A" strokeOpacity="0.4" strokeDasharray="5 5" />

              {/* Stage 1: Input */}
              <rect x="36" y="46" width="200" height="128" rx="12" fill="#143628" stroke="#B8893A" strokeWidth="1.5" />
              <text x="136" y="76" textAnchor="middle" fill="#B8893A" fontSize="11" fontFamily="monospace" letterSpacing="1.6">STAGE 01 · INPUT</text>
              <text x="136" y="106" textAnchor="middle" fill="#FBF8F3" fontSize="18" fontFamily="serif" fontWeight="600">Capital &amp; Supply</text>
              <text x="136" y="136" textAnchor="middle" fill="#D5DDD8" fontSize="12" fontFamily="monospace">
                ${cfg?.initialBusiness.startingCash.toLocaleString() || '100,000'} Reserve
              </text>
              <text x="136" y="156" textAnchor="middle" fill="#D5DDD8" fontSize="12" fontFamily="monospace">
                {cfg?.inventoryParams.initialRawMaterials.toLocaleString() || '6,000'} Buffer Units
              </text>

              {/* Connector 1 */}
              <line x1="236" y1="110" x2="310" y2="110" stroke="#B8893A" strokeWidth="2" />
              <polygon points="304,104 314,110 304,116" fill="#B8893A" />

              {/* Stage 2: Core Execution */}
              <rect x="314" y="46" width="200" height="128" rx="12" fill="#1F4D3A" stroke="#F4E9D2" strokeWidth="1.5" />
              <text x="414" y="76" textAnchor="middle" fill="#F4E9D2" fontSize="11" fontFamily="monospace" letterSpacing="1.6">STAGE 02 · CORE</text>
              <text x="414" y="106" textAnchor="middle" fill="#FBF8F3" fontSize="18" fontFamily="serif" fontWeight="600">Throughput Engine</text>
              <text x="414" y="136" textAnchor="middle" fill="#D5DDD8" fontSize="12" fontFamily="monospace">
                {cfg?.productionParams.baseProductionCapacity.toLocaleString() || '800'} / day Baseline
              </text>
              <text x="414" y="156" textAnchor="middle" fill="#D5DDD8" fontSize="12" fontFamily="monospace">
                {cfg?.machines.length || 1} Initial Line(s)
              </text>

              {/* Connector 2 */}
              <line x1="514" y1="110" x2="588" y2="110" stroke="#B8893A" strokeWidth="2" />
              <polygon points="582,104 592,110 582,116" fill="#B8893A" />

              {/* Stage 3: Commercial Output */}
              <rect x="592" y="46" width="192" height="128" rx="12" fill="#143628" stroke="#B8893A" strokeWidth="1.5" />
              <text x="688" y="76" textAnchor="middle" fill="#B8893A" fontSize="11" fontFamily="monospace" letterSpacing="1.6">STAGE 03 · VALUE</text>
              <text x="688" y="106" textAnchor="middle" fill="#FBF8F3" fontSize="18" fontFamily="serif" fontWeight="600">Client Delivery</text>
              <text x="688" y="136" textAnchor="middle" fill="#D5DDD8" fontSize="12" fontFamily="monospace">
                {cfg?.initialOrders.length || 1}+ Anchor Contracts
              </text>
              <text x="688" y="156" textAnchor="middle" fill="#F4E9D2" fontSize="12" fontFamily="monospace">
                Board Scorecard
              </text>
            </svg>
          </div>
        </section>

        {/* Detailed Parameter Matrix */}
        {cfg && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-atelier-stone rounded-3xl p-6 shadow-editorial space-y-4">
              <div className="flex items-center space-x-2 text-atelier-forest font-serif text-xl font-semibold">
                <BarChart3 className="w-5 h-5 text-atelier-gold" />
                <span>Unit Economics</span>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-atelier-stone/60 pb-2">
                  <dt className="text-atelier-muted">Variable Cost / Unit</dt>
                  <dd className="font-mono font-bold text-atelier-forest">${cfg.productionParams.productionCostPerUnit.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between border-b border-atelier-stone/60 pb-2">
                  <dt className="text-atelier-muted">Input Unit Cost</dt>
                  <dd className="font-mono font-bold text-atelier-forest">${cfg.inventoryParams.rawMaterialUnitCost.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-atelier-muted">Fixed Daily Overhead</dt>
                  <dd className="font-mono font-bold text-atelier-forest">${cfg.initialBusiness.fixedDailyOverhead}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-atelier-stone rounded-3xl p-6 shadow-editorial space-y-4">
              <div className="flex items-center space-x-2 text-atelier-forest font-serif text-xl font-semibold">
                <Layers className="w-5 h-5 text-atelier-gold" />
                <span>Capacity Governance</span>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-atelier-stone/60 pb-2">
                  <dt className="text-atelier-muted">Expansion CapEx</dt>
                  <dd className="font-mono font-bold text-atelier-forest">${cfg.productionParams.additionalMachineCost.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between border-b border-atelier-stone/60 pb-2">
                  <dt className="text-atelier-muted">Incremental Output</dt>
                  <dd className="font-mono font-bold text-atelier-forest">+{cfg.productionParams.additionalMachineCapacity}/d</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-atelier-muted">Reorder Threshold</dt>
                  <dd className="font-mono font-bold text-atelier-forest">{cfg.inventoryParams.rawMaterialReorderThreshold.toLocaleString()} un.</dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-atelier-stone rounded-3xl p-6 shadow-editorial space-y-4">
              <div className="flex items-center space-x-2 text-atelier-forest font-serif text-xl font-semibold">
                <ShieldCheck className="w-5 h-5 text-atelier-gold" />
                <span>Executive Deliverables</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-atelier-muted">
                {cfg.learningObjectives.slice(0, 3).map((obj, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-atelier-gold flex-shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/simulation/results"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-atelier-forest hover:text-atelier-gold pt-2"
              >
                <span>Inspect Sample Board Audit</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </main>

      <BrochureFooter />
    </div>
  );
}
