import { Cargando, EncabezadoDiseno, ErrorCarga, Vacio } from '../components/diseno/Kit';
import { TarjetaCarrera } from '../components/diseno/Tarjetas';
import { useCarreras } from '../hooks/useCarreras';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { cantidadEnLetras } from '../utils/textos';

/**
 * Listado de carreras: las tarjetas (Gestión Parlamentaria primero), que ya muestran turno,
 * horario y modalidad. La tabla «Turno, modalidad y horarios» se quitó porque repetía esos
 * datos (Edith, 26/11; profesor, 28/11/2026).
 */
function CarrerasPage() {
  const { carreras, total, cargando, error, recargar } = useCarreras();
  const { dato } = useConfiguracion();
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Carreras' }]}
        eyebrow="Oferta académica"
        titulo="Carreras"
        color="#1d7aa3"
        bajada={`Contamos con ${total ? cantidadEnLetras(total) : 'cinco'} tecnicaturas superiores. ${dato('carreras_bajada')}`}
      />
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          {cargando ? (
            <Cargando que="las carreras" />
          ) : error ? (
            <ErrorCarga que="las carreras" alReintentar={recargar} />
          ) : carreras.length === 0 ? (
            <Vacio icono="cap" titulo="Aún no hay carreras publicadas." />
          ) : (
            <div className="cgrid">
              {carreras.map((carrera, i) => (
                <TarjetaCarrera key={carrera.id} carrera={carrera} indice={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default CarrerasPage;
