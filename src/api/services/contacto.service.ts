import { zContactoDto } from '../../types/api/despliegue.schema';
import apiClient from '../client';
import { endpoints } from '../endpoints';

export interface Consulta {
  nombre: string;
  email: string;
  /** Campo propio desde la migración 0004 del backend (se ve en Panel › Consultas). */
  asunto?: string;
  mensaje: string;
}

export async function registrarConsulta(consulta: Consulta): Promise<void> {
  const respuesta = await apiClient.post<unknown>(endpoints.contacto.crear, consulta);
  zContactoDto.parse(respuesta.data);
}
