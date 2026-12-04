import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { getScenarioById } from '@/scenarios/registry';
import {
  ChevronLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  DollarSign,
  Gauge,
  Layers,
  Target,
  ShieldCheck,
} from 'lucide-react';

interface ScenarioBriefingClientProps {
  scenarioId: string;
}

export default function ScenarioBriefingClient({ scenarioId }: ScenarioBriefingClientProps) {
  const scenario = getScenarioById(scenarioId);

  if (!scenario || !scenario.config) {
    return (
      <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
        <AppNavbar />
        <main className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-4">
          <h1 className="text-3xl font-extrabold text-merfy-navy">Dossier Not Found</h1>
          <p className="text-sm text-merfy-slate">Requested scenario ID: {scenarioId}</p>
          <Link href="/scenarios" className="text-xs font-bold text-orange-500 hover:underline">
            ← Return to Case Dossiers
          </Link>
        </main>
        <BrochureFooter />
      </div>
    );
  }

  const cfg = scenario.config;

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/scenarios"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-merfy-slate hover:text-orange-500 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Case Dossiers</span>
          </Link>

          <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 text-[11px] font-extrabold uppercase tracking-wider">
            {scenario.domain} Dossier
          </span>
        </div>

        {/* Hero Summary Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#233276] via-[#2B3D8F] to-[#4338CA] text-white p-7 sm:p-10 shadow-sheet space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-orange-500 text-white">{scenario.domain}</span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">Role: {scenario.role}</span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20">{cfg.durationDays} Sim Days</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{scenario.name}</h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                {cfg.overview || scenario.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/simulation/${scenarioId}`}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white font-extrabold text-xs uppercase tracking-wider shadow-md"
              >
                <span>View Floor Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase text-orange-300">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Starting Cash</span>
              </div>
              <div className="text-2xl font-black mt-1">${cfg.initialBusiness.startingCash.toLocaleString()}</div>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase text-sky-300">
                <Gauge className="w-3.5 h-3.5" />
                <span>Base Capacity</span>
              </div>
              <div className="text-2xl font-black mt-1">{cfg.productionParams.baseProductionCapacity.toLocaleString()}</div>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase text-emerald-300">
                <Layers className="w-3.5 h-3.5" />
                <span>Buffer Stock</span>
              </div>
              <div className="text-2xl font-black mt-1">{cfg.inventoryParams.initialRawMaterials.toLocaleString()}</div>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase text-amber-300">
                <Target className="w-3.5 h-3.5" />
                <span>Daily Overhead</span>
              </div>
              <div className="text-2xl font-black mt-1">${cfg.initialBusiness.fixedDailyOverhead.toLocaleString()}</div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="brochure-card p-6 space-y-4 border-l-4 border-l-emerald-500">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-extrabold text-merfy-navy">Learning &amp; Execution Objectives</h2>
            </div>
            <ul className="space-y-2.5">
              {cfg.learningObjectives.map((obj, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-sm text-merfy-slate leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="brochure-card p-6 space-y-4 border-l-4 border-l-orange-500">
            <div className="flex items-center space-x-2">
              <Compass className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-extrabold text-merfy-navy">Strategic Pathways</h2>
            </div>
            <div className="space-y-3">
              {cfg.strategicPaths.map((path, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-merfy-navy">{path.name}</span>
                    <span className="text-[10px] font-bold uppercase text-orange-500">{path.focus}</span>
                  </div>
                  <p className="text-xs text-merfy-slate leading-relaxed">{path.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
