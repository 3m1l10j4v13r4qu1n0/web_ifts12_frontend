import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EncabezadoDiseno, Flecha } from '../components/diseno/Kit';

/** 404 con el diseño aprobado: volver al inicio o buscar en el sitio. */
function PaginaNoEncontrada() {
  const [consulta, setConsulta] = useState('');
  const navigate = useNavigate();
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Página no encontrada' }]}
        eyebrow="404"
        titulo="Página no encontrada"
        bajada="La dirección no existe o cambió. Volvé al inicio o usá el buscador."
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Opciones">
        <div className="wrap" style={{ maxWidth: 640 }}>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              const t = consulta.trim();
              navigate(t ? `/buscar?q=${encodeURIComponent(t)}` : '/buscar');
            }}
          >
            <label htmlFor="buscar-404">
              Buscar en el sitio
              <input
                id="buscar-404"
                type="search"
                value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
              />
            </label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn sm" type="submit">
                Buscar <Flecha />
              </button>
              <Link className="btn sm ghost" to="/">
                Ir al inicio
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default PaginaNoEncontrada;
