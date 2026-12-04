'use client';

import React from 'react';
import Link from 'next/link';
import { MerfyLogo } from '@/components/shared/MerfyLogo';
import {
  BrochurePage01,
  BrochurePage02,
  BrochurePage03,
  BrochurePage04,
  BrochurePage05,
  BrochurePage06,
  BrochurePage07,
  BrochurePage08,
} from '@/components/brochure/MerfyBrochureSheets';
import { Printer, ArrowUpRight } from 'lucide-react';

export default function MerfyBrochureHomePage() {
  const pageLinks = [
    { id: '#page-1', label: '01 Cover & Problem' },
    { id: '#page-2', label: '02 Dossier' },
    { id: '#page-3', label: '03 Cadence' },
    { id: '#page-4', label: '04 Worlds' },
    { id: '#page-5', label: '05 Contracts' },
    { id: '#page-6', label: '06 Score' },
    { id: '#page-7', label: '07 Why Merfy' },
    { id: '#page-8', label: '08 Live Demo' },
  ];

  return (
    <div className="min-h-screen bg-[#ECEBF2]">
      {/* Sticky Brochure Toolbar (Hidden when printing/saving to PDF) */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-2.5 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center">
              <MerfyLogo size="sm" />
            </Link>
            <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200">
              8-Page Brochure
            </span>
          </div>

          <nav aria-label="Brochure pages" className="hidden lg:flex items-center space-x-1 overflow-x-auto">
            {pageLinks.map(p => (
              <a
                key={p.id}
                href={p.id}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-orange-600 hover:bg-orange-50 transition-colors"
              >
                {p.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <Link
              href="/scenarios"
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-merfy-navy flex items-center space-x-1"
            >
              <span>Case Dossiers</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-white text-xs font-extrabold flex items-center space-x-1.5 shadow-sm hover:opacity-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full 8-Page Brochure Stack */}
      <main className="py-6 sm:py-10 px-3 sm:px-6 space-y-8 sm:space-y-10 print:p-0 print:space-y-0">
        <BrochurePage01 />
        <BrochurePage02 />
        <BrochurePage03 />
        <BrochurePage04 />
        <BrochurePage05 />
        <BrochurePage06 />
        <BrochurePage07 />
        <BrochurePage08 />
      </main>
    </div>
  );
}
