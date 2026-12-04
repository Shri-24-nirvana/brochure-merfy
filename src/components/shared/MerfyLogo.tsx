import React from 'react';

interface MerfyLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

export const MerfyLogo: React.FC<MerfyLogoProps> = ({
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const sizes = {
    sm: { box: 'w-7 h-7', letter: 'text-sm', title: 'text-xl', sub: 'text-[9px]' },
    md: { box: 'w-8 h-8', letter: 'text-base', title: 'text-2xl', sub: 'text-[9.5px]' },
    lg: { box: 'w-10 h-10', letter: 'text-xl', title: 'text-4xl', sub: 'text-[10px]' },
    xl: { box: 'w-12 h-12', letter: 'text-2xl', title: 'text-5xl', sub: 'text-xs' },
  };

  const s = sizes[size];

  return (
    <span className={`inline-flex items-center space-x-2.5 select-none ${className}`}>
      <span
        className={`${s.box} rounded-xl bg-atelier-forest border border-atelier-gold/70 flex items-center justify-center shadow-sm flex-shrink-0`}
      >
        <span className={`font-serif font-bold italic text-atelier-gold leading-none ${s.letter}`}>
          M
        </span>
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className={`font-serif font-bold tracking-tight text-atelier-forest ${s.title}`}>
          Merfy<span className="text-atelier-gold">.</span>
        </span>
        {showTagline && (
          <span className={`font-mono uppercase tracking-[0.18em] text-atelier-sage font-semibold mt-0.5 ${s.sub}`}>
            Operations Simulation
          </span>
        )}
      </span>
    </span>
  );
};
