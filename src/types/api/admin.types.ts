export type RecursoAdmin =
  | 'carreras'
  | 'planes-estudio'
  | 'materias'
  | 'docentes'
  | 'planes-materias'
  | 'docentes-materias'
  | 'novedades'
  | 'slider'
  | 'faqs'
  | 'documentos'
  | 'calendario'
  | 'personas'
  | 'cuerpo-docente'
  | 'configuracion'
  | 'contacto';
export interface RegistroAdmin {
  id?: number;
  docente_id?: number;
  materia_id?: number;
  [campo: string]: unknown;
}
export type ValoresAdmin = Record<string, string | number | boolean | null>;
export interface OpcionAdmin {
  valor: string;
  etiqueta: string;
}
export interface CampoAdmin {
  clave: string;
  etiqueta: string;
  /**
   * `select`: opciones fijas (categorías, secciones). `archivo`: sube un PDF/imagen y guarda
   * el `id` del archivo. `imagen`: sube una imagen y guarda su URL (o admite una ruta escrita).
   */
  tipo?:
    | 'text'
    | 'textarea'
    | 'number'
    | 'date'
    | 'email'
    | 'url'
    | 'boolean'
    | 'select'
    | 'archivo'
    | 'imagen';
  requerido?: boolean;
  referencia?: RecursoAdmin;
  maxLength?: number;
  max?: number;
  opciones?: OpcionAdmin[];
  /** Valor inicial de un registro nuevo (por ejemplo, `publicada: false`). */
  porDefecto?: string | boolean;
  /** Ayuda breve bajo el campo. */
  ayuda?: string;
  /** Muestra el campo como columna de la tabla. */
  columna?: boolean;
  /** Se muestra pero no se edita ni se envía (p. ej. el mensaje de una consulta). */
  soloLectura?: boolean;
}
export interface SeccionAdmin {
  id: RecursoAdmin;
  etiqueta: string;
  campos: CampoAdmin[];
  estado?: 'activa' | 'activo';
  /** Agrupa las pestañas del panel. */
  grupo?: 'academico' | 'contenidos' | 'sitio' | 'consultas';
  descripcion?: string;
  /** Sin botón «Crear registro» (las consultas llegan desde el formulario público). */
  sinAlta?: boolean;
  /** Sin baja: el registro se gestiona con su estado (consultas). */
  sinBaja?: boolean;
  /**
   * Campo que, vacío en un registro activo, indica contenido que todavía falta cargar: la tabla
   * lo marca «Pendiente de carga» (distinto de «Inactivo», que es una baja/despublicación).
   */
  campoPendiente?: string;
}
