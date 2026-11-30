import { Link } from 'react-router-dom';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  type Estilo,
  Nota,
  PENDIENTE_CARGA,
  SubNav,
} from '../components/diseno/Kit';
import { SUBSECCIONES_INSTITUCIONAL } from '../constants/navegacion';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useDocumentos, usePersonas } from '../hooks/useContenidoPublico';
import type { PersonaApi } from '../types/api/contenido.schema';

/**
 * Equipo pedagógico en el orden pedido por el instituto (25/11/2026): Asesora Pedagógica,
 * Tutora, Jefes de Trabajos Prácticos y Ayudantes de Trabajos Prácticos.
 */
const GRUPOS_PEDAGOGICO: { id: string; titulo: string; color: string; filtro?: RegExp }[] = [
  { id: 'equipo_pedagogico', titulo: 'Asesora Pedagógica', color: '#1d7aa3', filtro: /asesor/i },
  { id: 'equipo_pedagogico', titulo: 'Tutora', color: '#2f61d6', filtro: /tutor/i },
  { id: 'jtp', titulo: 'Jefes de Trabajos Prácticos (JTP)', color: '#123d80' },
  { id: 'atp', titulo: 'Ayudantes de Trabajos Prácticos (ATP)', color: '#4aa3d4' },
];
const COLORES_AUTORIDADES = ['#2f61d6', '#1d7aa3', '#123d80'];
const PARTICULAS = new Set(['de', 'del', 'la', 'las', 'los', 'di', 'da', 'van', 'von']);

/** Apellido para ordenar: la última palabra, o las dos últimas si hay partícula («De Simone»). */
export function apellido(nombre: string): string {
  const partes = nombre.trim().split(/\s+/);
  if (partes.length >= 3 && PARTICULAS.has(partes[partes.length - 2].toLowerCase())) {
    return partes.slice(-2).join(' ');
  }
  return partes[partes.length - 1] ?? nombre;
}

const porApellido = (a: PersonaApi, b: PersonaApi) =>
  apellido(a.nombre).localeCompare(apellido(b.nombre), 'es') ||
  a.nombre.localeCompare(b.nombre, 'es');

