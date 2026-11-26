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

## 3. Informe de la lista de control (I3) — punta actual

**Resultado: 16/16 OK, sin fallas.** Ejecutado el 26/11/2026 sobre la punta de
`feature/administrable-20261125` (`1d23524`, con I6-1 e I6-1b ya mergeadas). Esta pasada deja sin
efecto el informe anterior de esta sección, corrido sobre `854077e` (código de I1).

**Armado:** copia del Backend `ed66d37614d841660a6b407d3509d2227a95e7ad` en
`/tmp/opencode/backend-i3`, con migraciones 0001–0004 y `cargar_contenido_edith` (0 altas). El
servidor atiende en `127.0.0.1:5051` y usa `sqlite:////tmp/opencode/backend-i3-work/ifts12.sqlite`
(base leída del entorno del proceso que escucha ese puerto). El preview del Front está en
`127.0.0.1:4173`, reconstruido desde `1d23524` con las cinco variables `VITE_*` en `true`
(`API_BASE_URL`, `ADMIN_HABILITADO`, `NOVEDADES_HABILITADAS`, `CONTACTO_HABILITADO`,
`MOSTRAR_ACCESO_ADMIN`); sirve el CSS `index-CpKtvP4p.css`. Los usuarios Admin y Editor se crearon
con `scripts.create_user`, con credenciales generadas en memoria: no se imprimieron ni guardaron, y
la evidencia no contiene claves ni tokens. Al final se consultó `configuracion` otra vez y el dato
editado estaba restaurado en `L a V · 18:30 a 22:30 h`.

| # | Punto de la lista de control | Resultado | Evidencia |
|---|---|---|---|
| 1 | `GET /api/v1/health` | OK | HTTP 200 · `status=ok` · «Servidor Backend IFTS N°12 operativo». |
| 2 | `GET /apispec_1.json` | OK | HTTP 200 · 39 rutas / 101 operaciones (esperado 39/101). |
| 3 | `GET /api/v1/configuracion?size=100` | OK | HTTP 200 · `total=25` (esperado 25) · 25 items en la página. |
| 4 | Barra azul solo con Alumnos y Docentes | OK | Enlaces `["Alumnos","Docentes"]`, texto `rgb(255,255,255)` sobre fondo `rgb(11,44,94)`. |
| 5 | En Inicio, Campus y después Novedades | OK | Índices en el texto: Campus 700 < Novedades 789. |
| 6 | Líneas sin animación | OK | 2 elementos `.lineas` con `animation: none` y duración `1e-06s` (`reducedMotion: 'reduce'`). |
| 7 | Alumnos › Trámites con 7 | OK | 7: Constancia de examen, Constancia de alumno regular, Pases, Equivalencias, Becas, Boleto estudiantil, Trámite de título. |
| 8 | Docentes › Trámites con 5 | OK | 5: Apto Médico, Cronograma presencialidad/virtualidad, DDJJ, Licencias médicas, Oferta de cargos de IFTS. |
| 9 | `/faq` sin trámites | OK | 12 preguntas de trámite en la API, 0 visibles en `/faq`; pestañas `["Todas","Alumnos","Ingresantes"]`. |
| 10 | Plan en PDF de una ficha | OK | `plan-gp.pdf` en `/carreras/gestion-parlamentaria`: HTTP 200, `application/pdf`, 211490 bytes. |
| 11 | Código de Convivencia en PDF | OK | `codigo-de-convivencia.pdf`: HTTP 200, `application/pdf`, 134047 bytes. |
| 12 | Res. 3/2025 en PDF | OK | `resolucion-rectoria-3-2025.pdf`: HTTP 200, `application/pdf`, 1083206 bytes. |
| 13 | Panel con Administrador | OK | `h1` «Panel de administración», rol «· Administrador»; horario editado visible en el sitio y restaurado a `L a V · 18:30 a 22:30 h`. |
| 14 | Panel con Editor | OK | `h1` «Panel de administración», rol «· Editor»; horario editado visible en el sitio y restaurado al valor original. |
| 15 | «Consultas recibidas» visible en el panel | OK | Sección visible, 7 filas; el detalle muestra el mensaje «Consulta de verificacion I3 punta actual 26/11/2026». |
| 16 | Formulario de Contacto | OK | `POST /api/v1/contacto` → HTTP 201 · «Consulta registrada. El instituto la verá en su sistema; esta confirmación no implica el envío de un correo». |

**Evidencia:** resultados crudos y sin credenciales en `/tmp/opencode/i3_punta/resultados.json`, con el
arnés en `/tmp/opencode/i3_punta/verificar.cjs`. En el armado hubo fallas del arnés —checkbox de
privacidad sin marcar, `DATABASE_URL` leído de otro proceso, tablas consultadas antes de cargar y el
mensaje buscado en `innerText` en vez del `<textarea>`—; se corrigieron solo en `/tmp` y se volvió a
correr hasta el resultado final. No se cambió código del proyecto ni se corrigió falla del sitio. Las
capturas de la pasada anterior (sobre `854077e`) siguen en `/tmp/opencode/i3_capturas.tar.gz`.
