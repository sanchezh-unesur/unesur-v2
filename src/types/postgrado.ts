export type TipoPrograma = 'doctorado' | 'maestria' | 'especialidad';

export interface Asignatura {
  nombre: string;
  unidadesCredito: number;
  horas: number;
  prelacion?: string;
}

export interface PeriodoAcademico {
  nombre: string;
  asignaturas: Asignatura[];
}

export interface Electiva {
  nombre: string;
  unidadesCredito: number;
  horas: number;
}

export interface ResumenCredito {
  descripcion: string;
  cantidadAsignaturas: number;
  unidadesCredito: number;
}

export interface ActividadAcreditble {
  nombre: string;
  unidadesCredito: number;
  horas: number;
}

export interface OfertaPostGrado {
  id: string;
  nombre: string;
  tipo: TipoPrograma;
  grado: string;
  dirigidoA: string;
  duracion: string;
  modalidad: string;
  inicio?: string;
  descripcion: string;
  objetivos?: string[];
  unidadesCreditoTotales: number;
  totalAsignaturas: number;
  resumenCredito: ResumenCredito[];
  periodos: PeriodoAcademico[];
  electivas?: Electiva[];
  actividadesAcreditables?: ActividadAcreditble[];
  pdfDescargable?: string;
}
