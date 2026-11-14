import '@testing-library/jest-dom/vitest';
import { configure } from '@testing-library/react';

// Las páginas del diseño tienen muchos nodos y las consultas por rol con nombre accesible
// calculan estilos: 1 s de espera por defecto queda corto en máquinas lentas.
configure({ asyncUtilTimeout: 4000 });
