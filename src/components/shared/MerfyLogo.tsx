import React from 'react';

interface MerfyLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const MerfyLogo: React.FC<MerfyLogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClass = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-5xl',
    xl: 'text-6xl',
  }[size];

  return (
    <span
      className={`font-script inline-block leading-none tracking-tight bg-gradient-to-r from-[#FF5E1A] via-[#FF7B39] to-[#F47264] bg-clip-text text-transparent select-none ${sizeClass} ${className}`}
    >
      merfy
    </span>
  );
};
