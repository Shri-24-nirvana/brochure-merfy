import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

export default function BenchmarksPage() {
  const clientBenchmarks = [
    { rank: '01', client: 'Arjun Mehta · Apex Beverages', sector: 'Manufacturing', outcome: '+$34,200 Surplus', score: '98', badge: 'bg-amber-100 text-amber-700' },
    { rank: '02', client: 'Sophia Chen · Sahyadri Freight', sector: '2.5D Logistics', outcome: '+$31,500 Surplus', score: '95', badge: 'bg-slate-100 text-slate-700' },
    { rank: '03', client: 'Rohan Sharma · Sweet Crumb', sector: 'Central Kitchen', outcome: '+$28,900 Surplus', score: '92', badge: 'bg-orange-100 text-orange-700' },
    { rank: '04', client: 'Elena Rostova · OmniMart Retail', sector: 'Retail', outcome: '+$26,100 Surplus', score: '89', badge: 'bg-blue-50 text-blue-700' },
    { rank: '05', client: 'Devika Patel · FinCorp Capital', sector: 'Treasury', outcome: '+$24,500 Surplus', score: '87', badge: 'bg-purple-50 text-purple-700' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-10">
        <div className="border-b border-slate-200 pb-6 space-y-2 max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-[11px] font-extrabold uppercase tracking-wider">
            COHORT BENCHMARKS
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-merfy-navy">
            Leaderboard &amp; <span className="text-orange-500">Rankings</span>
          </h1>
          <div className="w-12 h-1 rounded-full bg-orange-500" />
          <p className="text-sm text-merfy-slate leading-relaxed pt-1">
            Rank learners and cohorts under identical economic starting conditions across manufacturing, logistics, and treasury runs.
          </p>
        </div>

        {/* Top 3 Podium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {clientBenchmarks.slice(0, 3).map(item => (
            <div key={item.rank} className="brochure-card p-6 border-t-4 border-t-orange-500 space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${item.badge}`}>
                  Rank #{item.rank}
                </span>
                <span className="text-2xl font-black text-indigo-600">{item.score}</span>
              </div>
              <div>
                <h2 className="text-base font-extrabold text-merfy-navy">{item.client}</h2>
                <div className="text-xs text-merfy-slate mt-0.5">{item.sector}</div>
              </div>
              <div className="pt-3 border-t border-slate-100 font-mono text-xs font-bold text-emerald-600">
                {item.outcome}
              </div>
            </div>
          ))}
        </div>

        {/* Benchmark Ledger */}
        <div className="brochure-card overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-orange-500" />
              <h2 className="text-base font-extrabold text-merfy-navy">Verified Cohort Standings</h2>
            </div>
            <span className="font-mono text-xs text-slate-400">2026 Cohort</span>
          </div>

          <div className="divide-y divide-slate-100">
            {clientBenchmarks.map(item => (
              <div key={item.rank} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-4">
                  <span className="font-mono text-xs font-extrabold text-orange-500 w-6">#{item.rank}</span>
                  <div>
                    <div className="text-sm font-extrabold text-merfy-navy">{item.client}</div>
                    <div className="text-xs text-merfy-slate">{item.sector}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 pl-10 sm:pl-0 font-mono text-xs">
                  <span className="font-bold text-emerald-600">{item.outcome}</span>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 font-black">
                    {item.score}/100
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="/scenarios"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white text-xs font-extrabold shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Explore Business Scenarios</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
