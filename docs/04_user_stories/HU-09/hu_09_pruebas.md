# HU-09: Pruebas

Fecha: 2026-11-26 · Estado: borrador

## 1. Escenarios

**Escenario 1: Mismo código (CA-09-01).** Al cerrar la I1b, cuando corro
`git diff --stat spike/profesor-28nov HEAD` excluyendo `docs/`, `inbox/`, `.opencode/`,
`AGENTS.md` y `documentacion/`, entonces solo aparecen `src/styles/diseno.css` y el guard de
espaciado propios de I6-1/I6-1b.

**Escenario 2: Historia (CA-09-02).** Cuando corro
`git merge-base --is-ancestor infra/fix/integracion-test-20261031 feature/administrable-20261125`,
entonces sale bien, y `git log` muestra los 17 commits con la línea «cherry picked from commit».

**Escenario 3: Verificación (CA-09-03).** Cuando corro biome, tsc, vitest y build, entonces todo
pasa y vitest informa 236 pruebas del profesor más el guard propio.

**Escenario 4: Backend (CA-09-04).** Con el Backend `208e658` y la migración 0005 en una base de
prueba, cuando recorro la lista de control §5 de la guía del 28/11, entonces cada punto se cumple.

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

## 4. Informe de la I1b — revisión del 28/11 (30/11/2026)

**Resultado: lista de control §5 de la guía del 28/11 y pedidos extra, todo OK.** Rama
`fix/hu09-i1b-revision-28nov` sobre `feature/administrable-20261125` (`4df7b98`): 4 cherry-picks
(`31a0e3d`, `45fa0f8`, `4de74c6`, `23bbb4d`), sin conflictos. Biome, tsc y build en verde; vitest
informa 245 pruebas (236 del profesor más 9 del guard de I6-1/I6-1b). El diff contra `d1954df`,
excluyendo `docs/`, `inbox/`, `.opencode/`, `AGENTS.md` y `documentacion/`, da solo
`src/styles/diseno.css` y `src/__tests__/espaciado-desplegables.test.ts`.

**Armado:** copia del Backend `208e658ea7ed2702cc501e0b8fd54d247ccfd7ba` en
`/tmp/opencode/i1b-backend`, sobre una copia de la base del paquete en
`/tmp/opencode/i1b-work/ifts12.sqlite`. Migraciones 0001–0005 ya aplicadas; `migrate estado` las
confirma, `cargar_contenido_edith --simular`, con `--registro` y repetida dan 0 altas/cambios.
Backend en `127.0.0.1:5051`; preview del Front en `127.0.0.1:4173`, reconstruido con
`VITE_API_BASE_URL` apuntando a ese puerto y las cinco `VITE_*` en `true`. Usuarios Admin y Editor
creados solo para la verificación, con credenciales generadas en memoria y ausentes de la
evidencia. Las notas temporales del carrusel y la consulta de Contacto se borraron al final; el
toggle de carreras se restauró a `mostrar_indice: true` / `mostrar_cuerpo_docente: false`.

| # | Punto controlado | Resultado | Evidencia |
|---|---|---|---|
| 1 | Salud y contrato | OK | `/api/v1/health` 200 `ok`; `/apispec_1.json` 39 rutas / 101 operaciones. |
| 2 | Flags de carreras | OK | 5 carreras con `mostrar_indice: true` y `mostrar_cuerpo_docente: false`. |
| 3 | Inicio | OK | Leyenda UPCN antes de «Formación técnica superior…»; 5 tarjetas de Carreras antes de Novedades; 4 preguntas idénticas a las de Ingresantes de la API; sin Campus, SIU ni accesos rápidos. |
| 4 | Menú y barra | OK | Menú Inicio → Institucional → Carreras; Institucional abre con clic y con Enter, cierra con Escape; en 375 px se despliega en el lugar. Barra: Ingresantes, Alumnos, Docentes y Graduados. |
| 5 | Campus y SIU | OK | Solo en Alumnos (`ifts12online.com.ar/login/index.php`, `guarani-autogestionagencia.bue.edu.ar`) y Docentes; ausentes en Ingresantes. |
| 6 | Horarios | OK | Atención `18:30 a 21:30 h` en cabecera y pie; la cursada sigue `18:30 a 22:30 h` en la FAQ (GP: `9:00 a 13:00 h`). |
| 7 | Panel › Carreras | OK | Desde el panel se activó «Mostrar el cuerpo docente en la ficha» y el apartado apareció en la ficha de GP; al desactivarlo se ocultó y la nómina sigue en «Cuerpo docente por carrera». Estado restaurado. |
| 8 | Institucional | OK | JTP Fernández Ezcurra y Sabia; ATP Loizzo, Ponce, Rosenfeld, Sánchez, Sukevicius y Velurtas; Estela Alonso, sin Esther. |
| 9 | Panel › Novedades | OK | Nota publicada y «Destacada» apareció primero en el carrusel y su clic abrió `/noticias/<slug>`; al destildar «Destacada» desde el panel, salió del carrusel. Datos temporales borrados. |
| 10 | Contacto | OK | `POST /api/v1/contacto` con `nombre`, `email` y `mensaje` devolvió 201 y la consulta apareció en el panel; el campo `privacidad` que se probó primero no existe en el contrato del backend. Registro de prueba borrado. |
| 11 | FAQ por público | OK | `/faq?publico=ingresantes` → 4; `alumnos` → 20 (13 estudiantes + 7 trámites, con «Boleto estudiantil»); `docentes` → 5; `graduados` → 1 (certificado de título en trámite). Con «Todas» se ven las 30. |
| 12 | Graduados | OK | `/graduados` responde y `/egresados` redirige a esa ruta. |
| 13 | Espacio de palabras | OK | Con Plus Jakarta Sans cargada, «Boleto estudiantil» mide 4,89 px a 1440 (`word-spacing: 1.9px`) y 4,64 px a 375 (`1.65px`), con `letter-spacing: normal`; rango pedido 4,5–5,5 px. |

**Evidencia:** `/tmp/opencode/i1b_capturas.tar.gz` con 22 capturas de página completa (11 rutas ×
1440×900 y 375×812, `reducedMotion: 'reduce'`, `document.fonts.ready`), más `i1b_resultados.json`
(control de API) e `i1b_ui_resultados.json` (control de UI), sin credenciales. Las capturas se
tomaron con las notas temporales presentes (por eso el carrusel de Inicio las muestra); esos datos
se borraron al terminar y el toggle de carreras quedó restaurado.
