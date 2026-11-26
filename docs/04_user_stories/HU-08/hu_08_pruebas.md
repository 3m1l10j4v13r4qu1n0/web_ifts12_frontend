# HU-08: Plan de Pruebas — Contenidos institucionales desde la API

Fecha: 2026-11-20 · Estado: borrador

## Resumen

Traduce CA-08-01…CA-08-17 a escenarios y casos TDD. La parte A se prueba con Vitest usando
como datos las respuestas reales de `documentacion/referencia_visual_v2/api_congelada.json`
(se copian a `src/__tests__/fixtures/` las que haga falta). La parte B suma la comparación
visual de `scripts/paridad/`, que sirve el build con esas mismas respuestas.

## 1. Escenarios

### Parte A · Datos

**Escenario 1: Paginación (CA-08-01).** Dado que `/faqs` tiene 2 páginas, cuando el servicio
la pide, entonces hace 2 llamadas con `page=1` y `page=2` (`size=100`) y devuelve todos los
registros.

**Escenario 2: Valor desconocido (CA-08-02 · Borde).** Dado un FAQ con `categoria: "becas"`,
cuando se mapea la lista, entonces ese registro se descarta, los demás se muestran y la lista
no falla.

**Escenario 3: `destacado` nulo (CA-08-03 · Borde).** Dada una novedad con `destacado: null`,
cuando se carga la lista de Inicio, entonces se muestra la lista completa y esa novedad cuenta
como no destacada.

**Escenario 4: Filtro ignorado por el backend (CA-08-04 · Negativo).** Dado que
`/documentos?carrera_id=1` devuelve también documentos con `carrera_id: 3`, cuando la ficha de
la carrera 1 los pide, entonces muestra solo los de `carrera_id: 1`.

**Escenario 5: Plan por área (CA-08-05).** Dado el plan 5 (`anio: null`, `area` con texto),
cuando se mapea, entonces el plan es `organizacion: 'areas'` con sus áreas en orden.

**Escenario 6: Bandera apagada (CA-08-06).** Dado que `VITE_FAQS_HABILITADAS=false`, cuando se
abre FAQ, entonces no hay llamada a `/faqs` y se muestran las FAQ locales de respaldo.

**Escenario 7: Error (CA-08-07).** Dado que `/personas` responde 500, cuando se abre Instituto,
entonces Autoridades y Plantel muestran el error con «Reintentar» y el resto de la página se ve.

### Parte B · Páginas

**Escenario 8: Pestañas de FAQ (CA-08-08).** Dado que solo hay preguntas de `ingresantes` y
`estudiantes`, cuando abro FAQ, entonces hay dos pestañas, «Ingresantes» y «Alumnos».

**Escenario 9: Respuesta incompleta (CA-08-09).** Dada «¿Cómo me inscribo a los exámenes
finales?», cuando la abro, entonces avisa que la ruta del SIU se publica cuando el instituto la
confirme y no hay un enlace a una ruta inventada.

**Escenario 10: Instituto (CA-08-10).** Cuando abro Instituto, entonces el menú secundario y los
bloques siguen el orden Nosotros, Autoridades, Plantel administrativo, Régimen de Estudios y
Enseñanza, Régimen de Convivencia; las personas salen de `/personas`; Convivencia lista los 2
documentos de `seccion=institucional`.

**Escenario 11: Calendario vacío (CA-08-11).** Dado que `/calendario` devuelve vacío, cuando abro
Alumnos, entonces el calendario va primero con su mensaje de proceso y abajo las preguntas.

**Escenario 12: Mesas destacadas (CA-08-11).** Dado un evento `tipo = mesa_examen`, cuando se
muestra el calendario, entonces esa fila está resaltada.

**Escenario 13: Apto Médico (CA-08-12).** Cuando abro Docentes, entonces veo los pasos del Apto
Médico con `turno.aptodoc@bue.edu.ar`, el PDF como pendiente y sin enlace acortado; y
`/buscar?q=apto` encuentra la sección.

**Escenario 14: Cuerpo docente vacío (CA-08-13).** Dada la carrera 2 sin registros, cuando abro
su ficha, entonces Cuerpo docente muestra el mensaje de proceso.

**Escenario 15: Transporte (CA-08-14).** Cuando veo el pie, entonces hay 36 líneas de colectivo,
subte A (Alberti y Plaza Miserere) y H (Plaza Once), y no aparece «Línea B» ni «Pueyrredón».

**Escenario 16: Resolución sin validar (CA-08-15).** Dado un documento `tipo = resolucion` con
la bandera apagada, cuando se muestra, entonces tiene título y «PDF pendiente de validación
institucional», sin enlace.

**Escenario 17: Paridad (CA-08-16).** Cuando corro `scripts/paridad/` para la ruta de la ficha,
entonces la página coincide con el artefacto a 1440 y 375 px salvo los mensajes de proceso.

## 2. Casos de Prueba TDD

- [ ] `test_servicio_recorre_todas_las_paginas()`
- [ ] `test_esquema_faq_descarta_categoria_desconocida()`
- [ ] `test_esquema_persona_descarta_grupo_desconocido()`
- [ ] `test_novedad_destacado_nulo_es_false()`
- [ ] `test_documentos_filtra_por_carrera_aunque_el_backend_no_filtre()`
- [ ] `test_cuerpo_docente_filtra_por_carrera()`
- [ ] `test_plan_por_area_se_mapea_como_areas()`
- [ ] `test_plan_por_anio_agrupa_por_cuatrimestre()`
- [ ] `test_materia_pp_se_marca_y_pierde_el_prefijo()`
- [ ] `test_hook_no_llama_con_bandera_apagada()`
- [ ] `test_faq_muestra_solo_pestanas_con_preguntas()`
- [ ] `test_instituto_cinco_apartados_en_orden()`
- [ ] `test_alumnos_calendario_primero_y_vacio_con_mensaje()`
- [ ] `test_docentes_apto_medico_sin_enlace_acortado()`
- [ ] `test_buscador_encuentra_apto()`
- [ ] `test_ficha_cuerpo_docente_vacio_con_mensaje()`
- [ ] `test_pie_transporte_sin_subte_b()`
- [ ] `test_resolucion_sin_validar_sin_enlace()`
- [ ] `test_anotaciones_no_renderizadas()` (guard existente)

## 3. Regresiones a vigilar

- `faq-page.test.tsx`, `ingresantes-page.test.tsx`, `estudiantes-page.test.tsx`,
  `institucional-page.test.tsx`, `docentes-page.test.tsx`, `carrera-detalle.test.tsx`,
  `footer-v2.test.tsx`, `mapa-barrio.test.tsx`: cambian por la estructura nueva. Se actualizan
  conservando los casos de comportamiento (estados, teclado, RN-10).
- `navegacion-v3.test.tsx` y `header-v2.test.tsx`: `SECCIONES_INSTITUTO` cambia de anclas.

## Referencias

IFTS N.º 12. (2026, 20 de noviembre). *HU-08: API — Contenidos institucionales*.
`docs/04_user_stories/HU-08/hu_08_api.md`.
