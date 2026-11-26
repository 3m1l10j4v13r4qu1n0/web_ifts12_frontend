# Cruce del frontend con el swagger del backend (16/11/2026)

> Documento de Capa 2 — Técnico. Compara lo que consume el sitio público contra el swagger
> del backend del 16/11/2026 y registra las diferencias que hay que resolver antes de
> conectar el sitio a datos reales. No modifica el contrato ni decide por Backend.

Fecha: 2026-11-18 · Estado: borrador

## Resumen

El swagger documenta **36 rutas** bajo `/api/v1` (más `/api/health`). El sitio público usa
**10 lecturas y 2 escrituras**, y **todas existen** en el swagger. Hay **tres diferencias**
que hay que confirmar con Backend:

1. Los filtros `seccion` y `carrera_id` de `GET /documentos` y `carrera_id` de
   `GET /cuerpo-docente` no están declarados.
2. `Novedad.destacado` admite nulo en el swagger y el frontend lo exige booleano.
3. Los valores válidos de `categoria`, `grupo`, `tipo` y `seccion` no tienen enumeración.

Además, el swagger deja desactualizados cuatro puntos de la documentación del repo:
RN-13, HU-06 (ticket 0000080), `contrato_api_backend.md` y la lista de «11 rutas
restantes» de `project_state.md`.

## Fuentes

- **Swagger:** `swagger_ifts12_backend_2026-11-16.json` (Swagger 2.0, «API institucional
  IFTS N.º 12» v1.0.0). Según su campo `x-generado-desde`, sale del ZIP
  `IFTS12_Backend_2026-11-16` (commit `85a849a`): spec crudo de Flasgger
  (`/apispec_1.json`) con los cuerpos reparados y las rutas faltantes documentadas leyendo
  el código.
- **Frontend:** el build publicado en el artefacto del 16/11/2026
  (`https://claude.ai/artifact/1u1GBH5ZWPkSu9xuC9zLWX`) y su versión corregida v2
  (`https://claude.ai/artifact/DtCfnn3GdmtYkCLbix8mPb`). Las rutas, los parámetros y los
  esquemas Zod se leyeron del bundle y de las respuestas de API que trae congeladas.
- **Auditoría:** `docs/06_audits/audit_2026-11-18-artefacto-web.md` (18/11/2026).

## Método

1. Se extrajeron del bundle las 28 consultas que hace el sitio (ruta + parámetros) y las 4
   rutas del objeto de endpoints (`auth/login`, `carreras`, `novedades`, `contacto`).
2. Cada ruta se buscó en `paths` del swagger, y sus parámetros de consulta se compararon con
   los `parameters` declarados del `GET`.
3. Los campos que lee cada pantalla se compararon con `definitions` del swagger.
4. **Límite:** el swagger está reparado a mano. Que un parámetro no esté declarado no
   prueba que el backend lo ignore: hay que verificarlo en el código o con una llamada real.

## 1. Rutas que consume el sitio

Rutas relativas a `/api/v1`.

| Método y ruta | Parámetros que envía el sitio | Declarados en el swagger | Dónde se usa | Estado |
|---|---|---|---|---|
| `GET /carreras` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Listado, menú, Inicio, fichas, buscador | ✅ |
| `GET /planes-estudio/{plan_id}` | — | — | Ficha: materias, duración, resolución | ✅ |
| `GET /materias` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Ficha: materias y docentes asociados | ✅ |
| `GET /documentos` | `page`, `size`, **`seccion`**, **`carrera_id`** | `page`, `size`, `incluir_inactivas` | Fichas, Instituto, Docentes, Alumnos, Ingresantes | ⚠️ filtros no declarados |
| `GET /cuerpo-docente` | `page`, `size`, **`carrera_id`** | `page`, `size`, `incluir_inactivas` | Ficha: cuerpo docente | ⚠️ filtro no declarado |
| `GET /novedades` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Inicio, listado, nota, buscador | ⚠️ tipo de `destacado` |
| `GET /faqs` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Inicio, Ingresantes, Alumnos, FAQ, buscador | ✅ |
| `GET /personas` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Instituto: autoridades y plantel | ✅ |
| `GET /calendario` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Alumnos: calendario y mesas | ✅ |
| `GET /slider` | `page`, `size` | `page`, `size`, `incluir_inactivas` | Inicio: carrusel | ✅ |
| `POST /contacto` | `nombre`, `email`, `mensaje` | `nombre` (100), `email` (120), `mensaje` | Formularios de Contacto y del pie | ✅ |
| `POST /auth/login` | `email`, `password` | `email`, `password` | Login del panel | ✅ |

