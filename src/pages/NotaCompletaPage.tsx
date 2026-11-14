import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { urlPublica } from '../api/endpoints';
import {
  buscarNovedadPorSlug,
  fechaNovedadAIso,
  mapNovedadApiANoticia,
} from '../api/mappers/novedad.mapper';
import Icono from '../components/diseno/Icono';
import { Cargando, EncabezadoDiseno, ErrorCarga, Flecha, Nota } from '../components/diseno/Kit';
import { TarjetaNovedad } from '../components/diseno/Tarjetas';
import { useNovedades } from '../hooks/useNovedades';
import { formatearFechaCorta } from '../utils/fecha';
import PaginaNoEncontrada from './PaginaNoEncontrada';

/** Nota completa de una novedad publicada, con otras novedades al pie. */
function NotaCompletaPage() {
  const { id } = useParams<{ id: string }>();
  const { novedades, cargando, error, recargar, habilitado } = useNovedades();
  const [aviso, setAviso] = useState('');
  const nota = id === undefined ? undefined : buscarNovedadPorSlug(novedades, id);

  if (!habilitado || cargando || error) {
    return (
      <main>
        <EncabezadoDiseno
          migas={[{ etiqueta: 'Novedades', href: '/noticias' }, { etiqueta: 'Novedad' }]}
          eyebrow="Novedades"
          titulo="Novedad"
        />
        <section className="sec">
          <div className="wrap">
            {!habilitado ? (
              <Nota>
                Las novedades no están habilitadas en este entorno.{' '}
                <Link className="lnk" to="/noticias">
                  Volver a novedades
                </Link>
              </Nota>
            ) : cargando ? (
              <Cargando que="la novedad" />
            ) : (
              <ErrorCarga que="la novedad" alReintentar={recargar} />
            )}
          </div>
        </section>
      </main>
    );
  }
  if (nota === undefined) return <PaginaNoEncontrada />;

  const iso = fechaNovedadAIso(nota.fecha_publicacion);
  const otras = novedades
    .filter((n) => n.id !== nota.id)
    .map(mapNovedadApiANoticia)
    .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''))
    .slice(0, 3);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setAviso('Enlace copiado al portapapeles.');
    } catch {
      setAviso('No pudimos copiar el enlace. Copialo desde la barra de direcciones.');
    }
  };
  const alt = nota.imagen_alt ?? '';

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Novedades', href: '/noticias' }, { etiqueta: nota.titulo }]}
        eyebrow={
          [nota.categoria, iso ? formatearFechaCorta(iso) : ''].filter(Boolean).join(' · ') ||
          'Novedad'
        }
        titulo={nota.titulo}
        color="#1d7aa3"
        bajada={nota.copete ?? undefined}
      />
      <article className="bloque" style={{ border: 0 }} aria-label={nota.titulo}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          {nota.imagen_url && (
            <figure
              className="pic"
              style={{ borderRadius: 26, overflow: 'hidden', marginBottom: 28 }}
            >
              <img src={urlPublica(nota.imagen_url)} alt={alt} style={{ width: '100%' }} />
            </figure>
          )}
          <div className="prose">
            {nota.contenido
              .split('\n')
              .filter((p) => p.trim())
              .map((parrafo, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: párrafos estáticos del texto
                <p key={i}>{parrafo}</p>
              ))}
          </div>
          <div
            style={{
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
              marginTop: 30,
              alignItems: 'center',
            }}
          >
            <Link to="/noticias" className="btn ghost sm">
              Volver a novedades <Flecha />
            </Link>
            <button type="button" className="btn sm ghost" onClick={copiar}>
              Copiar enlace <Icono nombre="copy" tamano={16} />
            </button>
            <span role="status" className="muted">
              {aviso}
            </span>
          </div>
        </div>
      </article>
      {otras.length > 0 && (
        <section className="bloque" aria-labelledby="t-otras">
          <div className="wrap">
            <h2
              className="h2"
              id="t-otras"
              style={{ fontSize: 'clamp(26px,3vw,36px)', marginBottom: 24 }}
            >
              Otras novedades
            </h2>
            <div className="ncards">
              {otras.map((n, i) => (
                <TarjetaNovedad key={n.id} noticia={n} indice={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default NotaCompletaPage;
