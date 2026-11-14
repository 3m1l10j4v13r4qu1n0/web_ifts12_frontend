import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useConsulta } from '../../hooks/useConsulta';
import { Flecha } from '../diseno/Kit';
import ModuloNoDisponible from './ModuloNoDisponible';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Tutorías" no se ofrece: esas consultas van solo al correo de la tutora. */
const ASUNTOS = ['Consulta general', 'Ingreso'];

interface FormularioConsultaProps {
  titulo?: string;
  ayuda?: string;
  conAsunto?: boolean;
  conPrivacidad?: boolean;
  etiquetaMensaje?: string;
  /** Variante del pie (fondo oscuro). */
  oscuro?: boolean;
  /** Oculta el título (cuando la página ya lo muestra). */
  sinTitulo?: boolean;
}

interface ErroresCampos {
  nombre?: string;
  correo?: string;
  asunto?: string;
  consulta?: string;
  privacidad?: string;
}

/**
 * Formulario compartido por Contacto y el pie. Corrige el error reproducido en la revisión
 * (13/11): antes la maqueta vaciaba los campos y ocultaba el aviso sin guardar nada.
 * Ahora: valida → envía a `POST /api/v1/contacto` → bloquea reenvíos mientras espera →
 * si falla conserva lo escrito y muestra el error → solo limpia cuando la API confirma,
 * y deja visible el aviso de “consulta registrada” (la API no envía correo).
 */
