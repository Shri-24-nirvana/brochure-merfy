import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';

export default function FirmHeritagePage() {
  const milestones = [
    {
      year: '2026 · Q4',
      code: 'MANDATE 09',
      title: 'Apex Beverages Bottling Architecture',
      sector: 'Manufacturing & Supply Chain',
      outcome: '+28,400 Operating Surplus · 98% On-Time Delivery',
      summary:
        'Designed capacity expansion strategy, automated raw-material reorder thresholds, and executive telemetry across multi-line beverage facilities.',
    },
    {
      year: '2026 · Q2',
      code: 'MANDATE 06',
      title: 'CloudScale SaaS Commercial Re-Platforming',
      sector: 'Enterprise Software',
      outcome: '$1.45M ARR Pipeline · 118% Net Retention',
      summary:
        'Re-architected pricing tiers, customer lifecycle telemetry, and sales-velocity governance across EMEA and APAC enterprise teams.',
    },
    {
      year: '2025 · Q4',
      code: 'MANDATE 03',
      title: 'FinCorp Liquidity & Covenant Framework',
      sector: 'Corporate Finance',
      outcome: '18.4 Months Runway · 2.45x DSCR',
      summary:
        'Established working-capital discipline, automated payables staging, and board-ready solvency diagnostics.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
        <div className="border-b border-atelier-stone pb-8 space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
            Firm Chronicle
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-atelier-forest">
            Heritage &amp; Selected Milestones
          </h1>
          <p className="text-sm sm:text-base text-atelier-muted max-w-2xl leading-relaxed">
            Founded on the principle that operational clarity and disciplined engineering belong together, Merfy maintains an enduring archive of client transformations.
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {[
            { label: 'Active Offices', value: '3 Studios' },
            { label: 'Sector Practices', value: '9 Verticals' },
            { label: 'Audit Rating', value: 'Tier I' },
          ].map(stat => (
            <div key={stat.label} className="bg-atelier-parchment border border-atelier-stone rounded-2xl p-5 text-center">
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-atelier-forest">{stat.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-5">
          {milestones.map(m => (
            <article key={m.code} className="bg-white border border-atelier-stone rounded-3xl p-6 sm:p-8 shadow-editorial space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center space-x-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-atelier-forest text-atelier-cream font-semibold">
                    {m.code}
                  </span>
                  <span className="text-atelier-gold font-semibold">{m.sector}</span>
                </div>
                <span className="flex items-center space-x-1.5 text-atelier-muted">
                  <Calendar className="w-3.5 h-3.5 text-atelier-gold" />
                  <span>{m.year}</span>
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-atelier-forest">{m.title}</h2>
              <p className="text-sm text-atelier-muted leading-relaxed">{m.summary}</p>

              <div className="pt-3 border-t border-atelier-stone/70 flex items-center space-x-2 text-xs font-mono font-bold text-atelier-forest">
                <CheckCircle2 className="w-4 h-4 text-atelier-gold flex-shrink-0" />
                <span>{m.outcome}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/profile"
            className="inline-flex items-center space-x-2 px-7 py-4 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <span>View Leadership &amp; Credentials</span>
            <ArrowRight className="w-4 h-4 text-atelier-gold" />
          </Link>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
