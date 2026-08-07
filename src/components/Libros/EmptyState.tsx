import { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const EmptyState = ({ icon = 'search_off', title, description, action, className = '' }: EmptyStateProps) => {
  return (
    <div className={`text-center py-16 bg-white border border-slate-200 px-6 ${className}`}>
      <span className="material-symbols-outlined text-5xl text-slate-300 mb-4 block" aria-hidden="true">
        {icon}
      </span>
      <p className="text-slate-500 font-bold uppercase tracking-wider">{title}</p>
      {description && <p className="text-slate-400 text-sm mt-2">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
};

export default EmptyState;
