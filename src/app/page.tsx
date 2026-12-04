'use client';

import React from 'react';
import Link from 'next/link';
import { MerfyLogo } from '@/components/shared/MerfyLogo';
import {
  Folio01CoverAndThesis,
  Folio02OperatingDossier,
  Folio03CadenceAndJourney,
  Folio04WorldsAndScenarios,
  Folio05ContractsAndAudience,
  Folio06ScoreAndAnalytics,
  Folio07ComparisonAndRoadmap,
  Folio08LiveDemoAndContact,
} from '@/components/brochure/MerfyBrochureSheets';
import { Printer, ArrowUpRight } from 'lucide-react';

export default function MerfyBrochureHomePage() {
  const folios = [
    { id: '#page-1', label: '01 Thesis' },
    { id: '#page-2', label: '02 Dossier' },
    { id: '#page-3', label: '03 Cadence' },
    { id: '#page-4', label: '04 Worlds' },
    { id: '#page-5', label: '05 Contracts' },
    { id: '#page-6', label: '06 Score' },
    { id: '#page-7', label: '07 Why Merfy' },
    { id: '#page-8', label: '08 Live Demo' },
  ];

  return (
    <div className="min-h-screen bg-[#E9E2D4]">
      {/* Sticky Minimal A4 Folio Navigator & Print Bar (Hidden in PDF Print) */}
      <header className="sticky top-0 z-50 w-full bg-atelier-cream/95 backdrop-blur-md border-b border-atelier-stone px-4 sm:px-6 py-2.5 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center">
              <MerfyLogo size="sm" />
            </Link>
            <span className="hidden sm:inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-atelier-parchment text-atelier-forest border border-atelier-stone">
              A4 Format · 210 × 297 mm
            </span>
          </div>

          <nav aria-label="A4 brochure folios" className="hidden lg:flex items-center space-x-1 overflow-x-auto">
            {folios.map(f => (
              <a
                key={f.id}
                href={f.id}
                className="px-2.5 py-1.5 text-xs font-semibold text-atelier-muted hover:text-atelier-forest transition-colors"
              >
                {f.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <Link
              href="/scenarios"
              className="px-3.5 py-2 border border-atelier-stone bg-white hover:bg-atelier-parchment text-xs font-bold text-atelier-forest flex items-center space-x-1 transition-colors"
            >
              <span>Case Dossiers</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-atelier-gold" />
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 bg-atelier-forest hover:bg-atelier-moss text-atelier-gold text-xs font-extrabold flex items-center space-x-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save A4 PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* 8 Exact A4 (210mm x 297mm) Folios */}
      <main className="py-6 sm:py-10 px-2 sm:px-4 space-y-6 print:p-0 print:space-y-0">
        <Folio01CoverAndThesis />
        <Folio02OperatingDossier />
        <Folio03CadenceAndJourney />
        <Folio04WorldsAndScenarios />
        <Folio05ContractsAndAudience />
        <Folio06ScoreAndAnalytics />
        <Folio07ComparisonAndRoadmap />
        <Folio08LiveDemoAndContact />
      </main>
    </div>
  );
}
