'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const AppNavbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Overview' },
    { href: '/dashboard', label: 'Capabilities' },
    { href: '/scenarios', label: 'Case Dossiers' },
    { href: '/leaderboard', label: 'Benchmarks' },
    { href: '/history', label: 'Heritage' },
    { href: '/profile', label: 'Leadership' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-atelier-cream/95 backdrop-blur-md border-b border-atelier-stone">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Monogram Crest & Editorial Wordmark */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-atelier-forest border border-atelier-gold/50 flex items-center justify-center shadow-sm">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="#B8893A" strokeWidth="1.2" />
              <path d="M6.5 17V7L12 13L17.5 7V17" stroke="#FBF8F3" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline space-x-2">
              <span className="font-serif text-2xl font-semibold tracking-tight text-atelier-forest leading-none">
                Merfy
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-atelier-gold font-medium">
                Simulations
              </span>
            </div>
            <span className="text-[10px] tracking-[0.18em] uppercase text-atelier-muted hidden sm:block mt-0.5">
              Operations &amp; Executive Judgment
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary brochure navigation" className="hidden lg:flex items-center space-x-1">
          {navLinks.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={`px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors border-b-2 ${
                  active
                    ? 'border-atelier-gold text-atelier-forest'
                    : 'border-transparent text-atelier-muted hover:text-atelier-forest'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          <Link
            href="/#inquiries"
            className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-atelier-forest hover:bg-atelier-moss text-atelier-cream text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
          >
            <span>Request Dossier</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-atelier-gold" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-10 h-10 rounded-xl border border-atelier-stone bg-white flex items-center justify-center text-atelier-forest"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-atelier-stone bg-atelier-cream px-5 py-4 space-y-1">
          {navLinks.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-atelier-forest text-atelier-cream'
                    : 'text-atelier-ink hover:bg-atelier-parchment'
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/#inquiries"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center space-x-1.5 w-full px-4 py-3 rounded-xl bg-atelier-gold text-white text-xs font-bold uppercase tracking-wider"
          >
            <span>Request Corporate Dossier</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
};
