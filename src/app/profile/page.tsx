import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { Award, CheckCircle2, Mail, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

export default function LeadershipProfilePage() {
  const competencies = [
    { name: 'Production Line Balancing & CapEx Strategy', rating: '96%' },
    { name: 'Supply Chain & Buffer Calibration', rating: '94%' },
    { name: 'Enterprise SaaS Architecture & Telemetry', rating: '95%' },
    { name: 'Working Capital & Liquidity Governance', rating: '91%' },
    { name: 'Commercial Contract & Fulfillment Discipline', rating: '97%' },
  ];

  const offices = [
    { city: 'London', address: '14 Savile Row, Mayfair, W1S 3JN', focus: 'Board Advisory & Treasury' },
    { city: 'Singapore', address: 'One Raffles Place, Tower 2', focus: 'APAC Supply Chain & SaaS' },
    { city: 'Mumbai', address: 'Maker Maxity, Bandra Kurla Complex', focus: 'Engineering & Industrial Ops' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
        {/* Firm Leadership Masthead */}
        <section className="bg-atelier-forest text-atelier-cream rounded-3xl p-8 sm:p-12 border border-atelier-gold/40 shadow-editorial-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
              Managing Practice
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
              Merfy Leadership &amp; Credentials
            </h1>
            <p className="text-sm sm:text-base text-atelier-cream/80 leading-relaxed">
              Our partners combine industrial operations leadership, corporate finance pedigree, and senior systems architecture to deliver measurable boardroom outcomes.
            </p>
          </div>

          <div className="bg-atelier-moss/70 border border-white/15 rounded-2xl px-7 py-5 text-center flex-shrink-0">
            <div className="font-serif text-4xl font-semibold text-atelier-gold">10+ Yrs</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-cream/80 mt-1">
              Advisory Stewardship
            </div>
          </div>
        </section>

        {/* Core Practice Strengths + Accreditations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-atelier-stone rounded-3xl p-7 shadow-editorial space-y-5">
            <div className="flex items-center space-x-2 border-b border-atelier-stone pb-4">
              <ShieldCheck className="w-5 h-5 text-atelier-gold" />
              <h2 className="font-serif text-2xl font-semibold text-atelier-forest">Practice Index</h2>
            </div>

            <div className="space-y-4">
              {competencies.map(c => (
                <div key={c.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-atelier-ink">{c.name}</span>
                    <span className="font-mono text-atelier-forest font-bold">{c.rating}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-atelier-parchment overflow-hidden border border-atelier-stone/60">
                    <div className="h-full bg-atelier-forest rounded-full" style={{ width: c.rating }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-atelier-stone rounded-3xl p-7 shadow-editorial space-y-5">
            <div className="flex items-center space-x-2 border-b border-atelier-stone pb-4">
              <Award className="w-5 h-5 text-atelier-gold" />
              <h2 className="font-serif text-2xl font-semibold text-atelier-forest">Global Atelier Studios</h2>
            </div>

            <div className="space-y-3">
              {offices.map(o => (
                <div key={o.city} className="p-4 rounded-2xl bg-atelier-parchment/70 border border-atelier-stone flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="font-serif text-xl font-semibold text-atelier-forest flex items-center space-x-1.5">
                      <MapPin className="w-4 h-4 text-atelier-gold" />
                      <span>{o.city}</span>
                    </div>
                    <div className="text-xs text-atelier-muted">{o.address}</div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-atelier-sage font-semibold text-right">
                    {o.focus}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:concierge@merfy.co"
                className="flex-1 inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Mail className="w-4 h-4 text-atelier-gold" />
                <span>concierge@merfy.co</span>
              </a>
              <Link
                href="/scenarios"
                className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl border border-atelier-stone bg-atelier-cream hover:bg-atelier-parchment text-atelier-forest text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Case Dossiers</span>
                <ArrowRight className="w-4 h-4 text-atelier-gold" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
