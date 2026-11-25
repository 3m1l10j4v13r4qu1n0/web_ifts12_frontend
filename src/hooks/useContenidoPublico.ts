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
import { esPreguntaRetirada } from '../constants/tramites';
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

/**
 * Preguntas frecuentes desde `GET /faqs`. Distingue carga, error de red y vacío: la UI
 * nunca muestra respuestas simuladas.
 */
export function useFaqs(categoria?: FaqCategoria) {
  const consulta = useQuery({ queryKey: ['faqs'], queryFn: listarFaqs, staleTime: CINCO_MINUTOS });
  // Trámites y datos personales de Tutoría salen de las preguntas (reunión del 25/11/2026).
  const todas = (consulta.data ?? [])
    .map(mapFaq)
    .filter((faq) => !esPreguntaRetirada(faq.pregunta));
  return {
    faqs: categoria === undefined ? todas : todas.filter((faq) => faq.categoria === categoria),
    cargando: consulta.isPending,
    error: consulta.error === null ? null : mensajeDeConsulta(consulta.error, 'las preguntas'),
    recargar: () => void consulta.refetch(),
  };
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
