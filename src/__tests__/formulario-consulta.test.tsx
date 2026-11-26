import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registrarConsulta } from '../api/services/contacto.service';
import FormularioConsulta from '../components/ui/FormularioConsulta';

vi.mock('../api/services/contacto.service');

function renderizar(props: Parameters<typeof FormularioConsulta>[0] = {}) {
  return render(
    <MemoryRouter>
      <FormularioConsulta {...props} />
    </MemoryRouter>,
  );
}

const nombre = () => screen.getByLabelText(/Nombre y apellido/);
const correo = () => screen.getByLabelText(/Correo electrónico/);
const mensaje = () => screen.getByLabelText(/Consulta \*/);
const enviar = () => fireEvent.click(screen.getByRole('button', { name: /Enviar consulta/ }));

function completar() {
  fireEvent.change(nombre(), { target: { value: 'Ana Prueba' } });
  fireEvent.change(correo(), { target: { value: 'ana@example.invalid' } });
  fireEvent.change(mensaje(), { target: { value: 'Consulta de prueba' } });
}

describe('FormularioConsulta', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_CONTACTO_HABILITADO', 'true');
    vi.mocked(registrarConsulta).mockReset().mockResolvedValue();
  });
  afterEach(() => vi.unstubAllEnvs());

  it('valida los obligatorios, marca aria-invalid y lleva el foco al primer error', () => {
    renderizar();
    enviar();
    expect(screen.getByText('Completá tu nombre')).toBeInTheDocument();
    expect(screen.getByText('Completá tu correo electrónico')).toBeInTheDocument();
    expect(screen.getByText('Escribí tu consulta')).toBeInTheDocument();
    expect(nombre()).toHaveAttribute('aria-invalid', 'true');
    expect(nombre()).toHaveAttribute('aria-describedby');
    expect(nombre()).toHaveFocus();
    expect(registrarConsulta).not.toHaveBeenCalled();
  });

  it('rechaza un correo electrónico inválido', () => {
    renderizar();
    fireEvent.change(correo(), { target: { value: 'correo-invalido' } });
    enviar();
    expect(screen.getByText('Ingresá un correo electrónico válido')).toBeInTheDocument();
  });

  it('limpia los campos solo después de que la API confirma y deja visible el aviso', async () => {
    let resolver: () => void = () => undefined;
    vi.mocked(registrarConsulta).mockImplementation(() => new Promise<void>((r) => (resolver = r)));
    renderizar();
    completar();
    enviar();
    // Mientras espera, los datos siguen y el envío queda bloqueado.
    expect(nombre()).toHaveValue('Ana Prueba');
    expect(screen.getByRole('button', { name: /Enviando/ })).toBeDisabled();
    await act(async () => resolver());
    const aviso = await screen.findByText(/Consulta registrada/);
    expect(aviso).toHaveTextContent('no implica el envío de un correo');
    expect(aviso).toHaveAttribute('role', 'status');
    expect(nombre()).toHaveValue('');
    expect(mensaje()).toHaveValue('');
    expect(registrarConsulta).toHaveBeenCalledWith({
      nombre: 'Ana Prueba',
      email: 'ana@example.invalid',
      mensaje: 'Consulta de prueba',
    });
  });

  it('no registra dos veces con doble clic', async () => {
    renderizar();
    completar();
    const boton = screen.getByRole('button', { name: /Enviar consulta/ });
    fireEvent.click(boton);
    fireEvent.click(boton);
    await screen.findByText(/Consulta registrada/);
    expect(registrarConsulta).toHaveBeenCalledTimes(1);
  });

  it('si la API falla conserva lo escrito y muestra el error real', async () => {
    vi.mocked(registrarConsulta).mockRejectedValue(new Error('El servidor no respondió.'));
    renderizar();
    completar();
    enviar();
    const alerta = await screen.findByRole('alert');
    expect(alerta).toHaveTextContent('No pudimos registrar tu consulta');
    expect(alerta).toHaveTextContent('Tus datos siguen en el formulario');
    expect(nombre()).toHaveValue('Ana Prueba');
    expect(mensaje()).toHaveValue('Consulta de prueba');
    expect(screen.queryByText(/Consulta registrada/)).toBeNull();
  });

  it('Limpiar vacía los campos y retira aria-invalid', () => {
    renderizar({ conAsunto: true, etiquetaMensaje: 'Mensaje' });
    enviar();
    expect(nombre()).toHaveAttribute('aria-invalid', 'true');
    fireEvent.change(nombre(), { target: { value: 'Algo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Limpiar' }));
    expect(nombre()).toHaveValue('');
    expect(nombre()).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByText('Completá tu nombre')).toBeNull();
  });

  it('en Contacto valida el asunto, informa el uso de datos sin exigir aceptar una política pendiente', async () => {
    renderizar({
      conAsunto: true,
      avisoDatos: 'Guardamos tu nombre, tu correo y tu mensaje solo para responder la consulta.',
      etiquetaMensaje: 'Mensaje',
    });
    const asunto = screen.getByLabelText(/Asunto/);
    expect(screen.queryByRole('option', { name: /Tutor/ })).toBeNull();
    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(screen.getByRole('link', { name: 'Ver aviso de privacidad' })).toHaveAttribute(
      'href',
      '/privacidad',
    );
    enviar();
    expect(screen.getByText('Seleccioná un asunto')).toBeInTheDocument();
    fireEvent.change(nombre(), { target: { value: 'Ana' } });
    fireEvent.change(correo(), { target: { value: 'ana@example.invalid' } });
    fireEvent.change(asunto, { target: { value: 'Ingreso' } });
    fireEvent.change(screen.getByLabelText(/Mensaje \*/), { target: { value: 'Hola' } });
    enviar();
    await waitFor(() =>
      expect(registrarConsulta).toHaveBeenCalledWith({
        nombre: 'Ana',
        email: 'ana@example.invalid',
        asunto: 'Ingreso',
        mensaje: 'Hola',
      }),
    );
  });

  it('conserva la carrera de origen en el asunto (Consultar por esta carrera)', async () => {
    renderizar({
      conAsunto: true,
      contexto: 'Carrera: Tecnicatura Superior en Gestión Parlamentaria',
      etiquetaMensaje: 'Mensaje',
    });
    expect(screen.getByText(/Consulta sobre:/)).toHaveTextContent(
      'Tecnicatura Superior en Gestión Parlamentaria',
    );
    fireEvent.change(nombre(), { target: { value: 'Ana' } });
    fireEvent.change(correo(), { target: { value: 'ana@example.invalid' } });
    fireEvent.change(screen.getByLabelText(/Asunto/), { target: { value: 'Ingreso' } });
    fireEvent.change(screen.getByLabelText(/Mensaje \*/), { target: { value: 'Hola' } });
    enviar();
    await waitFor(() =>
      expect(registrarConsulta).toHaveBeenCalledWith(
        expect.objectContaining({
          asunto: 'Ingreso · Carrera: Tecnicatura Superior en Gestión Parlamentaria',
        }),
      ),
    );
  });
});

describe('FormularioConsulta sin contrato de contacto', () => {
  beforeEach(() => vi.mocked(registrarConsulta).mockReset());
  afterEach(() => vi.unstubAllEnvs());
  it('avisa, deshabilita los campos y no envía', () => {
    vi.stubEnv('VITE_CONTACTO_HABILITADO', 'false');
    renderizar();
    expect(nombre()).toBeDisabled();
    fireEvent.submit(nombre().closest('form') as HTMLFormElement);
    expect(registrarConsulta).not.toHaveBeenCalled();
  });
});
