import type { UseQueryResult } from '@tanstack/react-query';
import { urlPublica } from '../../api/endpoints';
import type { DocumentoApi } from '../../types/api/contenido.schema';
import { Cargando, ErrorCarga, FilaDocumento, Nota } from './Kit';

export const hrefDocumento = (doc: DocumentoApi) => {
  const destino = doc.archivo?.url ?? doc.url;
  return destino ? urlPublica(destino) : undefined;
};

function detalle(doc: DocumentoApi) {
  const partes: string[] = [];
  if (doc.archivo) {
    const tipo = doc.archivo.tipo_mime.includes('pdf') ? 'PDF' : 'Archivo';
    partes.push(`${tipo} · ${Math.max(1, Math.round(doc.archivo.tamano_bytes / 1024))} KB`);
  } else if (doc.url) {
    partes.push('Enlace oficial');
  }
  if (doc.descripcion) partes.push(doc.descripcion);
  return partes.join(' · ') || 'Documento oficial';
}

/**
 * Documentos administrables de una sección (`GET /documentos`), con carga, error y vacío.
 * El archivo se sirve desde el almacenamiento del backend (`/api/v1/archivos/...`).
 */
export function DocumentosDiseno({
  consulta,
  documentos,
  vacio,
}: {
  consulta: UseQueryResult<DocumentoApi[]>;
  documentos?: DocumentoApi[];
  vacio: string;
}) {
  if (consulta.isError)
    return <ErrorCarga que="los documentos" alReintentar={() => void consulta.refetch()} />;
  if (consulta.isPending) return <Cargando que="los documentos" />;
  const lista = documentos ?? consulta.data ?? [];
  if (lista.length === 0) return <Nota>{vacio}</Nota>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {lista.map((doc) => (
        <FilaDocumento
          key={doc.id}
          titulo={doc.titulo}
          detalle={detalle(doc)}
          href={hrefDocumento(doc)}
          etiquetaTipo={doc.archivo && !doc.archivo.tipo_mime.includes('pdf') ? 'DOC' : 'PDF'}
        />
      ))}
    </div>
  );
}
