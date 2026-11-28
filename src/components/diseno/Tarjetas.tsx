import { Link } from 'react-router-dom';
import { identidadCarrera, nombreSinPrefijo } from '../../constants/identidadCarreras';
import type { Carrera, Noticia } from '../../types/domain/sitio.types';
import { formatearFechaCorta } from '../../utils/fecha';
import { conModalidad, conTurno } from '../../utils/textos';
import formas from './formas.json';
import Icono from './Icono';
import { Chip, Enlace, type Estilo } from './Kit';

/** Tarjeta de carrera (.cc): sin número (25/11/2026), con turno, modalidad y «Más información». */
export function TarjetaCarrera({ carrera, indice }: { carrera: Carrera; indice: number }) {
  const id = identidadCarrera(carrera.id, carrera.nombre);
  const cursada = [conTurno(carrera.turno), carrera.horario].filter(Boolean).join(' · ');
  return (
    <Link
      to={`/carreras/${carrera.id}`}
      className="cc"
      data-r
      style={{ '--d': `${(indice * 0.08).toFixed(2)}s`, '--c': id.color } as Estilo}
    >
      <span className="glare" />
      <div className="top">
        <span className="ico">
          <Icono nombre={id.icono} tamano={28} grosor={1.8} />
        </span>
      </div>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h3>
          <small className="pre">Tecnicatura Superior en</small>
          {nombreSinPrefijo(carrera.nombre)}
        </h3>
        {carrera.descripcionBreve && <p>{carrera.descripcionBreve}</p>}
      </div>
      <div className="ft">
        <span className="chips-cc">
          <Chip color={id.color}>{cursada || 'Turno pendiente de carga'}</Chip>
          {carrera.modalidad && <Chip color="#1d7aa3">{conModalidad(carrera.modalidad)}</Chip>}
        </span>
        <span className="lnk" style={{ '--c': id.color } as Estilo}>
          Más información <Icono nombre="arrow" tamano={16} grosor={2.2} />
        </span>
      </div>
      <svg className="wave" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true">
        <path d={formas.olaTarjeta1} fill={id.color} opacity=".12" />
        <path d={formas.olaTarjeta2} fill={id.color} opacity=".18" />
      </svg>
    </Link>
  );
}

/** Tarjeta de novedad del listado y de Inicio. */
export function TarjetaNovedad({ noticia, indice = 0 }: { noticia: Noticia; indice?: number }) {
  return (
    <Link
      to={`/noticias/${noticia.id}`}
      className="ncard"
      data-r
      style={{ '--d': `${(Math.min(indice, 8) * 0.06).toFixed(2)}s` } as Estilo}
    >
      <div className="ph">
        {noticia.imagenUrl && <img src={noticia.imagenUrl} alt="" loading="lazy" />}
      </div>
      <div className="bd">
        <small>
          {[noticia.categoria, noticia.fecha ? formatearFechaCorta(noticia.fecha) : '']
            .filter(Boolean)
            .join(' · ')}
        </small>
        <h3>{noticia.titulo}</h3>
        {noticia.resumen && <p>{noticia.resumen}</p>}
        <span className="lnk">
          Leer nota <Icono nombre="arrow" tamano={16} grosor={2.2} />
        </span>
      </div>
    </Link>
  );
}

export interface DatosAcceso {
  titulo: string;
  detalle: string;
  href: string;
  icono: string;
  color: string;
}

/** Acceso rápido (.q). */
export function AccesoRapido({ datos, indice }: { datos: DatosAcceso; indice: number }) {
  return (
    <Enlace
      href={datos.href}
      className="q"
      style={{ '--d': `${(indice * 0.06).toFixed(2)}s`, '--c': datos.color } as Estilo}
    >
      <span className="bi">
        <Icono nombre={datos.icono} />
      </span>
      <span>
        <b>{datos.titulo}</b>
        <small>{datos.detalle}</small>
      </span>
    </Enlace>
  );
}
