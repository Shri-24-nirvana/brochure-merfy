import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { Award, Mail, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

export default function LeadershipProfilePage() {
  const competencies = [
    { name: 'Production Line Balancing & CapEx Strategy', rating: '96%', color: 'bg-blue-500' },
    { name: 'Supply Chain & Buffer Calibration', rating: '94%', color: 'bg-purple-500' },
    { name: 'Fleet Utilization & Fuel Cost Governance', rating: '95%', color: 'bg-emerald-500' },
    { name: 'Working Capital & Liquidity Resilience', rating: '91%', color: 'bg-orange-500' },
    { name: 'Commercial Contract & Fulfillment Discipline', rating: '97%', color: 'bg-pink-500' },
  ];

  const audiences = [
    { title: 'Individual Learners', detail: 'Practice real trade-offs without coding prerequisites.', focus: 'Hands-On Mastery' },
    { title: 'Colleges & B-Schools', detail: 'Complement coding profiles with verified operational scores.', focus: 'Cohort Ready' },
    { title: 'Curriculum Teams', detail: 'Configure businesses, constraints, and events via structured data.', focus: 'Modular Authoring' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-merfy-warm text-merfy-navy">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-10">
        <section className="rounded-3xl bg-gradient-to-r from-[#233276] via-[#2B3D8F] to-[#4338CA] text-white p-7 sm:p-10 shadow-sheet flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
              INSTITUTIONAL &amp; COHORT READINESS
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">Merfy Platform Capabilities</h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Built for colleges, management programs, and leadership teams seeking measurable evidence of operational judgment.
            </p>
          </div>

          <div className="rounded-2xl bg-white/15 border border-white/25 px-7 py-5 text-center flex-shrink-0">
            <div className="text-4xl font-black text-amber-300">5–10m</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/85 mt-1">
              Per Scenario Run
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="brochure-card p-6 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-extrabold text-merfy-navy">Evaluated Competency Pillars</h2>
            </div>

            <div className="space-y-3.5">
              {competencies.map(c => (
                <div key={c.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-merfy-navy">{c.name}</span>
                    <span className="font-mono text-indigo-600">{c.rating}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full rounded-full ${c.color}`} style={{ width: c.rating }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="brochure-card p-6 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Award className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-extrabold text-merfy-navy">Who Merfy Serves</h2>
            </div>

            <div className="space-y-3">
              {audiences.map(a => (
                <div key={a.title} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-sm font-extrabold text-merfy-navy flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      <span>{a.title}</span>
                    </div>
                    <div className="text-xs text-merfy-slate">{a.detail}</div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-600 font-bold flex-shrink-0">
                    {a.focus}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:concierge@merfy.co"
                className="flex-1 inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white text-xs font-extrabold shadow-sm"
              >
                <Mail className="w-4 h-4" />
                <span>concierge@merfy.co</span>
              </a>
              <Link
                href="/"
                className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-merfy-navy text-xs font-bold"
              >
                <span>8-Page Brochure</span>
                <ArrowRight className="w-4 h-4 text-orange-500" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <BrochureFooter />
    </div>
  );
}
