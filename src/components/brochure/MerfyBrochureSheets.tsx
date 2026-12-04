'use client';

import React, { useState } from 'react';
import { MerfyLogo } from '@/components/shared/MerfyLogo';
import { QRCodeSVG } from 'qrcode.react';
import {
  CheckCircle2,
  XCircle,
  Trophy,
  Check,
  Phone,
  Mail,
  MapPin,
  Truck,
  Factory,
  Compass,
  Smartphone,
  ExternalLink,
  Copy,
  Search,
  Globe,
} from 'lucide-react';

const LIVE_DEMO_URL = 'https://merfy-demo-web.onrender.com';

// Shared exact-A4 (210mm x 297mm) Warm Atelier Editorial Folio wrapper
const A4Folio: React.FC<{
  id: string;
  folioNumber?: string;
  sectionTag?: string;
  hideHeader?: boolean;
  children: React.ReactNode;
}> = ({ id, folioNumber, sectionTag, hideHeader = false, children }) => {
  return (
    <article
      id={id}
      className="a4-folio atelier-grid px-8 sm:px-11 py-7 sm:py-9 shadow-editorial"
    >
      <div className="flex-1 flex flex-col justify-between">
        {!hideHeader && (
          <header className="flex items-center justify-between pb-3.5 mb-5 border-b border-atelier-stone">
            <MerfyLogo size="sm" />
            {sectionTag && (
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-atelier-forest">
                {sectionTag}
              </span>
            )}
          </header>
        )}

        <div className="flex-1 flex flex-col justify-between">{children}</div>
      </div>

      {folioNumber && (
        <footer className="pt-4 mt-5 border-t border-atelier-stone flex items-center justify-between text-[10px] text-atelier-muted font-medium">
          <span>Merfy — Executive Business Simulation &amp; Operations Judgment Platform</span>
          <span className="font-mono font-bold text-atelier-gold tracking-widest">FOLIO {folioNumber} / 08</span>
        </footer>
      )}
    </article>
  );
};

