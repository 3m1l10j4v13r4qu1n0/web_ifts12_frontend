import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { normalizarErrorApi } from '../api/client';
import { urlPublica } from '../api/endpoints';
import { claveRegistro, subirArchivo } from '../api/services/admin.service';
import AdminLayout from '../components/layout/AdminLayout';
import Button from '../components/ui/Button';
import Estado from '../components/ui/Estado';
import Eyebrow from '../components/ui/Eyebrow';
import { FormField, Input, Select, Textarea } from '../components/ui/FormField';
import ModalBaja from '../components/ui/ModalBaja';
import TablaAdmin from '../components/ui/TablaAdmin';
import Tabs from '../components/ui/Tabs';
import { SECCIONES_ADMIN } from '../constants/admin';
import { useAuth } from '../contexts/AuthContext';
import { useAdminCrud } from '../hooks/useAdminCrud';
import type {
  CampoAdmin,
  RecursoAdmin,
  RegistroAdmin,
  SeccionAdmin,
  ValoresAdmin,
} from '../types/api/admin.types';

function nombreRegistro(registro: RegistroAdmin): string {
  return [
    registro.nombre ||
      registro.titulo ||
      registro.pregunta ||
      registro.codigo ||
      `Registro ${registro.id}`,
    registro.apellido,
  ]
    .filter(Boolean)
    .join(' ');
}

const ACEPTA_ARCHIVO = '.pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp';
const ACEPTA_IMAGEN = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp';

/**
 * Subida de archivos del panel. El archivo se valida en el backend (tipo, firma, tamaño) y
 * queda en el almacenamiento persistente; el formulario guarda solo la referencia.
 */
function CampoArchivo({
  id,
  campo,
  valor,
  registro,
  deshabilitado,
  alCambiar,
}: {
  id: string;
  campo: CampoAdmin;
  valor: string;
  registro: RegistroAdmin | null | undefined;
  deshabilitado: boolean;
  alCambiar: (valor: string) => void;
}) {
  const [estado, setEstado] = useState<{
    tipo: 'inicial' | 'subiendo' | 'ok' | 'error';
    texto?: string;
  }>({
    tipo: 'inicial',
  });
  const esImagen = campo.tipo === 'imagen';
  const archivoActual =
    !esImagen && registro && typeof registro.archivo === 'object' && registro.archivo !== null
      ? (registro.archivo as { id: number; nombre_original: string; url: string })
      : undefined;

  async function alElegir(lista: FileList | null) {
    const archivo = lista?.[0];
    if (!archivo) return;
    setEstado({ tipo: 'subiendo' });
    try {
      const subido = await subirArchivo(archivo);
      alCambiar(esImagen ? subido.url : String(subido.id));
      setEstado({
        tipo: 'ok',
        texto: `Archivo subido: ${subido.nombre_original}. Guardá los cambios.`,
      });
    } catch (fallo) {
      setEstado({ tipo: 'error', texto: normalizarErrorApi(fallo).mensaje });
    }
  }

  return (
    <div className="space-y-2">
      {esImagen ? (
        <Input
          id={id}
          value={valor}
          required={campo.requerido}
          maxLength={255}
          placeholder="/api/v1/archivos/… o /documentos/foto.jpg"
          onChange={(evento) => alCambiar(evento.target.value)}
        />
      ) : (
        <p className="text-sm text-texto-suave">
          {valor === ''
            ? 'Sin archivo'
            : archivoActual && String(archivoActual.id) === valor
              ? `Actual: ${archivoActual.nombre_original}`
              : `Archivo n.º ${valor}`}
        </p>
      )}
      {esImagen && valor !== '' && (
        <img
          src={urlPublica(valor)}
          alt="Vista previa de la foto cargada"
          className="h-24 w-auto rounded border border-borde-suave object-cover"
        />
      )}
      <label className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-borde bg-white px-4 text-sm font-medium text-acento-700 hover:border-acento-600">
        {estado.tipo === 'subiendo'
          ? 'Subiendo…'
          : valor === ''
            ? 'Subir archivo'
            : 'Reemplazar archivo'}
        <input
          id={esImagen ? undefined : id}
          type="file"
          className="sr-only"
          accept={esImagen ? ACEPTA_IMAGEN : ACEPTA_ARCHIVO}
          disabled={deshabilitado || estado.tipo === 'subiendo'}
          onChange={(evento) => void alElegir(evento.target.files)}
        />
      </label>
      {estado.texto && (
        <p
          role={estado.tipo === 'error' ? 'alert' : 'status'}
          className={estado.tipo === 'error' ? 'text-sm text-red-700' : 'text-sm text-green-800'}
        >
          {estado.texto}
        </p>
      )}
      <p className="text-xs text-texto-suave">PDF, JPG, PNG o WEBP · máximo 15 MB.</p>
    </div>
  );
}

