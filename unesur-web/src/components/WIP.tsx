type WIPProps = {
  title?: string;
  message?: string;
};

const WIP = ({
  title = 'En Desarrollo',
  message = 'Este contenido está siendo desarrollado por nuestro equipo. Pronto estará disponible.',
}: WIPProps) => (
  <div className="flex-1 flex flex-col items-center justify-center grid-pattern relative p-10">
    <div className="bg-white border border-slate-200 shadow-sm geometric-accent max-w-lg w-full p-12 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
        <span className="material-symbols-outlined text-primary text-5xl">construction</span>
      </div>
      <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-3">
        {title}
      </h2>
      <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
        {message}
      </p>
      <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
        Próximamente
      </span>
    </div>
  </div>
);

export default WIP;