// ==========================================
// FOLIO 01 — COVER, THE PROBLEM & CORE PILLARS
// ==========================================
export const Folio01CoverAndThesis: React.FC = () => {
  const steps = ['01 Brief', '02 Observe', '03 Decide', '04 Adapt', '05 Compound'];

  const heroStats = [
    { val: '5', lbl: 'Playable Scenarios', sub: 'Easy to Hard difficulty' },
    { val: '2', lbl: 'Visual Worlds', sub: 'SVG Floor & 2.5D Depot' },
    { val: '3', lbl: 'Business Settings', sub: 'Beverages, Bakery & Freight' },
    { val: '5–10m', lbl: 'Target Session', sub: 'Compresses 5–7 sim days' },
  ];

  const problems = [
    {
      num: '01',
      tag: 'PASSIVE TESTING',
      title: 'Quizzes freeze the world one question at a time',
      desc: 'Traditional tests follow a rigid Question → Answer → Next Question loop. Nothing moves unless you click.',
    },
    {
      num: '02',
      tag: 'CASE STUDY FATIGUE',
      title: 'Long readings instead of real-time judgment',
      desc: 'Written cases ask for static memos without ever feeling working capital tighten or deadlines slip.',
    },
    {
      num: '03',
      tag: 'SKILL VISIBILITY GAP',
      title: 'Technical profiles miss operational decision-making',
      desc: 'Graduates list technical credentials yet lack measurable proof of cash, capacity, and trade-off discipline.',
    },
  ];

  const sixFeatures = [
    {
      num: 'I.',
      title: 'Living Visual Worlds',
      desc: 'Animated bottling conveyors & 2.5D depots running continuously—turning inaction into real consequences.',
    },
    {
      num: 'II.',
      title: 'Real Cash & Trade-Offs',
      desc: 'CapEx upgrades, overtime slopes, diesel, maintenance bills, and penalties draw from one shared cash pool.',
    },
    {
      num: 'III.',
      title: 'Emergent Events & Alerts',
      desc: 'Respond mid-run to supplier resin hikes, sudden breakdowns, and urgent wholesale spot offers.',
    },
    {
      num: 'IV.',
      title: 'Irreversible Decisions',
      desc: 'No undo button. Over-committing capacity triggers penalties; skipped maintenance invites downtime.',
    },
    {
      num: 'V.',
      title: 'Dual Pacing Engine',
      desc: 'Decision-Stop runs for onboarding, plus live continuous runs with optional pause support.',
    },
    {
      num: 'VI.',
      title: 'Hidden Score, Full Audit',
      desc: 'No exam distractions mid-run; post-run audit reveals Grade (/100), P&L ledger, and decision chronology.',
    },
  ];

  return (
    <A4Folio id="page-1" hideHeader>
      {/* Top Executive Masthead */}
      <div className="space-y-4 text-center pt-1">
        <div className="flex justify-center">
          <MerfyLogo size="lg" showTagline />
        </div>

        <div className="inline-flex items-center space-x-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-atelier-gold border-y border-atelier-stone py-1 px-4">
          <span>Executive Operations Simulation</span>
          <span>·</span>
          <span>Edition MMXXVI</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-[2.75rem] font-semibold text-atelier-forest tracking-tight leading-[1.08]">
          Run the Business.{' '}
          <span className="italic font-normal text-atelier-gold">Don&apos;t Just Answer a Quiz About It.</span>
        </h1>

        <p className="text-xs sm:text-[13px] text-atelier-muted leading-relaxed max-w-xl mx-auto">
          Merfy places students and management cohorts in the executive seat of a living enterprise—where clocks keep ticking, working capital tightens, and every trade-off compounds on the P&amp;L.
        </p>

        {/* Minimalist Process Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] font-semibold text-atelier-forest pt-0.5">
          {steps.map((s, idx) => (
            <React.Fragment key={s}>
              <span>{s}</span>
              {idx < steps.length - 1 && <span className="text-atelier-gold">›</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 4-Column Flat KPI Strip */}
      <div className="grid grid-cols-4 divide-x divide-atelier-stone border-y border-atelier-stone bg-white py-3.5 my-4 text-center">
        {heroStats.map(s => (
          <div key={s.lbl} className="px-2">
            <div className="font-serif text-2xl font-bold text-atelier-forest leading-none">{s.val}</div>
            <div className="text-[11px] font-bold text-atelier-ink mt-1">{s.lbl}</div>
            <div className="text-[9px] text-atelier-muted">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Section 1: The Problem (Open Hairline Columns) */}
      <div className="space-y-2.5">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#9F3A32]">
          The Problem · Static Cases Wait, Real Businesses Don&apos;t
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-atelier-stone border-t border-atelier-stone pt-3">
          {problems.map((p, idx) => (
            <div key={p.tag} className={`py-2 sm:py-0 ${idx > 0 ? 'sm:pl-4' : ''} ${idx < 2 ? 'sm:pr-4' : ''} space-y-1`}>
              <div className="font-mono text-[9px] font-bold text-atelier-gold uppercase tracking-wider">
                {p.num} / {p.tag}
              </div>
              <h3 className="font-serif text-[15px] font-semibold text-atelier-forest leading-snug">{p.title}</h3>
              <p className="text-[11px] text-atelier-muted leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Six Connected Capabilities (Open Grid, Top Hairlines Only) */}
      <div className="space-y-2.5 mt-4">
        <div className="flex items-baseline justify-between border-b border-atelier-stone pb-1.5">
          <h2 className="font-serif text-xl font-semibold text-atelier-forest">Six Connected Simulation Pillars</h2>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-atelier-gold">Core Architecture</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-3.5 pt-1">
          {sixFeatures.map(f => (
            <div key={f.num} className="border-t-2 border-atelier-forest pt-2 space-y-1">
              <div className="flex items-baseline space-x-1.5">
                <span className="font-mono text-[10px] font-bold text-atelier-gold">{f.num}</span>
                <h3 className="text-xs font-extrabold text-atelier-forest">{f.title}</h3>
              </div>
              <p className="text-[10.5px] text-atelier-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Executive Anchor Strip */}
      <div className="mt-5 bg-atelier-forest text-atelier-cream px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 border-t-2 border-atelier-gold">
        <div className="font-serif text-sm font-semibold text-atelier-gold">
          Executive Operations &amp; Institutional Cohort Desk
        </div>
        <div className="font-mono text-[10px] text-atelier-cream/85">
          concierge@merfy.co &nbsp;|&nbsp; merfy-demo-web.onrender.com
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 02 — MEET MERFY: OPERATING DOSSIER
// ==========================================
export const Folio02OperatingDossier: React.FC = () => {
  const worlds = [
    { name: 'Apex Craft Beverages', meta: 'Bottling Floor SVG · ₹80k Cash · 800 b/day' },
    { name: 'Sweet Crumb Bakery', meta: 'Central Kitchen SVG · ₹30k Cash · 120 cakes/day' },
    { name: 'Sahyadri Freight · Pune', meta: '2.5D Isometric Depot · ₹45k–₹80k · 2 Trucks' },
    { name: 'OmniMart Express (Next)', meta: 'Omnichannel Retail · Margin & Lane Allocation' },
    { name: 'FinCorp Treasury (Next)', meta: 'Corporate Treasury · DSCR & Liquidity Covenant' },
    { name: 'Vulcan Steelworks (Next)', meta: 'Heavy Operations · Furnace & Slab Scheduling' },
  ];

  const profileItems = [
    { num: '01', title: 'Executive Briefing', desc: 'Role assignment, opening cash position, and strategic mandate.' },
    { num: '02', title: 'Operating Constraints', desc: 'Fixed overheads, overtime unit slopes, and solvency bounds.' },
    { num: '03', title: 'Factory & Depot Telemetry', desc: 'Conveyor throughput, diesel pumps, and equipment wear indicators.' },
    { num: '04', title: 'CapEx & Expansions', desc: 'Evaluate machine purchases, ovens, or trucks against lead times.' },
    { num: '05', title: 'Wholesale Contracts', desc: 'Incoming customer orders with pricing, volume & penalty clauses.' },
    { num: '06', title: 'Core Competencies', desc: 'Verified evidence of capacity balancing and cash discipline.' },
    { num: '07', title: 'Audited Milestones', desc: 'Measured on-time fulfillment rates across completed runs.' },
    { num: '08', title: 'Decision Chronicle', desc: 'Chronological ledger of every management intervention & P&L delta.' },
  ];

  return (
    <A4Folio id="page-2" folioNumber="02" sectionTag="MEET MERFY · OPERATING DOSSIER">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-semibold text-atelier-forest">Operating Dossier</h2>
          <div className="w-12 h-0.5 bg-atelier-gold" />
          <p className="text-xs text-atelier-muted max-w-2xl leading-relaxed">
            Every learner builds a verifiable operational decision record across living companies—giving faculty and employers clear proof of management judgment.
          </p>
        </div>

        {/* Clean Architectural Dossier Ledger Frame (Flat borders, no card stacking) */}
        <div className="border border-atelier-stone bg-white">
          <div className="px-4 py-2 bg-atelier-parchment/70 border-b border-atelier-stone flex items-center justify-between font-mono text-[9.5px] text-atelier-muted">
            <span>MERFY PLATFORM · EXECUTIVE DOSSIER LEDGER</span>
            <span className="text-atelier-forest font-bold">VERIFIED SIMULATION RECORD</span>
          </div>

          <div className="bg-atelier-forest text-atelier-cream px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[9.5px] text-atelier-gold uppercase tracking-wider">
                Apex Craft Beverages · VP of Operations
              </div>
              <div className="font-serif text-xl font-semibold text-white mt-0.5">
                Arjun Kapoor — Grade A (94 / 100)
              </div>
              <div className="text-[11px] text-atelier-cream/75 mt-0.5">
                7-Day Manufacturing Cohort · Zero Missed Deadlines
              </div>
            </div>
            <div className="flex items-center space-x-5 text-right">
              <div>
                <div className="font-mono text-lg font-bold text-atelier-gold">94%</div>
                <div className="font-mono text-[8.5px] uppercase text-atelier-cream/70">Utilization</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white">#14</div>
                <div className="font-mono text-[8.5px] uppercase text-atelier-cream/70">Cohort Rank</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 divide-x divide-atelier-stone border-b border-atelier-stone text-center py-2.5 bg-atelier-cream/50">
            {[
              { val: '₹1,14,200', lbl: 'Closing Cash' },
              { val: '5 / 5', lbl: 'Scenarios Cleared' },
              { val: '100%', lbl: 'On-Time Delivery' },
              { val: '+₹34,200', lbl: 'Net Surplus' },
            ].map(s => (
              <div key={s.lbl} className="px-2">
                <div className="font-mono text-xs font-bold text-atelier-forest">{s.val}</div>
                <div className="text-[9px] text-atelier-muted">{s.lbl}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-atelier-stone text-[11px]">
            {worlds.map(w => (
              <div key={w.name} className="p-3">
                <div className="font-bold text-atelier-forest truncate">{w.name}</div>
                <div className="font-mono text-[9.5px] text-atelier-muted mt-0.5 truncate">{w.meta}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Open 2-Column Editorial Ledger (Zero Cards) */}
        <div className="space-y-2.5">
          <h3 className="font-serif text-lg font-semibold text-atelier-forest border-b border-atelier-stone pb-1.5">
            Everything Captured in One Operating Record
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-atelier-stone">
            {profileItems.map(item => (
              <div key={item.num} className="py-2.5 flex items-baseline space-x-3">
                <span className="font-mono text-[10px] font-bold text-atelier-gold flex-shrink-0">{item.num}</span>
                <div>
                  <div className="text-xs font-extrabold text-atelier-forest">{item.title}</div>
                  <div className="text-[11px] text-atelier-muted mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 03 — METHODOLOGY & OPERATING CADENCE
// ==========================================
export const Folio03CadenceAndJourney: React.FC = () => {
  const journey = [
    { step: 'STAGE 01', title: 'Executive Briefing', desc: 'Role assignment, starting cash balance, and opening strategic trade-off.' },
    { step: 'STAGE 02', title: 'Observe Living Floor', desc: 'Conveyors ship finished stock and fleet burns fuel & part life in real time.' },
    { step: 'STAGE 03', title: 'Intervene & Adapt', desc: 'Accept/decline offers, service parts, and invest CapEx ahead of peaks.' },
    { step: 'STAGE 04', title: 'Financial Audit', desc: 'Inspect Closing Cash, Penalties, Utilization & replay alternative paths.' },
  ];

  return (
    <A4Folio id="page-3" folioNumber="03" sectionTag="METHODOLOGY · CADENCE & ACCOUNTABILITY">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-semibold text-atelier-forest">How It Works &amp; Operating Cadence</h2>
          <div className="w-12 h-0.5 bg-atelier-gold" />
          <p className="text-xs text-atelier-muted max-w-2xl leading-relaxed">
            Bridges 40% Decision-Stop structured onboarding with 60% live continuous operational pressure across a four-stage executive loop.
          </p>
        </div>

        {/* 4-Stage Horizontal Journey Table */}
        <div className="grid grid-cols-4 divide-x divide-atelier-stone border-y border-atelier-stone bg-white py-3.5">
          {journey.map(j => (
            <div key={j.step} className="px-3 space-y-1">
              <div className="font-mono text-[9.5px] font-bold text-atelier-gold">{j.step}</div>
              <div className="text-xs font-extrabold text-atelier-forest">{j.title}</div>
              <p className="text-[10.5px] text-atelier-muted leading-snug">{j.desc}</p>
            </div>
          ))}
        </div>

        {/* 40% / 60% Split Banners & Open Comparison Columns */}
        <div className="border border-atelier-stone bg-white">
          <div className="grid grid-cols-2 divide-x divide-atelier-stone">
            <div className="bg-atelier-moss text-atelier-cream px-5 py-3 flex items-baseline justify-between">
              <span className="font-serif text-2xl font-bold text-atelier-gold">40%</span>
              <span className="text-xs font-bold tracking-wide">Decision-Stop Guided</span>
            </div>
            <div className="bg-atelier-forest text-atelier-cream px-5 py-3 flex items-baseline justify-between">
              <span className="font-serif text-2xl font-bold text-atelier-gold">60%</span>
              <span className="text-xs font-bold tracking-wide">Continuous Real-Time</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-atelier-stone p-5 gap-6">
            <div className="space-y-2.5 sm:pr-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase text-atelier-moss">Guided Onboarding</span>
                <span className="font-mono text-[10px] text-atelier-muted">Scenarios #1 &amp; #4</span>
              </div>
              {[
                'Clock halts cleanly at pivotal decision checkpoints',
                'Match truck payloads, fuel pumps, and CapEx step-by-step',
                'Inspect working capital consequences before committing orders',
              ].map(t => (
                <div key={t} className="flex items-start space-x-2 text-xs text-atelier-muted">
                  <CheckCircle2 className="w-4 h-4 text-atelier-moss flex-shrink-0 mt-0.5" />
                  <span>{t}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 sm:pl-4 pt-4 sm:pt-0">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase text-atelier-gold">Live Continuous Execution</span>
                <span className="font-mono text-[10px] text-atelier-muted">Scenarios #2, #3 &amp; #5</span>
              </div>
              {[
                'Conveyor lines, ovens, and trucks run even if you hesitate',
                'Inaction produces inventory backlogs or missed client windows',
                'Emergency servicing & urgent spot contracts arrive mid-shift',
              ].map(t => (
                <div key={t} className="flex items-start space-x-2 text-xs text-atelier-muted">
                  <CheckCircle2 className="w-4 h-4 text-atelier-gold flex-shrink-0 mt-0.5" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-atelier-stone bg-atelier-parchment/60 px-5 py-2.5 text-[11px] text-atelier-forest font-semibold text-center">
            Every rupee spent on equipment, fuel, preventive maintenance, or late penalties draws from the exact same cash pool.
          </div>
        </div>

        {/* Bottom Ledger: Active Operational Queue + Completion Gauge */}
        <div className="grid grid-cols-12 border border-atelier-stone bg-white divide-x divide-atelier-stone items-center">
          <div className="col-span-8 p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-atelier-stone pb-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-atelier-forest">Active Shift Queue</span>
              <span className="font-mono text-[10px] text-atelier-moss">DAY 3 · LIVE CLOCK</span>
            </div>
            {[
              { t: 'Evaluate 5,000-bottle @ ₹12 Anchor vs. ₹20k Line #2', s: 'Cleared', done: true },
              { t: 'Approve 450-cake Festival Rush Batch (Oven #2)', s: 'Cleared', done: true },
              { t: 'Refuel 12 t Truck & Service Engine Wear', s: 'Due Soon', done: false },
            ].map(item => (
              <div key={item.t} className="flex items-center justify-between py-1 text-[11px]">
                <span className="flex items-center space-x-2 text-atelier-forest font-medium">
                  <Check className={`w-3.5 h-3.5 ${item.done ? 'text-atelier-moss' : 'text-atelier-stone'}`} />
                  <span>{item.t}</span>
                </span>
                <span className="font-mono text-[9.5px] text-atelier-muted">{item.s}</span>
              </div>
            ))}
          </div>

          <div className="col-span-4 p-4 flex flex-col items-center justify-center text-center">
            <svg viewBox="0 0 100 100" className="w-20 h-20">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#E2D9C8" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#143628"
                strokeWidth="8"
                strokeDasharray="190 240"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="54" textAnchor="middle" fontSize="14" fontWeight="800" fill="#143628">4 of 5</text>
            </svg>
            <span className="font-mono text-[9px] uppercase tracking-wider text-atelier-muted mt-1">
              Deadlines Cleared
            </span>
          </div>
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 04 — TWO VISUAL WORLDS & FIVE SCENARIOS
// ==========================================
export const Folio04WorldsAndScenarios: React.FC = () => {
  const scenarios = [
    {
      num: '#1',
      company: 'Apex Craft Beverages',
      title: 'The Bottling Factory Dilemma',
      diff: 'Easy · Decision-Stop',
      cash: '₹80,000 · 7 Days',
      cap: '800 b/d → +Line #2 (₹20k)',
      dilemma: '5,000-bottle @ ₹12 order due Day 5. Invest ₹20k CapEx early or preserve liquidity for Day 1–3 spot offers.',
    },
    {
      num: '#2',
      company: 'Apex Craft Beverages',
      title: 'Tight Capital & Fast Run',
      diff: 'Hard · Continuous',
      cash: '₹40,000 · 5 Days',
      cap: '800 b/d → +Line #2 (₹28k)',
      dilemma: 'Half the starting cash over 5 days with a 3,500-bottle @ ₹14 deadline due Day 4.',
    },
    {
      num: '#3',
      company: 'Sweet Crumb Bakery',
      title: 'The Festival Rush',
      diff: 'Medium · Continuous',
      cash: '₹30,000 · 6 Days',
      cap: '120 cakes/d · Ovens ₹6k/₹14k',
      dilemma: 'Three festival cake contracts hit across Days 1–3. Time multi-day oven installations early enough to deliver.',
    },
    {
      num: '#4',
      company: 'Sahyadri Freight · Pune',
      title: 'First Week at the Depot',
      diff: 'Easy · Decision-Stop',
      cash: '₹80,000 · 7 Days',
      cap: '2 Trucks (8t + 12t) · Diesel ₹92/L',
      dilemma: 'Match truck payloads to orders, buy diesel/AdBlue at pump, service worn parts, and clear office bills.',
    },
    {
      num: '#5',
      company: 'Sahyadri Freight · Pune',
      title: 'The Monsoon Dispatch',
      diff: 'Medium · Continuous',
      cash: '₹45,000 · 7 Days',
      cap: '2 Partly Worn Trucks · 24h Buy',
      dilemma: 'Tight ₹45,000 working capital with partially worn fleet and live clock. Fuel, repairs & compliance fight for cash.',
    },
  ];

  return (
    <A4Folio id="page-4" folioNumber="04" sectionTag="LIVING WORLDS & SCENARIO DIRECTORY">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-semibold text-atelier-forest">Two Visual Worlds, Five Scenarios</h2>
          <div className="w-12 h-0.5 bg-atelier-gold" />
          <p className="text-xs text-atelier-muted max-w-2xl leading-relaxed">
            Compresses 5–7 simulated operating days into focused 5–10 minute executive runs across animated Manufacturing Floors and a 2.5D Freight Depot.
          </p>
        </div>

        {/* Dual Live Simulation Captures (210mm A4 proportioned) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <figure className="border border-atelier-stone bg-white p-2.5 space-y-2">
            <div className="flex items-center justify-between font-mono text-[9px] text-atelier-forest">
              <span className="font-bold flex items-center gap-1.5">
                <Factory className="w-3.5 h-3.5 text-atelier-gold" /> WORLD 01 · SVG MANUFACTURING
              </span>
              <span className="text-atelier-muted">Apex Craft Beverages</span>
            </div>
            <img
              src="/screenshots/apex-manufacturing-floor.png"
              alt="Apex Craft Beverages SVG manufacturing floor showing Line 1, Expansion Bay 2, QA Scan, Warehouse stock, and Order A contract"
              className="w-full aspect-[2.15/1] object-cover border border-atelier-stone"
            />
            <figcaption className="flex justify-between font-mono text-[8.5px] text-atelier-muted pt-0.5">
              <span>Line #1 (800 bpd) · QA Scan · Expansion Bay</span>
              <span className="text-atelier-forest font-bold">Cash ₹79,400 · Day 1</span>
            </figcaption>
          </figure>

          <figure className="border border-atelier-stone bg-white p-2.5 space-y-2">
            <div className="flex items-center justify-between font-mono text-[9px] text-atelier-forest">
              <span className="font-bold flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-atelier-gold" /> WORLD 02 · 2.5D FREIGHT DEPOT
              </span>
              <span className="text-atelier-muted">Sahyadri Freight · Pune</span>
            </div>
            <img
              src="/screenshots/sahyadri-depot-yard.jpg"
              alt="Sahyadri Freight 2.5D isometric depot showing truck garage bays, fuel station with Diesel 92 and AdBlue 70, office, and servicing alert"
              className="w-full aspect-[2.15/1] object-cover border border-atelier-stone"
            />
            <figcaption className="flex justify-between font-mono text-[8.5px] text-atelier-muted pt-0.5">
              <span>Garage (8T + 12T) · Diesel ₹92 / AdBlue ₹70</span>
              <span className="text-atelier-moss font-bold">Part Wear Alert Active</span>
            </figcaption>
          </figure>
        </div>

        {/* Clean Architectural Scenarios Directory Table */}
        <div className="border border-atelier-stone bg-white overflow-hidden">
          <div className="bg-atelier-parchment px-4 py-2 border-b border-atelier-stone font-mono text-[9.5px] font-bold uppercase tracking-wider text-atelier-forest">
            Five Playable Scenarios · Configured From Shared Deterministic Engine
          </div>
          <table className="w-full text-left text-[11px]">
            <thead className="border-b border-atelier-stone bg-atelier-cream font-mono text-[9px] uppercase text-atelier-muted">
              <tr>
                <th className="py-2 px-3">#</th>
                <th className="py-2 px-3">Scenario &amp; Setting</th>
                <th className="py-2 px-3">Mode</th>
                <th className="py-2 px-3">Cash / Capacity</th>
                <th className="py-2 px-3">Core Trade-Off</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-atelier-stone/80">
              {scenarios.map(sc => (
                <tr key={sc.num}>
                  <td className="py-2.5 px-3 font-mono font-bold text-atelier-gold align-top">{sc.num}</td>
                  <td className="py-2.5 px-3 align-top">
                    <div className="font-bold text-atelier-forest">{sc.title}</div>
                    <div className="text-[9.5px] text-atelier-muted">{sc.company}</div>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[9.5px] text-atelier-moss align-top whitespace-nowrap">{sc.diff}</td>
                  <td className="py-2.5 px-3 font-mono text-[9.5px] text-atelier-forest align-top whitespace-nowrap">
                    <div>{sc.cash}</div>
                    <div className="text-atelier-muted">{sc.cap}</div>
                  </td>
                  <td className="py-2.5 px-3 text-[10.5px] text-atelier-muted leading-snug align-top">{sc.dilemma}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 05 — CONTRACTS DESK & WHO IT'S FOR
// ==========================================
export const Folio05ContractsAndAudience: React.FC = () => {
  const listings = [
    { code: 'G', title: 'Global Supermarket Corp', sub: '5,000 bottles · ₹12/unit · Due Day 5', active: true },
    { code: 'M', title: 'Metro Retailers Inc.', sub: '3,200 bottles · ₹16/unit · Urgent Spot', active: false },
    { code: 'S', title: 'Sahyadri Monsoon Haul', sub: '12 t Payload · Pune → Mumbai Depot', active: false },
    { code: 'B', title: 'Festival Cake Box Rush', sub: '450 cakes · ₹110/unit · Due Day 4', active: false },
  ];

  const audiences = [
    {
      title: 'Individual Students',
      sub: 'Zero coding required',
      points: [
        'Experience real cash & capacity trade-offs vs. textbook definitions',
        'Test CapEx expansion vs. capital-lean strategies directly on P&L',
        'Build a verifiable, repeatable record of operational judgment',
      ],
    },
    {
      title: 'Colleges & Institutions',
      sub: 'Cohort & employability ready',
      points: [
        'Complement technical profiles with practical management evidence',
        'Run identical 5–10 minute cohort exercises with zero setup friction',
        'Enable structured faculty debriefs & competency comparisons',
      ],
    },
    {
      title: 'Curriculum Teams',
      sub: 'Data-driven authoring',
      points: [
        'Define constraints, prices, and events via structured configuration',
        'Decouple scenario storytelling from core engine source code',
        'Extend into retail, SaaS, treasury, or hospitality domains',
      ],
    },
  ];

  return (
    <A4Folio id="page-5" folioNumber="05" sectionTag="COMMERCIAL DESK & STAKEHOLDERS">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-semibold text-atelier-forest">Contracts Desk &amp; Who It&apos;s For</h2>
          <div className="w-12 h-0.5 bg-atelier-gold" />
          <p className="text-xs text-atelier-muted max-w-2xl leading-relaxed">
            Wholesale contract selection and disruption management happen inside one live ledger—built simultaneously for learners, institutions, and educators.
          </p>
        </div>

        {/* Flat 2-Pane Contract Desk Architectural Frame */}
        <div className="border border-atelier-stone bg-white">
          <div className="flex flex-wrap gap-2 border-b border-atelier-stone bg-atelier-parchment/60 px-4 py-2 font-mono text-[9.5px] text-atelier-muted">
            <span className="font-bold text-atelier-forest flex items-center gap-1"><Search className="w-3 h-3" /> ORDER BOOK:</span>
            {['Status', 'Deadline', 'Margin', 'Capacity Fit', 'Spot Tenders'].map(f => (
              <span key={f} className="px-2 py-0.5 bg-white border border-atelier-stone">{f}</span>
            ))}
          </div>

          <div className="grid grid-cols-12 divide-x divide-atelier-stone">
            <div className="col-span-5 divide-y divide-atelier-stone/70">
              {listings.map(l => (
                <div
                  key={l.title}
                  className={`p-3 flex items-start space-x-2.5 ${l.active ? 'bg-atelier-parchment/70 border-l-2 border-l-atelier-forest' : ''}`}
                >
                  <div className="w-6 h-6 bg-atelier-forest text-atelier-gold font-serif font-bold text-xs flex items-center justify-center flex-shrink-0">
                    {l.code}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-atelier-forest truncate">{l.title}</div>
                    <div className="text-[9.5px] text-atelier-muted truncate">{l.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-span-7 p-4 space-y-3 bg-atelier-cream/40">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[9.5px] text-atelier-muted">Global Supermarket Corp</div>
                  <h3 className="font-serif text-lg font-semibold text-atelier-forest">Anchor Wholesale Contract</h3>
                </div>
                <span className="px-3 py-1 bg-atelier-forest text-atelier-gold font-mono text-[10px] font-bold">
                  Accept Order
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 border-y border-atelier-stone py-2.5 text-[10.5px]">
                <div>
                  <span className="font-mono text-[9px] text-atelier-muted block">SELLING PRICE</span>
                  <span className="font-bold text-atelier-forest">₹12.00 / bottle (5,000 u)</span>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-atelier-muted block">REQUIRED PACE</span>
                  <span className="font-bold text-atelier-forest">1,000 b/day (Due Day 5)</span>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-atelier-muted block">BASELINE CAPACITY</span>
                  <span className="font-bold text-atelier-forest">800 b/day (Line #1)</span>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-atelier-muted block">EXPANSION OPTION</span>
                  <span className="font-bold text-atelier-gold">+₹20,000 CapEx (+200 b/d)</span>
                </div>
              </div>

              <div className="font-mono text-[9.5px] text-atelier-muted">
                Risk Tags: capacity-gap-350 · capex-timing · overtime-slope · late-penalty
              </div>
            </div>
          </div>
        </div>

        {/* Live Operations Office & Compliance Floor Capture */}
        <div className="grid grid-cols-12 border border-atelier-stone bg-white divide-x divide-atelier-stone items-center">
          <div className="col-span-12 sm:col-span-7 p-2.5">
            <img
              src="/screenshots/sahyadri-office-compliance.jpg"
              alt="Sahyadri Freight Depot interior office showing Dispatch, Registration, Emissions Bill Due, Insurance, Accounts, and Company Bills desks"
              className="w-full aspect-[2.15/1] object-cover border border-atelier-stone"
            />
          </div>
          <div className="col-span-12 sm:col-span-5 p-4 space-y-2">
            <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-atelier-gold">
              Back-Office Operations Desk
            </div>
            <h3 className="font-serif text-lg font-semibold text-atelier-forest leading-tight">
              Dispatch, Compliance &amp; Treasury in One View
            </h3>
            <p className="text-[10.5px] text-atelier-muted leading-relaxed">
              Learners step inside the depot office to clear Emissions &amp; Company Bills before deadlines, manage Insurance &amp; Registration, dispatch free trucks, and track cash from the Accounts desk.
            </p>
            <div className="font-mono text-[9px] text-atelier-forest pt-1 border-t border-atelier-stone">
              TRUCK BOARD · REGISTRATION · EMISSIONS BILLS · ACCOUNTS
            </div>
          </div>
        </div>

        {/* Who It's For (Open 3-Column Divider Grid, Zero Carding) */}
        <div className="space-y-2.5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-atelier-gold">
            Who It&apos;s For · Learners, Institutions &amp; Creators
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-atelier-stone border-t border-atelier-stone pt-3">
            {audiences.map((aud, idx) => (
              <div key={aud.title} className={`py-2 sm:py-0 ${idx > 0 ? 'sm:pl-4' : ''} ${idx < 2 ? 'sm:pr-4' : ''} space-y-2`}>
                <div>
                  <h4 className="font-serif text-lg font-semibold text-atelier-forest">{aud.title}</h4>
                  <div className="font-mono text-[9.5px] uppercase text-atelier-gold font-semibold">{aud.sub}</div>
                </div>
                <ul className="space-y-1.5">
                  {aud.points.map(pt => (
                    <li key={pt} className="flex items-start space-x-1.5 text-[10.5px] text-atelier-muted leading-snug">
                      <Check className="w-3.5 h-3.5 text-atelier-moss flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-atelier-forest text-atelier-cream px-5 py-2.5 text-center font-serif text-sm font-semibold text-atelier-gold border-t-2 border-atelier-gold">
          From opening dilemma to audited P&amp;L performance, unified inside one platform.
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 06 — EXECUTIVE SCORE (NO SPIDER WEB!) & COHORT BENCHMARKS
// ==========================================
export const Folio06ScoreAndAnalytics: React.FC = () => {
  const scores = [
    { letter: 'C', short: 'Capital', title: 'Capital Discipline', val: 86, bar: 'bg-atelier-forest' },
    { letter: 'F', short: 'Fulfill', title: 'Contract Fulfillment', val: 95, bar: 'bg-atelier-moss' },
    { letter: 'E', short: 'Efficiency', title: 'Floor Efficiency', val: 88, bar: 'bg-atelier-gold' },
    { letter: 'S', short: 'Buffering', title: 'Supply Buffering', val: 89, bar: 'bg-atelier-sage' },
    { letter: 'R', short: 'Resilience', title: 'Risk Resilience', val: 82, bar: 'bg-[#7A5D28]' },
  ];

  const rows = [
    { rank: '01', name: 'Arjun Mehta', scenario: 'Apex Craft Beverages', profit: '+₹34,200', score: '98.0' },
    { rank: '02', name: 'Sophia Chen', scenario: 'Sahyadri Freight · Pune', profit: '+₹31,500', score: '95.2' },
    { rank: '03', name: 'Rohan Sharma', scenario: 'Sweet Crumb Bakery', profit: '+₹28,900', score: '92.4' },
  ];

  return (
    <A4Folio id="page-6" folioNumber="06" sectionTag="POST-RUN AUDIT & COHORT BENCHMARKS">
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-semibold text-atelier-forest">Executive Score &amp; Audits</h2>
          <div className="w-12 h-0.5 bg-atelier-gold" />
          <p className="text-xs text-atelier-muted max-w-2xl leading-relaxed">
            Hidden during active play so learners focus on real management—then revealed at completion across five measurable dimensions and cohort standings.
          </p>
        </div>

        {/* Clean Bar Chart + 5-Row Dimension Table (Zero Spider Web!) */}
        <div className="grid grid-cols-12 border border-atelier-stone bg-white divide-x divide-atelier-stone">
          {/* Left Column Benchmark Bars */}
          <div className="col-span-6 p-4 flex flex-col justify-between">
            <div className="flex items-start justify-between border-b border-atelier-stone pb-2">
              <div>
                <div className="text-xs font-extrabold text-atelier-forest">Competency Benchmark</div>
                <div className="text-[10px] text-atelier-muted">Five-pillar executive audit (/100)</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-bold text-atelier-forest">88 / 100</div>
                <div className="font-mono text-[8.5px] font-bold text-atelier-gold">GRADE A</div>
              </div>
            </div>

            <div className="my-3 pt-3">
              <div className="h-36 flex items-end justify-between gap-2.5 border-b border-atelier-stone pb-1.5 relative">
                {scores.map(s => (
                  <div key={s.letter} className="flex-1 flex flex-col items-center justify-end h-full">
                    <span className="font-mono text-[10px] font-bold text-atelier-forest mb-1">{s.val}</span>
                    <div className={`w-full max-w-[30px] ${s.bar}`} style={{ height: `${s.val * 0.84}%` }} />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2.5 pt-1.5 text-center font-mono text-[9px] text-atelier-muted">
                {scores.map(s => (
                  <div key={s.letter} className="flex-1 truncate">{s.short}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Flat Dimension Meters */}
          <div className="col-span-6 divide-y divide-atelier-stone">
            {scores.map(s => (
              <div key={s.letter} className="px-4 py-2.5 flex items-center gap-3">
                <span className="font-mono text-[10px] font-bold text-atelier-gold w-4">{s.letter}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-[11px] font-bold text-atelier-forest">
                    <span>{s.title}</span>
                    <span className="font-mono">{s.val}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-atelier-parchment mt-1 overflow-hidden">
                    <div className={`h-full ${s.bar}`} style={{ width: `${s.val}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights + Cohort Leaderboard Table */}
        <div className="grid grid-cols-12 border border-atelier-stone bg-white divide-x divide-atelier-stone">
          <div className="col-span-5 p-4 space-y-3">
            <div>
              <div className="font-mono text-[9px] font-bold uppercase text-atelier-moss">Strongest Dimension</div>
              <div className="flex items-baseline justify-between mt-0.5">
                <span className="text-xs font-extrabold text-atelier-forest">Contract Fulfillment</span>
                <span className="font-mono text-base font-bold text-atelier-moss">95</span>
              </div>
            </div>
            <div className="border-t border-atelier-stone pt-2.5">
              <div className="font-mono text-[9px] font-bold uppercase text-atelier-gold">Needs Focus</div>
              <div className="flex items-baseline justify-between mt-0.5">
                <span className="text-xs font-extrabold text-atelier-forest">Risk Resilience</span>
                <span className="font-mono text-base font-bold text-atelier-gold">82</span>
              </div>
            </div>
          </div>

          <div className="col-span-7 p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-atelier-stone pb-1.5 font-mono text-[9.5px] font-bold text-atelier-forest">
              <span className="flex items-center gap-1.5"><Trophy className="w-3.5 h-3.5 text-atelier-gold" /> COHORT LEADERBOARD STANDINGS</span>
              <span className="text-atelier-moss">IDENTICAL STARTING CAPITAL</span>
            </div>
            <div className="divide-y divide-atelier-stone/70 text-[11px]">
              {rows.map(r => (
                <div key={r.rank} className="py-1.5 flex items-center justify-between">
                  <div>
                    <span className="font-mono font-bold text-atelier-gold mr-2">{r.rank}</span>
                    <span className="font-bold text-atelier-forest">{r.name}</span>
                    <span className="text-atelier-muted ml-1.5 text-[10px]">· {r.scenario}</span>
                  </div>
                  <div className="font-mono font-bold text-atelier-forest">
                    <span className="text-atelier-moss mr-3">{r.profit}</span>
                    <span>{r.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Institutional Value Strip */}
        <div className="bg-atelier-forest text-atelier-cream p-4 space-y-2 border-t-2 border-atelier-gold">
          <div className="font-serif text-sm font-semibold text-atelier-gold">
            Audits reveal how operators reason—and where capital allocation or execution breaks down.
          </div>
          <div className="grid grid-cols-3 gap-4 text-[10.5px] text-atelier-cream/80 pt-1">
            <div><strong className="text-white">For Learners:</strong> Compare bold CapEx vs. lean liquidity strategies on real P&amp;L.</div>
            <div><strong className="text-white">For Faculty:</strong> Debrief chronological choice trails instead of quiz keys.</div>
            <div><strong className="text-white">For Institutions:</strong> Comparable benchmarks across cohorts under equal rules.</div>
          </div>
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 07 — BUSINESS FIRST COMPARISON & PLATFORM ROADMAP
// ==========================================
export const Folio07ComparisonAndRoadmap: React.FC = () => {
  const comparisonRows = [
    {
      dim: 'Core Interaction',
      trad: 'Question → Answer → Next Question',
      merfy: 'Continuous living business: Observe → Intervene → Watch consequences',
    },
    {
      dim: 'What Happens If You Wait',
      trad: 'Test freezes indefinitely until you click',
      merfy: 'Operations keep moving; inventory piles up or deadlines slip',
    },
    {
      dim: 'Strategy Model',
      trad: 'Single predetermined “correct” option',
      merfy: 'Multiple viable strategies (expand capacity vs. preserve capital)',
    },
    {
      dim: 'Assessment Focus',
      trad: 'Live exam-style score distracting from context',
      merfy: 'Business-first play; post-run audit of decisions + P&L outcomes',
    },
  ];

  const roadmapItems = [
    {
      num: '01',
      title: 'Weekly Competitions',
      desc: 'Comparable scenarios under identical starting conditions for timed cohort rankings.',
    },
    {
      num: '02',
      title: 'Career Progression',
      desc: 'Junior Manager → Manager → Senior Manager ranks and verified competency ratings.',
    },
    {
      num: '03',
      title: 'Institutional Analytics',
      desc: 'Campus cohort comparisons, faculty dashboards, and skill heatmaps.',
    },
    {
      num: '04',
      title: 'Broader Business Domains',
      desc: 'Retail, Marketing, HR, Finance & Hospitality interactive worlds.',
    },
  ];

  return (
    <A4Folio id="page-7" folioNumber="07" sectionTag="WHY MERFY & PLATFORM ROADMAP">
      <div className="space-y-6">
        {/* Section 1: Business First. Assessment Second. */}
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-semibold text-atelier-forest">
            Business First. Assessment Second.
          </h2>
          <div className="w-12 h-0.5 bg-atelier-gold" />
          <p className="text-xs text-atelier-muted max-w-2xl leading-relaxed">
            Merfy preserves the tension of real management rather than disguising an exam behind business vocabulary.
          </p>
        </div>

        {/* Crisp Comparison Table */}
        <div className="border border-atelier-stone bg-white overflow-hidden">
          <div className="grid grid-cols-12 border-b border-atelier-stone bg-atelier-parchment px-4 py-3 font-mono text-[9.5px] font-bold uppercase tracking-wider">
            <div className="col-span-3 text-atelier-muted">DIMENSION</div>
            <div className="col-span-4 text-[#9F3A32]">TRADITIONAL BUSINESS TESTS</div>
            <div className="col-span-5 text-atelier-forest">MERFY SIMULATION PLATFORM</div>
          </div>

          <div className="divide-y divide-atelier-stone">
            {comparisonRows.map(row => (
              <div key={row.dim} className="grid grid-cols-12 gap-3 px-4 py-3.5 items-center text-[11.5px]">
                <div className="col-span-3 font-extrabold text-atelier-forest">{row.dim}</div>
                <div className="col-span-4 flex items-start space-x-2 text-atelier-muted">
                  <XCircle className="w-4 h-4 text-[#9F3A32] flex-shrink-0 mt-0.5" />
                  <span>{row.trad}</span>
                </div>
                <div className="col-span-5 flex items-start space-x-2 font-bold text-atelier-forest">
                  <CheckCircle2 className="w-4 h-4 text-atelier-moss flex-shrink-0 mt-0.5" />
                  <span>{row.merfy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Platform Vision & Roadmap */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-atelier-stone pb-2">
            <div className="flex items-center space-x-2">
              <Compass className="w-5 h-5 text-atelier-gold" />
              <h3 className="font-serif text-2xl font-semibold text-atelier-forest">Platform Vision &amp; Roadmap</h3>
            </div>
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider px-3 py-1 bg-atelier-gold-light text-atelier-forest border border-atelier-gold/40">
              COMING NEXT · REQUIREMENTS BASELINE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-1">
            {roadmapItems.map(item => (
              <div key={item.num} className="border-l-2 border-atelier-gold pl-4 space-y-1">
                <div className="font-mono text-[10px] font-bold text-atelier-gold">{item.num}</div>
                <div className="text-sm font-extrabold text-atelier-forest">{item.title}</div>
                <p className="text-[11px] text-atelier-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cohort Audits & Export Callout */}
        <div className="border-y border-atelier-stone bg-white px-5 py-3.5 flex items-center justify-between">
          <div>
            <div className="text-xs font-extrabold text-atelier-forest">Cohort Audits &amp; Instant CSV / PDF Exports</div>
            <div className="text-[11px] text-atelier-muted">Filter institutional runs by scenario world, batch, closing cash, and execution score.</div>
          </div>
          <span className="font-mono text-[10px] font-bold px-3 py-1.5 bg-atelier-forest text-atelier-gold flex-shrink-0">
            CSV / PDF READY
          </span>
        </div>
      </div>
    </A4Folio>
  );
};

// ==========================================
// FOLIO 08 — LIVE DEMO QR & ADVISORY BACK COVER
// ==========================================
export const Folio08LiveDemoAndContact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const scenarios = [
    { num: '#1', slug: 'apex-beverages-canonical', title: 'The Bottling Factory Dilemma' },
    { num: '#2', slug: 'apex-beverages-tight-budget', title: 'Tight Capital & Fast Run' },
    { num: '#3', slug: 'sweet-crumb-bakery', title: 'The Festival Rush' },
    { num: '#4', slug: 'sahyadri-freight-easy', title: 'First Week at the Depot' },
    { num: '#5', slug: 'sahyadri-freight', title: 'The Monsoon Dispatch' },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LIVE_DEMO_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <A4Folio id="page-8" hideHeader>
      <div className="flex-1 flex flex-col justify-between space-y-6">
        {/* Top Masthead */}
        <div className="border-b border-atelier-stone pb-4 flex items-center justify-between">
          <MerfyLogo size="md" showTagline />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-atelier-gold">
            FOLIO 08 / 08 · CLOSING INVITATION
          </span>
        </div>

        {/* Section 3: Scan or Click to Take the Executive Seat */}
        <div className="border border-atelier-stone bg-white p-6 space-y-5">
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-12 sm:col-span-7 space-y-3">
              <span className="inline-flex items-center space-x-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-atelier-moss border border-atelier-stone bg-atelier-cream px-3 py-1">
                <Smartphone className="w-3.5 h-3.5 text-atelier-gold" />
                <span>LIVE INTERACTIVE DEMO · INSTANT ACCESS</span>
              </span>

              <h2 className="font-serif text-3xl font-semibold text-atelier-forest leading-tight">
                Scan or Click to Take the Executive Seat
              </h2>

              <p className="text-[11.5px] text-atelier-muted leading-relaxed">
                Open Merfy directly in your browser on desktop or mobile—no account creation or installation required. Note: the hosted demo may take a few seconds on first wake-up.
              </p>

              <div className="space-y-1.5">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-atelier-muted">
                  JUMP DIRECTLY TO ANY LIVE SCENARIO:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {scenarios.map(sc => (
                    <a
                      key={sc.slug}
                      href={`${LIVE_DEMO_URL}/?scenario=${sc.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 border border-atelier-stone bg-atelier-cream hover:border-atelier-gold px-2.5 py-1 text-[10.5px] font-bold text-atelier-forest transition-colors"
                    >
                      <span className="font-mono text-atelier-gold">{sc.num}</span>
                      <span>{sc.title}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 print:hidden">
                <a
                  href={LIVE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 bg-atelier-forest px-4 py-2 text-[11px] font-extrabold text-atelier-gold hover:bg-atelier-moss transition-colors"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center space-x-1.5 border border-atelier-stone bg-white px-4 py-2 text-[11px] font-bold text-atelier-forest hover:bg-atelier-parchment transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-atelier-moss" />
                      <span className="text-atelier-moss">Copied Demo URL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-atelier-muted" />
                      <span>Copy Demo URL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Crisp Scannable QR Code Plaque */}
            <div className="col-span-12 sm:col-span-5 flex flex-col items-center justify-center">
              <div className="border-2 border-atelier-gold bg-white p-3.5">
                <QRCodeSVG
                  value={LIVE_DEMO_URL}
                  size={156}
                  bgColor="#FFFFFF"
                  fgColor="#143628"
                  level="M"
                />
              </div>
              <div className="mt-2 text-center">
                <div className="text-[11px] font-extrabold text-atelier-forest">Scan with Phone Camera</div>
                <div className="font-mono text-[9.5px] text-atelier-muted">merfy-demo-web.onrender.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* Open Advisory Contact Grid (No Cards) */}
        <div className="space-y-4 border-t border-atelier-stone pt-5">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-atelier-forest">Institutional &amp; Advisory Desk</h3>
            <p className="text-xs text-atelier-muted mt-0.5">
              Speak with us regarding university cohort deployment, MBA workshops, or custom industry scenarios.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-atelier-stone py-4 text-[11px]">
            <div className="space-y-1">
              <div className="flex items-center gap-1 font-mono text-[9.5px] text-atelier-gold uppercase font-bold">
                <Phone className="w-3 h-3" /> Advisory Desk
              </div>
              <div className="font-bold text-atelier-forest">+44 20 7946 0820</div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 font-mono text-[9.5px] text-atelier-gold uppercase font-bold">
                <Mail className="w-3 h-3" /> Email
              </div>
              <div className="font-bold text-atelier-forest">concierge@merfy.co</div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 font-mono text-[9.5px] text-atelier-gold uppercase font-bold">
                <Globe className="w-3 h-3" /> Simulation Portal
              </div>
              <div className="font-bold text-atelier-forest truncate">merfy-demo-web.onrender.com</div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 font-mono text-[9.5px] text-atelier-gold uppercase font-bold">
                <MapPin className="w-3 h-3" /> Studios
              </div>
              <div className="font-bold text-atelier-forest">London · Singapore · Mumbai</div>
            </div>
          </div>
        </div>

        {/* Closing Covenant Bar & Signature */}
        <div className="space-y-3 text-center">
          <div className="bg-atelier-forest text-atelier-cream py-3.5 px-5 border-t-2 border-atelier-gold">
            <div className="font-serif text-base font-semibold text-atelier-gold">
              Brief. Observe. Decide. Adapt. Compound.
            </div>
            <div className="text-[11px] text-atelier-cream/80 mt-0.5">
              One living business platform for every future leader in your institution.
            </div>
          </div>
          <div className="font-serif italic text-base font-semibold text-atelier-gold">Thank you</div>
        </div>
      </div>
    </A4Folio>
  );
};
