import { useRef, useState } from 'react';
import { normalizarErrorApi } from '../api/client';
import { type Consulta, registrarConsulta } from '../api/services/contacto.service';

export function useConsulta() {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enviada, setEnviada] = useState(false);
  // Guard sincrónico: dos clics en el mismo ciclo no generan dos registros.
  const enCurso = useRef(false);

  function limpiarEstado() {
    setError(null);
    setEnviada(false);
  }

  function enviarConsulta(consulta: Consulta) {
    if (enCurso.current) return;
    enCurso.current = true;
    limpiarEstado();
    setEnviando(true);
    void registrarConsulta(consulta)
      .then(() => setEnviada(true))
      .catch((fallo: unknown) => setError(normalizarErrorApi(fallo).mensaje))
      .finally(() => {
        enCurso.current = false;
        setEnviando(false);
      });
  }

  return { enviada, enviando, error, enviarConsulta, limpiarEstado };
}
