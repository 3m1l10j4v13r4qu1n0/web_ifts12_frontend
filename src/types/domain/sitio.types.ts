export type FaqCategoria =
  | 'ingresantes'
  | 'estudiantes'
  | 'docentes'
  | 'egresados'
  | 'tramites'
  | 'tramites_docentes'
  | 'institucional'
  | 'contacto';

export interface Carrera {
  id: string;
  nombre: string;
  descripcionBreve: string;
  /**
   * Datos oficiales del plan vigente (`CarreraPlanSummary` del apispec). Quedan
   * `undefined` cuando no hay plan activo o el campo viene en `null`: la UI los muestra
   * en "Datos oficiales" de la ficha y degrada a PENDIENTE sin inventar.
   */
  tituloOtorgado?: string;
  duracionAnios?: number;
  resolucion?: string;
  planNombre?: string;
  planCodigo?: string;
  /** Duración en texto del plan vigente ("5 cuatrimestres"). */
  duracion?: string;
  /** Datos de cursada cargados desde el panel. `undefined` = a confirmar. */
  turno?: string;
  horario?: string;
  modalidad?: string;
  /** `id` numérico de la API, para pedir documentos de la carrera. */
  apiId?: number;
  /** Orden de publicación cargado en el panel (migración 0004). */
  orden?: number;
  /** Mostrar el índice «En esta carrera» (panel, migración 0005). */
  mostrarIndice?: boolean;
  /** Mostrar la nómina del cuerpo docente en la ficha (panel, migración 0005). */
  mostrarCuerpoDocente?: boolean;
}

export interface Noticia {
  id: string;
  titulo: string;
  resumen: string;
  fecha: string;
  /** Categoría del backend (`novedad.categoria`). `undefined` si viene `null`. */
  categoria?: string;
  imagenUrl?: string;
  enlace?: string;
}

export interface FaqItem {
  id: string;
  categoria: FaqCategoria;
  pregunta: string;
  respuesta: string;
}

export interface AccesoRapido {
  id: string;
  titulo: string;
  descripcion: string;
  href: string;
}
