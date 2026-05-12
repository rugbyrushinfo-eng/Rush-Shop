import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    href: string;
  };
}

export default function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div className="max-w-2xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-0.5 w-12 bg-rugby-red" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-rugby-red">
            Rugby Rush Channel
          </span>
        </div>
        <h2 className="text-5xl sm:text-7xl text-white leading-none italic uppercase">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-white/50 text-lg font-medium">
            {subtitle}
          </p>
        )}
      </div>
      
      {action && (
        <a 
          href={action.href}
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-rugby-gold transition-colors pb-1 border-b-2 border-white/10 hover:border-rugby-gold"
        >
          {action.label}
        </a>
      )}
    </div>
  );
}