function CrudAcademico({ seccion }: { seccion: SeccionAdmin }) {
  const { listado, catalogos, guardar, eliminar } = useAdminCrud(seccion.id);
  const [formulario, setFormulario] = useState<RegistroAdmin | null | undefined>(undefined);
  const [valores, setValores] = useState<Record<string, string | boolean>>({});
  const [baja, setBaja] = useState<RegistroAdmin | null>(null);
  const [aviso, setAviso] = useState('');
  const ocupado = guardar.isPending || eliminar.isPending;
  const error = listado.error || catalogos.error || guardar.error || eliminar.error;
  const campos: CampoAdmin[] = seccion.estado
    ? [...seccion.campos, { clave: seccion.estado, etiqueta: 'Activo', tipo: 'boolean' }]
    : seccion.campos;

  function abrir(registro: RegistroAdmin | null) {
    guardar.reset();
    eliminar.reset();
    setAviso('');
    setValores(
      Object.fromEntries(
        campos.map((campo) => [
          campo.clave,
          campo.tipo === 'boolean'
            ? registro
              ? registro[campo.clave] === true ||
                (registro[campo.clave] === undefined && campo.porDefecto !== false)
              : (campo.porDefecto ?? true)
            : registro
              ? String(registro[campo.clave] ?? '')
              : String(campo.porDefecto ?? ''),
        ]),
      ),
    );
    setFormulario(registro);
  }

  function enviar(event: FormEvent) {
    event.preventDefault();
    const payload: ValoresAdmin = {};
    for (const campo of campos) {
      if (campo.soloLectura) continue;
      const valor = valores[campo.clave];
      payload[campo.clave] =
        campo.tipo === 'boolean'
          ? Boolean(valor)
          : valor === ''
            ? null
            : campo.tipo === 'number' || campo.referencia || campo.tipo === 'archivo'
              ? Number(valor)
              : String(valor).trim();
    }
    guardar.mutate(
      { valores: payload, registro: formulario ?? undefined },
      {
        onSuccess: () => {
          setFormulario(undefined);
          setAviso('Cambios guardados.');
        },
      },
    );
  }

  function etiquetaCampo(campo: CampoAdmin, registro: RegistroAdmin): string {
    if (campo.referencia) {
      const relacionado = catalogos.data?.[campo.referencia]?.find(
        (item) => item.id === registro[campo.clave],
      );
      return relacionado ? nombreRegistro(relacionado) : String(registro[campo.clave] ?? '');
    }
    if (campo.opciones) {
      const opcion = campo.opciones.find((item) => item.valor === registro[campo.clave]);
      if (opcion) return opcion.etiqueta;
    }
    const valor = String(registro[campo.clave] ?? '');
    // Fechas con hora (p. ej. cuándo llegó una consulta) en formato local legible.
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(valor)) {
      const fecha = new Date(`${valor.slice(0, 19)}Z`);
      if (!Number.isNaN(fecha.getTime())) {
        return fecha.toLocaleString('es-AR', {
          dateStyle: 'short',
          timeStyle: 'short',
          timeZone: 'America/Argentina/Buenos_Aires',
        });
      }
    }
    return valor;
  }

  const columnas = (
    seccion.campos.some((campo) => campo.columna)
      ? seccion.campos.filter((campo) => campo.columna)
      : seccion.campos.filter(
          (campo) => campo.requerido || campo.clave === 'codigo' || campo.clave === 'nombre',
        )
  ).slice(0, 3);
  const filas = (listado.data ?? []).map((registro) => ({
    id: claveRegistro(seccion.id, registro),
    celdas: {
      ...Object.fromEntries(columnas.map((campo) => [campo.clave, etiquetaCampo(campo, registro)])),
      ...(seccion.sinBaja
        ? {}
        : {
            estado: seccion.estado
              ? registro[seccion.estado] === false
                ? 'Inactivo'
                : registro.publicada === false
                  ? 'Borrador'
                  : seccion.campoPendiente &&
                      String(registro[seccion.campoPendiente] ?? '').trim() === ''
                    ? 'Pendiente de carga'
                    : 'Activo'
              : 'Vinculado',
          }),
    },
  }));

  return (
    <section className="mt-6 space-y-5" aria-label={seccion.etiqueta}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">{seccion.etiqueta}</h2>
          {seccion.descripcion && (
            <p className="mt-1 max-w-2xl text-sm text-texto-suave">{seccion.descripcion}</p>
          )}
        </div>
        {!seccion.sinAlta && (
          <Button disabled={ocupado} onClick={() => abrir(null)}>
            Crear registro
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="rounded border border-red-200 bg-red-50 p-3">
          {normalizarErrorApi(error).mensaje}
        </p>
      )}
      {aviso && (
        <p role="status" className="rounded border border-green-200 bg-green-50 p-3">
          {aviso}
        </p>
      )}
      {formulario !== undefined && (
        <form onSubmit={enviar} className="space-y-4 rounded-lg border border-borde bg-white p-5">
          <h3 className="text-lg font-semibold">
            {formulario ? 'Editar registro' : 'Nuevo registro'}
          </h3>
          <fieldset disabled={ocupado} className="grid gap-4 sm:grid-cols-2">
            {campos.map((campo) => {
              const id = `admin-${campo.clave}`;
              const cambiar = (valor: string | boolean) =>
                setValores((prev) => ({ ...prev, [campo.clave]: valor }));
              return (
                <FormField
                  key={campo.clave}
                  htmlFor={id}
                  etiqueta={campo.etiqueta}
                  requerido={campo.requerido}
                  ayuda={campo.ayuda}
                >
                  {campo.soloLectura ? (
                    campo.tipo === 'textarea' ? (
                      <Textarea
                        id={id}
                        value={String(valores[campo.clave] ?? '')}
                        readOnly
                        rows={5}
                      />
                    ) : (
                      <Input id={id} value={String(valores[campo.clave] ?? '')} readOnly />
                    )
                  ) : campo.tipo === 'archivo' || campo.tipo === 'imagen' ? (
                    <CampoArchivo
                      id={id}
                      campo={campo}
                      valor={String(valores[campo.clave] ?? '')}
                      registro={formulario}
                      deshabilitado={ocupado}
                      alCambiar={(valor) => cambiar(valor)}
                    />
                  ) : campo.tipo === 'select' ? (
                    <Select
                      id={id}
                      required={campo.requerido}
                      value={String(valores[campo.clave] ?? '')}
                      onChange={(e) => cambiar(e.target.value)}
                    >
                      <option value="">Seleccionar</option>
                      {(campo.opciones ?? []).map((opcion) => (
                        <option key={opcion.valor} value={opcion.valor}>
                          {opcion.etiqueta}
                        </option>
                      ))}
                    </Select>
                  ) : campo.tipo === 'boolean' ? (
                    <input
                      id={id}
                      type="checkbox"
                      className="h-5 w-5"
                      checked={Boolean(valores[campo.clave])}
                      onChange={(e) => cambiar(e.target.checked)}
                    />
                  ) : campo.referencia ? (
                    <Select
                      id={id}
                      required={campo.requerido}
                      value={String(valores[campo.clave] ?? '')}
                      onChange={(e) => cambiar(e.target.value)}
                    >
                      <option value="">Seleccionar</option>
                      {(catalogos.data?.[campo.referencia] ?? []).map((item) => (
                        <option key={item.id} value={item.id}>
                          {nombreRegistro(item)}
                          {item.activa === false || item.activo === false ? ' (inactivo)' : ''}
                        </option>
                      ))}
                    </Select>
                  ) : campo.tipo === 'textarea' ? (
                    <Textarea
                      id={id}
                      value={String(valores[campo.clave] ?? '')}
                      onChange={(e) => cambiar(e.target.value)}
                      rows={campo.clave === 'cuerpo' || campo.clave === 'respuesta' ? 6 : 3}
                    />
                  ) : (
                    <Input
                      id={id}
                      type={campo.tipo ?? 'text'}
                      required={campo.requerido}
                      maxLength={campo.maxLength}
                      min={campo.tipo === 'number' ? 1 : undefined}
                      max={campo.max}
                      step={campo.tipo === 'number' ? 1 : undefined}
                      value={String(valores[campo.clave] ?? '')}
                      onChange={(e) => cambiar(e.target.value)}
                    />
                  )}
                </FormField>
              );
            })}
          </fieldset>
          <div className="flex gap-3">
            <Button type="submit" disabled={ocupado}>
              Guardar cambios
            </Button>
            <Button
              variante="secundario"
              disabled={ocupado}
              onClick={() => setFormulario(undefined)}
            >
              Cancelar
            </Button>
          </div>
        </form>
      )}
      {listado.isPending ? (
        <p role="status">Cargando registros…</p>
      ) : filas.length > 0 ? (
        <TablaAdmin
          columnas={[
            ...columnas.map((campo) => ({ clave: campo.clave, etiqueta: campo.etiqueta })),
            ...(seccion.sinBaja ? [] : [{ clave: 'estado', etiqueta: 'Estado' }]),
          ]}
          filas={filas}
          acciones={(fila) => {
            const registro = listado.data?.find(
              (item) => claveRegistro(seccion.id, item) === fila.id,
            );
            if (!registro) return null;
            return (
              <div className="flex justify-end gap-2">
                <Button variante="secundario" disabled={ocupado} onClick={() => abrir(registro)}>
                  {seccion.sinAlta ? 'Ver y gestionar' : 'Editar'}
                </Button>
                {!seccion.sinBaja && (
                  <Button
                    variante="secundario"
                    disabled={
                      ocupado ||
                      (seccion.estado !== undefined && registro[seccion.estado] === false)
                    }
                    onClick={() => {
                      eliminar.reset();
                      setBaja(registro);
                    }}
                  >
                    {seccion.estado ? 'Dar de baja' : 'Quitar vínculo'}
                  </Button>
                )}
              </div>
            );
          }}
        />
      ) : (
        !error && (
          <Estado
            tipo="empty"
            titulo="Sin registros"
            mensaje={
              seccion.sinAlta
                ? 'Todavía no llegaron consultas desde el formulario.'
                : 'Todavía no hay registros en esta sección.'
            }
          />
        )
      )}
      <ModalBaja
        etiquetaConfirmar={seccion.estado ? 'Dar de baja' : 'Quitar vínculo'}
        abierto={baja !== null}
        titulo={seccion.estado ? '¿Dar de baja este registro?' : '¿Quitar este vínculo?'}
        mensaje={
          seccion.estado
            ? 'Dejará de mostrarse como activo. Podés reactivarlo editando el registro.'
            : 'Se quitará únicamente la relación entre los registros.'
        }
        onCancelar={() => setBaja(null)}
        onConfirmar={() => {
          if (baja && !ocupado) {
            eliminar.mutate(baja, { onSuccess: () => setAviso('Operación guardada.') });
            setBaja(null);
          }
        }}
      />
    </section>
  );
}

