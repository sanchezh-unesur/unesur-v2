import { Link } from 'react-router';

interface Breadcrumb {
    label: string;
    url?: string;
}

interface Props {
    breadcrumbs?: Breadcrumb[];
    icon?: string;
    title: string;
    description: string;
};

export const Header: React.FC<Props> = ({ breadcrumbs, icon, title, description }) => {
    return (
        <div className="bg-primary border-b-2 border-secondary px-8 py-10">
            <div className="max-w-7xl mx-auto w-full">
                {
                    breadcrumbs && (
                        <nav className="flex items-center gap-2 text-[10px] font-black text-white/60 uppercase tracking-wider mb-4">
                            {breadcrumbs.map((breadcrumb, index) => (
                                <span key={index}>
                                    {breadcrumb.url ? (
                                        <Link to={breadcrumb.url} className="hover:text-white transition-colors text-white/40">{breadcrumb.label}</Link>
                                    ) : (
                                        <span className="text-white/40">{breadcrumb.label}</span>
                                    )}
                                    {index < breadcrumbs.length - 1 && <span className="text-white/40">/</span>}
                                </span>
                            ))}
                            {/* <span className="text-white/60">Academia</span>
                            <span className="text-white/40">/</span>
                            <Link to={"/postgrado"} className="hover:text-white transition-colors">Postgrado</Link>
                            <span className="text-white/40">/</span>
                            <span className="text-white">Oferta Académica</span> */}
                        </nav>
                    )
                }
                <div className="flex items-center gap-5">
                    <span className="material-symbols-outlined text-white text-5xl">{icon}</span>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                            {title}
                        </h1>
                        <p className="text-white/70 font-medium mt-1 max-w-2xl">
                            {description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};