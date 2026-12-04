import React from 'react';
import Link from 'next/link';
import { MerfyLogo } from '@/components/shared/MerfyLogo';

export const BrochureFooter: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto print:hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-100">
          <div className="md:col-span-5 space-y-3">
            <MerfyLogo size="md" />
            <p className="text-xs sm:text-sm text-merfy-slate leading-relaxed max-w-md">
              Interactive Business Simulation &amp; Operations Judgment Platform for colleges, management cohorts, and enterprise leaders.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-orange-500">Brochure</div>
            <ul className="space-y-1.5 text-xs font-semibold text-merfy-slate">
              <li><Link href="/" className="hover:text-orange-600">8-Page Brochure</Link></li>
              <li><Link href="/dashboard" className="hover:text-orange-600">Capabilities</Link></li>
              <li><Link href="/scenarios" className="hover:text-orange-600">Case Dossiers</Link></li>
              <li><Link href="/leaderboard" className="hover:text-orange-600">Benchmarks</Link></li>
              <li><Link href="/profile" className="hover:text-orange-600">Leadership</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-orange-500">Contact</div>
            <div className="text-xs font-bold text-merfy-navy">concierge@merfy.co</div>
            <div className="text-xs text-merfy-slate">merfy-demo-web.onrender.com</div>
            <div className="text-xs text-merfy-slate">London · Singapore · Mumbai</div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <span>Merfy | Business Operations Simulation Platform</span>
          <span>© 2026 Merfy. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
