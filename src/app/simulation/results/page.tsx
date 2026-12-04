import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { ArrowRight, CheckCircle2, DollarSign, Gauge, Target, TrendingUp } from 'lucide-react';

export default function ExecutiveAuditReportPage() {
  const kpis = [
    { label: 'Closing Treasury', value: '$134,200', icon: DollarSign, accent: 'border-l-emerald-500', text: 'text-emerald-600' },
    { label: 'Net Surplus', value: '+$34,200', icon: TrendingUp, accent: 'border-l-blue-500', text: 'text-blue-600' },
    { label: 'Fulfillment', value: '100%', icon: Target, accent: 'border-l-purple-500', text: 'text-purple-600' },
    { label: 'Utilization', value: '94%', icon: Gauge, accent: 'border-l-orange-500', text: 'text-orange-500' },
  ];

  const milestones = [
    { day: 'Day 01', action: 'Accepted Anchor Contract (5,000 units · $60,000)', impact: 'Committed' },
    { day: 'Day 02', action: 'Procured Line 02 Bottling Asset (+200 b/day)', impact: '-$20,000 CapEx' },
    { day: 'Day 03', action: 'Captured Metro Retailers Spot Order ($16/unit)', impact: '+$51,200 Gross' },
    { day: 'Day 05', action: 'Delivered Global Supermarkets Ahead of Deadline', impact: '+$60,000 Settled' },
    { day: 'Day 07', action: 'Closed 7-Day Cycle at Zero Stockout Incidents', impact: 'Grade A+ Verified' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        <section className="rounded-3xl bg-gradient-to-r from-[#233276] via-[#2B3D8F] to-[#4338CA] text-white p-7 sm:p-10 shadow-sheet flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
              POST-RUN EXECUTIVE AUDIT · APEX BEVERAGES
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Performance Scorecard</h1>
            <p className="text-sm text-white/80 leading-relaxed">
              Revealed once the horizon concludes—pairing real working-capital P&amp;L with chronological decision accountability.
            </p>
          </div>

          <div className="rounded-2xl bg-white/15 border border-white/25 px-7 py-5 text-center flex-shrink-0">
            <div className="text-5xl font-black text-amber-300">96</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/85 mt-1">
              Grade A+ · Tier I
            </div>
          </div>
        </section>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className={`brochure-card p-5 border-l-4 ${k.accent} space-y-1.5`}>
                <div className="flex items-center space-x-1.5 text-xs font-bold text-merfy-slate">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{k.label}</span>
                </div>
                <div className={`text-2xl sm:text-3xl font-black ${k.text}`}>{k.value}</div>
              </div>
            );
          })}
        </div>

        <div className="brochure-card p-6 sm:p-7 space-y-4">
          <h2 className="text-lg font-extrabold text-merfy-navy border-b border-slate-100 pb-3">
            Decision Audit Trail
          </h2>
          <div className="space-y-2.5">
            {milestones.map(m => (
              <div key={m.day} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="font-mono font-bold text-orange-500">{m.day}</span>
                  <span className="font-bold text-merfy-navy">{m.action}</span>
                </div>
                <span className="font-mono font-extrabold text-indigo-600 pl-7 sm:pl-0">{m.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white text-xs font-extrabold shadow-sm"
          >
            <span>Return to Full 8-Page Brochure</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
