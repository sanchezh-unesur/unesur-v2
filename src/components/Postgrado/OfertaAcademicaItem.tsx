import { useState } from 'react';
import { Link } from 'react-router';

interface OfertaAcademicaItemProps {
    id: string;
    image: string;
    title: string;
    icon: string;
    description: string;
    items: { label: string; id: string; }[];
}

export const OfertaAcademicaItem = ({ id, image, title, icon, description, items }: OfertaAcademicaItemProps) => {
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggle = (id: string) => {
        setExpanded((prev) => (prev === id ? null : id));
    };
    return (
        <div
            key={id}
            className="bg-white border border-slate-200 geometric-accent overflow-hidden"
        >
            <div className="">
                <div className="w-full shrink-0">
                    <img
                        src={image}
                        alt={title}
                        className="w-full object-cover md:h-60 "
                    />
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="material-symbols-outlined text-primary text-2xl">
                            {icon}
                        </span>
                        <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
                            {title}
                        </h2>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {description}
                    </p>

                    {items.length > 0 && (
                        <div className="mt-auto">
                            <button
                                onClick={() => toggle(id)}
                                className="inline-flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-5 py-3 hover:bg-primary/90 active:translate-y-0.5 transition-all shadow-lg"
                            >
                                <span className="material-symbols-outlined text-base">
                                    {expanded === id ? 'expand_less' : 'expand_more'}
                                </span>
                                {expanded === id ? 'Ocultar programas' : 'Ver programas'}
                            </button>

                            {expanded === id && (
                                <div className="mt-4 border-t border-slate-100 pt-4 space-y-2">
                                    {items.map((item, i) => (
                                        <Link
                                            key={i}
                                            to={`/postgrado/programa/${item.id}`}
                                            className="flex items-center gap-3 p-3 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group"
                                        >
                                            <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[1.5rem]">
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className="text-sm text-slate-700 group-hover:text-primary transition-colors">
                                                {item.label}
                                            </span>
                                            <span className="material-symbols-outlined text-primary text-base ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                                arrow_forward
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}