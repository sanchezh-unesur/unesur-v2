import { useMemo, useState } from 'react';
import BookCard from './BookCard';
import BookDetailModal from './BookDetailModal';
import EmptyState from './EmptyState';
import LibrosCategoryNav from './LibrosCategoryNav';
import LibrosHeader from './LibrosHeader';
import LibrosSortBar from './LibrosSortBar';
import LibrosToolbar from './LibrosToolbar';
import PaginationControls from './PaginationControls';
import { Book, BookCategory, SortKey } from './types';

const KB = 1024;
const MB = 1024 * 1024;

export const SAMPLE_CATEGORIES: BookCategory[] = [
  { id: 'all', name: 'Visión General' },
  {
    id: 'descargas',
    name: 'Todas las Descargas',
    children: [
      { id: 'nuevo-ingreso', name: 'Nuevo Ingreso' },
      { id: 'graduandos', name: 'Asuntos para Graduandos y Egresados' },
      { id: 'pasantia', name: 'Pasantía' },
      { id: 'equivalencias', name: 'Equivalencias-Convalidaciones' },
      { id: 'trabajo-grado', name: 'Trabajo de Grado' },
    ],
  },
  {
    id: 'direccion-academica',
    name: 'Dirección Académica',
    children: [
      { id: 'libros', name: 'Libros' },
      { id: 'talento-humano', name: 'Talento Humano' },
    ],
  },
  {
    id: 'postgrado',
    name: 'Postgrado',
    children: [
      { id: 'tesis', name: 'Tesis' },
    ],
  },
];

