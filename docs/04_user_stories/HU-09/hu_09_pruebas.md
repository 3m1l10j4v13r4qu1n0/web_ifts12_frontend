# HU-09: Pruebas

Fecha: 2026-11-26 · Estado: borrador

## 1. Escenarios

**Escenario 1: Mismo código (CA-09-01).** Dada la rama de entrega, cuando corro
`git diff --stat spike/profesor-25nov HEAD` excluyendo `docs/`, `inbox/`, `.opencode/`,
`AGENTS.md` y `documentacion/`, entonces la salida está vacía.

**Escenario 2: Historia (CA-09-02).** Cuando corro
`git merge-base --is-ancestor infra/fix/integracion-test-20261031 feature/administrable-20261125`,
entonces sale bien, y `git log` muestra los 17 commits con la línea «cherry picked from commit».

**Escenario 3: Verificación (CA-09-03).** Cuando corro biome, tsc, vitest y build, entonces todo
pasa y vitest informa 217 pruebas o más.

**Escenario 4: Backend (CA-09-04).** Con el Backend `ed66d37` en una base de prueba, cuando
recorro la lista de control de la guía, entonces cada punto se cumple.

**Escenario 5: Paridad (CA-09-05).** Cuando comparo las capturas de página completa con la
referencia visual v3, entonces coinciden salvo los datos de la base.

**Escenario 6: Sin push (CA-09-06).** Antes de la aprobación de I4,
`git ls-remote infra feature/administrable-20261125` no devuelve nada nuevo de nuestra parte.

**Escenario 7: Datos (CA-09-07).** En TEST, la ficha de AP muestra la resolución correcta y
Docentes descarga el PDF del Apto Médico.

**Escenario 8: Entrega (CA-09-08).** El documento de entrega tiene rama, SHA, cambios, cómo
levantar, pruebas hechas y pendientes.

## 2. Regresiones a vigilar

- Las pruebas de las HU-03 a HU-06 (`navegacion-v3.test.tsx`, `horarios-atencion.test.tsx`) no
  están en la entrega: quedaron en commits locales que no se usan.
- Rutas heredadas: `/estudiantes` redirige a `/alumnos` conservando el ancla.

## 3. Informe de la lista de control (I3)

**Resultado: 18/18 verdes, sin rojos.** Ejecutado el 26/11/2026 sobre `854077e` (código de I1,
antes de I6-1 e I6-1b, que solo cambiaron espaciado CSS).

**Armado:** Backend `ed66d37614d841660a6b407d3509d2227a95e7ad` clonado desde `backend.bundle` en
`/tmp/opencode/backend-i3`, con migraciones 0001–0004 y `cargar_contenido_edith` (0 altas). El
Backend se levantó en el puerto 5051 (el 5000 estaba ocupado) con CORS
`http://127.0.0.1:4173,http://localhost:4173`; el preview del Front en 4173 con las cinco variables
`VITE_*` en `true` (`API_BASE_URL`, `ADMIN_HABILITADO`, `NOVEDADES_HABILITADAS`,
`CONTACTO_HABILITADO`, `MOSTRAR_ACCESO_ADMIN`). Los usuarios Admin y Editor se crearon con
`python -m scripts.create_user`; las credenciales se generaron en memoria, sin imprimirlas ni
guardarlas. El dato editado se restauró a `L a V · 18:30 a 22:30 h`.

| # | Punto de la lista de control | Resultado | Evidencia |
|---|---|---|---|
| 1 | Salud del Backend | 🟢 | `health`: `status: ok`, «Servidor Backend IFTS N°12 operativo». |
| 2 | Especificación de la API | 🟢 | `apispec`: 39 rutas / 101 operaciones. |
| 3 | Swagger UI | 🟢 | `/apidocs`: HTTP 200. |
| 4 | Datos del sitio | 🟢 | `configuracion`: 25 datos, `total=25`. |
| 5 | Barra azul | 🟢 | Solo `["Alumnos","Docentes"]`. |
| 6 | Orden de la Home | 🟢 | Campus (índice 279) antes que Novedades (índice 290). |
| 7 | Líneas quietas | 🟢 | 2 elementos `.lineas` con `animation: none` y duración `1e-06s` bajo `reducedMotion: 'reduce'`. |
| 8 | Trámites de Alumnos | 🟢 | 7: Constancia de examen, Constancia de alumno regular, Pases, Equivalencias, Becas, Boleto estudiantil, Trámite de título. |
| 9 | Trámites de Docentes | 🟢 | 5: Apto Médico, Cronograma presencialidad/virtualidad, DDJJ, Licencias médicas, Oferta de cargos de IFTS. |
| 10 | `/faq` sin trámites | 🟢 | Pestañas `Todas / Alumnos / Ingresantes`; 0 de 12 preguntas de trámites visibles; 16 preguntas en pantalla. |
| 11 | Descarga del plan en la ficha | 🟢 | 2 enlaces a `plan-gp.pdf`; HTTP 200, 211490 bytes, firma `%PDF`; el click descarga el archivo. |
| 12 | Convivencia y Res. 3/2025 | 🟢 | Ambos textos presentes; PDFs con HTTP 200, 134047 y 1083206 bytes, firma `%PDF`. |
| 13 | Formulario de contacto | 🟢 | «Consulta registrada. El instituto la verá en su sistema; esta confirmación no implica el envío de un correo». |
| 14 | Panel: ingreso Administrador | 🟢 | Panel de administración abierto. |
| 15 | Panel Admin: editar/ver/restaurar | 🟢 | Valor original `L a V · 18:30 a 22:30 h`; cambio visible en el sitio y valor restaurado. |
| 16 | Panel: ingreso Editor | 🟢 | Panel de administración abierto. |
| 17 | Panel Editor: editar/ver/restaurar | 🟢 | Valor original `L a V · 18:30 a 22:30 h`; cambio visible en el sitio y valor restaurado. |
| 18 | «Consultas recibidas» | 🟢 | Grupo activo, fila con nombre y mensaje «Consulta de verificacion I3 - 26/11/2026» en el detalle. |

**Evidencia:** resultados crudos en `/tmp/opencode/i3_resultados.json`; 22 capturas JPG (calidad 70,
1440 y 375 px, `reducedMotion: 'reduce'`, esperando a que no quede «Cargando») en
`/tmp/opencode/i3_capturas.tar.gz`. Los tres rojos de la primera pasada eran del arnés de prueba,
no del sitio: se re-verificaron los puntos y quedaron verdes. No se corrigió código durante I3.
