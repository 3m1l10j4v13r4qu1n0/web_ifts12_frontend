import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos } from '../api/services/contenido.service';
import TutoriasPage from '../pages/TutoriasPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

function renderizar() {
  return renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
}

describe('TutoriasPage', () => {
  beforeEach(() => {
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('muestra los tres párrafos institucionales y la imagen', () => {
    renderizar();
    expect(screen.getByRole('heading', { level: 1, name: 'Tutorías' })).toBeInTheDocument();
    expect(
      screen.getByText(/tiene como propósito acompañar a las y los estudiantes/),
    ).toBeInTheDocument();
    expect(screen.getByText(/favorecer la permanencia y el egreso/)).toBeInTheDocument();
    expect(screen.getByText(/comunidad institucional más cercana e inclusiva/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /tutora y un estudiante/ })).toBeInTheDocument();
  });

  it('ofrece solo el correo de la tutora con el asunto indicado', () => {
    renderizar();
    const enlace = screen.getByRole('link', { name: 'Escribir a Tutorías' });
    expect(enlace).toHaveAttribute(
      'href',
      `mailto:clara.moroni@bue.edu.ar?subject=${encodeURIComponent('Sitio Web - Tutorías - Tu Nombre y Apellido')}`,
    );
    expect(screen.getByText(/“Sitio Web - Tutorías - Tu Nombre y Apellido”/)).toBeInTheDocument();
    expect(screen.getByText(/año y la carrera/)).toBeInTheDocument();
  });

  it('no publica días ni horarios ni formulario de consulta', () => {
    renderizar();
    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.queryByText(/horario/i)).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('copia el correo al portapapeles', async () => {
    const usuario = userEvent.setup();
    const escribir = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: escribir },
      configurable: true,
    });
    renderizar();
    await usuario.click(screen.getByRole('button', { name: 'Copiar correo' }));
    expect(escribir).toHaveBeenCalledWith('clara.moroni@bue.edu.ar');
    expect(await screen.findByText('Correo copiado')).toBeInTheDocument();
  });

  it('muestra el material de apoyo vacío sin contenido falso', async () => {
    renderizar();
    expect(
      await screen.findByText(
        'El material de apoyo se publica cuando el instituto lo cargue desde el panel.',
      ),
    ).toBeInTheDocument();
  });
});
