import React from 'react';
import Link from 'next/link';

export const BrochureFooter: React.FC = () => {
  return (
    <footer className="bg-atelier-forest text-atelier-cream border-t border-atelier-gold/30 mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Firm Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg border border-atelier-gold/60 flex items-center justify-center bg-atelier-moss">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="#B8893A" strokeWidth="1.2" />
                  <path d="M6.5 17V7L12 13L17.5 7V17" stroke="#FBF8F3" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold tracking-tight text-atelier-cream">Merfy</span>
                <span className="ml-2 font-mono text-[10px] tracking-[0.2em] uppercase text-atelier-gold">Simulation Platform</span>
              </div>
            </div>

            <p className="text-sm text-atelier-cream/75 leading-relaxed max-w-md">
              Interactive living business worlds for universities, management cohorts, and enterprise leaders—testing real-time operations, working capital, and P&amp;L discipline.
            </p>

            <div className="font-mono text-xs text-atelier-gold/90 tracking-wider uppercase">
              London · Singapore · Mumbai
            </div>
          </div>

          {/* Brochure Directory */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-atelier-gold">
              Brochure Index
            </div>
            <ul className="space-y-2 text-sm text-atelier-cream/80">
              <li><Link href="/" className="hover:text-atelier-gold transition-colors">Executive Overview</Link></li>
              <li><Link href="/dashboard" className="hover:text-atelier-gold transition-colors">Core Capabilities</Link></li>
              <li><Link href="/scenarios" className="hover:text-atelier-gold transition-colors">Client Case Dossiers</Link></li>
              <li><Link href="/leaderboard" className="hover:text-atelier-gold transition-colors">Industry Benchmarks</Link></li>
              <li><Link href="/history" className="hover:text-atelier-gold transition-colors">Firm Heritage</Link></li>
              <li><Link href="/profile" className="hover:text-atelier-gold transition-colors">Partners & Leadership</Link></li>
            </ul>
          </div>

          {/* Private Inquiries */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-atelier-gold">
              Private Inquiries
            </div>
            <p className="text-sm text-atelier-cream/75 leading-relaxed">
              For board mandates, enterprise platform architecture, or operational diagnostics:
            </p>
            <div className="space-y-1 text-sm font-mono">
              <div className="text-atelier-cream">concierge@merfy.co</div>
              <div className="text-atelier-cream/70">+44 20 7946 0820</div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-atelier-cream/60">
          <span className="font-mono tracking-wider uppercase">Edition MMXXVI · Corporate Portfolio</span>
          <span>© 2026 Merfy Advisory & Systems Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
