import { useEffect, useMemo, useState } from 'react';
import { mapNovedadesApiANoticias } from '../../api/mappers/novedad.mapper';
import { ENLACES } from '../../constants/enlaces';
import { identidadCarrera } from '../../constants/identidadCarreras';
import { useCarreras } from '../../hooks/useCarreras';
import { useNovedades } from '../../hooks/useNovedades';
import Icono from './Icono';
import { Enlace, type Estilo, movimientoReducido } from './Kit';

/**
 * Esferas flotantes con información del sitio, a modo de aviso (pedido de Edith, 16/11/2026).
 * Muestran datos reales que ya llegan de la API (carreras, turnos, novedades) y accesos
 * fijos del sitio; van rotando al azar. No inventan contenido: si no hay datos, muestran
 * solo los accesos fijos.
 */

export interface Destacado {
  id: string;
  eyebrow: string;
  texto: string;
  detalle?: string;
  href: string;
}

const INTERVALO_MS = 5200;

function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

const recortar = (texto: string, max: number) =>
  texto.length <= max ? texto : `${texto.slice(0, max - 1).trimEnd()}…`;

/** Junta los datos destacados del sitio a partir de la API y de los enlaces confirmados. */
export function useDestacados(): Destacado[] {
  const { carreras } = useCarreras();
  const { novedades } = useNovedades();
  return useMemo(() => {
    const lista: Destacado[] = [];
    if (carreras.length) {
      lista.push({
        id: 'oferta',
        eyebrow: 'Oferta académica',
        texto: `${carreras.length} tecnicaturas`,
        detalle: 'Educación pública',
        href: '/carreras',
      });
    }
    for (const carrera of carreras) {
      if (!carrera.turno) continue;
      const id = identidadCarrera(carrera.id, carrera.nombre);
      lista.push({
        id: `carrera-${carrera.id}`,
        eyebrow: id.corto,
        texto: `Turno ${carrera.turno.toLowerCase()}`,
        detalle: carrera.horario ?? undefined,
        href: `/carreras/${carrera.id}`,
      });
    }
    if (carreras.some((c) => c.modalidad?.toLowerCase().startsWith('híbrida'))) {
      lista.push({
        id: 'modalidad',
        eyebrow: 'Modalidad',
        texto: 'Híbrida',
        detalle: 'Presencial y virtual',
        href: '/carreras',
      });
    }
    if (ENLACES.inscripcion) {
      lista.push({
        id: 'preinscripcion',
        eyebrow: 'Preinscripción',
        texto: 'Inscribite online',
        detalle: 'Portal de la Ciudad',
        href: ENLACES.inscripcion,
      });
    }
    if (ENLACES.moodle) {
      lista.push({
        id: 'campus',
        eyebrow: 'Campus virtual',
        texto: 'Seguí tu cursada',
        detalle: 'Aulas virtuales',
        href: ENLACES.moodle,
      });
    }
    lista.push({
      id: 'tutorias',
      eyebrow: 'Tutorías',
      texto: 'Te acompañamos',
      detalle: 'Escribile a la tutora',
      href: '/tutorias',
    });
    const ultima = mapNovedadesApiANoticias(novedades).sort((a, b) =>
      (b.fecha || '').localeCompare(a.fecha || ''),
    )[0];
    if (ultima) {
      lista.push({
        id: `novedad-${ultima.id}`,
        eyebrow: 'Novedad',
        texto: recortar(ultima.titulo, 40),
        href: `/noticias/${ultima.id}`,
      });
    }
    return lista;
  }, [carreras, novedades]);
}

type Variante = 'celeste' | 'verde';

/** Una esfera: enlace al dato que muestra; rota sola y se detiene con el mouse o el foco. */
export function EsferaInfo({
  destacados,
  variante,
  desfase = 0,
  className = '',
  style,
}: {
  destacados: Destacado[];
  variante: Variante;
  desfase?: number;
  className?: string;
  style?: Estilo;
}) {
  // El orden lo mezcla una sola vez el par de esferas: así nunca muestran lo mismo a la vez.
  const orden = destacados;
  const [indice, setIndice] = useState(desfase);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    if (pausa || orden.length < 2 || movimientoReducido()) return;
    const t = window.setInterval(() => setIndice((i) => i + 1), INTERVALO_MS);
    return () => window.clearInterval(t);
  }, [pausa, orden.length]);

  if (orden.length === 0) return null;
  const actual = orden[indice % orden.length];

  return (
    <Enlace
      href={actual.href}
      className={`esfera esfera-${variante} ${className}`}
      style={style}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onBlur={() => setPausa(false)}
      aria-label={[actual.eyebrow, actual.texto, actual.detalle].filter(Boolean).join(': ')}
    >
      <span className="esfera-brillo" aria-hidden="true" />
      <span key={actual.id} className="esfera-txt" aria-hidden="true">
        <small>{actual.eyebrow}</small>
        <b>{actual.texto}</b>
        {actual.detalle && <em>{actual.detalle}</em>}
        <i>
          <Icono nombre="arrow" tamano={14} grosor={2.4} />
        </i>
      </span>
    </Enlace>
  );
}

/** Par de esferas (celeste y verde) que muestran datos distintos a la vez. */
export function EsferasInfo({ className = '' }: { className?: string }) {
  const datos = useDestacados();
  const destacados = useMemo(() => mezclar(datos), [datos]);
  if (destacados.length === 0) return null;
  const mitad = Math.max(1, Math.floor(destacados.length / 2));
  return (
    <div className={`esferas ${className}`}>
      <span className="dashring esfera-anillo" aria-hidden="true" />
      <EsferaInfo destacados={destacados} variante="celeste" />
      <EsferaInfo destacados={destacados} variante="verde" desfase={mitad} />
    </div>
  );
}
