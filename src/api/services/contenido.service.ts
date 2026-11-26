import { z } from 'zod';
import {
  zConfiguracionApi,
  zCuerpoDocenteApi,
  zDocumentoApi,
  zEventoCalendarioApi,
  zFaqApi,
  zMateriaPublica,
  zPersonaApi,
  zPlanPublico,
  zSlider,
} from '../../types/api/contenido.schema';
import apiClient from '../client';

type Parametros = Record<string, string | number | undefined>;

async function todasLasPaginas<T>(
  ruta: string,
  schema: z.ZodType<T>,
  params: Parametros = {},
): Promise<T[]> {
  const paginaSchema = z.object({ data: z.array(schema), total_pages: z.number() });
  const items: T[] = [];
  for (let page = 1, total = 1; page <= total; page += 1) {
    const respuesta = await apiClient.get(ruta, { params: { ...params, page, size: 100 } });
    const pagina = paginaSchema.parse(respuesta.data);
    total = pagina.total_pages;
    items.push(...pagina.data);
  }
  return items;
}
export const listarSlider = () => todasLasPaginas('/slider', zSlider);
export const listarMateriasPublicas = () => todasLasPaginas('/materias', zMateriaPublica);
export async function obtenerPlanPublico(id: number) {
  return z.object({ data: zPlanPublico }).parse((await apiClient.get(`/planes-estudio/${id}`)).data)
    .data;
}

/** GET /faqs (activas, ordenadas por categoría y orden). */
export const listarFaqs = () => todasLasPaginas('/faqs', zFaqApi);

/** GET /documentos con filtros por sección, tipo o carrera. */
export const listarDocumentos = (filtros: {
  seccion?: string;
  tipo?: string;
  carrera_id?: number;
}) => todasLasPaginas('/documentos', zDocumentoApi, filtros);

/** GET /calendario (fechas oficiales del ciclo). */
export const listarCalendario = (ciclo?: number) =>
  todasLasPaginas('/calendario', zEventoCalendarioApi, { ciclo });

/** GET /personas (equipo de conducción, equipo pedagógico y plantel). */
export const listarPersonas = () => todasLasPaginas('/personas', zPersonaApi);

/** GET /cuerpo-docente?carrera_id= (nómina de la carrera). */
export const listarCuerpoDocente = (carrera_id: number) =>
  todasLasPaginas('/cuerpo-docente', zCuerpoDocenteApi, { carrera_id });

/** GET /configuracion (datos y textos institucionales editables desde el panel). */
export const listarConfiguracion = () => todasLasPaginas('/configuracion', zConfiguracionApi);
