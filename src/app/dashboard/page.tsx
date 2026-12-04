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
    { label: 'Scenario Worlds', value: '9', note: 'Across Business Domains', accent: 'border-l-blue-500' },
    { label: 'Pacing Modes', value: '2', note: 'Decision-Stop & Continuous', accent: 'border-l-purple-500' },
    { label: 'Core Pillars', value: '5', note: 'Executive Score Profile', accent: 'border-l-emerald-500' },
    { label: 'Session Target', value: '5–10m', note: '5–7 Sim Days Compressed', accent: 'border-l-orange-500' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-[11px] font-extrabold uppercase tracking-wider">
              PLATFORM CATALOG
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-merfy-navy">
              Capabilities &amp; Business <span className="text-orange-500">Worlds</span>
            </h1>
            <div className="w-12 h-1 rounded-full bg-orange-500" />
            <p className="text-sm text-merfy-slate leading-relaxed pt-1">
              Explore all nine structured operational scenarios across manufacturing, freight depots, retail, treasury, and SaaS.
            </p>
          </div>

          <Link
            href="/scenarios/apex-beverages"
            className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white text-xs font-extrabold shadow-sm self-start lg:self-auto"
          >
            <span>Flagship: Apex Beverages</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {practiceStats.map(item => (
            <div key={item.label} className={`brochure-card p-5 border-l-4 ${item.accent}`}>
              <div className="text-3xl font-black text-merfy-navy">{item.value}</div>
              <div className="text-xs font-extrabold text-merfy-navy mt-1">{item.label}</div>
              <div className="text-[11px] text-merfy-slate mt-0.5">{item.note}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Layers, title: 'Living Visual Floors', desc: 'Interactive SVG bottling floors & 2.5D freight depots that keep moving in real time.', bg: 'bg-blue-500' },
            { icon: Building2, title: 'Shared Cash & CapEx', desc: 'Balance machine expansion, fuel, preventive servicing, and inventory from one treasury.', bg: 'bg-purple-500' },
            { icon: BarChart3, title: 'Post-Run Audits', desc: 'Transparent P&L, fulfillment metrics, and chronological decision logs after play.', bg: 'bg-emerald-500' },
          ].map(cap => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="brochure-card p-5 space-y-2.5">
                <div className={`w-10 h-10 rounded-full ${cap.bg} text-white flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-extrabold text-merfy-navy">{cap.title}</h2>
                <p className="text-xs text-merfy-slate leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-merfy-navy">Scenario Dossiers</h2>
              <p className="text-xs text-merfy-slate mt-0.5">{SCENARIO_CATALOG.length} living business worlds</p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search worlds or roles..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-merfy-navy placeholder:text-slate-400 focus:outline-none focus:border-orange-400"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {domains.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDomain(d)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors border ${
                  selectedDomain === d
                    ? 'bg-orange-500 border-orange-500 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-merfy-slate hover:border-orange-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="brochure-card overflow-hidden">
            <div className="hidden md:grid grid-cols-12 px-6 py-3.5 border-b border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              <div className="col-span-4">Scenario World</div>
              <div className="col-span-2">Domain</div>
              <div className="col-span-2">Key Metric</div>
              <div className="col-span-2">Horizon</div>
              <div className="col-span-2 text-right">Dossier</div>
            </div>

            {filtered.map(item => (
              <div key={item.id} className="border-b border-slate-100 last:border-b-0 hover:bg-orange-50/20 transition-colors">
                <div className="md:hidden p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-orange-500">{item.domain}</span>
                      <h3 className="text-base font-extrabold text-merfy-navy">{item.name}</h3>
                      <p className="text-xs text-merfy-slate">{item.role}</p>
                    </div>
                    <Link
                      href={`/scenarios/${item.id}`}
                      className="px-3.5 py-2 rounded-xl bg-orange-500 text-white text-xs font-extrabold flex items-center space-x-1 flex-shrink-0"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="hidden md:grid grid-cols-12 px-6 py-4 items-center">
                  <div className="col-span-4 pr-4">
                    <div className="text-sm font-extrabold text-merfy-navy">{item.name}</div>
                    <div className="text-xs text-merfy-slate">{item.role}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold">
                      {item.domain}
                    </span>
                  </div>
                  <div className="col-span-2 font-mono text-xs text-emerald-600 font-bold pr-2 truncate">
                    {item.keyMetric}
                  </div>
                  <div className="col-span-2 flex items-center space-x-1.5 text-xs text-merfy-slate font-mono">
                    <Clock className="w-3.5 h-3.5 text-orange-500" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <Link
                      href={`/scenarios/${item.id}`}
                      className="inline-flex items-center space-x-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-orange-500 hover:text-white hover:border-orange-500 text-xs font-bold text-merfy-navy transition-colors"
                    >
                      <span>Open Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
