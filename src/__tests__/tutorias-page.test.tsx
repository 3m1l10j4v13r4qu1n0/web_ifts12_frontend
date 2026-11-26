import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TutoriasPage from '../pages/TutoriasPage';
import { renderConRouter } from '../test-utils';

describe('TutoriasPage (revisión del 26/11)', () => {
  it('muestra los tres párrafos y la foto, cargados en Datos del sitio', async () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    expect(screen.getByRole('heading', { level: 1, name: 'Tutoría' })).toBeInTheDocument();
    expect(await screen.findByText(/tiene como propósito acompañar/)).toBeInTheDocument();
    expect(screen.getByText(/A través del trabajo articulado/)).toBeInTheDocument();
    expect(screen.getByText(/constituye así un espacio/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Acompañamiento tutorial' })).toBeInTheDocument();
  });

  it('no afirma que el correo esté en Alumnos mientras esté a confirmar ni publica datos personales', async () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    expect(await screen.findByText(/a confirmar por el instituto/)).toBeInTheDocument();
    expect(
      screen.queryByText(/El correo institucional de Tutoría está en la sección Alumnos/),
    ).toBeNull();
    expect(screen.queryByText(/clara\.moroni|Clara Moroni/)).toBeNull();
  });

  it('no promete un repositorio público: deriva los materiales al Campus Virtual', async () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    expect(await screen.findByRole('link', { name: 'Campus Virtual' })).toHaveAttribute(
      'target',
      '_blank',
    );
    expect(screen.queryByText(/Recursos de orientación|descargables/)).toBeNull();
  });
});
