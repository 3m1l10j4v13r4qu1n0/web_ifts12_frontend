// Contrato verificado en el Git central de Backend dff587c.
// La URL vacía usa el mismo origen de Nginx y evita localhost en el bundle.
const urlBaseCruda = import.meta.env.VITE_API_BASE_URL ?? '';
export const API_ORIGEN = urlBaseCruda.replace(/\/+$/, '');
export const API_BASE_URL = `${API_ORIGEN}/api/v1`;

/**
 * Resuelve rutas guardadas en la base. Los archivos subidos desde el panel vuelven como
 * `/api/v1/archivos/<id>/<nombre>` y se sirven desde el backend, no desde el build.
 */
export function urlPublica(ruta: string | null | undefined): string {
  if (!ruta) return '';
  return ruta.startsWith('/api/') ? `${API_ORIGEN}${ruta}` : ruta;
}

export const endpoints = {
  /** POST /api/v1/auth/login, confirmado en apps/users/routes.py. */
  autenticacion: {
    login: '/auth/login',
  },
  carreras: {
    listar: '/carreras',
  },
  /**
   * GET /api/v1/novedades, confirmado en apps/news/routes.py.
   * Solo se consume si `novedadesHabilitadas()` es `true`.
   */
  novedades: {
    listar: '/novedades',
  },
  /** POST /api/v1/contacto, confirmado en apps/contact/routes.py. */
  contacto: {
    crear: '/contacto',
  },
} as const;
