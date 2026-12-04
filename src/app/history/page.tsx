import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';

export default function FirmHeritagePage() {
  const milestones = [
    {
      year: 'Run #0921 · Manufacturing',
      code: 'APEX BEVERAGES',
      title: 'Expansion Strategy · Line 02 CapEx Calibration',
      outcome: '+$28,400 Operating Surplus · 98% On-Time Delivery',
      summary:
        'Evaluated $20,000 rotary line addition early to fulfill Global Supermarkets (5,000 bottles) and capture Metro Retailers ($16/bottle) spot demand.',
      accent: 'border-l-blue-500',
    },
    {
      year: 'Run #0844 · 2.5D Freight Depot',
      code: 'SAHYADRI FREIGHT',
      title: 'Monsoon Dispatch · Fuel & Preventive Servicing',
      outcome: '100% Fleet Uptime · Zero Breakdown Penalties',
      summary:
        'Balanced diesel and AdBlue fuel costs, engine/tyre servicing cycles, and payload-matched dispatch schedules across the Pune corridor.',
      accent: 'border-l-emerald-500',
    },
    {
      year: 'Run #0712 · Central Kitchen',
      code: 'SWEET CRUMB BAKERY',
      title: 'Festival Rush · Multi-Oven Lead-Time Planning',
      outcome: '450 Cakes Fulfilled Ahead of Day 4 Cutoff',
      summary:
        'Planned 1-day oven installation lead times ahead of peak festival demand without exhausting cold storage buffer cash.',
      accent: 'border-l-orange-500',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-10">
        <div className="border-b border-slate-200 pb-6 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-[11px] font-extrabold uppercase tracking-wider">
            OPERATING ARCHIVE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-merfy-navy">
            Decision <span className="text-orange-500">Chronicle</span>
          </h1>
          <div className="w-12 h-1 rounded-full bg-orange-500" />
          <p className="text-sm text-merfy-slate max-w-2xl leading-relaxed pt-1">
            Repeatable records of operational runs across beverages, bakeries, and freight depots—capturing strategy and P&amp;L consequences.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Visual Worlds', value: '3 Core', cls: 'text-blue-600' },
            { label: 'Domain Modules', value: '9 Active', cls: 'text-purple-600' },
            { label: 'Audit Grade', value: 'Grade A+', cls: 'text-emerald-600' },
          ].map(stat => (
            <div key={stat.label} className="brochure-card p-5 text-center">
              <div className={`text-2xl sm:text-3xl font-black ${stat.cls}`}>{stat.value}</div>
              <div className="text-xs font-bold text-merfy-slate mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {milestones.map(m => (
            <article key={m.code} className={`brochure-card p-6 border-l-4 ${m.accent} space-y-2.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 font-extrabold">
                  {m.code}
                </span>
                <span className="flex items-center space-x-1.5 font-mono text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-orange-500" />
                  <span>{m.year}</span>
                </span>
              </div>

              <h2 className="text-lg font-extrabold text-merfy-navy">{m.title}</h2>
              <p className="text-xs sm:text-sm text-merfy-slate leading-relaxed">{m.summary}</p>

              <div className="pt-2.5 border-t border-slate-100 flex items-center space-x-2 text-xs font-mono font-bold text-emerald-600">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{m.outcome}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/profile"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white text-xs font-extrabold shadow-sm"
          >
            <span>View Leadership &amp; Contact</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
