import type { ReactNode } from 'react';

interface SectionHeadingProps {
  icon: string;
  children: ReactNode;
}

const SectionHeading = ({ icon, children }: SectionHeadingProps) => (
  <h2 className="text-lg md:text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white flex items-center gap-3 mb-6">
    <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">
      {icon}
    </span>
    {children}
    <span className="flex-1 h-0.5 bg-secondary" aria-hidden="true" />
  </h2>
);

export default SectionHeading;