## 2. Campos

| Recurso | Lo que lee el frontend | Swagger | Estado |
|---|---|---|---|
| `Carrera` | `nombre`, `descripcion`, `titulo_otorgado`, `turno`, `horario`, `modalidad`, `planes[]` | Todos declarados | ✅ Turno, horario y modalidad **ya existen** en el backend |
| `PlanEstudio` | `resolucion`, `duracion`, `duracion_anios`, `materias[]` con `anio`, `cuatrimestre`, `area`, `orden`, `materia` | Todos declarados | ✅ |
| `Documento` | `titulo`, `tipo`, `seccion`, `carrera_id`, `url`, `archivo.url`, `archivo.tipo_mime`, `archivo.tamano_bytes`, `descripcion`, `fuente` | Todos declarados | ✅ |
| `Novedad` | `titulo`, `copete`, `cuerpo`, `fecha`, `imagen_url`, `imagen_alt`, `categoria`, `destacado` | `destacado` con `x-nullable: true` | ⚠️ El esquema Zod del frontend exige booleano: un `null` hace fallar la lista entera y se muestra «La información del servidor cambió de formato». |
| `Faq` | `pregunta`, `respuesta`, `categoria`, `orden` | `categoria` es texto libre | 🟡 Sin enumeración (ver §3) |
| `PersonaInstitucional` | `nombre`, `cargo`, `detalle`, `grupo`, `orden` | `grupo` es texto libre | 🟡 Sin enumeración |
| `EventoCalendario` | `titulo`, `descripcion`, `tipo`, `fecha_desde`, `fecha_hasta`, `destacado`, `ciclo` | `tipo` es texto libre | 🟡 Sin enumeración |
| `Slider` | `titulo`, `subtitulo`, `imagen_url`, `imagen_alt`, `orden` | Todos declarados | ✅ |
| Login | `data.access_token`, `data.usuario` (`id`, `nombre`, `email`, `rol`) | `LoginResponse` | ✅ |
| Errores | `error` (texto) | `ErrorResponse { error: string }` | ✅ El interceptor lo muestra bien |

## 3. Valores que el frontend espera y el swagger no enumera

El frontend filtra y rotula según estos valores. Si el backend o el panel guardan otro
valor, el registro no aparece en su sección o se muestra sin etiqueta.

| Campo | Valores que usa el frontend |
|---|---|
| `Faq.categoria` | `ingresantes`, `estudiantes`, `docentes`, `institucional`, `contacto` |
| `PersonaInstitucional.grupo` | `autoridades`, `consejo_directivo`, `equipo_pedagogico`, `jtp`, `atp`, `bedelia`, `administrativo` |
| `EventoCalendario.tipo` | `cursada`, `inscripcion`, `mesa_examen`, `receso`, `feriado`, `institucional`, `otro` |
| `Documento.seccion` | `carreras`, `ingresantes`, `estudiantes`, `tutorias`, `docentes`, `institucional` |
| `Documento.tipo` | `plan`, `resolucion`, `calendario`, `normativa`, `instructivo`, `formulario`, `material`, `enlace`, `otro` |

## 4. Diferencias a resolver con Backend

