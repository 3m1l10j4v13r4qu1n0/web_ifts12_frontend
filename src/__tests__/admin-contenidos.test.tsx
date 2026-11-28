import { fireEvent, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { guardarAdmin, listarAdmin, subirArchivo } from '../api/services/admin.service';
import AdminCrudPanel from '../pages/AdminCrudPanel';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/admin.service', async (original) => ({
  ...(await original<typeof import('../api/services/admin.service')>()),
  listarAdmin: vi.fn(),
  guardarAdmin: vi.fn(),
  eliminarAdmin: vi.fn(),
  subirArchivo: vi.fn(),
}));
vi.mock('../contexts/AuthContext', async (original) => ({
  ...(await original<typeof import('../contexts/AuthContext')>()),
  useAuth: () => ({ user: { nombre: 'Admin de prueba', rol: 'admin' }, logout: vi.fn() }),
}));

async function abrirContenidos(pestana: string) {
  renderConRouter(<AdminCrudPanel />);
  fireEvent.click(screen.getByRole('button', { name: 'Contenidos del sitio' }));
  fireEvent.click(screen.getByRole('tab', { name: pestana }));
  fireEvent.click(await screen.findByRole('button', { name: 'Crear registro' }));
}

describe('Panel · contenidos del sitio', () => {
  beforeEach(() => {
    vi.mocked(listarAdmin).mockReset().mockResolvedValue([]);
    vi.mocked(guardarAdmin).mockReset().mockResolvedValue({ id: 1 });
    vi.mocked(subirArchivo).mockReset();
  });

  it('agrupa los módulos académicos y los de contenidos', () => {
    renderConRouter(<AdminCrudPanel />);
    expect(screen.getByRole('tab', { name: 'Carreras' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Contenidos del sitio' }));
    for (const nombre of [
      'Novedades',
      'Carrusel de Inicio',
      'Preguntas frecuentes',
      'Documentos',
      'Calendario académico',
      'Autoridades y plantel',
    ]) {
      expect(screen.getByRole('tab', { name: nombre })).toBeInTheDocument();
    }
  });

  it('crea novedades como borrador (no publicadas) por defecto', async () => {
    await abrirContenidos('Novedades');
    fireEvent.change(screen.getByLabelText(/Título/), { target: { value: 'Ceremonia de egreso' } });
    expect(screen.getByLabelText('Publicada')).not.toBeChecked();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() =>
      expect(guardarAdmin).toHaveBeenCalledWith(
        'novedades',
        expect.objectContaining({ titulo: 'Ceremonia de egreso', publicada: false, activo: true }),
        undefined,
      ),
    );
  });

  it('carga FAQ con categoría elegida de la lista', async () => {
    await abrirContenidos('Preguntas frecuentes');
    fireEvent.change(screen.getByRole('textbox', { name: /^Pregunta/ }), {
      target: { value: '¿Pregunta?' },
    });
    fireEvent.change(screen.getByLabelText(/Respuesta/), { target: { value: 'Respuesta.' } });
    fireEvent.change(screen.getByLabelText(/Público \(categoría\)/), {
      target: { value: 'ingresantes' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() =>
      expect(guardarAdmin).toHaveBeenCalledWith(
        'faqs',
        expect.objectContaining({ categoria: 'ingresantes', pregunta: '¿Pregunta?' }),
        undefined,
      ),
    );
  });

  it('sube un PDF y guarda solo la referencia del archivo en el documento', async () => {
    vi.mocked(subirArchivo).mockResolvedValue({
      id: 42,
      nombre_original: 'calendario.pdf',
      tipo_mime: 'application/pdf',
      tamano_bytes: 1000,
      url: '/api/v1/archivos/42/calendario.pdf',
    });
    await abrirContenidos('Documentos');
    fireEvent.change(screen.getByLabelText(/^Título/), { target: { value: 'Calendario 2027' } });
    fireEvent.change(screen.getByLabelText(/Sección/), { target: { value: 'estudiantes' } });
    fireEvent.change(screen.getByLabelText(/^Tipo/), { target: { value: 'calendario' } });
    const archivo = new File(['%PDF-1.4'], 'calendario.pdf', { type: 'application/pdf' });
    fireEvent.change(screen.getByLabelText(/Archivo \(PDF o imagen\)/), {
      target: { files: [archivo] },
    });
    expect(await screen.findByText(/Archivo subido: calendario.pdf/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() =>
      expect(guardarAdmin).toHaveBeenCalledWith(
        'documentos',
        expect.objectContaining({ archivo_id: 42, seccion: 'estudiantes', tipo: 'calendario' }),
        undefined,
      ),
    );
  });

  it('muestra el error del backend si el archivo es rechazado', async () => {
    vi.mocked(subirArchivo).mockRejectedValue({
      status: 400,
      mensaje: 'Tipo de archivo no permitido',
    });
    await abrirContenidos('Documentos');
    fireEvent.change(screen.getByLabelText(/Archivo \(PDF o imagen\)/), {
      target: { files: [new File(['x'], 'virus.exe')] },
    });
    expect(await screen.findByText('Tipo de archivo no permitido')).toBeInTheDocument();
  });
});
