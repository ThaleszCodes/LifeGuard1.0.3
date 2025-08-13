
import React from 'react';

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  size?: 'sm' | 'lg';
  className?: string;
}

export const CTAButton: React.FC<CTAButtonProps> = ({ href, children, size = 'lg', className = '' }) => {
  const sizeClasses = size === 'lg' ? 'px-12 py-5 text-2xl' : 'px-6 py-2 text-md';
  
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        ${sizeClasses}
        ${className}
        inline-block bg-brand-red text-white font-bold uppercase tracking-wider
        rounded-md shadow-lg transform transition-transform duration-300
        hover:bg-brand-red-dark hover:scale-105 hover:shadow-2xl 
        focus:outline-none focus:ring-4 focus:ring-red-300
        animate-pulse-fast
      `}
    >
      {children}
    </a>
  );
};
