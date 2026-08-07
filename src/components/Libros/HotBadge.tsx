interface HotBadgeProps {
  label?: string;
  className?: string;
}

const HotBadge = ({ label = 'HOT', className = '' }: HotBadgeProps) => {
  return (
    <span
      className={`inline-block bg-secondary text-white text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 ${className}`}
      aria-label="Contenido destacado"
    >
      {label}
    </span>
  );
};

export default HotBadge;
