import { Link } from 'react-router-dom';
import Icono from '../components/diseno/Icono';
import {
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  type Estilo,
  Pendiente,
  TituloSeccion,
  Vacio,
} from '../components/diseno/Kit';
import { TarjetaCarrera } from '../components/diseno/Tarjetas';
import { identidadCarrera } from '../constants/identidadCarreras';
import { useCarreras } from '../hooks/useCarreras';

/** Listado de carreras (diseño aprobado): tarjetas + resumen de turno, modalidad y horario. */
function CarrerasPage() {
  const { carreras, total, cargando, error, recargar } = useCarreras();
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Carreras' }]}
        eyebrow="Oferta académica"
        titulo="Carreras"
        color="#1d7aa3"
        bajada={`Oferta académica del IFTS N.º 12${total ? `: ${total} tecnicaturas superiores` : ''}. Ingresá a cada carrera para ver turno, modalidad, plan de estudios, materias, resoluciones y cuerpo docente.`}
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
            <>
              <div className="cgrid">
                {carreras.map((carrera, i) => (
                  <TarjetaCarrera key={carrera.id} carrera={carrera} indice={i} />
                ))}
              </div>
              <div style={{ margin: '70px 0 24px' }}>
                <TituloSeccion eyebrow="Resumen" texto="Turno, modalidad" enfasis="y horarios" />
              </div>
              <div className="rtable" data-r="">
                <table>
                  <caption className="sr">Turno, modalidad y horario por carrera</caption>
                  <thead>
                    <tr>
                      <th scope="col">Carrera</th>
                      <th scope="col">Turno</th>
                      <th scope="col">Modalidad</th>
                      <th scope="col">Horario</th>
                      <th scope="col">Ficha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {carreras.map((carrera) => {
                      const id = identidadCarrera(carrera.id, carrera.nombre);
                      return (
                        <tr key={carrera.id}>
                          <th scope="row">{carrera.nombre}</th>
                          <td>{carrera.turno ?? <Pendiente />}</td>
                          <td>{carrera.modalidad ?? <Pendiente />}</td>
                          <td>{carrera.horario ?? <Pendiente />}</td>
                          <td>
                            <Link
                              className="lnk"
                              style={{ '--c': id.color } as Estilo}
                              to={`/carreras/${carrera.id}`}
                            >
                              Ver ficha <Icono nombre="arrow" tamano={14} grosor={2.2} />
                              <span className="sr"> de {carrera.nombre}</span>
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default CarrerasPage;
