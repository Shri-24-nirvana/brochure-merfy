import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

export default function BenchmarksPage() {
  const clientBenchmarks = [
    { rank: '01', client: 'Apex Beverages Group', sector: 'Manufacturing', outcome: '+$34,200 Net Surplus', margin: '31.4%', grade: 'Tier I' },
    { rank: '02', client: 'OmniMart Retail Holdings', sector: 'Omnichannel Retail', outcome: '+$31,500 Margin Lift', margin: '28.9%', grade: 'Tier I' },
    { rank: '03', client: 'FinCorp Capital Partners', sector: 'Corporate Treasury', outcome: '2.45x DSCR Coverage', margin: '26.2%', grade: 'Tier I' },
    { rank: '04', client: 'Vulcan Steelworks Ltd.', sector: 'Heavy Operations', outcome: '+18.4% Furnace Yield', margin: '22.8%', grade: 'Tier II' },
    { rank: '05', client: 'CloudScale Systems', sector: 'Enterprise SaaS', outcome: '118% Net Retention', margin: '24.5%', grade: 'Tier I' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
        <div className="border-b border-atelier-stone pb-8 space-y-3 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
            Verified Outcomes
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-atelier-forest">
            Client Impact &amp; Benchmarks
          </h1>
          <p className="text-sm sm:text-base text-atelier-muted leading-relaxed">
            Selected performance benchmarks recorded across recent Merfy enterprise architecture and treasury advisory mandates.
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientBenchmarks.slice(0, 3).map(item => (
            <div
              key={item.rank}
              className="bg-atelier-forest text-atelier-cream rounded-3xl p-7 border border-atelier-gold/40 shadow-editorial space-y-4"
            >
              <div className="flex items-center justify-between font-mono text-xs text-atelier-gold">
                <span>BENCHMARK {item.rank}</span>
                <span>{item.grade}</span>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold">{item.client}</h2>
                <div className="text-xs text-atelier-cream/70 mt-1">{item.sector}</div>
              </div>
              <div className="pt-4 border-t border-white/15 flex items-baseline justify-between">
                <span className="font-mono text-sm font-bold text-atelier-gold">{item.outcome}</span>
                <span className="font-mono text-xs text-atelier-cream/80">{item.margin} Margin</span>
              </div>
            </div>
          ))}
        </div>

        {/* Benchmark Ledger */}
        <div className="bg-white border border-atelier-stone rounded-3xl shadow-editorial overflow-hidden">
          <div className="px-6 py-4 border-b border-atelier-stone bg-atelier-parchment/60 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-atelier-gold" />
              <h2 className="font-serif text-xl font-semibold text-atelier-forest">Mandate Performance Ledger</h2>
            </div>
            <span className="font-mono text-xs text-atelier-muted">FY 2025–2026 Cohort</span>
          </div>

          <div className="divide-y divide-atelier-stone/70">
            {clientBenchmarks.map(item => (
              <div key={item.rank} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-4">
                  <span className="font-mono text-xs font-bold text-atelier-gold w-6">{item.rank}</span>
                  <div>
                    <div className="font-serif text-lg font-semibold text-atelier-forest">{item.client}</div>
                    <div className="text-xs text-atelier-muted">{item.sector}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 pl-10 sm:pl-0 font-mono text-xs">
                  <span className="font-bold text-atelier-forest">{item.outcome}</span>
                  <span className="px-2.5 py-1 rounded-full bg-atelier-parchment border border-atelier-stone text-atelier-sage font-semibold">
                    {item.margin}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="/scenarios"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-atelier-gold" />
            <span>Explore Full Case Dossiers</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
