import React from 'react';
import Link from 'next/link';
import { AppNavbar } from '@/components/shared/AppNavbar';
import { BrochureFooter } from '@/components/shared/BrochureFooter';
import { SCENARIO_CATALOG } from '@/scenarios/registry';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  ShieldCheck,
  BarChart3,
  Building2,
  Mail,
  MapPin,
  Check,
} from 'lucide-react';

export default function BrochureLandingPage() {
  const featuredDossiers = SCENARIO_CATALOG.slice(0, 4);

  const practiceAreas = [
    {
      numeral: 'I',
      title: 'Digital Platform Architecture',
      subtitle: 'Enterprise SaaS & Cloud Foundations',
      description:
        'Bespoke multi-tenant systems, deterministic operational engines, and resilient cloud pipelines engineered for regulated scale.',
      deliverables: ['Core System Blueprints', 'Deterministic Data Pipelines', 'Executive Telemetry Suites'],
      icon: Layers,
    },
    {
      numeral: 'II',
      title: 'Industrial & Supply Operations',
      subtitle: 'Throughput, CapEx & Inventory',
      description:
        'End-to-end production scheduling, factory bottleneck elimination, and raw-material buffer calibration across complex plants.',
      deliverables: ['Line Balancing Audits', 'CapEx Payback Modeling', 'Safety-Stock Architecture'],
      icon: Building2,
    },
    {
      numeral: 'III',
      title: 'Financial & Treasury Advisory',
      subtitle: 'Working Capital & Solvency',
      description:
        'Disciplined liquidity governance, debt-covenant stress testing, and margin expansion roadmaps for capital-intensive firms.',
      deliverables: ['Cash Runway Modeling', 'Covenant Risk Matrices', 'Unit Economics Review'],
      icon: BarChart3,
    },
    {
      numeral: 'IV',
      title: 'Executive Readiness & Brand',
      subtitle: 'Leadership & Commercial Growth',
      description:
        'High-trust brand positioning, omnichannel commercial strategy, and leadership competency frameworks that compound value.',
      deliverables: ['Commercial Funnel Audits', 'Executive Scorecards', 'Organizational Cadence'],
      icon: Compass,
    },
  ];

  const pillars = [
    {
      code: '01',
      title: 'Measured Craftsmanship',
      body: 'Every architecture diagram, financial model, and commercial asset is authored with exacting attention to clarity and longevity.',
    },
    {
      code: '02',
      title: 'Operational Precision',
      body: 'We translate intricate supply chains, capital constraints, and market dynamics into decisive executive frameworks.',
    },
    {
      code: '03',
      title: 'Enduring Stewardship',
      body: 'Designed for boards and operators who value sustainable profitability, balance-sheet resilience, and quiet authority.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-atelier-cream text-atelier-ink">
      <AppNavbar />

      {/* HERO SPREAD */}
      <section className="relative atelier-grid border-b border-atelier-stone overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center space-x-3 px-3.5 py-1.5 rounded-full bg-atelier-parchment border border-atelier-stone">
                <span className="w-2 h-2 rounded-full bg-atelier-gold" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-atelier-forest font-semibold">
                  Corporate Brochure · Edition MMXXVI
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.15rem] font-semibold text-atelier-forest leading-[1.06] tracking-tight">
                Precision Strategy &amp;{' '}
                <span className="italic font-normal text-atelier-gold">Atelier Craft</span>{' '}
                for Modern Enterprises.
              </h1>

              <p className="text-base sm:text-lg text-atelier-muted leading-relaxed max-w-2xl">
                Merfy partners with executive boards, industrial operators, and high-growth SaaS leadership to architect resilient supply chains, disciplined treasuries, and enduring digital platforms.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/scenarios"
                  className="inline-flex items-center justify-center space-x-2.5 px-7 py-4 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold uppercase tracking-[0.16em] transition-colors shadow-editorial"
                >
                  <span>Explore Case Dossiers</span>
                  <ArrowRight className="w-4 h-4 text-atelier-gold" />
                </Link>

                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center space-x-2 px-7 py-4 rounded-xl bg-white hover:bg-atelier-parchment border border-atelier-stone text-atelier-forest text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>Practice Directory</span>
                  <ArrowUpRight className="w-4 h-4 text-atelier-gold" />
                </Link>
              </div>

              {/* Key Firm Figures */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-atelier-stone max-w-lg">
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-atelier-forest">$2.4B+</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-muted mt-1">
                    Capital Modeled
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-atelier-forest">9</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-muted mt-1">
                    Sector Practices
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-atelier-forest">99.4%</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-muted mt-1">
                    Delivery Precision
                  </div>
                </div>
              </div>
            </div>

            {/* Static Architectural Brochure Plate (2D Vector Graphic, Zero 3D Animations) */}
            <div className="lg:col-span-5">
              <div className="bg-atelier-forest text-atelier-cream rounded-3xl p-7 sm:p-9 border border-atelier-gold/40 shadow-editorial-lg space-y-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-atelier-gold">
                    Merfy Atelier · Plate 01
                  </span>
                  <ShieldCheck className="w-4 h-4 text-atelier-gold" />
                </div>

                {/* Bespoke Static Architectural SVG Blueprint */}
                <div className="bg-atelier-moss/60 border border-white/10 rounded-2xl p-5">
                  <svg viewBox="0 0 360 185" className="w-full h-auto" fill="none" role="img" aria-label="Merfy Three-Pillar Enterprise Architecture Diagram">
                    <rect x="8" y="8" width="344" height="169" rx="12" stroke="#B8893A" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 4" />
                    {/* Pillar Nodes */}
                    <rect x="26" y="28" width="92" height="58" rx="8" fill="#143628" stroke="#B8893A" strokeWidth="1.2" />
                    <text x="72" y="51" textAnchor="middle" fill="#F4E9D2" fontSize="9" fontFamily="monospace" letterSpacing="1.2">01 · CAPITAL</text>
                    <text x="72" y="69" textAnchor="middle" fill="#FBF8F3" fontSize="11" fontWeight="600" fontFamily="serif">Treasury</text>

                    <rect x="134" y="28" width="92" height="58" rx="8" fill="#143628" stroke="#B8893A" strokeWidth="1.2" />
                    <text x="180" y="51" textAnchor="middle" fill="#F4E9D2" fontSize="9" fontFamily="monospace" letterSpacing="1.2">02 · SYSTEMS</text>
                    <text x="180" y="69" textAnchor="middle" fill="#FBF8F3" fontSize="11" fontWeight="600" fontFamily="serif">Operations</text>

                    <rect x="242" y="28" width="92" height="58" rx="8" fill="#143628" stroke="#B8893A" strokeWidth="1.2" />
                    <text x="288" y="51" textAnchor="middle" fill="#F4E9D2" fontSize="9" fontFamily="monospace" letterSpacing="1.2">03 · MARKET</text>
                    <text x="288" y="69" textAnchor="middle" fill="#FBF8F3" fontSize="11" fontWeight="600" fontFamily="serif">Growth</text>

                    {/* Connecting Architectural Lines */}
                    <path d="M 72 86 L 72 114 L 288 114 L 288 86" stroke="#B8893A" strokeWidth="1.2" />
                    <line x1="180" y1="86" x2="180" y2="128" stroke="#B8893A" strokeWidth="1.2" />

                    {/* Foundation Anchor Bar */}
                    <rect x="46" y="128" width="268" height="32" rx="8" fill="#B8893A" />
                    <text x="180" y="148" textAnchor="middle" fill="#143628" fontSize="10" fontWeight="700" fontFamily="monospace" letterSpacing="1.8">
                      MERFY GOVERNANCE CORE
                    </text>
                  </svg>
                </div>

                <div className="space-y-3">
                  <div className="font-serif text-2xl font-medium leading-snug text-atelier-cream">
                    &ldquo;Clarity precedes velocity. We build business systems that endure scrutiny.&rdquo;
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/15 text-xs text-atelier-cream/75 font-mono">
                    <span>BOARD ADVISORY</span>
                    <span className="text-atelier-gold">VERIFIED PRACTICE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PRINCIPLES BAND */}
      <section className="bg-atelier-parchment/70 border-b border-atelier-stone">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {pillars.map(p => (
              <div key={p.code} className="space-y-2.5 border-l-2 border-atelier-gold pl-5">
                <div className="font-mono text-xs tracking-[0.2em] text-atelier-gold font-semibold">
                  PRINCIPLE {p.code}
                </div>
                <h2 className="font-serif text-2xl font-semibold text-atelier-forest">{p.title}</h2>
                <p className="text-sm text-atelier-muted leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE PRACTICE AREAS / SERVICES */}
      <section id="capabilities" className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-atelier-stone pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
              Practice Areas
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-atelier-forest tracking-tight">
              Four Disciplines Under One Roof
            </h2>
          </div>
          <p className="text-sm text-atelier-muted max-w-md leading-relaxed">
            Our mandates unite strategic finance, physical supply-chain operations, and custom software engineering without handoff friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {practiceAreas.map(area => {
            const Icon = area.icon;
            return (
              <article
                key={area.numeral}
                className="bg-white border border-atelier-stone rounded-3xl p-7 sm:p-8 shadow-editorial hover:border-atelier-gold/70 transition-colors flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif italic text-2xl text-atelier-gold font-semibold">
                      {area.numeral}.
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-atelier-parchment border border-atelier-stone flex items-center justify-center text-atelier-forest">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-atelier-sage font-semibold">
                      {area.subtitle}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-atelier-forest mt-1">
                      {area.title}
                    </h3>
                  </div>

                  <p className="text-sm text-atelier-muted leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-atelier-stone/80 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                    Standard Deliverables
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {area.deliverables.map(item => (
                      <li key={item} className="flex items-center space-x-1.5 text-xs font-semibold text-atelier-forest">
                        <Check className="w-3.5 h-3.5 text-atelier-gold flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FEATURED CLIENT CASE DOSSIERS */}
      <section className="bg-atelier-parchment border-y border-atelier-stone py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
                Selected Engagements
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-atelier-forest tracking-tight">
                Featured Case Dossiers
              </h2>
            </div>

            <Link
              href="/scenarios"
              className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.16em] text-atelier-forest hover:text-atelier-gold transition-colors"
            >
              <span>View All {SCENARIO_CATALOG.length} Dossiers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredDossiers.map((dossier, idx) => (
              <Link
                key={dossier.id}
                href={`/scenarios/${dossier.id}`}
                className="group bg-white border border-atelier-stone rounded-2xl p-6 shadow-editorial hover:border-atelier-forest transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-atelier-muted">
                    <span>DOSSIER 0{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded-full bg-atelier-parchment text-atelier-forest font-semibold">
                      {dossier.domain}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-atelier-forest group-hover:text-atelier-gold transition-colors">
                    {dossier.name}
                  </h3>

                  <p className="text-xs text-atelier-muted leading-relaxed line-clamp-3">
                    {dossier.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-atelier-stone/70 flex items-center justify-between text-xs font-semibold text-atelier-forest">
                  <span className="font-mono text-[11px] text-atelier-sage truncate pr-2">{dossier.keyMetric}</span>
                  <ArrowUpRight className="w-4 h-4 text-atelier-gold flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL METHODOLOGY */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-24 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
            Engagement Cadence
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-atelier-forest">
            From Diagnostic to Compounding Margin
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: 'Phase I · Weeks 1–2',
              title: 'Baseline Audit & Modeling',
              desc: 'Map working capital velocity, machine bottlenecks, contract commitments, and unit economics into a verified baseline.',
            },
            {
              step: 'Phase II · Weeks 3–6',
              title: 'Architectural Blueprint',
              desc: 'Design target facility throughput, automated supply buffers, and software governance dashboards aligned with board targets.',
            },
            {
              step: 'Phase III · Ongoing',
              title: 'Stewardship & Review',
              desc: 'Quarterly executive scorecards, CapEx sensitivity checks, and continuous refinement as commercial scale expands.',
            },
          ].map(phase => (
            <div key={phase.step} className="bg-white border border-atelier-stone rounded-3xl p-7 space-y-3 shadow-editorial">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-atelier-gold font-semibold">
                {phase.step}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-atelier-forest">{phase.title}</h3>
              <p className="text-sm text-atelier-muted leading-relaxed">{phase.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRIVATE CONSULTATION / INQUIRIES BAND */}
      <section id="inquiries" className="max-w-7xl mx-auto w-full px-5 sm:px-8 pb-20">
        <div className="bg-atelier-forest text-atelier-cream rounded-3xl p-8 sm:p-14 border border-atelier-gold/40 shadow-editorial-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-atelier-gold font-semibold">
              Private Consultation
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
              Commission a Custom Dossier for Your Organization.
            </h2>
            <p className="text-sm sm:text-base text-atelier-cream/80 leading-relaxed max-w-xl">
              Speak directly with our managing partners regarding corporate transformation, industrial capacity planning, or bespoke enterprise software architecture.
            </p>
          </div>

          <div className="lg:col-span-5 bg-atelier-moss/70 border border-white/15 rounded-2xl p-6 space-y-4">
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-atelier-gold flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-gold">Partner Desk</div>
                <a href="mailto:concierge@merfy.co" className="text-base font-semibold text-white hover:text-atelier-gold transition-colors">
                  concierge@merfy.co
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-atelier-gold flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-atelier-gold">Atelier Offices</div>
                <div className="text-sm text-atelier-cream/85">
                  14 Savile Row, London · Raffles Place, Singapore · BKC, Mumbai
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/profile"
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl bg-atelier-gold hover:bg-atelier-gold/90 text-atelier-forest font-bold text-xs uppercase tracking-[0.16em] transition-colors"
              >
                <span>Meet Partner Leadership</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BrochureFooter />
    </div>
  );
}