| ID | Diferencia | Riesgo | Qué hace falta |
|---|---|---|---|
| **SW-01** | `GET /documentos` no declara `seccion` ni `carrera_id`. | Si el backend los ignora, cada ficha muestra los planes y resoluciones de todas las carreras, y cada sección, los documentos de todas. | Confirmar en el código si los filtros existen. Si existen, declararlos en el swagger; si no, implementarlos o filtrar en el frontend. |
| **SW-02** | `GET /cuerpo-docente` no declara `carrera_id`. | Cada ficha mostraría la nómina completa del instituto. | Igual que SW-01. |
| **SW-03** | `Novedad.destacado` es nulo posible en el swagger y booleano obligatorio en el frontend. | Una novedad con `destacado: null` rompe la lista de Inicio, Novedades y el buscador. | Que el backend devuelva siempre `true`/`false` o que el esquema del frontend acepte `null`. |
| **SW-04** | `categoria`, `grupo`, `tipo` y `seccion` no tienen enumeración. | Un valor distinto, cargado desde el panel o desde una carga inicial, desaparece del sitio sin error. | Declarar `enum` en el swagger con los valores de §3, o publicar la lista acordada en el contrato. |
| **SW-05** | `POST /contacto` guarda la consulta y **no envía correo**. | El sitio puede confirmar el registro, pero nadie la recibe hasta que exista el circuito. | Ya está registrado como pendiente del instituto (correo, responsable y plazo). El frontend agrega el asunto al `mensaje` porque el endpoint no tiene ese campo. |

## 5. Rutas del swagger que el sitio público no usa

- `GET /docentes`, `GET /docentes/{id}` y `/docentes-materias`: el sitio arma la nómina desde
  `/cuerpo-docente` y desde `materias[].docentes`.
- `/planes-materias`: el sitio lee las materias dentro de `GET /planes-estudio/{id}`.
- `POST /archivos`, `GET /archivos/{id}/info`: solo el panel. Las descargas públicas usan
  `GET /archivos/{id}/{_nombre}` a través de `Documento.url`.
- `/noticias`: alias de `/novedades`.
- `/health` y `/api/health`.
- Las escrituras del panel (`POST`, `PUT`, `PATCH` y `DELETE`, con token Bearer y roles
  `admin` y `editor`).

## 6. Impacto en la documentación del repo

| Documento | Qué queda desactualizado |
|---|---|
| `docs/01_global/reglas_negocio.md` | **RN-13** describe `{ error: { code, message, details } }`; el backend responde `{ error: "texto" }`. |
| `docs/04_user_stories/HU-06/README.md` | Da turno, horario y modalidad como pendientes de backend (0000080); el swagger ya los tiene en `Carrera`. |
| `docs/02_technical/contrato_api_backend.md` | Se escribió sobre el prototipo de 5 endpoints (`/api/carreras`, `/api/novedades`…); hoy la API es `/api/v1` con 36 rutas. |
| `docs/project_state.md` | La lista de «11 rutas restantes» ya no corresponde: `/faqs`, `/slider`, `/calendario` y `/docentes` existen, y `/personas` cubre autoridades y bedelía. Siguen sin existir `/tutorias`, `/becas`, `/horarios` (el horario está en `Carrera`), `/auth/logout` y `/auth/me`. |

## 7. Próximos pasos

1. Pedir a Backend la confirmación de SW-01 a SW-04 (código o llamada real contra TEST).
2. Si los filtros no existen, decidir si se implementan en el backend o se filtra en el
   frontend antes de publicar las fichas con datos reales.
3. Actualizar RN-13, HU-06, `contrato_api_backend.md` y `project_state.md` con lo de §6.
4. Agregar las enumeraciones de §3 al contrato, para que el panel no permita valores que el
   sitio no muestra.

## Referencias

Equipo de Backend. (2026, 16 de noviembre). *API institucional IFTS N.º 12* [Swagger 2.0,
v1.0.0, commit `85a849a`]. `swagger_ifts12_backend_2026-11-16.json`.

IFTS N.º 12. (2026, 18 de noviembre). *Auditoría del artefacto web del sitio IFTS N.º 12
(v1)*. `docs/06_audits/audit_2026-11-18-artefacto-web.md`.

IFTS N.º 12. (2026, 18 de noviembre). *Sitio web IFTS N.º 12 — vista previa v2* [Artefacto
web]. https://claude.ai/artifact/DtCfnn3GdmtYkCLbix8mPb

IFTS N.º 12. (2026). *Contrato de API del backend*. `docs/02_technical/contrato_api_backend.md`.

IFTS N.º 12. (2026). *Reglas de negocio transversales*. `docs/01_global/reglas_negocio.md`.