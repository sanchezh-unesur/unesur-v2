export type LoadState = 'loading' | 'error' | 'ready';

type StateCardTone = 'loading' | 'error' | 'empty';

interface StateCardProps {
  tone: StateCardTone;
  icon: string;
  title: string;
  description: string;
  badge: string;
  onRetry?: () => void;
}

const StateCard = ({ tone, icon, title, description, badge, onRetry }: StateCardProps) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
    <div
      className={`inline-flex items-center justify-center w-20 h-20 mb-8 ${
        tone === 'error' ? 'bg-red-50 dark:bg-red-950' : 'bg-primary/10'
      }`}
    >
      <span
        className={`material-symbols-outlined text-5xl ${
          tone === 'error' ? 'text-red-600' : 'text-primary'
        } ${tone === 'loading' ? 'animate-spin' : ''}`}
        aria-hidden="true"
      >
        {icon}
      </span>
    </div>
    <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
      {title}
    </h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-8">
      {description}
    </p>
    {tone === 'error' && onRetry ? (
      <button
        type="button"
        onClick={onRetry}
        className="px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
      >
        Reintentar
      </button>
    ) : (
      <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
        {badge}
      </span>
    )}
  </div>
);

export default StateCard;
