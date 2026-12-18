import type { ReactNode } from 'react';
import { Header } from '../Postgrado/common/Header';

interface UniversidadSectionPageProps {
  title: string;
  icon: string;
  description: string;
  children: ReactNode;
}

const UniversidadSectionPage = ({
  title,
  icon,
  description,
  children,
}: UniversidadSectionPageProps) => (
  <div className="flex-1 overflow-y-auto grid-pattern relative">
    <Header
      breadcrumbs={[{ label: 'Universidad', url: '/' }, { label: title }]}
      title={title}
      icon={icon}
      description={description}
    />
    <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
      {children}
    </div>
  </div>
);

export default UniversidadSectionPage;