function Grupo({
  titulo,
  color,
  personas,
  conCargo = false,
}: {
  titulo: string;
  color: string;
  personas: PersonaApi[];
  conCargo?: boolean;
}) {
  if (personas.length === 0) return null;
  return (
    <div className="grp" data-r="" style={{ '--c': color } as Estilo}>
      <h3>
        <i aria-hidden="true" />
        {titulo}
      </h3>
      <ul className="names" style={{ listStyle: 'none' }}>
        {personas.map((p) => (
          <li key={p.id} style={{ display: 'contents' }}>
            <span>{conCargo && p.cargo ? `${p.nombre} · ${p.cargo}` : p.nombre}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Institucional: personas (API) y «Normativa y documentos», que agrupa el Régimen de Estudios y
 * Enseñanza, el Régimen de Convivencia (código) y los enlaces de interés (28/11/2026: se agrupan,
 * no se borran). El Consejo de Convivencia es un órgano con integrantes: va con las personas.
 * El orden de JTP y ATP es el campo «Orden» del panel (por apellido); Bedelía, por apellido.
 */
function InstitucionalPage() {
  const personas = usePersonas();
  const normativa = useDocumentos({ seccion: 'institucional' });
  const lista = (personas.data ?? []).slice().sort((a, b) => a.orden - b.orden);
  const de = (grupo: string) => lista.filter((p) => p.grupo === grupo);
  const autoridades = de('autoridades');
  const estadoPersonas = personas.isPending ? (
    <Cargando que="las autoridades y el plantel" />
  ) : personas.isError ? (
    <ErrorCarga que="las autoridades y el plantel" alReintentar={() => void personas.refetch()} />
  ) : null;
  const { dato } = useConfiguracion();
  // Los enlaces de interés son documentos de tipo «Enlace oficial» de la sección Institucional
  // (se cargan desde el panel); la normativa es el resto.
  const docs = (normativa.data ?? []).filter((d) => d.tipo !== 'enlace');
  const enlaces = (normativa.data ?? []).filter((d) => d.tipo === 'enlace');
  const esEstudios = (titulo: string) => /r[eé]gimen de estudios/i.test(titulo);

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Institucional' }]}
        eyebrow="El instituto"
        titulo="Institucional"
        color="#2f61d6"
        bajada={dato('institucional_bajada')}
      />
      <SubNav
        items={SUBSECCIONES_INSTITUCIONAL.map(
          ([etiqueta, ancla]) => [ancla, etiqueta] as [string, string],
        )}
      />
      {/* Historia, Misión y Rol en el Sistema se retiraron a pedido del instituto (25/11/2026). */}
      <Bloque
        id="b-autoridades"
        lateral={{
          eyebrow: 'Autoridades',
          titulo: 'Equipo de Conducción',
          color: '#1d7aa3',
        }}
      >
        {estadoPersonas ?? (
          <>
            {autoridades.length > 0 && (
              <div className="lead-card">
                {autoridades.map((a, i) => (
                  <div
                    key={a.id}
                    className="lc"
                    data-r=""
                    style={
                      {
                        '--d': `${(i * 0.08).toFixed(2)}s`,
                        '--c': COLORES_AUTORIDADES[i % 3],
                      } as Estilo
                    }
                  >
                    <small>{a.cargo}</small>
                    <b>{a.nombre}</b>
                    {a.detalle && <span className="lc-detalle">({a.detalle})</span>}
                  </div>
                ))}
              </div>
            )}
            {/* El Consejo Directivo está vencido (Edith, 16/11/2026): no se publica. */}
            {autoridades.length === 0 && <Nota>{PENDIENTE_CARGA}</Nota>}
          </>
        )}
      </Bloque>
      <Bloque
        id="b-plantel"
        lateral={{
          eyebrow: 'Equipo',
          titulo: 'Equipo pedagógico',
          texto: 'Asesoría pedagógica, tutoría y equipo de cátedra.',
          color: '#1d7aa3',
        }}
      >
        {estadoPersonas ??
          GRUPOS_PEDAGOGICO.map((g) => (
            <Grupo
              key={g.titulo}
              titulo={g.titulo}
              color={g.color}
              personas={de(g.id).filter((p) => !g.filtro || g.filtro.test(p.cargo ?? ''))}
            />
          ))}
      </Bloque>
      <Bloque
        id="b-bedelia"
        lateral={{
          eyebrow: 'Bedelía',
          titulo: 'Equipo de Bedelía',
          texto: 'En orden alfabético por apellido.',
          color: '#0b2c5e',
        }}
      >
        {estadoPersonas ??
          (de('bedelia').length > 0 ? (
            <Grupo
              titulo="Bedelía"
              color="#0b2c5e"
              personas={de('bedelia').slice().sort(porApellido)}
            />
          ) : (
            <Nota>{PENDIENTE_CARGA}</Nota>
          ))}
      </Bloque>
      <Bloque
        id="b-consejo"
        lateral={{
          eyebrow: 'Convivencia',
          titulo: 'Consejo de Convivencia',
          texto: 'Integrantes del Consejo de Convivencia del instituto.',
          color: '#2f61d6',
        }}
      >
        {estadoPersonas ??
          (de('consejo_convivencia').length > 0 ? (
            <Grupo
              titulo="Integrantes"
              color="#2f61d6"
              personas={de('consejo_convivencia')}
              conCargo
            />
          ) : (
            <Nota>{PENDIENTE_CARGA}</Nota>
          ))}
      </Bloque>
      <Bloque
        id="b-normativa"
        lateral={{
          eyebrow: 'Normativa',
          titulo: 'Normativa y documentos',
          texto: 'Régimen de Estudios y Enseñanza, Régimen de Convivencia y enlaces de interés.',
          color: '#2f61d6',
        }}
      >
        <div className="norm-grupo">
          <section id="b-estudios" aria-labelledby="t-estudios">
            <h3 className="h4" id="t-estudios">
              Régimen de Estudios y Enseñanza
            </h3>
            <p className="muted norm-texto">
              Reglamentación académica sobre asistencias, condiciones de regularidad, promociones y
              turnos de exámenes finales.
            </p>
            <DocumentosDiseno
              consulta={normativa}
              documentos={docs.filter((d) => esEstudios(d.titulo))}
              vacio={PENDIENTE_CARGA}
            />
            <p className="muted norm-texto">
              Las condiciones de regularidad (asistencia y aprobación) también están explicadas en
              las{' '}
              <Link className="lnk" to="/faq?publico=alumnos">
                preguntas frecuentes de Alumnos
              </Link>
              .
            </p>
          </section>
          <section id="b-convivencia" aria-labelledby="t-convivencia">
            <h3 className="h4" id="t-convivencia">
              Régimen de Convivencia
            </h3>
            <p className="muted norm-texto">
              Código de convivencia institucional que rige la relación entre la comunidad educativa:
              alumnos, cuerpo docente y bedelía.
            </p>
            <DocumentosDiseno
              consulta={normativa}
              documentos={docs.filter((d) => !esEstudios(d.titulo))}
              vacio={PENDIENTE_CARGA}
            />
          </section>
          <section id="b-enlaces" aria-labelledby="t-enlaces">
            <h3 className="h4" id="t-enlaces">
              Enlaces de interés
            </h3>
            {enlaces.length > 0 ? (
              <DocumentosDiseno consulta={normativa} documentos={enlaces} vacio="" />
            ) : (
              <Nota>{PENDIENTE_CARGA}</Nota>
            )}
          </section>
        </div>
      </Bloque>
    </main>
  );
}

export default InstitucionalPage;
