import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { listarConfiguracion } from '../api/services/configuracion.service';
import { type ClaveConfiguracion, CONFIG_POR_DEFECTO } from '../constants/configuracion';
import type { ApiError } from '../types/api/error.types';

const CINCO_MINUTOS = 5 * 60 * 1000;

/**
 * De dónde salen los datos del sitio en este momento:
 * - `api`: la API respondió. Manda la API.
 * - `sin_endpoint`: la API respondió 404 a `/configuracion` (backend anterior a la migración
 *   0004). Es el único caso en que se usan los textos de respaldo del código.
 * - `cargando` o `error` (red, 500…): no se muestra el dato, para no republicar por sorpresa
 *   un contenido que se haya dado de baja en el panel.
 */
export type OrigenConfiguracion = 'cargando' | 'api' | 'sin_endpoint' | 'error';

/**
 * Estado de cada dato:
 * - `valor`: tiene texto publicado.
 * - `a_confirmar`: existe y está activo, pero sin valor (el sitio muestra «a confirmar»).
 * - `retirado`: la API respondió y el dato no está (dado de baja en el panel o borrado):
 *   no se muestra ni se reemplaza por el respaldo.
 * - `no_disponible`: todavía cargando o falló la carga.
 */
export type EstadoDato = 'valor' | 'a_confirmar' | 'retirado' | 'no_disponible';

export function useConfiguracion() {
  const consulta = useQuery({
    queryKey: ['configuracion'],
    queryFn: listarConfiguracion,
    staleTime: CINCO_MINUTOS,
    retry: 1,
  });
  const mapa = useMemo(() => {
    const valores = new Map<string, string>();
    for (const fila of Array.isArray(consulta.data) ? consulta.data : []) {
      valores.set(fila.clave, fila.valor ?? '');
    }
    return valores;
  }, [consulta.data]);

  const origen: OrigenConfiguracion = consulta.isPending
    ? 'cargando'
    : consulta.isSuccess
      ? 'api'
      : (consulta.error as unknown as ApiError | null)?.status === 404
        ? 'sin_endpoint'
        : 'error';

  const estado = (clave: ClaveConfiguracion): EstadoDato => {
    if (origen === 'api') {
      if (!mapa.has(clave)) return 'retirado';
      return mapa.get(clave) ? 'valor' : 'a_confirmar';
    }
    if (origen === 'sin_endpoint') return CONFIG_POR_DEFECTO[clave] ? 'valor' : 'a_confirmar';
    return 'no_disponible';
  };

  return {
    origen,
    estado,
    /** Texto publicado, o `''` si está a confirmar, retirado o no disponible. */
    dato: (clave: ClaveConfiguracion): string => {
      if (origen === 'api') return mapa.get(clave) ?? '';
      if (origen === 'sin_endpoint') return CONFIG_POR_DEFECTO[clave];
      return '';
    },
    /** `true` solo si el dato existe y está activo pero sin valor: corresponde «a confirmar». */
    aConfirmar: (clave: ClaveConfiguracion): boolean => estado(clave) === 'a_confirmar',
    cargando: consulta.isPending,
  };
}

/** Enlaces oficiales (Campus, SIU, preinscripción) desde los datos del sitio. */
export function useEnlaces() {
  const { dato } = useConfiguracion();
  return {
    moodle: dato('url_campus'),
    siu: dato('url_siu'),
    inscripcion: dato('url_preinscripcion'),
    instructivoInscripcion: dato('url_instructivo_preinscripcion'),
  };
}

/** Párrafos de un texto largo (separados por una línea en blanco). */
export function parrafos(texto: string): string[] {
  return texto
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
