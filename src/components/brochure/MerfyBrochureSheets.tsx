'use client';

import React, { useState } from 'react';
import { MerfyLogo } from '@/components/shared/MerfyLogo';
import { QRCodeSVG } from 'qrcode.react';
import {
  User,
  Pause,
  BarChart3,
  Briefcase,
  CheckCircle2,
  XCircle,
  Trophy,
  FileText,
  Zap,
  Award,
  Code2,
  Target,
  Star,
  Calendar,
  Users,
  Search,
  Check,
  Phone,
  Mail,
  Globe,
  MapPin,
  Cpu,
  Truck,
  Factory,
  TrendingUp,
  Layers,
  Filter,
  List,
  Download,
  Compass,
  Smartphone,
  ExternalLink,
  Copy,
  GraduationCap,
  Building2,
  Flame,
  PauseCircle,
  Clock,
  Wallet,
} from 'lucide-react';

const LIVE_DEMO_URL = 'https://merfy-demo-web.onrender.com';

// Shared pastel sheet wrapper matching the brochure A4 card dimensions & pastel orb atmosphere
const SheetFrame: React.FC<{
  id: string;
  pageNumber?: string;
  pillText?: string;
  pillColor?: string;
  hideHeader?: boolean;
  children: React.ReactNode;
}> = ({ id, pageNumber, pillText, pillColor = 'bg-blue-100 text-blue-600', hideHeader = false, children }) => {
  return (
    <section
      id={id}
      className="brochure-sheet rounded-3xl max-w-[920px] w-full mx-auto px-6 sm:px-11 py-8 sm:py-10 flex flex-col justify-between min-h-[1080px]"
    >
      {/* Subtle Pastel Background Orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-orange-200/35" />
      <div className="pointer-events-none absolute top-[35%] -left-28 w-72 h-72 rounded-full bg-purple-200/30" />
      <div className="pointer-events-none absolute -bottom-24 right-[10%] w-80 h-80 rounded-full bg-sky-200/30" />

      <div className="relative z-10 flex-1 flex flex-col">
        {!hideHeader && (
          <div className="flex items-center justify-between mb-6">
            <MerfyLogo size="md" />
            {pillText && (
              <span className={`px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${pillColor}`}>
                {pillText}
              </span>
            )}
          </div>
        )}

        <div className="flex-1 flex flex-col justify-between">{children}</div>
      </div>

      {pageNumber && (
        <div className="relative z-10 pt-6 mt-6 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>Merfy | Interactive Business Simulation &amp; Operations Platform</span>
          <span className="font-bold text-orange-500">{pageNumber}</span>
        </div>
      )}
    </section>
  );
};

// ==========================================
// PAGE 01 — COVER, THE PROBLEM & CORE PILLARS
// ==========================================
export const BrochurePage01: React.FC = () => {
  const steps = [
    { num: '1', label: 'Brief', bg: 'bg-blue-500' },
    { num: '2', label: 'Observe', bg: 'bg-purple-500' },
    { num: '3', label: 'Decide', bg: 'bg-emerald-500' },
    { num: '4', label: 'Adapt', bg: 'bg-orange-500' },
    { num: '5', label: 'Compound', bg: 'bg-rose-500' },
  ];

  const heroStats = [
    { val: '5', lbl: 'Playable Scenarios', sub: 'Easy to Hard difficulty', cls: 'text-indigo-600' },
    { val: '2', lbl: 'Visual Worlds', sub: 'SVG Floor & 2.5D Depot', cls: 'text-blue-600' },
    { val: '3', lbl: 'Business Settings', sub: 'Beverages, Bakery & Freight', cls: 'text-emerald-600' },
    { val: '5–10m', lbl: 'Target Session', sub: 'Compresses 5–7 sim days', cls: 'text-orange-500' },
  ];

  const problems = [
    {
      tag: 'PASSIVE TESTING',
      title: 'Quizzes freeze the world one question at a time',
      desc: 'Traditional assessments follow a rigid Question → Answer → Next Question loop. Nothing moves unless you click.',
      icon: PauseCircle,
      accent: 'border-l-rose-500',
      iconBg: 'bg-rose-500',
    },
    {
      tag: 'CASE STUDY FATIGUE',
      title: 'Long readings instead of real-time judgment',
      desc: 'Students write theoretical memos without feeling working capital tighten or deadlines slip.',
      icon: FileText,
      accent: 'border-l-amber-500',
      iconBg: 'bg-amber-500',
    },
    {
      tag: 'SKILL VISIBILITY GAP',
      title: 'Technical profiles miss operational judgment',
      desc: 'Candidates list coding credentials yet lack measurable proof of cash, capacity, and trade-off discipline.',
      icon: BarChart3,
      accent: 'border-l-indigo-500',
      iconBg: 'bg-indigo-500',
    },
  ];

  const sixFeatures = [
    {
      title: 'Living Visual Worlds',
      desc: 'Animated bottling conveyors & 2.5D isometric freight depots that run even when you wait.',
      icon: Factory,
      accent: 'border-l-blue-500',
      iconBg: 'bg-blue-500',
    },
    {
      title: 'Real Cash & Trade-Offs',
      desc: 'CapEx upgrades, overdrive penalties, diesel, and late fees share the exact same cash pool.',
      icon: Wallet,
      accent: 'border-l-emerald-500',
      iconBg: 'bg-emerald-500',
    },
    {
      title: 'Emergent Events',
      desc: 'Respond mid-run to supplier resin hikes, machine breakdowns, and urgent spot contracts.',
      icon: Zap,
      accent: 'border-l-orange-500',
      iconBg: 'bg-orange-500',
    },
    {
      title: 'Irreversible Decisions',
      desc: 'No generic undo button—unfulfilled deadlines trigger penalties and lost working capital.',
      icon: Target,
      accent: 'border-l-pink-500',
      iconBg: 'bg-pink-500',
    },
    {
      title: 'Dual Pacing Engine',
      desc: 'Decision-Stop runs for onboarding, plus live continuous runs with pause support.',
      icon: Pause,
      accent: 'border-l-purple-500',
      iconBg: 'bg-purple-500',
    },
    {
      title: 'Hidden Score, Full Audit',
      desc: 'No exam bar mid-game; post-run scorecard reveals Grade (/100), P&L, and decision history.',
      icon: Trophy,
      accent: 'border-l-sky-500',
      iconBg: 'bg-sky-500',
    },
  ];

  return (
    <SheetFrame id="page-1" hideHeader>
      <div className="space-y-5 text-center pt-1">
        <div className="flex justify-center">
          <MerfyLogo size="lg" />
        </div>

        <div className="inline-block px-4 py-1.5 rounded-full bg-orange-100/90 text-orange-600 text-[11px] font-extrabold uppercase tracking-wider">
          EXECUTIVE OPERATIONS SIMULATION PLATFORM
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-merfy-navy tracking-tight leading-[1.1]">
            Run the Business.
            <br />
            Don&apos;t Just Answer a <span className="text-orange-500">Quiz About It.</span>
          </h1>
          <div className="w-16 h-1.5 rounded-full bg-orange-500 mx-auto" />
        </div>

        {/* 5-Step Pill Stepper */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
          {steps.map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="brochure-card px-3 py-1.5 flex items-center space-x-2 rounded-full">
                <span className={`w-5 h-5 rounded-full ${s.bg} text-white text-[11px] font-extrabold flex items-center justify-center`}>
                  {s.num}
                </span>
                <span className="text-xs font-bold text-merfy-navy">{s.label}</span>
              </div>
              {idx < steps.length - 1 && <span className="text-slate-300 font-bold text-sm hidden sm:inline">&rsaquo;</span>}
            </React.Fragment>
          ))}
        </div>

        {/* Overview Paragraph */}
        <p className="text-xs sm:text-sm text-merfy-slate leading-relaxed max-w-2xl mx-auto">
          Merfy places students and management cohorts in the executive seat of a living company—where production clocks keep ticking, cash tightens, and every operational trade-off compounds directly on the P&amp;L.
        </p>

        {/* 4 Hero Stat Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto">
          {heroStats.map(s => (
            <div key={s.lbl} className="brochure-card py-2.5 px-3 text-center">
              <div className={`text-lg font-black ${s.cls}`}>{s.val}</div>
              <div className="text-[11px] font-extrabold text-merfy-navy">{s.lbl}</div>
              <div className="text-[9px] text-slate-400">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ACT 1: THE PROBLEM */}
      <div className="space-y-2.5 mt-5">
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-500">
            THE PROBLEM · STATIC TESTS WAIT, REAL BUSINESSES DON&apos;T
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {problems.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.tag} className={`brochure-card p-3.5 border-l-4 ${item.accent} space-y-1.5`}>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">{item.tag}</span>
                  <div className={`w-7 h-7 rounded-full ${item.iconBg} text-white flex items-center justify-center`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <h3 className="text-xs font-extrabold text-merfy-navy leading-snug">{item.title}</h3>
                <p className="text-[11px] text-merfy-slate leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ACT 2: SIX CORE CAPABILITIES */}
      <div className="space-y-2.5 mt-5">
        <div className="text-center space-y-0.5">
          <h2 className="text-lg font-extrabold text-merfy-navy">Everything Your Cohort Needs</h2>
          <p className="text-[11px] text-merfy-slate">Six connected simulation pillars inside one platform.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sixFeatures.map(tool => {
            const Icon = tool.icon;
            return (
              <div key={tool.title} className={`brochure-card p-3.5 border-l-4 ${tool.accent} space-y-1.5`}>
                <div className={`w-8 h-8 rounded-full ${tool.iconBg} text-white flex items-center justify-center`}>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-extrabold text-merfy-navy">{tool.title}</h3>
                <p className="text-[11px] text-merfy-slate leading-relaxed">{tool.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Orange CTA Pill Footer */}
      <div className="mt-5 space-y-2 text-center">
        <div className="rounded-2xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white py-3.5 px-6 shadow-md">
          <div className="text-sm font-extrabold">Take the Executive Seat in Minutes</div>
          <div className="text-xs text-white/95 font-medium mt-0.5">
            concierge@merfy.co &nbsp;|&nbsp; merfy-demo-web.onrender.com &nbsp;|&nbsp; Browser-Ready on Desktop &amp; Mobile
          </div>
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 02 — MEET MERFY: OPERATING DOSSIER
// ==========================================
export const BrochurePage02: React.FC = () => {
  const worlds = [
    { name: 'Apex Craft Beverages', tag: 'Bottling Floor SVG', meta: '800 b/day · ₹80k Cash', pill: 'bg-blue-50 text-blue-600' },
    { name: 'Sweet Crumb Bakery', tag: 'Central Kitchen SVG', meta: '120 cakes/d · ₹30k Cash', pill: 'bg-orange-50 text-orange-600' },
    { name: 'Sahyadri Freight · Pune', tag: '2.5D Isometric Depot', meta: '2 Trucks · ₹45k–₹80k', pill: 'bg-emerald-50 text-emerald-600' },
    { name: 'OmniMart Express', tag: 'Omnichannel Retail (Next)', meta: 'Merchandising · Lanes', pill: 'bg-purple-50 text-purple-600' },
    { name: 'FinCorp Treasury', tag: 'Corporate Treasury (Next)', meta: 'DSCR · Liquidity Runway', pill: 'bg-amber-50 text-amber-700' },
    { name: 'Vulcan Steelworks', tag: 'Heavy Ops (Next)', meta: 'Furnace · Slab Caster', pill: 'bg-rose-50 text-rose-600' },
  ];

  const profileItems = [
    { title: 'Executive Briefing', desc: 'Role assignment, opening cash, and strategic dilemma.', icon: User, bg: 'bg-blue-500' },
    { title: 'Operating Constraints', desc: 'Fixed overheads, overtime slopes, and solvency limits.', icon: Pause, bg: 'bg-purple-500' },
    { title: 'Factory & Depot Telemetry', desc: 'Live conveyor output, fuel levels, and truck wear.', icon: Zap, bg: 'bg-emerald-500' },
    { title: 'CapEx & Upgrades', desc: 'Evaluate new lines, ovens, or trucks against lead time.', icon: FileText, bg: 'bg-orange-500' },
    { title: 'Wholesale Contracts', desc: 'Incoming customer orders with pricing & late clauses.', icon: Code2, bg: 'bg-pink-500' },
    { title: 'Core Competencies', desc: 'Verified evidence of capacity balancing and liquidity.', icon: Target, bg: 'bg-sky-500' },
    { title: 'Audited Milestones', desc: 'On-time fulfillment rate across manufacturing runs.', icon: Award, bg: 'bg-amber-500' },
    { title: 'Decision Chronicle', desc: 'Chronological log of every choice and financial delta.', icon: Star, bg: 'bg-slate-600' },
  ];

  return (
    <SheetFrame id="page-2" pageNumber="02" pillText="MEET MERFY · OPERATING DOSSIER" pillColor="bg-indigo-100 text-indigo-600">
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-merfy-navy">Operating Dossier</h2>
          <div className="w-12 h-1 rounded-full bg-blue-500" />
          <p className="text-xs sm:text-sm text-merfy-slate max-w-2xl leading-relaxed">
            Every learner builds a verifiable decision record across living companies—giving faculty and employers clear proof of how a candidate manages real business trade-offs.
          </p>
        </div>

        {/* Browser Mockup Preview Window */}
        <div className="brochure-card p-3 sm:p-4 space-y-3 bg-white/95">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-2">
            <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400">
              <span className="text-emerald-600">OPERATOR · PROFILE</span>
              <span className="hidden sm:inline px-2.5 py-1 rounded-lg bg-slate-100 text-slate-400 font-normal">Search scenarios or runs...</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-[9px] font-black flex items-center justify-center">AK</div>
              <div className="text-[10px] leading-tight hidden sm:block">
                <div className="font-bold text-merfy-navy">Arjun Kapoor</div>
                <div className="text-slate-400 text-[9px]">Ops Fellow</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#233276] via-[#2B3D8F] to-[#3B4BA8] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center font-black text-base">
                AK
              </div>
              <div>
                <div className="text-sm font-extrabold flex items-center space-x-1.5">
                  <span>Arjun Kapoor</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200">Verified Run</span>
                </div>
                <div className="text-[10px] text-white/75 mt-0.5">
                  Apex Craft Beverages · VP of Operations · 7-Day Manufacturing Run
                </div>
                <div className="flex items-center space-x-2 mt-1.5 text-[9px] font-mono text-white/80">
                  <span className="px-2 py-0.5 rounded bg-white/15">Grade A · 94/100</span>
                  <span>Zero Missed Deadlines</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-5">
              <div className="text-center">
                <div className="text-lg font-black">94%</div>
                <div className="text-[8px] uppercase text-white/70">Utilization</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-black">#14</div>
                <div className="text-[8px] uppercase text-white/70">Cohort Rank</div>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-white/15 border border-white/20 text-[10px] font-bold">
                P&amp;L Audit
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { val: '₹1,14,200', lbl: 'Closing Cash', cls: 'text-indigo-600' },
              { val: '5 / 5', lbl: 'Scenarios Cleared', cls: 'text-blue-600' },
              { val: '100%', lbl: 'On-Time Rate', cls: 'text-emerald-600' },
              { val: '+₹34,200', lbl: 'Net Surplus', cls: 'text-orange-500' },
            ].map(s => (
              <div key={s.lbl} className="rounded-xl border border-slate-100 bg-slate-50/60 py-2 px-1">
                <div className={`text-sm font-black ${s.cls}`}>{s.val}</div>
                <div className="text-[9px] text-slate-400 font-semibold">{s.lbl}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
            <div className="text-[10px] font-extrabold text-merfy-navy flex items-center justify-between">
              <span>Live Business Settings &amp; Roadmap Domains</span>
              <span className="text-emerald-600">3 Core + Expansion Worlds</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {worlds.map(w => (
                <div key={w.name} className="bg-white border border-slate-200/80 rounded-xl p-2.5 space-y-1">
                  <div className="text-[11px] font-extrabold text-merfy-navy truncate">{w.name}</div>
                  <div className="text-[9px] text-slate-400 truncate">{w.tag}</div>
                  <div className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-md ${w.pill}`}>
                    {w.meta}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 -mt-3">Operating dossier preview from the Merfy platform.</div>

        <div className="space-y-3">
          <h3 className="text-lg font-extrabold text-merfy-navy">Everything in one operating record</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profileItems.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="brochure-card p-3.5 flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-full ${item.bg} text-white flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-merfy-navy">{item.title}</div>
                    <div className="text-[11px] text-merfy-slate mt-0.5">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 03 — HOW IT WORKS & OPERATING CADENCE
// ==========================================
export const BrochurePage03: React.FC = () => {
  const journey = [
    { step: '01', title: 'Executive Briefing', desc: 'Step into an appointed role with starting cash, capacity, and opening dilemma.', bg: 'bg-blue-500' },
    { step: '02', title: 'Observe Living Floor', desc: 'Watch conveyors ship inventory and trucks burn fuel & wear parts in real time.', bg: 'bg-purple-500' },
    { step: '03', title: 'Intervene & Adapt', desc: 'Open Management, Contracts, or Office desks to scale capacity or preserve liquidity.', bg: 'bg-emerald-500' },
    { step: '04', title: 'Financial Audit', desc: 'Review Profit, Closing Cash, Penalties & Utilization, then replay a new strategy.', bg: 'bg-orange-500' },
  ];

  return (
    <SheetFrame id="page-3" pageNumber="03" pillText="HOW IT WORKS & PACING" pillColor="bg-emerald-100 text-emerald-700">
      <div className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-merfy-navy">How It Works &amp; Cadence</h2>
          <div className="w-12 h-1 rounded-full bg-emerald-500" />
          <p className="text-xs sm:text-sm text-merfy-slate max-w-2xl leading-relaxed">
            Every run follows a tight four-stage executive loop—pairing 40% Decision-Stop onboarding with 60% continuous live operational execution.
          </p>
        </div>

        {/* 4-Step Operator Journey */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {journey.map(j => (
            <div key={j.step} className="brochure-card p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black text-white ${j.bg}`}>{j.step}</span>
              </div>
              <div className="text-xs font-extrabold text-merfy-navy">{j.title}</div>
              <p className="text-[10.5px] text-merfy-slate leading-relaxed">{j.desc}</p>
            </div>
          ))}
        </div>

        {/* 40% / 60% Pill Headers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-full bg-emerald-500 text-white px-6 py-3 flex items-baseline space-x-3 shadow-sm">
            <span className="text-2xl font-black">40%</span>
            <span className="text-xs font-bold">Decision-Stop Guided Runs</span>
          </div>
          <div className="rounded-full bg-[#FF6B1A] text-white px-6 py-3 flex items-baseline space-x-3 shadow-sm">
            <span className="text-2xl font-black">60%</span>
            <span className="text-xs font-bold">Continuous Real-Time Floors</span>
          </div>
        </div>

        {/* 2 Detailed Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="brochure-card p-5 border-t-4 border-t-emerald-500 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-merfy-navy">Guided Onboarding</h3>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Scenarios #1 &amp; #4</span>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-extrabold text-emerald-600 uppercase">DECISION-BY-DECISION PAUSE</div>
              {[
                'Simulation halts cleanly at pivotal operational moments',
                'Match truck payloads, fuel pumps, and CapEx step-by-step',
                'Inspect working capital impact before committing orders',
              ].map(t => (
                <div key={t} className="flex items-start space-x-2 text-xs text-merfy-slate">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="brochure-card p-5 border-t-4 border-t-orange-500 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-merfy-navy">Live Continuous Run</h3>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600">Scenarios #2, #3 &amp; #5</span>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-extrabold text-orange-500 uppercase">REAL-TIME PRESSURE</div>
              {[
                'Conveyor lines, ovens, and trucks run even if you hesitate',
                'Inaction turns into inventory pile-ups or missed deadlines',
                'Emergency repairs & urgent spot offers arrive mid-shift',
              ].map(t => (
                <div key={t} className="flex items-start space-x-2 text-xs text-merfy-slate">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span>{t}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-orange-50 border border-orange-200/70 p-3 text-xs text-merfy-navy font-medium leading-relaxed">
              Every rupee spent on equipment, fuel, upkeep, or late penalties comes from the exact same operating cash.
            </div>
          </div>
        </div>

        {/* Operational Queue + Completion Ring */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-8 brochure-card p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-merfy-navy">Active Operational Queue</span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Day 3 · Live Clock</span>
            </div>
            {[
              { title: 'Evaluate 5,000-bottle @ ₹12 Anchor Order vs. ₹20k Line #2', tag: 'Management Desk', done: true },
              { title: 'Approve Urgent 450-cake Festival Rush Batch (Oven #2)', tag: 'Central Kitchen', done: true },
              { title: 'Refuel 12 t Truck (Diesel ₹92/L) & Service Engine Wear', tag: 'Depot Garage · Due Soon', done: false },
            ].map(item => (
              <div key={item.title} className="flex items-center space-x-3 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300'}`}>
                  {item.done && <Check className="w-3 h-3" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-merfy-navy">{item.title}</div>
                  <div className="text-[10px] text-slate-400">{item.tag}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="sm:col-span-4 brochure-card p-4 flex flex-col items-center justify-center text-center space-y-2">
            <span className="text-xs font-extrabold text-merfy-navy">Contract Completion</span>
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" strokeWidth="9" />
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#10B981"
                strokeWidth="9"
                strokeDasharray="190 240"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="54" textAnchor="middle" fontSize="14" fontWeight="800" fill="#161F3D">
                4 of 5
              </text>
            </svg>
            <span className="text-[10px] text-slate-400 font-medium">deadlines cleared</span>
          </div>
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 04 — LIVING WORLDS & 5 LIVE SCENARIOS
// ==========================================
export const BrochurePage04: React.FC = () => {
  const scenarios = [
    {
      num: '#1',
      company: 'Apex Craft Beverages',
      title: 'The Bottling Factory Dilemma',
      diff: 'Easy · Decision-Stop',
      cash: '₹80,000',
      horizon: '7 Days',
      cap: '800 b/day → +Line #2 (₹20k)',
      dilemma: '5,000-bottle order @ ₹12 due Day 5. Invest ₹20k early or stay cash-heavy for Day 1–3 offers.',
      color: 'border-l-blue-500',
      badge: 'bg-blue-50 text-blue-600',
    },
    {
      num: '#2',
      company: 'Apex Craft Beverages',
      title: 'Tight Capital & Fast Run',
      diff: 'Hard · Live Continuous',
      cash: '₹40,000',
      horizon: '5 Days',
      cap: '800 b/day → +Line #2 (₹28k)',
      dilemma: 'Half the starting cash over 5 days with a 3,500-bottle @ ₹14 deadline due Day 4.',
      color: 'border-l-rose-500',
      badge: 'bg-rose-50 text-rose-600',
    },
    {
      num: '#3',
      company: 'Sweet Crumb Bakery',
      title: 'The Festival Rush',
      diff: 'Medium · Live Continuous',
      cash: '₹30,000',
      horizon: '6 Days',
      cap: '120 cakes/day · Ovens ₹6k / ₹14k',
      dilemma: 'Three festival cake orders hit Days 1–3. Time multi-day oven installations before deadlines slip.',
      color: 'border-l-orange-500',
      badge: 'bg-orange-50 text-orange-600',
    },
    {
      num: '#4',
      company: 'Sahyadri Freight · Pune Depot',
      title: 'First Week at the Depot',
      diff: 'Easy · Decision-Stop',
      cash: '₹80,000',
      horizon: '7 Days',
      cap: '2 Trucks (8t + 12t) · Diesel ₹92/L',
      dilemma: 'Match payloads to contracts, pay fuel at the pump, service worn parts, and clear office bills.',
      color: 'border-l-emerald-500',
      badge: 'bg-emerald-50 text-emerald-700',
    },
    {
      num: '#5',
      company: 'Sahyadri Freight · Pune Depot',
      title: 'The Monsoon Dispatch',
      diff: 'Medium · Live Continuous',
      cash: '₹45,000',
      horizon: '7 Days',
      cap: '2 Partly Worn Trucks · 24h Buy Lead',
      dilemma: 'Tight ₹45,000 capital with worn fleet and live clock. Fuel, repairs & bills fight for cash.',
      color: 'border-l-purple-500',
      badge: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <SheetFrame id="page-4" pageNumber="04" pillText="SIMULATION WORLDS" pillColor="bg-purple-100 text-purple-600">
      <div className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-merfy-navy">Two Visual Worlds, Five Scenarios</h2>
          <div className="w-12 h-1 rounded-full bg-purple-500" />
          <p className="text-xs sm:text-sm text-merfy-slate max-w-2xl leading-relaxed">
            Compresses 5–7 simulated operating days into focused 5–10 minute executive runs across Manufacturing Floors and a 2.5D Logistics Depot.
          </p>
        </div>

        {/* Dual World Visual Mockup Windows (Ready for live website screenshots) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* World 1: SVG Manufacturing Floor */}
          <div className="brochure-card p-3.5 space-y-2.5 bg-white/95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500">World 01 · SVG Manufacturing Floor</span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-600">Beverages &amp; Bakery</span>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 space-y-2.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-extrabold text-merfy-navy flex items-center space-x-1.5">
                  <Factory className="w-3.5 h-3.5 text-blue-500" />
                  <span>Conveyor · Line #1 + Expansion Bay</span>
                </span>
                <span className="font-mono font-bold text-emerald-600">800 b/day</span>
              </div>
              {/* Stylized Floor Flow Diagram */}
              <div className="grid grid-cols-4 gap-1.5 text-center text-[9px] font-bold">
                <div className="rounded-lg bg-white border border-blue-200 p-2 text-blue-600">Syrup &amp; PET Mix</div>
                <div className="rounded-lg bg-white border border-indigo-200 p-2 text-indigo-600">Bottling Line</div>
                <div className="rounded-lg bg-white border border-purple-200 p-2 text-purple-600">QA Scanner</div>
                <div className="rounded-lg bg-white border border-emerald-200 p-2 text-emerald-600">Finished Crate Bay</div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-500 pt-1">
                <span>Overtime Slope: +25% cost</span>
                <span className="text-orange-600 font-bold">Day 3 · Buffer: 650 units</span>
              </div>
            </div>
          </div>

          {/* World 2: 2.5D Isometric Logistics Depot */}
          <div className="brochure-card p-3.5 space-y-2.5 bg-white/95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500">World 02 · 2.5D Freight Depot</span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-600">Sahyadri Pune</span>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 space-y-2.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-extrabold text-merfy-navy flex items-center space-x-1.5">
                  <Truck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Depot Yard · Garage, Pump &amp; Office</span>
                </span>
                <span className="font-mono font-bold text-amber-600">8 t + 12 t Fleet</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center text-[9px] font-bold">
                <div className="rounded-lg bg-white border border-emerald-200 p-2 text-emerald-700">Dispatch Bay</div>
                <div className="rounded-lg bg-white border border-amber-200 p-2 text-amber-700">Diesel &amp; AdBlue</div>
                <div className="rounded-lg bg-white border border-rose-200 p-2 text-rose-600">Wear Garage</div>
                <div className="rounded-lg bg-white border border-indigo-200 p-2 text-indigo-600">Compliance Desk</div>
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-500 pt-1">
                <span>Diesel ₹92/L · AdBlue</span>
                <span className="text-rose-600 font-bold">Preventive Service Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Live Playable Scenarios List */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-purple-600">
            FIVE PLAYABLE SCENARIOS · CONFIGURED FROM SHARED ENGINE
          </div>
          <div className="space-y-2">
            {scenarios.map(sc => (
              <div key={sc.num} className={`brochure-card p-3 border-l-4 ${sc.color} flex flex-col sm:flex-row sm:items-center justify-between gap-2.5`}>
                <div className="space-y-0.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-indigo-600">{sc.num}</span>
                    <span className="text-xs font-extrabold text-merfy-navy">{sc.title}</span>
                    <span className="text-[10px] font-semibold text-slate-400">· {sc.company}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${sc.badge}`}>{sc.diff}</span>
                  </div>
                  <p className="text-[11px] text-merfy-slate leading-snug">{sc.dilemma}</p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between text-right flex-shrink-0 gap-2 sm:gap-0.5 text-[10px]">
                  <span className="font-mono font-bold text-emerald-600 flex items-center gap-1">
                    <Wallet className="w-3 h-3" /> {sc.cash} · {sc.horizon}
                  </span>
                  <span className="text-slate-400 font-medium">{sc.cap}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 05 — CONTRACTS & WHO IT'S FOR
// ==========================================
export const BrochurePage05: React.FC = () => {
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
      icon: GraduationCap,
      bg: 'bg-blue-500',
      accent: 'border-t-blue-500',
      points: [
        'Experience real cash & capacity trade-offs vs. textbook definitions',
        'Test aggressive CapEx vs. capital-lean strategies on live P&L',
        'Build a verifiable record of operational judgment',
      ],
    },
    {
      title: 'Colleges & Institutions',
      sub: 'Cohort & employability ready',
      icon: Building2,
      bg: 'bg-emerald-500',
      accent: 'border-t-emerald-500',
      points: [
        'Complement technical profiles with practical management evidence',
        'Run identical 5–10 min scenarios across batches with zero setup',
        'Foundation for instructor analytics & skill heatmaps',
      ],
    },
    {
      title: 'Curriculum Teams',
      sub: 'Data-driven authoring',
      icon: Layers,
      bg: 'bg-purple-500',
      accent: 'border-t-purple-500',
      points: [
        'Define constraints, prices, and events via structured JSON',
        'Separate scenario authoring from simulation engine source code',
        'Extend easily into new retail, SaaS, or finance templates',
      ],
    },
  ];

  return (
    <SheetFrame id="page-5" pageNumber="05" pillText="CONTRACTS & STAKEHOLDERS" pillColor="bg-pink-100 text-pink-600">
      <div className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-merfy-navy">Contracts &amp; Who It&apos;s For</h2>
          <div className="w-12 h-1 rounded-full bg-pink-500" />
          <p className="text-xs sm:text-sm text-merfy-slate max-w-2xl leading-relaxed">
            Wholesale commitments and sudden market disruptions meet inside one decision desk—giving learners, institutions, and faculty a shared operational sandbox.
          </p>
        </div>

        {/* 2-Pane Contract Desk Mockup */}
        <div className="brochure-card p-3 sm:p-4 space-y-3 bg-white/95">
          <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-2 text-[9px] font-semibold text-slate-500">
            {['Status', 'Deadline', 'Unit Margin', 'Capacity Fit', 'Spot Orders', 'All Contracts'].map(f => (
              <span key={f} className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200">{f}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-5 space-y-2">
              <div className="flex items-center space-x-2 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-400">
                <Search className="w-3 h-3" />
                <span>Filter incoming orders...</span>
              </div>
              {listings.map(l => (
                <div
                  key={l.title}
                  className={`p-2 rounded-xl border flex items-start space-x-2.5 ${
                    l.active ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-100'
                  }`}
                >
                  <div className="w-6 h-6 rounded-md bg-slate-100 text-merfy-navy font-black text-[10px] flex items-center justify-center flex-shrink-0">
                    {l.code}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-merfy-navy truncate">{l.title}</div>
                    <div className="text-[9px] text-slate-500 truncate">{l.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="sm:col-span-7 border border-slate-100 rounded-2xl p-4 space-y-3 bg-slate-50/40">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold text-slate-400">Global Supermarket Corp</div>
                  <h3 className="text-base font-extrabold text-merfy-navy">Anchor Wholesale Contract</h3>
                  <div className="flex flex-wrap gap-1.5 mt-1.5 text-[9px] font-bold">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">5,000 Units</span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">Due Day 5</span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">₹60,000 Value</span>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-[10px] font-extrabold">Accept Order</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] bg-white rounded-xl p-3 border border-slate-100">
                <div>
                  <div className="text-slate-400">SELLING PRICE</div>
                  <div className="font-bold text-merfy-navy">₹12.00 / bottle</div>
                </div>
                <div>
                  <div className="text-slate-400">REQUIRED OUTPUT</div>
                  <div className="font-bold text-merfy-navy">1,000 b/day pace</div>
                </div>
                <div>
                  <div className="text-slate-400">BASELINE CAPACITY</div>
                  <div className="font-bold text-merfy-navy">800 b/day (1 Line)</div>
                </div>
                <div>
                  <div className="text-slate-400">EXPANSION OPTION</div>
                  <div className="font-bold text-orange-600">+₹20k CapEx (+200/d)</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[9px] font-semibold">
                {['capacity-gap-350', 'capex-timing', 'overtime-slope', 'late-penalty'].map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Who It's For Section */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-pink-600">
            WHO IT&apos;S FOR · LEARNERS, INSTITUTIONS &amp; CREATORS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {audiences.map(aud => {
              const Icon = aud.icon;
              return (
                <div key={aud.title} className={`brochure-card p-4 border-t-4 ${aud.accent} space-y-2.5`}>
                  <div className="flex items-center space-x-2.5">
                    <div className={`w-9 h-9 rounded-xl ${aud.bg} text-white flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-merfy-navy">{aud.title}</div>
                      <div className="text-[10px] font-semibold text-slate-400">{aud.sub}</div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {aud.points.map(pt => (
                      <div key={pt} className="flex items-start space-x-1.5 text-[11px] text-merfy-slate leading-snug">
                        <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-[#EC2F7A] to-[#D946EF] text-white py-3 px-6 text-center text-xs font-extrabold shadow-sm">
          From opening dilemma to verified decision portfolio, all in one living platform.
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 06 — EXECUTIVE SCORE (NO SPIDER WEB!) & ANALYTICS
// ==========================================
export const BrochurePage06: React.FC = () => {
  const scores = [
    { letter: 'C', short: 'Capital', title: 'Capital Discipline', desc: 'Working capital stewardship & CapEx timing.', val: 86, bg: 'bg-indigo-500', bar: 'bg-indigo-500', hex: '#6366F1', text: 'text-indigo-600' },
    { letter: 'F', short: 'Fulfill', title: 'Contract Fulfillment', desc: 'On-time delivery against wholesale deadlines.', val: 95, bg: 'bg-emerald-500', bar: 'bg-emerald-500', hex: '#10B981', text: 'text-emerald-600' },
    { letter: 'E', short: 'Efficiency', title: 'Floor Efficiency', desc: 'Machine utilization & preventive servicing.', val: 88, bg: 'bg-purple-500', bar: 'bg-purple-500', hex: '#8B5CF6', text: 'text-purple-600' },
    { letter: 'S', short: 'Buffering', title: 'Supply Buffering', desc: 'Zero-stockout material & diesel management.', val: 89, bg: 'bg-orange-500', bar: 'bg-orange-500', hex: '#F97316', text: 'text-orange-500' },
    { letter: 'R', short: 'Resilience', title: 'Risk Resilience', desc: 'Response to price spikes & sudden breakdowns.', val: 82, bg: 'bg-pink-500', bar: 'bg-pink-500', hex: '#EC4899', text: 'text-pink-600' },
  ];

  const rows = [
    { name: 'Arjun Mehta', scenario: 'Apex Beverages', profit: '+₹34,200', score: '98.0' },
    { name: 'Sophia Chen', scenario: 'Sahyadri Freight', profit: '+₹31,500', score: '95.2' },
    { name: 'Rohan Sharma', scenario: 'Sweet Crumb', profit: '+₹28,900', score: '92.4' },
  ];

  return (
    <SheetFrame id="page-6" pageNumber="06" pillText="POST-RUN AUDIT & SCORING" pillColor="bg-orange-100 text-orange-600">
      <div className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-merfy-navy">Executive Score &amp; Audits</h2>
          <div className="w-12 h-1 rounded-full bg-orange-500" />
          <p className="text-xs sm:text-sm text-merfy-slate max-w-2xl leading-relaxed">
            Hidden during active play so learners focus on running the company—then revealed at completion across five measurable pillars and cohort leaderboards.
          </p>
        </div>

        {/* Clean 5-Column Benchmark Chart (Zero Spider Web!) + 5 Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-6 brochure-card p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-merfy-navy">Competency Benchmark</h3>
                <p className="text-[11px] text-merfy-slate">Post-run pillar breakdown (/100)</p>
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-100 text-right">
                <div className="text-xs font-black text-indigo-600">88 / 100</div>
                <div className="text-[9px] font-bold text-slate-400">Grade A</div>
              </div>
            </div>

            {/* Clean Vertical Bar Chart with Reference Rules */}
            <div className="my-4 pt-4 pb-2 px-2 relative">
              <div className="h-44 flex items-end justify-between gap-3 border-b border-slate-200 pb-2 relative">
                {/* Horizontal guide lines */}
                <div className="pointer-events-none absolute inset-x-0 bottom-2 top-0 flex flex-col justify-between">
                  {[100, 75, 50, 25].map(pct => (
                    <div key={pct} className="w-full border-t border-dashed border-slate-200/80 relative">
                      <span className="absolute -top-2.5 -left-1 text-[8px] font-mono text-slate-400 bg-white pr-1">{pct}</span>
                    </div>
                  ))}
                </div>

                {scores.map(s => (
                  <div key={s.letter} className="flex-1 flex flex-col items-center justify-end h-full relative z-10 pl-3 sm:pl-0">
                    <span className={`text-[11px] font-black mb-1 ${s.text}`}>{s.val}</span>
                    <div
                      className={`w-full max-w-[34px] rounded-t-xl ${s.bar} shadow-sm`}
                      style={{ height: `${s.val * 0.85}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 pt-2 pl-3 sm:pl-0 text-center">
                {scores.map(s => (
                  <div key={s.letter} className="flex-1 text-[9.5px] font-bold text-merfy-slate truncate">
                    {s.short}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-400 font-medium">
              Audited against identical cohort starting constraints
            </div>
          </div>

          <div className="md:col-span-6 space-y-2 flex flex-col justify-between">
            {scores.map(s => (
              <div key={s.letter} className="brochure-card px-4 py-2.5 flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full ${s.bg} text-white font-black text-xs flex items-center justify-center flex-shrink-0`}>
                  {s.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-extrabold text-merfy-navy">{s.title}</div>
                  <div className="text-[10px] text-merfy-slate truncate">{s.desc}</div>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 mt-1 overflow-hidden">
                    <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${s.val}%` }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-lg font-black leading-none ${s.text}`}>{s.val}</div>
                  <div className="text-[9px] text-slate-400 font-semibold">/100</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strongest & Leaderboard Podium Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-5 flex flex-col justify-between gap-3">
            <div className="brochure-card p-3.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-600">STRONGEST</span>
                  <div className="text-xs font-extrabold text-merfy-navy mt-1">Contract Fulfillment</div>
                </div>
                <div className="text-2xl font-black text-emerald-500">95</div>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: '95%' }} />
              </div>
            </div>

            <div className="brochure-card p-3.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-orange-50 text-orange-600">NEEDS FOCUS</span>
                  <div className="text-xs font-extrabold text-merfy-navy mt-1">Risk Resilience</div>
                </div>
                <div className="text-2xl font-black text-pink-500">82</div>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-pink-500" style={{ width: '82%' }} />
              </div>
            </div>
          </div>

          <div className="md:col-span-7 brochure-card p-4 space-y-2.5 bg-white/95">
            <div className="flex items-center justify-between text-[10px] font-extrabold text-merfy-navy">
              <span className="flex items-center space-x-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span>Cohort Leaderboard &amp; CSV/PDF P&amp;L Audit</span>
              </span>
              <span className="text-emerald-600">Comparable Conditions</span>
            </div>
            <div className="grid grid-cols-3 gap-2 items-end pt-1 text-center">
              <div className="rounded-xl bg-slate-100 p-2 h-16 flex flex-col justify-between">
                <div className="text-[10px] font-extrabold text-merfy-navy truncate">Sophia Chen</div>
                <div className="text-base font-black text-blue-600 leading-none">95.2</div>
              </div>
              <div className="rounded-xl bg-gradient-to-b from-amber-100 to-yellow-50 border border-amber-300 p-2 h-20 flex flex-col justify-between">
                <div className="text-[10px] font-extrabold text-merfy-navy truncate">Arjun Mehta #1</div>
                <div className="text-lg font-black text-indigo-600 leading-none">98.0</div>
              </div>
              <div className="rounded-xl bg-orange-50 border border-orange-200 p-2 h-14 flex flex-col justify-between">
                <div className="text-[10px] font-extrabold text-merfy-navy truncate">Rohan S.</div>
                <div className="text-sm font-black text-orange-600 leading-none">92.4</div>
              </div>
            </div>
            <div className="space-y-1 pt-1 border-t border-slate-100">
              {rows.map((r, i) => (
                <div key={r.name} className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-merfy-navy">{i + 1}. {r.name} · <span className="text-slate-400 font-normal">{r.scenario}</span></span>
                  <span className="font-mono font-bold text-emerald-600">{r.profit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dark Purple Summary Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#2D2568] via-[#412E7E] to-[#563B97] text-white p-5 space-y-3 shadow-md">
          <div className="text-sm font-extrabold">
            Audits reveal how operators think—and where working capital or execution breaks down.
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>For learners</span>
              </div>
              <p className="text-white/75 text-[11px]">Test bold vs. lean strategies and inspect every decision&apos;s impact on cash.</p>
            </div>
            <div className="space-y-0.5">
              <div className="font-bold flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-400" />
                <span>For faculty</span>
              </div>
              <p className="text-white/75 text-[11px]">Debrief chronological decision logs instead of multiple-choice rubrics.</p>
            </div>
            <div className="space-y-0.5">
              <div className="font-bold flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>For institutions</span>
              </div>
              <p className="text-white/75 text-[11px]">Fair, comparable benchmarks across cohorts under identical starting states.</p>
            </div>
          </div>
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 07 — BUSINESS FIRST COMPARISON & PLATFORM ROADMAP
// ==========================================
export const BrochurePage07: React.FC = () => {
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
      title: 'Weekly Competitions',
      desc: 'Comparable scenarios under identical starting conditions',
      accent: 'border-l-indigo-500',
      titleCls: 'text-indigo-600',
    },
    {
      title: 'Career Progression',
      desc: 'Junior Manager → Manager → Senior Manager ranks & ratings',
      accent: 'border-l-blue-500',
      titleCls: 'text-blue-600',
    },
    {
      title: 'Institutional Analytics',
      desc: 'Cohort comparisons, competency & skill heatmaps',
      accent: 'border-l-emerald-500',
      titleCls: 'text-emerald-600',
    },
    {
      title: 'Broader Business Domains',
      desc: 'Retail, Marketing, HR, Finance & Hospitality worlds',
      accent: 'border-l-orange-500',
      titleCls: 'text-orange-600',
    },
  ];

  return (
    <SheetFrame id="page-7" pageNumber="07" pillText="WHY MERFY & ROADMAP" pillColor="bg-sky-100 text-sky-700">
      <div className="space-y-6">
        {/* Section 1: Business First. Assessment Second. */}
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-merfy-navy">
            Business First. Assessment Second.
          </h2>
          <div className="w-12 h-1 rounded-full bg-indigo-500" />
          <p className="text-xs sm:text-sm text-merfy-slate max-w-2xl leading-relaxed">
            Merfy preserves the tension of real management rather than disguising an exam behind business vocabulary.
          </p>
        </div>

        {/* Comparison Table Card */}
        <div className="brochure-card overflow-hidden bg-white/95">
          <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50/90 px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-wider">
            <div className="col-span-12 sm:col-span-3 text-slate-400">DIMENSION</div>
            <div className="hidden sm:block sm:col-span-4 text-rose-500">TRADITIONAL BUSINESS TESTS</div>
            <div className="hidden sm:block sm:col-span-5 text-emerald-600">MERFY SIMULATION PLATFORM</div>
          </div>

          <div className="divide-y divide-slate-100">
            {comparisonRows.map(row => (
              <div key={row.dim} className="grid grid-cols-1 sm:grid-cols-12 gap-3 px-5 py-4 items-center">
                <div className="sm:col-span-3 text-xs sm:text-sm font-extrabold text-merfy-navy">
                  {row.dim}
                </div>
                <div className="sm:col-span-4 flex items-start space-x-2 text-xs text-merfy-slate">
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{row.trad}</span>
                </div>
                <div className="sm:col-span-5 flex items-start space-x-2 text-xs font-bold text-merfy-navy">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{row.merfy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Platform Vision & Roadmap */}
        <div className="brochure-card p-5 sm:p-6 space-y-4 bg-white/95">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-merfy-navy">Platform Vision &amp; Roadmap</h3>
            </div>
            <span className="px-3 py-1 rounded-full border border-sky-200 bg-sky-50 text-sky-700 text-[10px] font-extrabold uppercase tracking-wider">
              COMING NEXT · REQUIREMENTS BASELINE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {roadmapItems.map(item => (
              <div key={item.title} className={`rounded-2xl border border-slate-200/80 border-l-4 ${item.accent} bg-slate-50/60 p-4 space-y-1.5`}>
                <div className={`text-xs font-extrabold ${item.titleCls}`}>{item.title}</div>
                <p className="text-[11px] text-merfy-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cohort Report Export Preview */}
        <div className="brochure-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/95">
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-merfy-navy">Cohort Audits &amp; Instant Exports</div>
            <div className="text-[11px] text-merfy-slate">Filter scoped campus batches by track, scenario, and closing cash balance.</div>
          </div>
          <div className="flex items-center space-x-2 text-[10px] font-bold flex-shrink-0">
            <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Scope Cohort
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white flex items-center gap-1">
              <Download className="w-3 h-3" /> Export CSV / PDF
            </span>
          </div>
        </div>
      </div>
    </SheetFrame>
  );
};

// ==========================================
// PAGE 08 — LIVE DEMO QR + BACK COVER / GET IN TOUCH
// ==========================================
export const BrochurePage08: React.FC = () => {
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
    <SheetFrame id="page-8" hideHeader>
      {/* Top Sunset Orange Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-[#FF5E1A] to-[#FF8533] -mt-8 sm:-mt-10 -mx-6 sm:-mx-11 mb-6" style={{ width: 'calc(100% + 5.5rem)' }} />

      <div className="flex-1 flex flex-col justify-between space-y-6">
        {/* Top Wordmark */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MerfyLogo size="lg" />
          </div>
          <p className="text-xs text-merfy-slate font-semibold">
            Interactive Business Simulation &amp; Operations Judgment Platform
          </p>
        </div>

        {/* Section 3: Scan or Click to Take the Executive Seat */}
        <div className="brochure-card p-5 sm:p-6 bg-white/95 rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3.5 text-left">
              <span className="inline-flex items-center space-x-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                <Smartphone className="w-3.5 h-3.5" />
                <span>LIVE INTERACTIVE DEMO · INSTANT ACCESS</span>
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-merfy-navy leading-tight">
                Scan or Click to Take the Executive Seat
              </h2>

              <p className="text-xs text-merfy-slate leading-relaxed">
                Open Merfy directly in your browser on desktop or mobile—no account creation or installation required. Note: the hosted demo may take a few seconds on first wake-up.
              </p>

              <div className="space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  JUMP DIRECTLY TO ANY LIVE SCENARIO:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {scenarios.map(sc => (
                    <a
                      key={sc.slug}
                      href={`${LIVE_DEMO_URL}/?scenario=${sc.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 rounded-xl border border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/50 px-2.5 py-1.5 text-[11px] font-bold text-merfy-navy transition-colors"
                    >
                      <span className="text-indigo-600">{sc.num}</span>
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
                  className="inline-flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-[#5B4CE6] to-[#7C3AED] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:opacity-95"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-merfy-navy hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied Demo URL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copy Demo URL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Scannable QR Code Frame */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="rounded-3xl border-2 border-indigo-100 bg-white p-4 shadow-md">
                <QRCodeSVG
                  value={LIVE_DEMO_URL}
                  size={168}
                  bgColor="#FFFFFF"
                  fgColor="#161F3D"
                  level="M"
                />
              </div>
              <div className="mt-2.5 text-center">
                <div className="text-xs font-extrabold text-merfy-navy">Scan with Phone Camera</div>
                <div className="font-mono text-[10px] text-slate-400">merfy-demo-web.onrender.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Card */}
        <div className="brochure-card w-full p-5 sm:p-6 space-y-4 rounded-3xl text-center">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold text-merfy-navy">Get in Touch</h3>
            <p className="text-xs text-merfy-slate">
              Bring Merfy business simulations to your college, MBA program, or corporate training cohort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400">Advisory Desk</div>
                <div className="text-xs font-extrabold text-merfy-navy">+44 20 7946 0820</div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-purple-500 text-white flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400">Email</div>
                <div className="text-xs font-extrabold text-merfy-navy">concierge@merfy.co</div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center flex-shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400">Live Simulation Portal</div>
                <div className="text-xs font-extrabold text-merfy-navy truncate">merfy-demo-web.onrender.com</div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400">Studios</div>
                <div className="text-xs font-extrabold text-merfy-navy">London · Singapore · Mumbai</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white py-3.5 px-5 shadow-md">
            <div className="text-sm font-extrabold">Brief. Observe. Decide. Adapt. Compound.</div>
            <div className="text-[11px] text-white/90 mt-0.5">
              One living business platform for every future leader in your institution.
            </div>
          </div>
        </div>

        <div className="text-center text-sm font-extrabold text-orange-500">Thank you</div>
      </div>
    </SheetFrame>
  );
};