export const SAMPLE_BOOKS: Book[] = [
  {
    id: 1,
    title: 'PRIMER LIBRO DE GESTIÓN DEL CONOCIMIENTO',
    slug: 'primer-libro-de-gestion-del-conocimiento',
    categoryId: 'libros',
    description: 'Compilación de los trabajos de investigación inaugurales de la línea editorial UNESUR sobre gestión del conocimiento, abordando perspectivas multidisciplinarias en ciencia, tecnología e innovación.',
    hot: true,
    createdAt: '2021-03-09',
    fileSizeBytes: 2.33 * MB,
    fileType: 'pdf',
    downloads: 1765,
    rating: 5,
    votes: 10,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 2,
    title: 'LIBRO GESTIÓN DEL CONOCIMIENTO VOL 25',
    slug: 'libro-gestion-del-conocimiento-vol-25',
    categoryId: 'libros',
    description: 'Volumen 25 de la colección editorial dedicada a la gestión del conocimiento, con énfasis en innovación educativa y transferencia tecnológica.',
    hot: true,
    createdAt: '2021-05-17',
    updatedAt: '2021-05-17',
    fileSizeBytes: 7.55 * MB,
    fileType: 'pdf',
    downloads: 7857,
    rating: 4,
    votes: 8,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 3,
    title: 'LIBRO GESTIÓN DEL CONOCIMIENTO VOL 20',
    slug: 'libro-gestion-del-conocimiento-vol-20',
    categoryId: 'libros',
    description: 'Edición número 20 de la serie Gestión del Conocimiento, centrada en estudios de caso aplicados al Sur del Lago de Maracaibo.',
    hot: true,
    createdAt: '2021-05-17',
    updatedAt: '2021-05-17',
    fileSizeBytes: 7.95 * MB,
    fileType: 'pdf',
    downloads: 3615,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 4,
    title: 'SEGUNDO LIBRO GESTIÓN DEL CONOCIMIENTO VOL 2',
    slug: 'segundo-libro-gestion-del-conocimiento-vol2',
    categoryId: 'libros',
    description: 'Segunda entrega de la colección que reúne contribuciones académicas de distintas unidades curriculares de la universidad.',
    hot: true,
    createdAt: '2021-03-09',
    fileSizeBytes: 2.78 * MB,
    fileType: 'pdf',
    downloads: 1067,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 5,
    title: 'LIBRO GESTION DEL CONOCIMIENTO VOL 21',
    slug: 'libro-gestion-del-conocimiento-vol-21',
    categoryId: 'libros',
    description: 'Volumen 21 dedicado al análisis prospectivo de la gestión del conocimiento en el contexto regional.',
    hot: true,
    createdAt: '2021-05-17',
    updatedAt: '2021-05-17',
    fileSizeBytes: 5.61 * MB,
    fileType: 'pdf',
    downloads: 3566,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 6,
    title: 'TERCER LIBRO DE GESTIÓN DEL CONOCIMIENTO VOL 3',
    slug: 'tercer-libro-de-gestion-del-conocimiento-vol3',
    categoryId: 'libros',
    description: 'Tercera entrega de la serie con trabajos centrados en ingeniería, salud y desarrollo comunitario.',
    hot: true,
    createdAt: '2021-03-09',
    fileSizeBytes: 2.61 * MB,
    fileType: 'pdf',
    downloads: 992,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 7,
    title: 'LIBRO GESTION OPERATIVA FINANCIERA Y DE INFORMACION',
    slug: 'libro-gestion-operativa-financiera-y-de-informacion',
    categoryId: 'libros',
    description: 'Texto de referencia en gestión operativa aplicado a las áreas financiera y de información de organizaciones públicas y privadas.',
    hot: true,
    createdAt: '2021-05-17',
    updatedAt: '2021-05-17',
    fileSizeBytes: 4.44 * MB,
    fileType: 'pdf',
    downloads: 857,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 8,
    title: 'PRIMER LIBRO DE TENDENCIAS EN INVESTIGACION VOL 1',
    slug: 'primer-libro-de-tendencias-en-investigacion-vol1',
    categoryId: 'libros',
    description: 'Apertura de la línea editorial sobre tendencias de investigación, con capítulos de autores de diversas facultades.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 1.72 * MB,
    fileType: 'pdf',
    downloads: 4904,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 9,
    title: 'GESTIÓN DEL CONOCIMIENTO VOL 4',
    slug: 'gestion-del-conocimiento-vol-4',
    categoryId: 'libros',
    description: 'Cuarta entrega de la colección. Compila artículos arbitrados sobre producción científica institucional.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 2.47 * MB,
    fileType: 'pdf',
    downloads: 890,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 10,
    title: 'LIBRO GESTIÓN EL CONOCIMIENTO. PERSPECTIVA MULTIDISCIPLINARIA, VOLUMEN V',
    slug: 'libro-gestion-el-conocimiento-perspectiva-multidisciplinaria-volumen-v',
    categoryId: 'libros',
    description: 'Volumen V de la serie Perspectiva Multidisciplinaria, integrando enfoques de ingeniería, salud y educación.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 3.44 * MB,
    fileType: 'pdf',
    downloads: 1701,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 11,
    title: 'LIBRO GESTIÓN EL CONOCIMIENTO PERSPECTIVA MULTIDISCIPLINARIA VOLUMEN 6',
    slug: 'libro-gestion-el-conocimiento-perspectiva-multidisciplinaria-volumen-6',
    categoryId: 'libros',
    description: 'Volumen 6 con énfasis en casos de estudio del Sur del Lago y aportes de investigadores invitados.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 5.99 * MB,
    fileType: 'pdf',
    downloads: 825,
    rating: 3,
    votes: 3,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 12,
    title: 'III CONFERENCIA REGIONAL DE EDUCACION SUPERIOR CÓRDOBA 2018',
    slug: 'iii-conferencia-regional-de-educacion-superior-cordoba-2018',
    categoryId: 'libros',
    description: 'Memorias de la III Conferencia Regional de Educación Superior realizada en Córdoba.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 729.01 * KB,
    fileType: 'pdf',
    downloads: 1538,
    rating: 4,
    votes: 4,
    downloadUrl: '#',
    authors: ['Comité Organizador CRES'],
  },
  {
    id: 13,
    title: 'LIBRO GTIÓN DEL CONOCIMIENTO VOL 7',
    slug: 'libro-gtion-del-conocimiento-vol-7',
    categoryId: 'libros',
    description: 'Volumen 7 de la colección con contribuciones de las áreas de ciencia y tecnología.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 6.82 * MB,
    fileType: 'pdf',
    downloads: 1124,
    rating: 4,
    votes: 4,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 14,
    title: 'LIBRO GESTIÓN DEL CONOCIMIENTO VOL 8',
    slug: 'libro-gestion-del-conocimiento-vol-8',
    categoryId: 'libros',
    description: 'Octava entrega de la serie con capítulos de investigación aplicada y desarrollo experimental.',
    hot: true,
    createdAt: '2021-03-19',
    fileSizeBytes: 2.61 * MB,
    fileType: 'pdf',
    downloads: 1475,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 15,
    title: 'LIBRO GESTIÓN DEL CONOCIMIENTO VOL 9',
    slug: 'libro-gestion-del-conocimiento-vol-9',
    categoryId: 'libros',
    description: 'Volumen 9 con estudios sobre innovación social, economía regional y gestión pública.',
    hot: true,
    createdAt: '2021-04-15',
    fileSizeBytes: 4.29 * MB,
    fileType: 'pdf',
    downloads: 1379,
    rating: 4,
    votes: 3,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 16,
    title: 'LIBRO DE GESTIÓN DEL CONOCIMIENTO VOL 10',
    slug: 'libro-de-gestion-del-conocimiento-vol-10',
    categoryId: 'libros',
    description: 'Décima edición de la colección con artículos sobre biotecnología, ambiente y salud pública.',
    hot: true,
    createdAt: '2021-04-15',
    fileSizeBytes: 2.79 * MB,
    fileType: 'pdf',
    downloads: 1433,
    rating: 4,
    votes: 4,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 17,
    title: 'LIBRO GESTIÓN EL CONOCIMIENTO PERSPECTIVA MULTIDISCIPLINARIA VOLUMEN 11',
    slug: 'libro-gestion-el-conocimiento-perspectiva-multidisciplinaria-volumen-11',
    categoryId: 'libros',
    description: 'Volumen 11 de la serie Perspectiva Multidisciplinaria, con capítulos sobre educación y desarrollo humano.',
    hot: true,
    createdAt: '2021-04-15',
    updatedAt: '2021-04-15',
    fileSizeBytes: 2.76 * MB,
    fileType: 'pdf',
    downloads: 1168,
    rating: 4,
    votes: 4,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 18,
    title: 'LIBRO GESTIÓN EL CONOCIMIENTO PERSPECTIVA MULTIDISCIPLINARIA VOLUMEN 12',
    slug: 'libro-gestion-el-conocimiento-perspectiva-multidisciplinaria-volumen-12',
    categoryId: 'libros',
    description: 'Volumen 12 de la serie con trabajos sobre transformación digital y modelos pedagógicos.',
    hot: true,
    createdAt: '2021-04-15',
    fileSizeBytes: 2.62 * MB,
    fileType: 'pdf',
    downloads: 1358,
    rating: 4,
    votes: 6,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 19,
    title: 'LIBRO GESTIÓN EL CONOCIMIENTO PERSPECTIVA MULTIDISCIPLINARIA VOLUMEN 13',
    slug: 'libro-gestion-el-conocimiento-perspectiva-multidisciplinaria-volumen-13',
    categoryId: 'libros',
    description: 'Volumen 13 de la colección. Compila estudios de la facultad de ingeniería y ciencias aplicadas.',
    hot: true,
    createdAt: '2021-04-15',
    fileSizeBytes: 2.87 * MB,
    fileType: 'pdf',
    downloads: 2732,
    rating: 4,
    votes: 4,
    downloadUrl: '#',
    authors: ['Comité Editorial UNESUR'],
  },
  {
    id: 20,
    title: 'LIBRO GESTION DEL CONOCIMIENTO VOLUMEN 14',
    slug: 'libro-gestion-del-conocimiento-volumen-14',
    categoryId: 'libros',
    description: 'Volumen 14 con enfoques cuantitativos y cualitativos de la investigación educativa.',
    hot: true,
    createdAt: '2021-04-15',
    fileSizeBytes: 3.05 * MB,
    fileType: 'pdf',
    downloads: 1137,
    rating: 4,
    votes: 5,
    downloadUrl: '#',
    authors: ['Varios autores UNESUR'],
  },
  {
    id: 21,
    title: 'REFLEXIONES POSTDOCTORALES',
    slug: 'reflexiones-postdoctorales',
    categoryId: 'libros',
    description: 'Recopilación de reflexiones postdoctorales de investigadores vinculados a la universidad.',
    createdAt: '2022-08-10',
    fileSizeBytes: 2.10 * MB,
    fileType: 'pdf',
    downloads: 412,
    rating: 4,
    votes: 2,
    downloadUrl: '#',
    authors: ['Investigadores UNESUR', 'CEDINTER'],
  },
  {
    id: 22,
    title: 'TESIS DOCTORAL EN INGENIERÍA DE ALIMENTOS',
    slug: 'tesis-doctoral-ingenieria-alimentos',
    categoryId: 'tesis',
    description: 'Tesis doctoral sobre procesos agroindustriales aplicada a la cadena de valor regional.',
    createdAt: '2023-02-15',
    fileSizeBytes: 5.20 * MB,
    fileType: 'pdf',
    downloads: 287,
    rating: 5,
    votes: 3,
    downloadUrl: '#',
    authors: ['Egresado del Doctorado en Ingeniería UNESUR'],
  },
];

