import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { listarConfiguracion } from '../api/services/contenido.service';
import { type ClaveConfiguracion, CONFIG_POR_DEFECTO } from '../constants/configuracion';

const CINCO_MINUTOS = 5 * 60 * 1000;

/**
 * Datos del sitio editables desde el panel. `dato(clave)` devuelve el valor de la API; si la
 * API tiene la clave sin valor, devuelve `''` (la UI muestra «a confirmar»). Solo si la clave
 * no existe en la API (backend anterior o sin conexión) usa el respaldo de
 * `CONFIG_POR_DEFECTO`.
 */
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
  return {
    dato: (clave: ClaveConfiguracion): string => mapa.get(clave) ?? CONFIG_POR_DEFECTO[clave],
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