function FormularioConsulta({
  titulo = '¿Tenés dudas? Escribinos',
  ayuda,
  conAsunto = false,
  conPrivacidad = false,
  etiquetaMensaje = 'Consulta',
  oscuro = false,
  sinTitulo = false,
}: FormularioConsultaProps) {
  const id = useId();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [asunto, setAsunto] = useState('');
  const [consulta, setConsulta] = useState('');
  const [privacidad, setPrivacidad] = useState(false);
  const [errores, setErrores] = useState<ErroresCampos>({});
  const aviso = useRef<HTMLParagraphElement>(null);
  const { enviada, enviando, error, enviarConsulta, limpiarEstado } = useConsulta();
  const habilitado =
    import.meta.env.VITE_CONTACTO_HABILITADO !== undefined
      ? ['true', '1', 'on'].includes(import.meta.env.VITE_CONTACTO_HABILITADO)
      : !import.meta.env.PROD;

  // Limpieza SOLO después de la confirmación de la API; el aviso queda visible.
  useEffect(() => {
    if (!enviada) return;
    setNombre('');
    setCorreo('');
    setAsunto('');
    setConsulta('');
    setPrivacidad(false);
    setErrores({});
    aviso.current?.focus();
  }, [enviada]);

  useEffect(() => {
    if (error) aviso.current?.focus();
  }, [error]);

  function validar(): ErroresCampos {
    const campos: ErroresCampos = {};
    if (nombre.trim() === '') campos.nombre = 'Completá tu nombre';
    if (correo.trim() === '') campos.correo = 'Completá tu correo electrónico';
    else if (!EMAIL_RE.test(correo.trim())) campos.correo = 'Ingresá un correo electrónico válido';
    if (conAsunto && asunto === '') campos.asunto = 'Seleccioná un asunto';
    if (consulta.trim() === '') campos.consulta = `Escribí tu ${etiquetaMensaje.toLowerCase()}`;
    if (conPrivacidad && !privacidad) campos.privacidad = 'Aceptá la política de privacidad';
    return campos;
  }

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!habilitado || enviando) return;
    limpiarEstado();
    const invalidos = validar();
    setErrores(invalidos);
    const primero = Object.keys(invalidos)[0];
    if (primero) {
      document.getElementById(`${id}-${primero}`)?.focus();
      return;
    }
    enviarConsulta({
      nombre: nombre.trim(),
      email: correo.trim(),
      mensaje: asunto ? `${asunto}\n\n${consulta.trim()}` : consulta.trim(),
    });
  }

  function limpiar() {
    setNombre('');
    setCorreo('');
    setAsunto('');
    setConsulta('');
    setPrivacidad(false);
    setErrores({}); // también retira aria-invalid
    limpiarEstado();
  }

  const ErrorCampo = ({ campo }: { campo: keyof ErroresCampos }) =>
    errores[campo] ? (
      <span className="err" id={`${id}-${campo}-error`}>
        {errores[campo]}
      </span>
    ) : null;

  const describir = (campo: keyof ErroresCampos) =>
    errores[campo] ? `${id}-${campo}-error` : undefined;

  const formulario = (
    <form className="form" onSubmit={enviar} noValidate aria-busy={enviando}>
      {!habilitado && (
        <ModuloNoDisponible
          que="el envío de consultas"
          mensaje="El envío de consultas se habilita cuando el recurso esté disponible en el contrato de API."
        />
      )}
      <fieldset disabled={!habilitado || enviando} style={{ border: 0, display: 'grid', gap: 14 }}>
        <legend className="sr">{titulo}</legend>
        <div className="two">
          <label htmlFor={`${id}-nombre`}>
            Nombre y apellido *
            <input
              id={`${id}-nombre`}
              autoComplete="name"
              maxLength={100}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              aria-invalid={errores.nombre ? true : undefined}
              aria-describedby={describir('nombre')}
            />
            <ErrorCampo campo="nombre" />
          </label>
          <label htmlFor={`${id}-correo`}>
            Correo electrónico *
            <input
              id={`${id}-correo`}
              type="email"
              autoComplete="email"
              maxLength={120}
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              aria-invalid={errores.correo ? true : undefined}
              aria-describedby={describir('correo')}
            />
            <ErrorCampo campo="correo" />
          </label>
        </div>
        {conAsunto && (
          <label htmlFor={`${id}-asunto`}>
            Asunto *
            <select
              id={`${id}-asunto`}
              value={asunto}
              onChange={(e) => setAsunto(e.target.value)}
              aria-invalid={errores.asunto ? true : undefined}
              aria-describedby={describir('asunto')}
            >
              <option value="">Seleccionar asunto</option>
              {ASUNTOS.map((opcion) => (
                <option key={opcion}>{opcion}</option>
              ))}
            </select>
            <ErrorCampo campo="asunto" />
          </label>
        )}
        <label htmlFor={`${id}-consulta`}>
          {etiquetaMensaje} *
          <textarea
            id={`${id}-consulta`}
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            aria-invalid={errores.consulta ? true : undefined}
            aria-describedby={describir('consulta')}
          />
          <ErrorCampo campo="consulta" />
        </label>
        {conPrivacidad && (
          <div>
            <label className="chk" htmlFor={`${id}-privacidad`}>
              <input
                id={`${id}-privacidad`}
                type="checkbox"
                checked={privacidad}
                onChange={(e) => setPrivacidad(e.target.checked)}
                aria-invalid={errores.privacidad ? true : undefined}
                aria-describedby={describir('privacidad')}
              />
              <span>
                Acepto la{' '}
                <Link to="/privacidad" className="lnk">
                  política de privacidad
                </Link>{' '}
                *
              </span>
            </label>
            <ErrorCampo campo="privacidad" />
          </div>
        )}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn sm" type="submit" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar consulta'} <Flecha />
          </button>
          <button className="btn sm ghost" type="button" onClick={limpiar}>
            Limpiar
          </button>
        </div>
      </fieldset>
      <p
        ref={aviso}
        tabIndex={-1}
        role={error ? 'alert' : 'status'}
        className={`msg ${enviada || error ? 'on' : ''} ${error ? 'err-msg' : ''}`}
      >
        {error
          ? `No pudimos registrar tu consulta: ${error} Tus datos siguen en el formulario para que vuelvas a intentar.`
          : enviada
            ? 'Consulta registrada. El instituto la verá en su sistema; esta confirmación no implica el envío de un correo.'
            : ''}
      </p>
    </form>
  );

  if (sinTitulo) return formulario;
  return (
    <section aria-label={titulo} className={oscuro ? '' : 'abox'}>
      <h3>{titulo}</h3>
      {ayuda && <p>{ayuda}</p>}
      {formulario}
    </section>
  );
}

export default FormularioConsulta;
