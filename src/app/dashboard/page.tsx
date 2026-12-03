'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { SCENARIO_CATALOG } from '@/scenarios/registry';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Building2,
  Layers,
  BarChart3,
  ShieldCheck,
  Clock,
} from 'lucide-react';

export default function CapabilitiesDirectoryPage() {
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const domains = ['All', ...Array.from(new Set(SCENARIO_CATALOG.map(s => s.domain)))];

  const filtered = SCENARIO_CATALOG.filter(s => {
    const domainMatch = selectedDomain === 'All' || s.domain === selectedDomain;
    const q = searchQuery.trim().toLowerCase();
    const searchMatch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.domain.toLowerCase().includes(q) ||
      s.role.toLowerCase().includes(q);
    return domainMatch && searchMatch;
  });

  const practiceStats = [
    { label: 'Client Mandates Completed', value: '140+', note: 'Across EMEA & APAC' },
    { label: 'Industry Verticals', value: '9', note: 'Active Practice Groups' },
    { label: 'Capital Modeled', value: '$2.4B', note: 'Verified Under Management' },
    { label: 'Client Retention', value: '96%', note: 'Multi-Year Retainers' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
        {/* Editorial Header */}
        <div className="border-b border-atelier-stone pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
              Merfy Practice Index
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-atelier-forest leading-tight">
              Capabilities &amp; Sector Dossiers
            </h1>
            <p className="text-sm sm:text-base text-atelier-muted leading-relaxed">
              Explore our advisory frameworks, architectural blueprints, and documented transformation dossiers across nine enterprise verticals.
            </p>
          </div>

          <Link
            href="/scenarios/apex-beverages"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold uppercase tracking-[0.16em] transition-colors shadow-editorial self-start lg:self-auto"
          >
            <span>Flagship Dossier: Apex Beverages</span>
            <ArrowUpRight className="w-4 h-4 text-atelier-gold" />
          </Link>
        </div>

        {/* Firm KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {practiceStats.map(item => (
            <div key={item.label} className="bg-white border border-atelier-stone rounded-2xl p-5 sm:p-6 shadow-editorial">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-atelier-forest">{item.value}</div>
              <div className="text-xs font-bold text-atelier-ink mt-2">{item.label}</div>
              <div className="font-mono text-[11px] text-atelier-muted mt-0.5">{item.note}</div>
            </div>
          ))}
        </div>

        {/* Core Capabilities Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Layers,
              title: 'Platform Engineering',
              desc: 'Scalable SaaS systems, clean API boundaries, and zero-downtime data architectures built for longevity.',
            },
            {
              icon: Building2,
              title: 'Operations & CapEx',
              desc: 'Facility throughput balancing, multi-echelon inventory buffers, and disciplined capital allocation.',
            },
            {
              icon: BarChart3,
              title: 'Treasury & Governance',
              desc: 'Cash-flow visibility, margin expansion diagnostics, and executive reporting packages for boards.',
            },
          ].map(cap => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="bg-atelier-parchment border border-atelier-stone rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-atelier-forest text-atelier-gold flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-atelier-forest">{cap.title}</h2>
                <p className="text-sm text-atelier-muted leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Directory Filter & Search */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-atelier-forest">Case Study Catalog</h2>
              <p className="text-xs font-mono text-atelier-muted mt-1">
                {SCENARIO_CATALOG.length} documented industry engagements
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-atelier-muted" />
              <input
                type="text"
                placeholder="Search dossiers or sectors..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-atelier-stone bg-white text-sm text-atelier-ink placeholder:text-atelier-muted/70 focus:outline-none focus:border-atelier-forest"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {domains.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDomain(d)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-colors border ${
                  selectedDomain === d
                    ? 'bg-atelier-forest border-atelier-forest text-atelier-cream'
                    : 'bg-white border-atelier-stone text-atelier-muted hover:border-atelier-forest hover:text-atelier-forest'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Editorial Table / Cards */}
          <div className="bg-white border border-atelier-stone rounded-3xl shadow-editorial overflow-hidden">
            <div className="hidden md:grid grid-cols-12 px-6 py-3.5 border-b border-atelier-stone bg-atelier-parchment/70 font-mono text-[11px] uppercase tracking-wider text-atelier-muted font-semibold">
              <div className="col-span-4">Engagement</div>
              <div className="col-span-2">Sector</div>
              <div className="col-span-2">Mandate Focus</div>
              <div className="col-span-2">Horizon</div>
              <div className="col-span-2 text-right">Dossier</div>
            </div>

            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="border-b border-atelier-stone/70 last:border-b-0 hover:bg-atelier-cream/60 transition-colors"
              >
                {/* Mobile Card */}
                <div className="md:hidden p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-[10px] text-atelier-gold uppercase tracking-widest">
                        Dossier 0{idx + 1} · {item.domain}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-atelier-forest mt-0.5">{item.name}</h3>
                      <p className="text-xs text-atelier-muted mt-0.5">{item.role}</p>
                    </div>
                    <Link
                      href={`/scenarios/${item.id}`}
                      className="px-3.5 py-2 rounded-xl bg-atelier-forest text-atelier-cream text-xs font-semibold flex items-center space-x-1 flex-shrink-0"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 text-atelier-gold" />
                    </Link>
                  </div>
                  <div className="text-xs font-mono text-atelier-sage">{item.keyMetric}</div>
                </div>

                {/* Desktop Row */}
                <div className="hidden md:grid grid-cols-12 px-6 py-4 items-center">
                  <div className="col-span-4 pr-4">
                    <div className="font-serif text-lg font-semibold text-atelier-forest">{item.name}</div>
                    <div className="text-xs text-atelier-muted">{item.role}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="px-2.5 py-1 rounded-full bg-atelier-parchment border border-atelier-stone text-xs font-semibold text-atelier-forest">
                      {item.domain}
                    </span>
                  </div>
                  <div className="col-span-2 font-mono text-xs text-atelier-sage pr-2 truncate">
                    {item.keyMetric}
                  </div>
                  <div className="col-span-2 flex items-center space-x-1.5 text-xs text-atelier-muted font-mono">
                    <Clock className="w-3.5 h-3.5 text-atelier-gold" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <Link
                      href={`/scenarios/${item.id}`}
                      className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl border border-atelier-stone bg-atelier-cream hover:bg-atelier-forest hover:text-atelier-cream text-xs font-semibold text-atelier-forest transition-colors"
                    >
                      <span>Open Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-atelier-gold" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
