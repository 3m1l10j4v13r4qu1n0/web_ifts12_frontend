import { Link } from 'react-router-dom';
import type { Carrera } from '../../types/domain/sitio.types';

interface CardCarreraProps {
  carrera: Carrera;
}

function CardCarrera({ carrera }: CardCarreraProps) {
  return (
    <article className="tarjeta-elevable relative flex h-full flex-col overflow-hidden rounded-xl border border-borde-suave bg-white p-6 shadow-suave hover:border-acento-200">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-acento-600 via-celeste-400 to-turquesa-400"
      />
      <h3 className="text-lg font-semibold text-texto">{carrera.nombre}</h3>
      {/* Turno y horario desde el panel (devolución de Edith); sin dato no se inventa. */}
      {carrera.turno !== undefined && (
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-acento-700">
          Turno {carrera.turno.toLowerCase()}
          {carrera.horario !== undefined && ` · ${carrera.horario}`}
        </p>
      )}
      <p className="mt-2 flex-1 text-sm text-texto-suave">{carrera.descripcionBreve}</p>
      <Link
        to={`/carreras/${carrera.id}`}
        className="mt-4 inline-flex min-h-11 items-center font-medium text-acento-700 underline underline-offset-2"
        aria-label={`Ver carrera: ${carrera.nombre}`}
      >
        Ver carrera →
      </Link>
    </article>
  );
}

export default CardCarrera;
