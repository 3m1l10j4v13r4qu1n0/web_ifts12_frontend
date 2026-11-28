import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { guardarAdmin, listarAdmin } from '../api/services/admin.service';
import { listarDocumentos, listarFaqs } from '../api/services/contenido.service';
import MobileMenu from '../components/layout/MobileMenu';
import AdminCrudPanel from '../pages/AdminCrudPanel';
import DocentesPage from '../pages/DocentesPage';
import FaqPage from '../pages/FaqPage';
import GraduadosPage from '../pages/GraduadosPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');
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

const faq = (id: number, categoria: string, pregunta: string) => ({
  id,
  categoria,
  pregunta,
  respuesta: `Respuesta ${id}`,
  orden: id,
  activo: true,
});

const escapar = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const FAQS = [
  faq(1, 'ingresantes', '¿Cómo me inscribo?'),
  faq(2, 'estudiantes', '¿Cómo recupero el acceso al Campus Virtual?'),
  faq(3, 'tramites', 'Certificado de examen'),
  faq(4, 'tramites_docentes', 'Solicitud de Apto Médico'),
  faq(5, 'egresados', '¿Cómo solicito el certificado de título en trámite?'),
];

describe('Preguntas frecuentes por público (28/11)', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs)
      .mockReset()
      .mockResolvedValue(FAQS as never);
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('la página general muestra todas (también trámites) y filtra por público', async () => {
    renderConRouter(<FaqPage />, { ruta: '/faq' });
    for (const { pregunta } of FAQS) {
      expect(
        await screen.findByRole('button', { name: new RegExp(escapar(pregunta)) }),
      ).toBeInTheDocument();
    }
    const filtros = screen.getByRole('group', { name: 'Filtrar por público' });
    expect(
      within(filtros)
        .getAllByRole('button')
        .map((b) => b.textContent),
    ).toEqual(['Todas', 'Ingresantes', 'Alumnos', 'Docentes', 'Graduados']);
    fireEvent.click(within(filtros).getByRole('button', { name: 'Alumnos' }));
    expect(screen.getByRole('button', { name: /Certificado de examen/ })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /recupero el acceso al Campus Virtual/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Cómo me inscribo/ })).toBeNull();
  });

  it('un público sin preguntas muestra «Información pendiente de carga.», sin mezclar otro', async () => {
    vi.mocked(listarFaqs).mockResolvedValue([faq(1, 'ingresantes', '¿Cómo me inscribo?')] as never);
    renderConRouter(<FaqPage />, { ruta: '/faq?publico=graduados' });
    expect(await screen.findByText('Información pendiente de carga.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '¿Cómo me inscribo?' })).toBeNull();
  });

  it('Graduados muestra sus preguntas (misma fuente) y Docentes las suyas o el pendiente', async () => {
    const { unmount } = renderConRouter(<GraduadosPage />, { ruta: '/graduados' });
    expect(
      await screen.findByRole('button', {
        name: '¿Cómo solicito el certificado de título en trámite?',
      }),
    ).toBeInTheDocument();
    unmount();
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    const faqDocentes = document.getElementById('b-faq') as HTMLElement;
    expect(
      await within(faqDocentes).findByText('Información pendiente de carga.'),
    ).toBeInTheDocument();
  });
});

describe('Menú móvil (28/11)', () => {
  it('Institucional se despliega en el lugar con sus apartados agrupados', () => {
    renderConRouter(<MobileMenu abierto onCerrar={() => undefined} />);
    const boton = screen.getByRole('button', { name: /Institucional/ });
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById('mmenu-institucional') as HTMLElement;
    expect(within(panel).getByRole('link', { name: 'Normativa y documentos' })).toHaveAttribute(
      'href',
      '/institucional#b-normativa',
    );
    expect(
      screen
        .getAllByRole('link')
        .map((a) => a.textContent)
        .filter((t) => /Graduados/.test(t ?? '')),
    ).toHaveLength(1);
  });
});

describe('Panel (28/11)', () => {
  beforeEach(() => {
    vi.mocked(listarAdmin).mockReset();
    vi.mocked(guardarAdmin).mockReset().mockResolvedValue({ id: 1 });
  });

  it('cada carrera tiene sus controles de mostrar/ocultar y se guardan', async () => {
    vi.mocked(listarAdmin).mockResolvedValue([
      {
        id: 1,
        nombre: 'Tecnicatura Superior en Análisis de Sistemas',
        orden: 4,
        activa: true,
        mostrar_indice: true,
        mostrar_cuerpo_docente: false,
      },
    ]);
    renderConRouter(<AdminCrudPanel />);
    fireEvent.click(await screen.findByRole('button', { name: /^Editar/ }));
    const indice = screen.getByLabelText(/Mostrar el índice «En esta carrera»/) as HTMLInputElement;
    const docentes = screen.getByLabelText(/Mostrar el cuerpo docente/) as HTMLInputElement;
    expect(indice.checked).toBe(true);
    expect(docentes.checked).toBe(false);
    fireEvent.click(docentes);
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() =>
      expect(guardarAdmin).toHaveBeenCalledWith(
        'carreras',
        expect.objectContaining({ mostrar_cuerpo_docente: true, mostrar_indice: true }),
        expect.objectContaining({ id: 1 }),
      ),
    );
  });

  it('Datos del sitio distingue «Pendiente de carga» de «Inactivo»', async () => {
    vi.mocked(listarAdmin).mockResolvedValue([
      { id: 1, clave: 'tutoria_correo', etiqueta: 'Correo de Tutoría', valor: null, activo: true },
      {
        id: 2,
        clave: 'inicio_bajada',
        etiqueta: 'Bajada de Inicio',
        valor: 'Texto',
        activo: false,
      },
      { id: 3, clave: 'url_campus', etiqueta: 'Campus', valor: 'https://x.invalid', activo: true },
    ]);
    renderConRouter(<AdminCrudPanel />);
    fireEvent.click(screen.getByRole('button', { name: 'Datos del sitio' }));
    const fila = (texto: string) => (screen.getByText(texto).closest('tr') as HTMLElement) ?? null;
    await screen.findByText('Correo de Tutoría');
    expect(within(fila('Correo de Tutoría')).getByText('Pendiente de carga')).toBeInTheDocument();
    expect(within(fila('Bajada de Inicio')).getByText('Inactivo')).toBeInTheDocument();
    expect(within(fila('Campus')).getByText('Activo')).toBeInTheDocument();
  });
});
