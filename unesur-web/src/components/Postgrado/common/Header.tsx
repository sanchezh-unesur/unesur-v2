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
    /**
     * Fondo fotográfico opcional del header. Si no se pasa, queda el `bg-primary` sólido actual.
     *
     * Medidas recomendadas (misma foto, 3 recortes, punto de interés al centro):
     * - Mobile (<640px): 768 x 600px WebP (<150KB) — cubre 390px @2x.
     * - Desktop (768-1536px): 1920 x 640px WebP (<250KB) — el más usado.
     * - Wide opcional (>1536px): 2560 x 800px WebP — solo si hay tráfico 2K.
     * Usar junto a `imageSrcSet` + `object-cover` para que siempre llene sin deformar.
     */
    image?: string;
    /** Ej: "/images/postgrado/header-768.webp 768w, /images/postgrado/header-1920.webp 1920w, /images/postgrado/header-2560.webp 2560w" */
    imageSrcSet?: string;
    /** Por defecto "100vw" porque el header es full-bleed. */
    imageSizes?: string;
};

export const Header: React.FC<Props> = ({ breadcrumbs, icon, title, description, image, imageSrcSet, imageSizes = "100vw" }) => {
    return (
        <div className="relative overflow-hidden bg-primary border-b-2 border-secondary px-8 py-10">
            {image && (
                <>
                    <img
                        src={image}
                        srcSet={imageSrcSet}
                        sizes={imageSizes}
                        alt=""
                        aria-hidden="true"
                        fetchPriority="high"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-primary/85 bg-gradient-to-r from-primary via-primary/70 to-primary/30"
                    />
                </>
            )}
            <div className="relative max-w-7xl mx-auto w-full">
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