import { screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarDocumentos } from '../api/services/contenido.service';
import { TEXTO_MATERIAS } from '../components/ui/ContenidoAcademico';
import CarreraDetallePage from '../pages/CarreraDetallePage';
import { PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/carrera.service');
vi.mock('../api/services/contenido.service', () => ({
  listarMateriasPublicas: vi.fn().mockResolvedValue([]),
  obtenerPlanPublico: vi.fn().mockResolvedValue({ id: 1, materias: [] }),
  listarDocumentos: vi.fn().mockResolvedValue([]),
}));

const listarTodasLasCarrerasMock = vi.mocked(listarTodasLasCarreras);
const listarDocumentosMock = vi.mocked(listarDocumentos);
const A_CONFIRMAR = 'A confirmar por el instituto';

/** El slug sale del nombre real de la fila 1: `Tecnicatura Superior en Análisis de Sistemas`. */
const SLUG_ANALISIS = 'analisis-de-sistemas';
/** La fila 2 trae todos los opcionales en `null`, como el backend. */
const SLOG_ADMINISTRACION = 'administracion-publica';

function renderizarConRuta(ruta: string) {
  return renderConRouter(
    <Routes>
      <Route path="/carreras/:id" element={<CarreraDetallePage />} />
    </Routes>,
    { ruta },
  );
}

describe('CarreraDetallePage', () => {
  beforeEach(() => {
    listarTodasLasCarrerasMock.mockReset();
    listarTodasLasCarrerasMock.mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
    listarDocumentosMock.mockReset();
    listarDocumentosMock.mockResolvedValue([]);
  });

  it('muestra la ficha de la carrera solicitada', async () => {
    renderizarConRuta(`/carreras/${SLOG_ADMINISTRACION}`);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Tecnicatura Superior en Administración Pública',
      }),
    ).toBeInTheDocument();
    // La modalidad viene del backend, no de una etiqueta fija: sin dato se aclara que la
    // confirma el instituto, sin inventarla.
    expect(screen.getByText(`Modalidad: ${A_CONFIRMAR.toLowerCase()}`)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Plan de estudios' })).toBeInTheDocument();
  });

  it('muestra la descripción que devuelve el backend', async () => {
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    expect(await screen.findByText(/desarrollo de software/)).toBeInTheDocument();
  });

  it('muestra turno, horario y modalidad cargados en la carrera', async () => {
    const [primera, ...resto] = PAGINA_CARRERAS_API_FIJA.items;
    listarTodasLasCarrerasMock.mockResolvedValue({
      ...PAGINA_CARRERAS_API_FIJA,
      items: [
        { ...primera, turno: 'Vespertino', horario: '18:30 a 22:30 h', modalidad: 'Híbrida' },
        ...resto,
      ],
    });
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    expect(await screen.findByText('Turno: vespertino')).toBeInTheDocument();
    expect(screen.getByText('Horario: 18:30 a 22:30 h')).toBeInTheDocument();
    expect(screen.getByText('Modalidad: híbrida')).toBeInTheDocument();
    expect(screen.queryByText(/nocturn/i)).not.toBeInTheDocument();
  });

  it('muestra los datos oficiales reales del backend', async () => {
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    const datos = await screen.findByRole('region', { name: 'Datos oficiales' });
    expect(within(datos).getByText('Técnico Superior en Análisis de Sistemas')).toBeInTheDocument();
    expect(within(datos).getByText('3 años')).toBeInTheDocument();
    expect(within(datos).getByText('RS-2023-6336-GCABA-MEDGC')).toBeInTheDocument();
    expect(within(datos).getAllByText(A_CONFIRMAR)).toHaveLength(2);
  });

  it('marca PENDIENTE en los datos oficiales que el backend trae en null', async () => {
    renderizarConRuta(`/carreras/${SLOG_ADMINISTRACION}`);

    const datos = await screen.findByRole('region', { name: 'Datos oficiales' });
    // Sin título ni resolución no se inventa ningún valor oficial; turno y modalidad sin
    // cargar se aclaran como "a confirmar".
    expect(within(datos).getAllByText('PENDIENTE')).toHaveLength(2);
    expect(within(datos).getAllByText(A_CONFIRMAR)).toHaveLength(2);
    expect(within(datos).getByText('5 cuatrimestres')).toBeInTheDocument();
  });

  it('ofrece el índice "En esta carrera" con anclas a cada bloque', async () => {
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    const indice = await screen.findByRole('navigation', { name: 'En esta carrera' });
    expect(within(indice).getByRole('link', { name: 'Presentación' })).toHaveAttribute(
      'href',
      '#presentacion',
    );
    expect(
      within(indice).getByRole('link', { name: 'Materias y correlatividades' }),
    ).toHaveAttribute('href', '#materias-y-correlatividades');
    // "Programas" se quitó por pedido del instituto.
    expect(within(indice).getAllByRole('link')).toHaveLength(6);
    expect(within(indice).queryByRole('link', { name: 'Programas' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Programas' })).not.toBeInTheDocument();
  });

  it('informa un plan sin materias cargadas sin inventar filas', async () => {
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);
    expect(
      await screen.findByText(/El listado de asignaturas de esta carrera todavía no está cargado/),
    ).toBeInTheDocument();
    expect(screen.getByText(TEXTO_MATERIAS)).toBeInTheDocument();
  });

  it('permite descargar el plan oficial incorporado y conserva pendientes no recibidos', async () => {
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);
    expect(await screen.findByRole('link', { name: 'Descargar plan (PDF)' })).toHaveAttribute(
      'href',
      '/documentos/plan-as.pdf',
    );
    expect(
      await screen.findByText(
        'El archivo de la resolución de aprobación se publica cuando esté disponible.',
      ),
    ).toBeInTheDocument();
  });

  it('usa los documentos administrados desde el panel', async () => {
    const base = {
      descripcion: null,
      seccion: 'carreras',
      carrera_id: 1,
      plan_estudio_id: null,
      fecha_actualizacion: null,
      archivo: {
        id: 7,
        nombre_original: 'resolucion.pdf',
        tipo_mime: 'application/pdf',
        tamano_bytes: 2048,
        url: '/api/v1/archivos/7/resolucion.pdf',
      },
    };
    listarDocumentosMock.mockResolvedValue([
      {
        ...base,
        id: 1,
        titulo: 'Plan de estudios',
        tipo: 'plan',
        orden: 1,
        url: '/api/v1/archivos/7/resolucion.pdf',
      },
      {
        ...base,
        id: 2,
        titulo: 'Resolución de aprobación del plan',
        tipo: 'resolucion',
        orden: 2,
        url: '/api/v1/archivos/7/resolucion.pdf',
      },
    ]);
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    expect(await screen.findByText('Resolución de aprobación del plan')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Descargar plan (PDF)' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Descargar/ })).toHaveLength(2);
    expect(listarDocumentosMock).toHaveBeenCalledWith({ seccion: 'carreras', carrera_id: 1 });
  });

  it('enlaza a la inscripción oficial atenuada mientras no haya URL', async () => {
    renderizarConRuta(`/carreras/${SLOG_ADMINISTRACION}`);

    expect(await screen.findByText('¿Querés inscribirte?')).toBeInTheDocument();
    expect(
      screen.getByText('El enlace oficial se publica cuando esté disponible.'),
    ).toBeInTheDocument();
  });

  it('lista las otras carreras', async () => {
    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    expect(
      await screen.findByRole('link', { name: 'Tecnicatura Superior en Administración Pública' }),
    ).toBeInTheDocument();
  });

  it('muestra la página 404 para un id inexistente', async () => {
    renderizarConRuta('/carreras/inexistente');

    expect(await screen.findByText(/página no encontrada/i)).toBeInTheDocument();
  });

  it('muestra el estado de carga antes de resolver la consulta', () => {
    listarTodasLasCarrerasMock.mockReturnValue(new Promise(() => undefined));

    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('muestra el error normalizado con opción de reintentar', async () => {
    listarTodasLasCarrerasMock.mockRejectedValue({
      status: 0,
      mensaje: 'Ocurrió un error inesperado.',
    });

    renderizarConRuta(`/carreras/${SLUG_ANALISIS}`);

    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar la carrera.');
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });
});
