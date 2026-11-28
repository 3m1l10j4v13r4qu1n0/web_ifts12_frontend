import { useQuery } from '@tanstack/react-query';
import { planVigente, slugDesdeCarrera } from '../api/mappers/carrera.mapper';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import {
  listarCalendario,
  listarCuerpoDocente,
  listarDocumentos,
  listarFaqs,
  listarMateriasPublicas,
  listarPersonas,
  listarSlider,
  obtenerPlanPublico,
} from '../api/services/contenido.service';
import type { FaqApi } from '../types/api/contenido.schema';
import type { FaqCategoria, FaqItem } from '../types/domain/sitio.types';
import { mensajeDeConsulta } from '../utils/mensajeDeConsulta';

const CINCO_MINUTOS = 5 * 60 * 1000;

export function useSliderInstitucional() {
  return useQuery({ queryKey: ['slider'], queryFn: listarSlider, staleTime: CINCO_MINUTOS });
}
export function usePlanPublico(slug: string) {
  const carreras = useQuery({
    queryKey: ['carreras', 'todas'],
    queryFn: listarTodasLasCarreras,
    staleTime: CINCO_MINUTOS,
  });
  const carrera = carreras.data?.items.find((item) => slugDesdeCarrera(item) === slug);
  const plan = carrera ? planVigente(carrera.planes) : undefined;
  const consulta = useQuery({
    queryKey: ['plan-publico', plan?.id],
    queryFn: () => obtenerPlanPublico(plan?.id ?? 0),
    enabled: plan !== undefined,
  });
  const materias = useQuery({
    queryKey: ['materias-publicas'],
    queryFn: listarMateriasPublicas,
    enabled: plan !== undefined,
  });
  return { consulta, materias, existePlan: plan !== undefined, carreraId: carrera?.id };
}

/** Traduce una FAQ de la API al modelo que usa `FaqAcordeon`. */
export function mapFaq(faq: FaqApi): FaqItem {
  return {
    id: `faq-${faq.id}`,
    categoria: (faq.categoria ?? 'institucional') as FaqCategoria,
    pregunta: faq.pregunta,
    respuesta: faq.respuesta,
  };
}

/** Categorías que son trámites (bloques de Alumnos y Docentes), no preguntas frecuentes. */
export const CATEGORIAS_TRAMITE: readonly FaqCategoria[] = ['tramites', 'tramites_docentes'];

/**
 * Preguntas frecuentes desde `GET /faqs`. Distingue carga, error de red y vacío: la UI
 * nunca muestra respuestas simuladas. Sin categoría devuelve las preguntas frecuentes de
 * todos los públicos, sin los trámites (que se cargan como categoría propia desde el panel).
 */
export function useFaqs(categoria?: FaqCategoria) {
  const consulta = useQuery({ queryKey: ['faqs'], queryFn: listarFaqs, staleTime: CINCO_MINUTOS });
  const todas = (consulta.data ?? []).map(mapFaq);
  return {
    faqs:
      categoria === undefined
        ? todas.filter((faq) => !CATEGORIAS_TRAMITE.includes(faq.categoria))
        : todas.filter((faq) => faq.categoria === categoria),
    cargando: consulta.isPending,
    error: consulta.error === null ? null : mensajeDeConsulta(consulta.error, 'las preguntas'),
    recargar: () => void consulta.refetch(),
  };
}

/**
 * Todas las preguntas publicadas, trámites incluidos, para la página general de Preguntas
 * frecuentes (28/11/2026): es la misma consulta que usan Inicio y cada sección, así no hay dos
 * versiones del mismo texto.
 */
export function useTodasLasFaqs() {
  const consulta = useQuery({ queryKey: ['faqs'], queryFn: listarFaqs, staleTime: CINCO_MINUTOS });
  return {
    faqs: (consulta.data ?? []).map(mapFaq),
    cargando: consulta.isPending,
    error: consulta.error === null ? null : mensajeDeConsulta(consulta.error, 'las preguntas'),
    recargar: () => void consulta.refetch(),
  };
}

/** Preguntas y trámites juntos, para el buscador (cada resultado lleva a su sección). */
export function useContenidoBuscable() {
  const consulta = useQuery({ queryKey: ['faqs'], queryFn: listarFaqs, staleTime: CINCO_MINUTOS });
  return { faqs: (consulta.data ?? []).map(mapFaq) };
}

export function useDocumentos(filtros: { seccion?: string; tipo?: string; carrera_id?: number }) {
  return useQuery({
    queryKey: ['documentos', filtros],
    queryFn: () => listarDocumentos(filtros),
    staleTime: CINCO_MINUTOS,
  });
}

export function useCalendario() {
  return useQuery({
    queryKey: ['calendario'],
    queryFn: () => listarCalendario(),
    staleTime: CINCO_MINUTOS,
  });
}

export function usePersonas() {
  return useQuery({ queryKey: ['personas'], queryFn: listarPersonas, staleTime: CINCO_MINUTOS });
}

export function useCuerpoDocente(carreraId: number | undefined) {
  return useQuery({
    queryKey: ['cuerpo-docente', carreraId],
    queryFn: () => listarCuerpoDocente(carreraId ?? 0),
    enabled: carreraId !== undefined,
    staleTime: CINCO_MINUTOS,
  });
}
