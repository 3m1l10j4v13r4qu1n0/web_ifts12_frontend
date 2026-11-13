import { Download, ExternalLink, FileText } from 'lucide-react';
import { urlPublica } from '../../api/endpoints';
import type { DocumentoApi } from '../../types/api/contenido.schema';

interface ListaDocumentosProps {
  documentos: DocumentoApi[];
  cargando?: boolean;
  error?: boolean;
  /** Texto honesto cuando todavía no hay documentos cargados. */
  mensajeVacio: string;
  /** Etiqueta accesible de la lista (ej. "Documentos de la carrera"). */
  etiqueta?: string;
}

function tamano(bytes: number): string {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function fecha(iso: string): string {
  const [anio, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${anio}`;
}

/**
 * Documentos descargables o enlaces oficiales administrados desde el panel
 * (`GET /documentos`). No muestra botones falsos: sin documento, muestra el estado vacío.
 */
function ListaDocumentos({
  documentos,
  cargando = false,
  error = false,
  mensajeVacio,
  etiqueta,
}: ListaDocumentosProps) {
  if (cargando) {
    return (
      <p role="status" className="mt-4 text-sm text-texto-suave">
        Cargando documentos…
      </p>
    );
  }
  if (error) {
    return (
      <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm">
        No se pudieron consultar los documentos. Volvé a cargar la página en unos minutos.
      </p>
    );
  }
  if (documentos.length === 0) {
    return (
      <p className="mt-4 rounded-xl border border-dashed border-borde bg-fondo p-5 text-sm text-texto-suave">
        {mensajeVacio}
      </p>
    );
  }
  return (
    <ul aria-label={etiqueta} className="mt-4 space-y-3">
      {documentos.map((documento) => {
        const esArchivo = documento.archivo !== null;
        const href = urlPublica(documento.url);
        return (
          <li
            key={documento.id}
            className="tarjeta-elevable flex flex-col gap-3 rounded-xl border border-borde-suave bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <FileText aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-acento-600" />
              <div>
                <p className="font-medium text-texto">{documento.titulo}</p>
                {documento.descripcion && (
                  <p className="mt-1 text-sm text-texto-suave">{documento.descripcion}</p>
                )}
                <p className="mt-1 text-xs text-texto-suave">
                  {esArchivo && documento.archivo !== null
                    ? `PDF · ${tamano(documento.archivo.tamano_bytes)}`
                    : 'Enlace externo'}
                  {documento.fecha_actualizacion &&
                    ` · Actualizado el ${fecha(documento.fecha_actualizacion)}`}
                </p>
              </div>
            </div>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-borde px-4 text-sm font-medium text-acento-700 transition-colors hover:border-acento-600 hover:bg-acento-50"
            >
              {esArchivo ? (
                <Download aria-hidden="true" className="h-4 w-4" />
              ) : (
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              )}
              {esArchivo ? 'Descargar' : 'Abrir enlace'}
              <span className="sr-only">: {documento.titulo}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default ListaDocumentos;
