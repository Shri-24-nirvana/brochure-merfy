import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { ArrowRight, CheckCircle2, DollarSign, Gauge, Target, TrendingUp } from 'lucide-react';

export default function ExecutiveAuditReportPage() {
  const kpis = [
    { label: 'Closing Treasury', value: '$134,200', icon: DollarSign },
    { label: 'Operating Surplus', value: '+$34,200', icon: TrendingUp },
    { label: 'Contract Fulfillment', value: '100%', icon: Target },
    { label: 'Plant Utilization', value: '94%', icon: Gauge },
  ];

  const milestones = [
    { day: 'Day 01', action: 'Accepted Anchor Contract (5,000 units · $60,000)', impact: 'Committed' },
    { day: 'Day 02', action: 'Procured Line 02 Bottling Asset (+200 b/day)', impact: '-$20,000 CapEx' },
    { day: 'Day 03', action: 'Captured Metro Retailers Spot Order ($16/unit)', impact: '+$51,200 Gross' },
    { day: 'Day 05', action: 'Delivered Global Supermarkets Ahead of Deadline', impact: '+$60,000 Settled' },
    { day: 'Day 07', action: 'Closed 7-Day Cycle at Zero Stockout Incidents', impact: 'Grade A+ Verified' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        {/* Executive Audit Masthead */}
        <section className="bg-atelier-forest text-atelier-cream rounded-3xl p-8 sm:p-10 border border-atelier-gold/40 shadow-editorial-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
              Sample Board Audit Report · Apex Beverages
            </span>
            <h1 className="font-serif text-4xl font-semibold">Executive Performance Dossier</h1>
            <p className="text-sm text-atelier-cream/80 leading-relaxed">
              Illustrates Merfy&apos;s board-level outcome framework pairing capital discipline with full customer fulfillment across an operating cycle.
            </p>
          </div>

          <div className="bg-atelier-moss border border-atelier-gold/50 rounded-2xl px-7 py-5 text-center flex-shrink-0">
            <div className="font-serif text-5xl font-semibold text-atelier-gold">96</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-cream/80 mt-1">
              Tier I · Grade A+
            </div>
          </div>
        </section>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="bg-white border border-atelier-stone rounded-2xl p-5 shadow-editorial space-y-1.5">
                <div className="flex items-center space-x-1.5 text-xs font-mono text-atelier-muted">
                  <Icon className="w-3.5 h-3.5 text-atelier-gold" />
                  <span>{k.label}</span>
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-semibold text-atelier-forest">{k.value}</div>
              </div>
            );
          })}
        </div>

        {/* Audit Trail */}
        <div className="bg-white border border-atelier-stone rounded-3xl p-7 shadow-editorial space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-atelier-forest border-b border-atelier-stone pb-3">
            Verified Execution Chronology
          </h2>
          <div className="space-y-2.5">
            {milestones.map(m => (
              <div key={m.day} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl bg-atelier-parchment/60 border border-atelier-stone/80 text-xs sm:text-sm">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-atelier-forest flex-shrink-0" />
                  <span className="font-mono font-bold text-atelier-gold">{m.day}</span>
                  <span className="font-semibold text-atelier-ink">{m.action}</span>
                </div>
                <span className="font-mono font-bold text-atelier-forest pl-7 sm:pl-0">{m.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-7 py-4 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <span>Return to Brochure Overview</span>
            <ArrowRight className="w-4 h-4 text-atelier-gold" />
          </Link>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
