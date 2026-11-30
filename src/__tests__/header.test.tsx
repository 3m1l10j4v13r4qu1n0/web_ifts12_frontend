import { fireEvent, screen, within } from '@testing-library/react';
import { useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarFaqs } from '../api/services/contenido.service';
import { listarNovedades } from '../api/services/novedad.service';
import Header from '../components/layout/Header';
import { MENU_PRINCIPAL } from '../constants/navegacion';
import {
  FAQS_API_FIJA,
  NOVEDADES_API_FIJA,
  PAGINA_CARRERAS_API_FIJA,
  renderConRouter,
} from '../test-utils';
import type { NovedadApi } from '../types/api/novedad.types';

vi.mock('../api/services/carrera.service');
vi.mock('../api/services/novedad.service');
vi.mock('../api/services/contenido.service');

function RutaActual() {
  const ruta = useLocation();
  return <output data-testid="ruta">{ruta.pathname + ruta.search}</output>;
}

function renderizar() {
  return renderConRouter(
    <>
      <Header />
      <RutaActual />
    </>,
  );
}

describe('Header (diseño aprobado)', () => {
  beforeEach(() => {
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
    vi.mocked(listarNovedades)
      .mockReset()
      .mockResolvedValue(NOVEDADES_API_FIJA as NovedadApi[]);
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
  });

  it('enlaza la marca a Inicio y muestra el menú Inicio → Institucional → Carreras → … (28/11)', () => {
    renderizar();
    expect(screen.getByRole('link', { name: 'IFTS N°12 — Inicio' })).toHaveAttribute('href', '/');
    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    // Institucional es un botón con desplegable; el resto, enlaces.
    expect(within(nav).getByRole('button', { name: 'Institucional' })).toBeInTheDocument();
    const enlaces = MENU_PRINCIPAL.filter((i) => i.href !== '/institucional').map((item) =>
      within(nav).getByRole('link', { name: item.etiqueta }),
    );
    expect(enlaces).toHaveLength(5);
    expect(MENU_PRINCIPAL.map((i) => i.etiqueta)).toEqual([
      'Inicio',
      'Institucional',
      'Carreras',
      'Novedades',
      'Preguntas Frecuentes',
      'Contacto',
    ]);
    const secundario = screen.getByRole('navigation', { name: 'Comunidad del instituto' });
    expect(
      within(secundario)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Ingresantes', 'Alumnos', 'Docentes', 'Graduados']);
    // Ni «Cómo Ingresar» ni accesos directos a SIU/Campus en la cabecera (28/11).
    expect(within(secundario).queryByRole('link', { name: /Ingresar|SIU|Campus/ })).toBeNull();
  });

  it('abre Institucional con clic y teclado, con sus apartados agrupados, y cierra con Escape', async () => {
    renderizar();
    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    const boton = within(nav).getByRole('button', { name: 'Institucional' });
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(boton.getAttribute('aria-controls') ?? '') as HTMLElement;
    expect(
      within(panel)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual([
      'Ver todo Institucional',
      'Autoridades',
      'Equipo pedagógico',
      'Equipo de Bedelía',
      'Consejo de Convivencia',
      'Normativa y documentos',
    ]);
    expect(
      within(panel).queryByRole('link', { name: /Régimen de Convivencia|Enlaces/ }),
    ).toBeNull();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(boton);
  });

  it('arma el menú de Carreras con las carreras de la API', async () => {
    renderizar();
    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    expect(await within(nav).findByRole('link', { name: /^Análisis de Sistemas/ })).toHaveAttribute(
      'href',
      '/carreras/analisis-de-sistemas',
    );
  });

  it('el botón del menú móvil expone aria-expanded y aria-controls', () => {
    renderizar();
    const boton = screen.getByRole('button', { name: 'Abrir menú' });
    expect(boton).toHaveAttribute('aria-controls', 'menu-principal-mobile');
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('menu-principal-mobile')).toHaveAttribute('inert');
    fireEvent.click(boton);
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(document.getElementById('menu-principal-mobile')).not.toHaveAttribute('inert');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveFocus();
  });

  it('el buscador abre un diálogo, busca en datos de la API y devuelve el foco al cerrar', async () => {
    renderizar();
    const abrir = screen.getByRole('button', { name: /Buscar/ });
    fireEvent.click(abrir);
    const dialogo = screen.getByRole('dialog', { name: 'Buscar en el sitio' });
    const campo = within(dialogo).getByRole('combobox');
    fireEvent.change(campo, { target: { value: 'sistemas' } });
    expect(
      await within(dialogo).findByRole('option', { name: /Análisis de Sistemas/ }),
    ).toBeInTheDocument();
    fireEvent.keyDown(campo, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(abrir).toHaveFocus();
  });

  it('Enter abre el resultado seleccionado y sin resultados lo avisa', async () => {
    renderizar();
    fireEvent.click(screen.getByRole('button', { name: /Buscar/ }));
    const campo = screen.getByRole('combobox');
    fireEvent.change(campo, { target: { value: 'inscripciones abiertas' } });
    await screen.findByRole('option', { name: /Inscripciones abiertas/ });
    fireEvent.keyDown(campo, { key: 'Enter' });
    expect(screen.getByTestId('ruta')).toHaveTextContent(
      '/noticias/inscripciones-abiertas-para-el-ciclo-lectivo-2026',
    );
    fireEvent.click(screen.getByRole('button', { name: /Buscar/ }));
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'zzzz' } });
    expect(within(screen.getByRole('dialog')).getByRole('status')).toHaveTextContent(
      'Sin resultados',
    );
  });

  it('Ctrl+K abre el buscador', () => {
    renderizar();
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.getByRole('dialog', { name: 'Buscar en el sitio' })).toBeInTheDocument();
  });
});
