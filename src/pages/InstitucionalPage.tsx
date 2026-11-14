import { Link } from 'react-router-dom';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  type Estilo,
  Nota,
  SubNav,
  Tarjeta,
} from '../components/diseno/Kit';
import { SUBSECCIONES_INSTITUCIONAL } from '../components/layout/Header';
import { useDocumentos, usePersonas } from '../hooks/useContenidoPublico';
import type { PersonaApi } from '../types/api/contenido.schema';

/** Grupos del archivo «Nosotros» del instituto, en el orden del documento. */
const GRUPOS_PLANTEL: { id: string; titulo: string; color: string }[] = [
  { id: 'equipo_pedagogico', titulo: 'Asesoría pedagógica y tutoría', color: '#1d7aa3' },
  { id: 'jtp', titulo: 'Jefes de Trabajos Prácticos (JTP)', color: '#22a650' },
  { id: 'atp', titulo: 'Ayudantes de Trabajos Prácticos (ATP)', color: '#4aa3d4' },
  { id: 'bedelia', titulo: 'Equipo de Bedelía', color: '#0b2c5e' },
  { id: 'administrativo', titulo: 'Plantel administrativo', color: '#1e8a7e' },
];
const COLORES_AUTORIDADES = ['#2f61d6', '#1d7aa3', '#1e8a7e'];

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

/** Institucional: personas (API), normativa (documentos) y enlaces. */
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
  const docs = normativa.data ?? [];
  const esEstudios = (titulo: string) => /r[eé]gimen de estudios/i.test(titulo);

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Institucional' }]}
        eyebrow="El instituto"
        titulo="Institucional"
        color="#2f61d6"
        bajada="Historia, autoridades, plantel, normativa y enlaces de interés del IFTS N.º 12."
      />
      <SubNav
        items={SUBSECCIONES_INSTITUCIONAL.map(
          ([etiqueta, ancla]) => [ancla, etiqueta] as [string, string],
        )}
      />
      <Bloque
        id="b-nosotros"
        lateral={{
          eyebrow: 'Nosotros',
          titulo: 'Historia y misión',
          texto:
            'Historia, misión institucional y rol del IFTS N.º 12 en el sistema de educación pública técnica superior de CABA.',
          color: '#2f61d6',
        }}
      >
        <Nota>El texto de Historia y misión está pendiente de envío por el instituto.</Nota>
        <div className="cards" style={{ marginTop: 16 }}>
          <Tarjeta
            datos={{
              icono: 'star',
              titulo: 'Historia',
              texto: 'Origen y recorrido del instituto.',
              color: '#2f61d6',
              pendiente: 'Pendiente',
            }}
          />
          <Tarjeta
            indice={1}
            datos={{
              icono: 'spark',
              titulo: 'Misión institucional',
              texto: 'Propósito y valores del IFTS N.º 12.',
              color: '#1d7aa3',
              pendiente: 'Pendiente',
            }}
          />
          <Tarjeta
            indice={2}
            datos={{
              icono: 'building',
              titulo: 'Rol en el sistema',
              texto: 'El IFTS N.º 12 en la educación pública técnica superior de CABA.',
              color: '#1e8a7e',
              pendiente: 'Pendiente',
            }}
          />
        </div>
      </Bloque>
      <Bloque
        id="b-autoridades"
        lateral={{
          eyebrow: 'Autoridades',
          titulo: 'Equipo de conducción y Consejo Directivo',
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
                    <span className="orbx" aria-hidden="true" />
                    <small>{a.cargo}</small>
                    <b>{a.nombre}</b>
                  </div>
                ))}
              </div>
            )}
            <Grupo titulo="Consejo Directivo" color="#2f61d6" personas={de('consejo_directivo')} />
            {autoridades.length === 0 && de('consejo_directivo').length === 0 && (
              <Nota>Las autoridades todavía no están publicadas.</Nota>
            )}
          </>
        )}
      </Bloque>
      <Bloque
        id="b-plantel"
        lateral={{
          eyebrow: 'Plantel',
          titulo: 'Plantel administrativo',
          texto: 'Equipo pedagógico, de cátedra y de bedelía.',
          color: '#1e8a7e',
        }}
      >
        {estadoPersonas ??
          GRUPOS_PLANTEL.map((g) => (
            <Grupo
              key={g.id}
              titulo={g.titulo}
              color={g.color}
              personas={de(g.id)}
              conCargo={g.id === 'equipo_pedagogico'}
            />
          ))}
      </Bloque>
      <Bloque
        id="b-estudios"
        lateral={{
          eyebrow: 'Normativa',
          titulo: 'Régimen de Estudios y Enseñanza',
          texto:
            'Reglamentación académica sobre asistencias, condiciones de regularidad, promociones y turnos de exámenes finales.',
          color: '#22a650',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <DocumentosDiseno
            consulta={normativa}
            documentos={docs.filter((d) => esEstudios(d.titulo))}
            vacio="El documento del Régimen de Estudios y Enseñanza se publica cuando el instituto lo envíe."
          />
          <Nota>
            Las condiciones de regularidad (asistencia y aprobación) están explicadas en las{' '}
            <Link className="lnk" to="/faq">
              preguntas frecuentes
            </Link>
            .
          </Nota>
        </div>
      </Bloque>
      <Bloque
        id="b-convivencia"
        lateral={{
          eyebrow: 'Normativa',
          titulo: 'Régimen de Convivencia',
          texto:
            'Código de convivencia institucional que rige la relación entre la comunidad educativa: estudiantes, cuerpo docente y bedelía.',
          color: '#0b2c5e',
        }}
      >
        <DocumentosDiseno
          consulta={normativa}
          documentos={docs.filter((d) => !esEstudios(d.titulo))}
          vacio="La normativa de convivencia se publica cuando esté disponible."
        />
      </Bloque>
      <Bloque
        id="b-enlaces"
        lateral={{
          eyebrow: 'Enlaces',
          titulo: 'Enlaces de interés institucional',
          texto: 'Enlaces externos.',
          color: '#4aa3d4',
        }}
      >
        <div className="cards">
          <Tarjeta
            datos={{
              icono: 'spark',
              titulo: 'Ciudad Bilingüe',
              color: '#2f61d6',
              pendiente: 'Enlace oficial a confirmar',
            }}
          />
          <Tarjeta
            indice={1}
            datos={{
              icono: 'building',
              titulo: 'Centro de Simulación',
              color: '#1d7aa3',
              pendiente: 'Enlace oficial a confirmar',
            }}
          />
        </div>
      </Bloque>
    </main>
  );
}

export default InstitucionalPage;
