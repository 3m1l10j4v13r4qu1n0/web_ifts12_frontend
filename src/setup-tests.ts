import '@testing-library/jest-dom/vitest';
import { configure } from '@testing-library/react';

// Las páginas del diseño tienen muchos nodos y las consultas por rol con nombre accesible
// calculan estilos: 1 s de espera por defecto queda corto en máquinas lentas.
configure({ asyncUtilTimeout: 4000 });

// Datos del sitio en las pruebas (26/11/2026): el hook ya no usa textos de respaldo ante un
// fallo de carga, así que el cliente responde `/configuracion` con los valores de la carga
// inicial. El resto de las rutas fallan como sin servidor (los tests mockean sus servicios).
import apiClient from './api/client';
import { CONFIG_POR_DEFECTO } from './constants/configuracion';

apiClient.defaults.adapter = async (config) => {
  if (config.url === '/configuracion') {
    const data = Object.entries(CONFIG_POR_DEFECTO).map(([clave, valor], i) => ({
      id: i + 1,
      clave,
      valor: valor || null,
    }));
    return {
      data: { data, page: 1, size: 100, total: data.length, total_pages: 1 },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    };
  }
  return Promise.reject(Object.assign(new Error('Sin servidor en las pruebas'), { config }));
};
