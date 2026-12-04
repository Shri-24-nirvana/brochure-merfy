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
      <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
        <AppNavbar />
        <main className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-atelier-forest">Dossier Not Found</h1>
          <p className="text-sm text-atelier-muted">Requested dossier ID: {scenarioId}</p>
          <Link href="/scenarios" className="text-xs font-semibold uppercase tracking-wider text-atelier-gold hover:underline">
            ← Return to Case Dossiers
          </Link>
        </main>
        <BrochureFooter />
      </div>
    );
  }

  const cfg = scenario.config;

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/scenarios"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-atelier-muted hover:text-atelier-forest transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Case Dossiers</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-atelier-gold font-semibold">
            MERFY DOSSIER · {scenario.id.toUpperCase()}
          </span>
        </div>

        {/* Editorial Dossier Hero Card */}
        <section className="bg-atelier-forest text-atelier-cream rounded-3xl p-7 sm:p-12 border border-atelier-gold/40 shadow-editorial-lg space-y-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="px-3 py-1 rounded-full bg-atelier-gold text-atelier-forest font-bold">
              {scenario.domain}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-atelier-cream">
              Advisory Role: {scenario.role}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-atelier-gold">
              {cfg.durationDays} Day Engagement Horizon
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
                {scenario.name}
              </h1>
              <p className="text-sm sm:text-base text-atelier-cream/80 leading-relaxed max-w-2xl">
                {cfg.overview || scenario.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/simulation/${scenarioId}`}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl bg-atelier-gold hover:bg-atelier-gold/90 text-atelier-forest font-bold text-xs uppercase tracking-[0.16em] transition-colors shadow-sm"
              >
                <span>View Architecture Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Baseline Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/15">
            <div className="bg-atelier-moss/60 border border-white/15 rounded-2xl p-4">
              <div className="flex items-center space-x-1.5 text-[11px] font-mono uppercase text-atelier-gold">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Starting Treasury</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                ${cfg.initialBusiness.startingCash.toLocaleString()}
              </div>
            </div>

            <div className="bg-atelier-moss/60 border border-white/15 rounded-2xl p-4">
              <div className="flex items-center space-x-1.5 text-[11px] font-mono uppercase text-atelier-gold">
                <Gauge className="w-3.5 h-3.5" />
                <span>Base Capacity</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                {cfg.productionParams.baseProductionCapacity.toLocaleString()}
              </div>
            </div>

            <div className="bg-atelier-moss/60 border border-white/15 rounded-2xl p-4">
              <div className="flex items-center space-x-1.5 text-[11px] font-mono uppercase text-atelier-gold">
                <Layers className="w-3.5 h-3.5" />
                <span>Buffer Stock</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                {cfg.inventoryParams.initialRawMaterials.toLocaleString()}
              </div>
            </div>

            <div className="bg-atelier-moss/60 border border-white/15 rounded-2xl p-4">
              <div className="flex items-center space-x-1.5 text-[11px] font-mono uppercase text-atelier-gold">
                <Target className="w-3.5 h-3.5" />
                <span>Daily Overhead</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                ${cfg.initialBusiness.fixedDailyOverhead.toLocaleString()}
              </div>
            </div>
          </div>
        </section>

        {/* Objectives & Strategic Frameworks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-atelier-stone rounded-3xl p-7 shadow-editorial space-y-5">
            <div className="flex items-center space-x-2.5 border-b border-atelier-stone pb-4">
              <ShieldCheck className="w-5 h-5 text-atelier-gold" />
              <h2 className="font-serif text-2xl font-semibold text-atelier-forest">Mandate Objectives</h2>
            </div>

            <ul className="space-y-3">
              {cfg.learningObjectives.map((obj, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-atelier-muted leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-atelier-forest flex-shrink-0 mt-1" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-atelier-stone rounded-3xl p-7 shadow-editorial space-y-5">
            <div className="flex items-center space-x-2.5 border-b border-atelier-stone pb-4">
              <Compass className="w-5 h-5 text-atelier-gold" />
              <h2 className="font-serif text-2xl font-semibold text-atelier-forest">Strategic Approaches</h2>
            </div>

            <div className="space-y-4">
              {cfg.strategicPaths.map((path, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-atelier-parchment/70 border border-atelier-stone space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-lg font-semibold text-atelier-forest">{path.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-atelier-gold font-bold">
                      {path.focus}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-atelier-muted leading-relaxed">{path.description}</p>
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