const ITEMS_PER_PAGE = 20;

interface LibrosPageProps {
  books?: Book[];
  categories?: BookCategory[];
  itemsPerPage?: number;
}

const findCategoryName = (categories: BookCategory[], id: string): string | undefined => {
  for (const c of categories) {
    if (c.id === id) return c.name;
    if (c.children) {
      const found = findCategoryName(c.children, id);
      if (found) return found;
    }
  }
  return undefined;
};

const isCategoryMatch = (bookCategoryId: string, selectedId: string): boolean => {
  if (selectedId === 'all') return true;
  if (selectedId === 'libros') return bookCategoryId === 'libros';
  if (selectedId === 'descargas') {
    return ['nuevo-ingreso', 'graduandos', 'pasantia', 'equivalencias', 'trabajo-grado'].includes(bookCategoryId);
  }
  if (selectedId === 'direccion-academica') {
    return ['libros', 'talento-humano'].includes(bookCategoryId);
  }
  if (selectedId === 'postgrado') {
    return ['tesis'].includes(bookCategoryId);
  }
  return bookCategoryId === selectedId;
};

const LibrosPage = ({
  books: externalBooks,
  categories: externalCategories,
  itemsPerPage = ITEMS_PER_PAGE,
}: LibrosPageProps) => {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('libros');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const books = externalBooks ?? SAMPLE_BOOKS;
  const categories = externalCategories ?? SAMPLE_CATEGORIES;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return books.filter((b) => {
      const matchesCategory = isCategoryMatch(b.categoryId, selectedCategoryId);
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        b.title,
        b.description ?? '',
        b.authors?.join(' ') ?? '',
        b.isbn ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [books, search, selectedCategoryId]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortKey) {
      case 'name':
        return arr.sort((a, b) => a.title.localeCompare(b.title, 'es'));
      case 'date':
        return arr.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      case 'hits':
        return arr.sort((a, b) => b.downloads - a.downloads);
      default:
        return arr;
    }
  }, [filtered, sortKey]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return sorted.slice(start, start + itemsPerPage);
  }, [sorted, safePage, itemsPerPage]);

  const totalDownloads = useMemo(
    () => books.reduce((acc, b) => acc + b.downloads, 0),
    [books]
  );

  const handleSelectCategory = (id: string) => {
    setSelectedCategoryId(id);
    setCurrentPage(1);
    setSearch('');
  };

  const handleNavigateUp = () => {
    setSelectedCategoryId('all');
    setCurrentPage(1);
  };

  const selectedCategoryName = findCategoryName(categories, selectedCategoryId);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <LibrosHeader
        title="Biblioteca Digital"
        subtitle="Repositorio de libros, publicaciones académicas y material editorial del Fondo Editorial UNESUR."
        breadcrumbs={[
          { label: 'Universidad', href: '#' },
          { label: 'Fondo Editorial', href: '#' },
          { label: 'Libros' },
        ]}
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[288px_1fr] gap-6 lg:gap-8">
          <LibrosCategoryNav
            categories={categories}
            selectedId={selectedCategoryId}
            onSelect={handleSelectCategory}
            className="self-start lg:sticky lg:top-4"
          />

          <div className="min-w-0 space-y-6">
            <LibrosToolbar
              search={search}
              onSearchChange={(v) => {
                setSearch(v);
                setCurrentPage(1);
              }}
              onClearSearch={() => {
                setSearch('');
                setCurrentPage(1);
              }}
              totalResults={sorted.length}
              onNavigateUp={selectedCategoryId === 'all' ? undefined : handleNavigateUp}
            />

            <div className="flex flex-col gap-3">
              <LibrosSortBar
                value={sortKey}
                onChange={setSortKey}
                totalDownloads={totalDownloads}
              />

              {selectedCategoryName && selectedCategoryId !== 'all' && (
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Filtrando por: <span className="text-primary">{selectedCategoryName}</span>
                </p>
              )}
            </div>

            {paginated.length > 0 ? (
              <div className="space-y-4">
                {paginated.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onViewDetails={setSelectedBook}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="menu_book"
                title="No se encontraron documentos"
                description="Intente con otro término de búsqueda o cambie de categoría."
              />
            )}

            {sorted.length > 0 && (
              <div className="flex flex-col items-center gap-3 pt-4">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Página <span className="text-primary">{safePage}</span> de <span className="text-primary">{totalPages}</span>
                </p>
                <PaginationControls
                  currentPage={safePage}
                  totalPages={totalPages}
                  onChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          categoryName={findCategoryName(categories, selectedBook.categoryId)}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
};

export default LibrosPage;
