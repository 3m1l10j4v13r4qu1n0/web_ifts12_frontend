import { z } from 'zod';

// Contratos de la API de contenidos (Backend feature/edith-integral-20261113).
// Los campos nuevos se aceptan como opcionales para seguir funcionando contra un backend
// anterior a la migración 0001.

export const zSlider = z.object({
  id: z.number(),
  titulo: z.string().nullable(),
  subtitulo: z.string().nullable(),
  imagen_url: z.string(),
  imagen_alt: z.string().nullable().optional(),
  orden: z.number().nullable(),
});
export const zMateriaPublica = z.object({
  id: z.number(),
  nombre: z.string(),
  programa_url: z.string().nullable(),
  docentes: z
    .array(
      z.object({
        id: z.number(),
        nombre: z.string(),
        apellido: z.string(),
        email: z.string().nullable(),
      }),
    )
    .optional(),
});
export const zPlanPublico = z.object({
  id: z.number(),
  materias: z.array(
    z.object({
      anio: z.number().nullable(),
      area: z.string().nullable().optional(),
      cuatrimestre: z.number().nullable(),
      orden: z.number().nullable().optional(),
      materia: zMateriaPublica,
    }),
  ),
});

export const CATEGORIAS_FAQ = [
  'ingresantes',
  'estudiantes',
  'docentes',
  'egresados',
  'tramites',
  'tramites_docentes',
  'institucional',
  'contacto',
] as const;

/**
 * `GET /configuracion` (migración 0004, 25/11/2026): datos y textos institucionales que se
 * editan desde el panel. `valor: null` = dato a confirmar por el instituto.
 */
export const zConfiguracionApi = z.object({
  id: z.number(),
  clave: z.string().min(1),
  valor: z.string().nullable(),
  grupo: z.string().optional(),
  tipo: z.string().optional(),
});
export type ConfiguracionApi = z.infer<typeof zConfiguracionApi>;

export const zFaqApi = z.object({
  id: z.number(),
  pregunta: z.string().min(1),
  respuesta: z.string(),
  orden: z.number().nullable(),
  categoria: z.enum(CATEGORIAS_FAQ).nullable().optional(),
});

export const zArchivoApi = z.object({
  id: z.number(),
  nombre_original: z.string(),
  tipo_mime: z.string(),
  tamano_bytes: z.number(),
  url: z.string(),
});

export const zDocumentoApi = z.object({
  id: z.number(),
  titulo: z.string(),
  descripcion: z.string().nullable(),
  seccion: z.string(),
  tipo: z.string(),
  carrera_id: z.number().nullable(),
  plan_estudio_id: z.number().nullable(),
  url: z.string().nullable(),
  archivo: zArchivoApi.nullable(),
  fecha_actualizacion: z.string().nullable(),
  orden: z.number(),
});

export const zEventoCalendarioApi = z.object({
  id: z.number(),
  ciclo: z.number(),
  titulo: z.string(),
  descripcion: z.string().nullable(),
  tipo: z.string(),
  fecha_desde: z.string(),
  fecha_hasta: z.string().nullable(),
  destacado: z.boolean(),
});

export const zPersonaApi = z.object({
  id: z.number(),
  nombre: z.string(),
  cargo: z.string().nullable(),
  /** Aclaración bajo el nombre, p. ej. «Turno Noche» (migración 0003). */
  detalle: z.string().nullable().optional(),
  grupo: z.string(),
  orden: z.number(),
});

/** Nómina docente por carrera tal como la informa el instituto (`GET /cuerpo-docente`). */
export const zCuerpoDocenteApi = z.object({
  id: z.number(),
  carrera_id: z.number(),
  nombre: z.string(),
  materias: z.string().nullable(),
  orden: z.number(),
});

export type CuerpoDocenteApi = z.infer<typeof zCuerpoDocenteApi>;
export type FaqApi = z.infer<typeof zFaqApi>;
export type DocumentoApi = z.infer<typeof zDocumentoApi>;
export type EventoCalendarioApi = z.infer<typeof zEventoCalendarioApi>;
export type PersonaApi = z.infer<typeof zPersonaApi>;
export type ArchivoApi = z.infer<typeof zArchivoApi>;
