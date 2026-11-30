import { z } from 'zod';
import { zConfiguracionApi } from '../../types/api/contenido.schema';
import apiClient from '../client';

/**
 * GET /configuracion (datos y textos institucionales editables desde el panel). Va en su
 * propio módulo: el hook distingue 404 (backend sin el recurso) de un fallo de carga.
 */
export async function listarConfiguracion() {
  const pagina = z.object({ data: z.array(zConfiguracionApi), total_pages: z.number() });
  const items: z.infer<typeof zConfiguracionApi>[] = [];
  for (let page = 1, total = 1; page <= total; page += 1) {
    const respuesta = await apiClient.get('/configuracion', { params: { page, size: 100 } });
    const datos = pagina.parse(respuesta.data);
    total = datos.total_pages;
    items.push(...datos.data);
  }
  return items;
}
