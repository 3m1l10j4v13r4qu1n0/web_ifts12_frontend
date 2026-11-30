import { z } from 'zod';
import { zRespuestaPaginada } from './paginacion.schema';

/**
 * Esquemas Zod del contrato de carreras del apispec del 22/10/2026.
 *
 * El apispec no declara `required`, así que estas validaciones son deliberadamente más
 * estrictas que Swagger: el frontend necesita distinguir «siempre viene» de «puede faltar»
 * para no llenar la UI de `undefined`. Los campos que el spec marca `x-nullable` se aceptan
 * como `null`; el resto se exige.
 */
export const zCarreraPlanSummaryApi = z.object({
  id: z.number().int(),
  carrera_id: z.number().int(),
  nombre: z.string().nullable(),
  codigo: z.string().nullable(),
  resolucion: z.string().nullable(),
  duracion_anios: z.number().int().nonnegative().nullable(),
  // Texto libre ("5 cuatrimestres"). Opcional para tolerar un backend sin la migración 0001.
  duracion: z.string().nullable().optional(),
  // `format: date`: se valida como string para no reinterpretar la fecha con zona horaria.
  vigente_desde: z.string().nullable(),
  vigente_hasta: z.string().nullable(),
  activo: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const zCarreraApi = z.object({
  id: z.number().int(),
  // Un string vacío produciría un enlace sin texto y un slug vacío en la URL.
  nombre: z.string().min(1),
  descripcion: z.string().nullable(),
  titulo_otorgado: z.string().nullable(),
  // Datos de cursada administrables (migración 0001). `null` = a confirmar.
  turno: z.string().nullable().optional(),
  horario: z.string().nullable().optional(),
  modalidad: z.string().nullable().optional(),
  // Orden de publicación editable (migración 0004). Ausente en un backend anterior.
  orden: z.number().int().nullable().optional(),
  activa: z.boolean(),
  // Controles de publicación de la ficha (migración 0005, 28/11/2026). Ausentes en un backend
  // anterior: el índice se muestra y el cuerpo docente queda oculto.
  mostrar_indice: z.boolean().optional(),
  mostrar_cuerpo_docente: z.boolean().optional(),
  created_at: z.string(),
  updated_at: z.string(),
  planes: z.array(zCarreraPlanSummaryApi),
});

/** `PaginatedCarreras`: `{data, page, size, total, total_pages}`. */
export const zPaginaCarrerasApi = zRespuestaPaginada(zCarreraApi);
