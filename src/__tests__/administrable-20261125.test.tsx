import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, renderHook, screen, waitFor, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { guardarAdmin, listarAdmin } from '../api/services/admin.service';
import { listarConfiguracion } from '../api/services/configuracion.service';
import { antetituloUtil } from '../components/diseno/Kit';
import { useConfiguracion } from '../hooks/useConfiguracion';
import AdminCrudPanel from '../pages/AdminCrudPanel';
import { renderConRouter } from '../test-utils';
import { ordenarCarreras } from '../utils/textos';

vi.mock('../api/services/contenido.service');
vi.mock('../api/services/configuracion.service');
vi.mock('../api/services/admin.service', async (original) => ({
  ...(await original<typeof import('../api/services/admin.service')>()),
  listarAdmin: vi.fn(),
  guardarAdmin: vi.fn(),
  eliminarAdmin: vi.fn(),
  subirArchivo: vi.fn(),
}));
vi.mock('../contexts/AuthContext', async (original) => ({
  ...(await original<typeof import('../contexts/AuthContext')>()),
  useAuth: () => ({ user: { nombre: 'Editor de prueba', rol: 'editor' }, logout: vi.fn() }),
}));

function envoltorio({ children }: { children: ReactNode }) {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={cliente}>{children}</QueryClientProvider>;
}

describe('Datos del sitio desde la API (/configuracion) · estados (revisión del 26/11)', () => {
  async function montar() {
    const { result } = renderHook(() => useConfiguracion(), { wrapper: envoltorio });
    await waitFor(() => expect(result.current.cargando).toBe(false));
    return result;
  }

  it('manda la API: valor publicado, vacío = a confirmar y dado de baja = retirado', async () => {
    // Una clave dada de baja no viene en la respuesta pública (solo activos).
    vi.mocked(listarConfiguracion).mockResolvedValue([
      { id: 1, clave: 'horario_atencion', valor: 'Lunes a jueves de 19 a 22 h' },
      { id: 2, clave: 'tutoria_correo', valor: null },
    ]);
    const r = await montar();
    expect(r.current.origen).toBe('api');
    expect(r.current.dato('horario_atencion')).toBe('Lunes a jueves de 19 a 22 h');
    expect(r.current.estado('tutoria_correo')).toBe('a_confirmar');
    expect(r.current.aConfirmar('tutoria_correo')).toBe(true);
    // inicio_bajada no vino: está retirada y NO se reemplaza por el texto del código.
    expect(r.current.estado('inicio_bajada')).toBe('retirado');
    expect(r.current.dato('inicio_bajada')).toBe('');
    expect(r.current.aConfirmar('inicio_bajada')).toBe(false);
  });

  it('solo un backend sin /configuracion (404) usa los textos de respaldo', async () => {
    vi.mocked(listarConfiguracion).mockRejectedValue({ status: 404, mensaje: 'No encontrado' });
    const r = await montar();
    expect(r.current.origen).toBe('sin_endpoint');
    expect(r.current.dato('inicio_bajada')).toBe(
      'Formación técnica superior, pública y de calidad.',
    );
  });

  it('un fallo de carga (red, 500) no republica textos: no muestra nada', async () => {
    vi.mocked(listarConfiguracion).mockRejectedValue({ status: 500, mensaje: 'Error' });
    const r = await montar();
    expect(r.current.origen).toBe('error');
    expect(r.current.dato('inicio_bajada')).toBe('');
    expect(r.current.estado('inicio_bajada')).toBe('no_disponible');
  });
});

describe('Criterios de presentación (25/11)', () => {
  it('no repite el antetítulo cuando ya está en el título', () => {
    expect(antetituloUtil('Contacto', 'Contacto')).toBeUndefined();
    expect(antetituloUtil('Bedelía', 'Equipo de Bedelía')).toBeUndefined();
    expect(antetituloUtil('Tutorías', 'Tutoría')).toBeUndefined();
    expect(antetituloUtil('Oferta académica', 'Contamos con cinco tecnicaturas')).toBe(
      'Oferta académica',
    );
  });

  it('ordena las carreras por el orden del panel y, sin él, Gestión Parlamentaria primero', () => {
    const carreras = [
      { nombre: 'B', turno: 'Vespertino' },
      { nombre: 'Gestión Parlamentaria', turno: 'Matutino' },
      { nombre: 'A', turno: 'Vespertino' },
    ];
    expect(ordenarCarreras(carreras).map((c) => c.nombre)).toEqual([
      'Gestión Parlamentaria',
      'A',
      'B',
    ]);
    const conOrden = [
      { nombre: 'A', orden: 3 },
      { nombre: 'B', orden: 1 },
      { nombre: 'C', orden: 2 },
    ];
    expect(ordenarCarreras(conOrden).map((c) => c.nombre)).toEqual(['B', 'C', 'A']);
  });
});

describe('Panel · Datos del sitio y Consultas recibidas', () => {
  beforeEach(() => {
    vi.mocked(listarAdmin).mockReset();
    vi.mocked(guardarAdmin).mockReset().mockResolvedValue({ id: 1 });
  });

  it('edita un dato del sitio y envía el valor vacío como «a confirmar»', async () => {
    vi.mocked(listarAdmin).mockResolvedValue([
      {
        id: 4,
        clave: 'tutoria_correo',
        etiqueta: 'Correo institucional de Tutoría',
        grupo: 'tutoria',
        tipo: 'correo',
        valor: null,
        activo: true,
        orden: 1,
      },
    ]);
    renderConRouter(<AdminCrudPanel />);
    fireEvent.click(screen.getByRole('button', { name: 'Datos del sitio' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Editar' }));
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() => expect(guardarAdmin).toHaveBeenCalled());
    const [recurso, valores] = vi.mocked(guardarAdmin).mock.calls[0];
    expect(recurso).toBe('configuracion');
    expect(valores).toMatchObject({ clave: 'tutoria_correo', valor: null, activo: true });
  });

  it('las consultas no se crean ni se borran: se gestiona su estado', async () => {
    vi.mocked(listarAdmin).mockResolvedValue([
      {
        id: 9,
        nombre: 'Ana',
        email: 'ana@example.invalid',
        asunto: 'Ingreso',
        mensaje: 'Hola',
        estado: 'nueva',
        fecha_envio: '2026-11-25T22:00:00',
      },
    ]);
    renderConRouter(<AdminCrudPanel />);
    fireEvent.click(screen.getByRole('button', { name: 'Consultas recibidas' }));
    const fila = (await screen.findByText('Ana')).closest('tr') as HTMLElement;
    expect(screen.queryByRole('button', { name: 'Crear registro' })).toBeNull();
    expect(within(fila).queryByRole('button', { name: /baja/i })).toBeNull();
    fireEvent.click(within(fila).getByRole('button', { name: 'Ver y gestionar' }));
    expect(screen.getByLabelText('Mensaje')).toHaveAttribute('readonly');
    fireEvent.change(screen.getByLabelText(/^Estado/), { target: { value: 'respondida' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() => expect(guardarAdmin).toHaveBeenCalled());
    const [recurso, valores] = vi.mocked(guardarAdmin).mock.calls[0];
    expect(recurso).toBe('contacto');
    expect(valores).toEqual({ estado: 'respondida', nota_interna: null });
  });
});
