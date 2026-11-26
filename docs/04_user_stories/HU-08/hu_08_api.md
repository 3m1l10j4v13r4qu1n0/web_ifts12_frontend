# HU-08: API — Contenidos institucionales

Fecha: 2026-11-20 · Estado: borrador

## Resumen

Cinco lecturas públicas nuevas y dos ajustes de esquemas ya consumidos. Rutas relativas a
`API_BASE_URL` (`<raíz>/api/v1`, `src/api/endpoints.ts`). Todas existen en el swagger del
16/11/2026 (commit `85a849a`); las diferencias SW-01 a SW-04 se tratan del lado del frontend
como se indica abajo, hasta que Backend las confirme.

Las formas de respuesta salen del swagger y de las respuestas reales que el artefacto traía
congeladas (`documentacion/referencia_visual_v2/api_congelada.json`, 16/11/2026). Los tests de
la parte A usan esas respuestas como datos de prueba.

## Paginación común

Todas las listas responden:

```json
{ "data": [ … ], "page": 1, "size": 100, "total": 20, "total_pages": 1 }
```

El frontend pide `size=100` y recorre `page` hasta `total_pages` (helper `todasLasPaginas` de
`contenido.service.ts`). Errores: `{ "error": "texto" }`, normalizado por el interceptor.

## Endpoints nuevos

### `GET /faqs`

| Parámetro | Tipo | Declarado | Uso |
|---|---|---|---|
| `page`, `size` | entero | ✅ | Paginación |

Registro:

```json
{ "id": 18, "categoria": "estudiantes", "pregunta": "¿Cómo obtengo la constancia de examen?",
  "respuesta": "…", "orden": 18, "activo": true, "fuente": "…" }
```

- `categoria` es texto libre (SW-04). Valores que usa el sitio: `ingresantes`, `estudiantes`
  (se muestra «Alumnos»), `docentes`, `institucional`, `contacto`. Otro valor → se descarta.
- Datos al 16/11: 20 preguntas (4 de Ingresantes y 16 de Alumnos).

### `GET /personas`

| Parámetro | Tipo | Declarado | Uso |
|---|---|---|---|
| `page`, `size` | entero | ✅ | Paginación |

```json
{ "id": 8, "nombre": "Carmen Ponce", "cargo": "Ayudante de Trabajo Práctico (ATP)",
  "detalle": null, "grupo": "atp", "orden": 1, "activo": true, "fuente": "…" }
```

- `grupo` es texto libre (SW-04). Valores: `autoridades`, `consejo_directivo` → Autoridades;
  `equipo_pedagogico`, `jtp`, `atp`, `bedelia`, `administrativo` → Plantel administrativo.
- Datos al 16/11: 20 personas en `autoridades`, `equipo_pedagogico`, `jtp`, `atp` y `bedelia`.

### `GET /documentos`

| Parámetro | Tipo | Declarado | Uso |
|---|---|---|---|
| `page`, `size` | entero | ✅ | Paginación |
| `seccion` | texto | ⚠️ **No** (SW-01) | `carreras`, `ingresantes`, `estudiantes`, `tutorias`, `docentes`, `institucional` |
| `carrera_id` | entero | ⚠️ **No** (SW-01) | Documentos de una carrera |

```json
{ "id": 12, "titulo": "Código de Convivencia del IFTS N.º 12", "tipo": "normativa",
  "seccion": "institucional", "carrera_id": null, "plan_estudio_id": null,
  "descripcion": null, "url": "…", "url_externa": null,
  "archivo": { "id": 10, "nombre_original": "codigo-de-convivencia.pdf",
               "tipo_mime": "application/pdf", "tamano_bytes": 134047, "url": "…" },
  "orden": 1, "activo": true, "fuente": "…", "fecha_actualizacion": null }
```

- **Filtro defensivo (CA-08-04):** se envían `seccion` y `carrera_id`, y la respuesta se
  vuelve a filtrar por `seccion` y `carrera_id` en el servicio.
- `tipo`: `plan`, `resolucion`, `calendario`, `normativa`, `instructivo`, `formulario`,
  `material`, `enlace`, `otro`. `tipo = resolucion` sin validar → sin enlace (CA-08-15).
- Enlace: `url_externa` si existe; si no, `url` (o `archivo.url`). Si no hay ninguno, el
  documento se muestra sin botón de descarga.
- Datos al 16/11: 2 en `institucional` y 2 por carrera (plan y resolución); 0 en las demás
  secciones.

### `GET /calendario`

| Parámetro | Tipo | Declarado | Uso |
|---|---|---|---|
| `page`, `size` | entero | ✅ | Paginación |
| `ciclo` | texto | ✅ | Opcional; sin él, el ciclo vigente |

```json
{ "id": 1, "titulo": "Mesas de examen de diciembre", "descripcion": null,
  "tipo": "mesa_examen", "fecha_desde": "2026-12-01", "fecha_hasta": "2026-12-12",
  "destacado": true, "ciclo": "2026", "activo": true }
```

- `tipo`: `cursada`, `inscripcion`, `mesa_examen`, `receso`, `feriado`, `institucional`, `otro`.
- `destacado` puede ser `null` → `false` (CA-08-03). Se resalta si `destacado` o
  `tipo = mesa_examen`.
- Datos al 16/11: vacío. El ejemplo de arriba es ilustrativo (forma del swagger), **no** un
  dato.

### `GET /cuerpo-docente`

| Parámetro | Tipo | Declarado | Uso |
|---|---|---|---|
| `page`, `size` | entero | ✅ | Paginación |
| `carrera_id` | entero | ⚠️ **No** (SW-02) | Nómina de una carrera |

```json
{ "id": 1, "carrera_id": 1, "nombre": "Vanesa Oubiñas",
  "materias": "Técnicas de Programación", "orden": 1, "activo": true, "fuente": "…" }
```

- **Filtro defensivo:** se envía `carrera_id` y se filtra la respuesta por `carrera_id`.
- `materias` es texto (puede traer varias separadas por « · »). No hay correo: no se publica.
- Datos al 16/11: 16 registros en la carrera 1, 13 en la 3 y 20 en la 5; 0 en la 2 y la 4.

## Ajustes a esquemas que ya se consumen

| Recurso | Hoy | Cambio | Motivo |
|---|---|---|---|
| `GET /novedades` | `destacado: z.boolean()` | `z.boolean().nullable()` → `false` | SW-03: un `null` rompe Inicio, Novedades y el buscador |
| `GET /planes-estudio/{id}` | `materias[].anio: z.number()`, sin `area` ni `orden` | `anio` y `cuatrimestre` nulos, `area` (texto o nulo), `orden` | Plan por área de Políticas Culturales y Gestión Parlamentaria (CA-08-05) |

## Lo que no se consume

Escrituras del panel, `/docentes`, `/docentes-materias`, `/planes-materias`, `/archivos` (salvo
las URL de descarga que ya vienen en `Documento`), `/noticias` (alias) y `/health`.

## Referencias

IFTS N.º 12. (2026, 18 de noviembre). *Cruce del frontend con el swagger del backend*, §1–§4.
`docs/02_technical/cruce_swagger_frontend_2026_11_18.md`.