const GRUPOS_ADMIN = [
  { id: 'academico', etiqueta: 'Información académica' },
  { id: 'contenidos', etiqueta: 'Contenidos del sitio' },
  { id: 'sitio', etiqueta: 'Datos del sitio' },
  { id: 'consultas', etiqueta: 'Consultas recibidas' },
];

function AdminCrudPanel() {
  const [recurso, setRecurso] = useState<RecursoAdmin>('carreras');
  const [grupo, setGrupo] = useState('academico');
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const seccion = SECCIONES_ADMIN.find((item) => item.id === recurso) ?? SECCIONES_ADMIN[0];
  return (
    <AdminLayout>
      <div className="min-h-screen bg-fondo">
        <div className="border-b border-borde-suave bg-white">
          <div className="mx-auto max-w-contenido px-4 py-8">
            <Eyebrow seccion="rojo">Administración</Eyebrow>
            <h1 className="mt-3 text-3xl font-semibold">Panel de administración</h1>
            <p className="mt-2 text-texto-suave">
              Gestión de la información académica y de los contenidos del sitio.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span>
                {user?.nombre} · {user?.rol === 'editor' ? 'Editor' : 'Administrador'}
              </span>
              <Button
                variante="secundario"
                onClick={() => {
                  logout();
                  navigate('/admin/login', { replace: true });
                }}
              >
                Cerrar sesión
              </Button>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-contenido px-4 py-8">
          <fieldset className="mb-4 flex flex-wrap gap-2">
            <legend className="sr-only">Área del panel</legend>
            {GRUPOS_ADMIN.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={grupo === item.id}
                onClick={() => {
                  setGrupo(item.id);
                  const primera = SECCIONES_ADMIN.find(
                    (seccionItem) => (seccionItem.grupo ?? 'academico') === item.id,
                  );
                  if (primera) setRecurso(primera.id);
                }}
                className={
                  grupo === item.id
                    ? 'min-h-11 rounded-full bg-acento-600 px-4 text-sm font-semibold text-white'
                    : 'min-h-11 rounded-full border border-borde bg-white px-4 text-sm text-texto hover:border-acento-600'
                }
              >
                {item.etiqueta}
              </button>
            ))}
          </fieldset>
          <Tabs
            tabs={SECCIONES_ADMIN.filter((item) => (item.grupo ?? 'academico') === grupo).map(
              ({ id, etiqueta }) => ({ id, etiqueta }),
            )}
            activa={recurso}
            onChange={(id) => setRecurso(id as RecursoAdmin)}
          />
          <CrudAcademico key={recurso} seccion={seccion} />
        </div>
      </div>
    </AdminLayout>
  );
}
export default AdminCrudPanel;
