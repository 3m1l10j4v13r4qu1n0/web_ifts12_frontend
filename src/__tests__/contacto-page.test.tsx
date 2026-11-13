import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ContactoPage from '../pages/ContactoPage';
import { renderConRouter } from '../test-utils';

const renderizar = () => renderConRouter(<ContactoPage />, { ruta: '/contacto' });

describe('ContactoPage', () => {
  it('muestra domicilio y horario validados por el instituto', () => {
    renderizar();
    const datos = screen.getByRole('region', { name: 'Datos institucionales' });
    expect(within(datos).getByText('Misiones 26, Ciudad de Buenos Aires')).toBeInTheDocument();
    expect(
      within(datos).getByText(/Lunes a viernes de 9:00 a 13:00 h y de 18:30 a 22:30 h/),
    ).toBeInTheDocument();
    expect(screen.queryByText(/nocturn/i)).toBeNull();
  });

  it('mantiene el formulario con asunto y privacidad, sin la opción Tutorías', () => {
    renderizar();
    expect(screen.getByRole('heading', { name: 'Escribinos' })).toBeInTheDocument();
    const asunto = screen.getByLabelText('Asunto');
    expect(within(asunto).queryByRole('option', { name: 'Tutorías' })).toBeNull();
    expect(screen.getByLabelText('Acepto la política de privacidad')).toBeInTheDocument();
  });

  it('muestra el mapa de la zona y el transporte cercano', () => {
    renderizar();
    expect(screen.getByTitle(/Mapa de referencia de la zona de Once/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Cómo llegar/ })).toHaveAttribute('target', '_blank');
    const colectivos = screen.getByRole('list', { name: 'Líneas de colectivo cercanas' });
    expect(within(colectivos).getAllByRole('listitem')).toHaveLength(36);
    expect(screen.getByText('Línea H: estación Plaza Once')).toBeInTheDocument();
  });

  it('responde cómo contactar a tutorías con el correo de la tutora', () => {
    renderizar();
    expect(
      screen.getByRole('button', { name: '¿Cómo contacto al equipo de tutorías?' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Escribí a la tutora' })).toHaveAttribute(
      'href',
      '/tutorias',
    );
  });
});
