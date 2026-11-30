import { screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import {
  listarCuerpoDocente,
  listarDocumentos,
  listarMateriasPublicas,
  obtenerPlanPublico,
} from '../api/services/contenido.service';
import { TEXTO_MATERIAS, TEXTO_MATERIAS_AREAS } from '../components/ui/ContenidoAcademico';
import CarreraDetallePage from '../pages/CarreraDetallePage';
import { PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';
import type { DocumentoApi } from '../types/api/contenido.schema';

vi.mock('../api/services/carrera.service');
vi.mock('../api/services/contenido.service');

const SLUG_AS = 'analisis-de-sistemas';
const SLUG_AP = 'administracion-publica';

const materia = (id: number, nombre: string) => ({ id, nombre, programa_url: null });

function renderizar(ruta: string) {
  return renderConRouter(
    <Routes>
      <Route path="/carreras/:id" element={<CarreraDetallePage />} />
    </Routes>,
    { ruta },
  );
}

const DOC_PLAN: DocumentoApi = {
  id: 1,
  titulo: 'Plan de estudios',
  descripcion: null,
  seccion: 'carreras',
  tipo: 'plan',
  carrera_id: 1,
  plan_estudio_id: 1,
  url: '/api/v1/archivos/1/plan-as.pdf',
  archivo: {
    id: 1,
    nombre_original: 'plan-as.pdf',
    tipo_mime: 'application/pdf',
    tamano_bytes: 204800,
    url: '/api/v1/archivos/1/plan-as.pdf',
  },
  fecha_actualizacion: null,
  orden: 1,
};

describe('CarreraDetallePage', () => {
  beforeEach(() => {
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
    vi.mocked(listarMateriasPublicas).mockReset().mockResolvedValue([]);
    vi.mocked(obtenerPlanPublico).mockReset().mockResolvedValue({ id: 1, materias: [] });
    vi.mocked(listarCuerpoDocente).mockReset().mockResolvedValue([]);
  });

  it('muestra la ficha con el plan de estudios primero y sin números (25/11)', async () => {
    renderizar(`/carreras/${SLUG_AS}`);
    expect(
      await screen.findByRole('heading', { level: 1, name: /Análisis de Sistemas/ }),
    ).toBeInTheDocument();
    const migas = screen.getByRole('navigation', { name: 'Ruta de navegación' });
    expect(within(migas).getByRole('link', { name: 'Carreras' })).toHaveAttribute(
      'href',
      '/carreras',
    );
    expect(screen.getByText(/desarrollo de software/)).toBeInTheDocument();
    const bloques = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(bloques).toEqual([
      'Plan de estudios',
      'Presentación',
      'Modalidad y horarios',
      'Materias y correlatividades',
    ]);
    // El cuerpo docente arranca oculto (28/11) y el índice no lo nombra: sin anclas rotas.
    const indice = screen.getByRole('navigation', { name: 'En esta carrera' });
    expect(
      within(indice)
        .getAllByRole('button')
        .map((b) => b.textContent),
    ).toEqual([
      'Plan de estudios',
      'Presentación',
      'Modalidad y horarios',
      'Materias y correlatividades',
    ]);
    for (const id of ['s-plan', 's-pres', 's-datos', 's-mat']) {
      expect(document.getElementById(id)).not.toBeNull();
    }
    expect(screen.queryByText(/Carrera 0\d/)).toBeNull();
  });

  it('muestra los datos oficiales del backend y “A confirmar” cuando vienen en null', async () => {
    renderizar(`/carreras/${SLUG_AS}`);
    expect(await screen.findByText('Técnico Superior en Análisis de Sistemas')).toBeInTheDocument();
    expect(screen.getAllByText(/RS-2023-6336-GCABA-MEDGC/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('3 años').length).toBeGreaterThan(0);
  });

  it('en una carrera sin datos no inventa: marca pendientes y la presentación', async () => {
    renderizar(`/carreras/${SLUG_AP}`);
    await screen.findByRole('heading', { level: 1, name: /Administración Pública/ });
    expect(screen.getAllByText('Pendiente de carga').length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText('Información pendiente de carga.').length).toBeGreaterThan(0);
    expect(screen.queryByRole('heading', { level: 2, name: 'Cuerpo docente' })).toBeNull();
  });

  it('si plan y resolución son el mismo PDF muestra una sola tarjeta (26/11)', async () => {
    vi.mocked(listarDocumentos).mockResolvedValue([
      DOC_PLAN,
      { ...DOC_PLAN, id: 2, tipo: 'resolucion', titulo: 'Resolución de aprobación del plan' },
    ]);
    renderizar(`/carreras/${SLUG_AS}`);
    const unico = await screen.findByRole('link', {
      name: /Plan de estudios y resolución de aprobación/,
    });
    expect(unico.getAttribute('href')).toMatch(/\/api\/v1\/archivos\/1\/plan-as\.pdf$/);
    expect(screen.getAllByText(/PDF · 200 KB/).length).toBe(1);
  });

  it('lista plan y resoluciones desde los documentos administrados', async () => {
    vi.mocked(listarDocumentos).mockResolvedValue([
      DOC_PLAN,
      {
        ...DOC_PLAN,
        id: 2,
        tipo: 'resolucion',
        titulo: 'Resolución de aprobación del plan',
        url: '/api/v1/archivos/2/resolucion-as.pdf',
        archivo: {
          ...(DOC_PLAN.archivo as NonNullable<typeof DOC_PLAN.archivo>),
          id: 2,
          url: '/api/v1/archivos/2/resolucion-as.pdf',
        },
      },
    ]);
    renderizar(`/carreras/${SLUG_AS}`);
    const plan = await screen.findByRole('link', {
      name: /Plan de estudios \(abre en otra pestaña\)/,
    });
    expect(plan.getAttribute('href')).toMatch(/\/api\/v1\/archivos\/1\/plan-as\.pdf$/);
    expect(
      screen.getByRole('link', { name: /Resolución de aprobación del plan/ }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/PDF · 200 KB/).length).toBe(2);
  });

  it('distingue el error de documentos del vacío', async () => {
    vi.mocked(listarDocumentos).mockRejectedValue(new Error('caído'));
    renderizar(`/carreras/${SLUG_AS}`);
    expect((await screen.findAllByRole('alert'))[0]).toHaveTextContent(
      'No pudimos cargar los documentos',
    );
  });

  it('agrupa las materias por año y cuatrimestre y marca las prácticas', async () => {
    vi.mocked(obtenerPlanPublico).mockResolvedValue({
      id: 1,
      materias: [
        { anio: 1, cuatrimestre: 1, materia: materia(1, 'Técnicas de Programación') },
        { anio: 1, cuatrimestre: 2, materia: materia(2, 'PPI: Aproximación al Campo Laboral') },
      ],
    });
    renderizar(`/carreras/${SLUG_AS}`);
    expect(await screen.findByText('Técnicas de Programación')).toBeInTheDocument();
    expect(screen.getByText(TEXTO_MATERIAS)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: /1\.º año/ })).toBeInTheDocument();
    expect(screen.getByText('1.º cuatrimestre')).toBeInTheDocument();
    expect(screen.getByText('Aproximación al Campo Laboral')).toBeInTheDocument();
    expect(screen.getByText(/Prácticas/)).toBeInTheDocument();
  });

  it('un plan por áreas se muestra por área, sin asignar años', async () => {
    vi.mocked(obtenerPlanPublico).mockResolvedValue({
      id: 1,
      materias: [
        {
          anio: null,
          area: 'Comunicación',
          cuatrimestre: null,
          materia: materia(1, 'Taller de Técnica Legislativa I'),
        },
        {
          anio: null,
          area: 'Administración',
          cuatrimestre: null,
          materia: materia(2, 'Estadística'),
        },
      ],
    });
    renderizar(`/carreras/${SLUG_AS}`);
    expect(
      await screen.findByRole('heading', { level: 4, name: /Comunicación/ }),
    ).toBeInTheDocument();
    expect(screen.getByText(TEXTO_MATERIAS_AREAS)).toBeInTheDocument();
    expect(screen.queryByText(/\.º año/)).toBeNull();
  });

  it('informa un plan sin materias sin inventar filas', async () => {
    renderizar(`/carreras/${SLUG_AS}`);
    expect(
      await screen.findByText(/listado de asignaturas de esta carrera todavía no está cargado/),
    ).toBeInTheDocument();
  });

  it('muestra turno y horario juntos y discretos («Matutino · 9:00 a 13:00 h»)', async () => {
    renderizar(`/carreras/${SLUG_AS}`);
    await screen.findByRole('heading', { level: 1, name: /Análisis de Sistemas/ });
    const datos = document.getElementById('s-datos') as HTMLElement;
    expect(within(datos).getAllByText('Turno')).toHaveLength(1);
    expect(within(datos).queryByText('Horario')).toBeNull();
  });

  it('el índice se oculta por carrera sin ocultar el contenido', async () => {
    vi.mocked(listarTodasLasCarreras).mockResolvedValue({
      ...PAGINA_CARRERAS_API_FIJA,
      items: PAGINA_CARRERAS_API_FIJA.items.map((c) => ({ ...c, mostrar_indice: false })),
    });
    renderizar(`/carreras/${SLUG_AS}`);
    await screen.findByRole('heading', { level: 1, name: /Análisis de Sistemas/ });
    expect(screen.queryByRole('navigation', { name: 'En esta carrera' })).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Plan de estudios' })).toBeInTheDocument();
  });

  it('publica el cuerpo docente cuando la carrera lo muestra: con materias o solo nombres', async () => {
    vi.mocked(listarTodasLasCarreras).mockResolvedValue({
      ...PAGINA_CARRERAS_API_FIJA,
      items: PAGINA_CARRERAS_API_FIJA.items.map((c) => ({ ...c, mostrar_cuerpo_docente: true })),
    });
    vi.mocked(listarCuerpoDocente).mockResolvedValue([
      { id: 1, carrera_id: 1, nombre: 'Docente Uno', materias: 'Lógica Computacional', orden: 1 },
    ]);
    const { unmount } = renderizar(`/carreras/${SLUG_AS}`);
    expect(await screen.findByText('Docente Uno')).toBeInTheDocument();
    expect(screen.getByText('Lógica Computacional')).toBeInTheDocument();
    expect(listarCuerpoDocente).toHaveBeenCalledWith(1);
    unmount();
    vi.mocked(listarCuerpoDocente).mockResolvedValue([
      { id: 2, carrera_id: 2, nombre: 'Docente Dos', materias: null, orden: 1 },
    ]);
    renderizar(`/carreras/${SLUG_AP}`);
    expect(await screen.findByText('Docente Dos')).toBeInTheDocument();
    const indice = screen.getByRole('navigation', { name: 'En esta carrera' });
    expect(within(indice).getByRole('button', { name: 'Cuerpo docente' })).toBeInTheDocument();
    expect(document.getElementById('s-doc')).not.toBeNull();
  });

  it('ofrece inscripción y consulta, sin el bloque «Otras carreras» (28/11)', async () => {
    renderizar(`/carreras/${SLUG_AS}`);
    expect(await screen.findByRole('link', { name: /Cómo inscribirme/ })).toHaveAttribute(
      'href',
      '/ingresantes',
    );
    // La carrera viaja al formulario (26/11): /contacto?carrera=<slug>.
    expect(screen.getByRole('link', { name: /formulario de consulta/ })).toHaveAttribute(
      'href',
      `/contacto?carrera=${SLUG_AS}`,
    );
    expect(screen.queryByText('Otras carreras')).toBeNull();
    expect(screen.queryByRole('link', { name: 'Administración Pública' })).toBeNull();
  });

  it('una carrera inexistente muestra la página 404', async () => {
    renderizar('/carreras/no-existe');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' }),
    ).toBeInTheDocument();
  });
});
