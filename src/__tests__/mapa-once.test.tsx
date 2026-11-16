import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MapaOnce } from '../components/diseno/MapaOnce';

describe('MapaOnce', () => {
  it('describe la ubicación para lectores de pantalla y muestra la dirección', () => {
    render(<MapaOnce />);
    const mapa = screen.getByRole('img', { name: /Misiones 26/ });
    expect(mapa).toHaveAccessibleName(expect.stringContaining('Plaza Miserere'));
    expect(mapa).toHaveTextContent('IFTS N.º 12');
    expect(mapa).toHaveTextContent('Misiones 26');
    expect(mapa).toHaveTextContent('AV. RIVADAVIA');
  });
});
