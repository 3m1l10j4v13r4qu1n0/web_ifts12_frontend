---
tags:
  - matriz
  - cumplimiento
  - profesor
  - revision-20261128
  - hu-09
---

# Matriz de cumplimiento · revisión del 28/11/2026

> Documento de Capa 1 — Especificación. Copia de la matriz que vino en el paquete del profesor del
> 28/11 (original en `inbox/MATRIZ_CUMPLIMIENTO_2026-11-28.md`, no versionado). Reemplaza a las
> matrices anteriores; la verificación local de la I1b está en
> `docs/04_user_stories/HU-09/hu_09_pruebas.md` §4.

Fecha: 2026-11-28 · Estado: vigente

## Resumen

Decisiones del profesor sobre «Modificaciones 26-11» de Edith. Todo se probó **en local**, con Front
+ Back juntos sobre una copia de la base del paquete. **TEST y producción no se actualizaron.**

**Commits:**
- Backend `208e658ea7ed2702cc501e0b8fd54d247ccfd7ba`
- Frontend `d1954df242560846018861b495067e9b6876eccb`
- Rama `feature/revision-20261128` en los dos repos.

**Artefacto:** versión `1795892413-3403` (mismo enlace). Los SHA-256 publicados coinciden con el
build local. Es una vista previa: no prueba el inicio de sesión ni que los datos persistan en un
servidor.

## Pedido → cambio → dónde → prueba → pendiente

| # | Pedido | Cambio realizado | Archivo / endpoint / campo | Prueba ejecutada | Pendiente |
|---|---|---|---|---|---|
| 2 | Convenio UPCN antes de «Formación técnica…» | Leyenda fija, breve y discreta en la portada (sin campo propio en el panel) | `HomePage.tsx` (`CONVENIO_UPCN`), `.hero .convenio` | E2E 1 · `home-page.test` | — |
| 3 | Inicio: Carreras antes de Novedades; sin Campus; sin accesos rápidos; título «Carreras» | Bloques reordenados; sin bloque Campus, accesos rápidos ni «Ver todas las carreras»; 5 tarjetas | `HomePage.tsx` | E2E 1 · `home-page.test` | — |
| 3 | Inicio: FAQ solo de Ingresantes, sin «Ver todas las preguntas», sin mezclar | `useFaqs('ingresantes')`; si no hay, «Información pendiente de carga.» | `HomePage.tsx` | E2E 1 · `home-page.test` | — |
| 3 | Campus y SIU solo en Alumnos y Docentes | Fuera de cabecera, pie e Inicio; accesos rápidos en Alumnos (Campus, SIU, Calendario, Trámites, Preguntas, Tutoría) | `Footer.tsx`, `EstudiantesPage.tsx` `#b-accesos`, `DocentesPage.tsx` | E2E 3 (se recorren 7 páginas) · `estudiantes-page.test` | — |
| 4 | Menú Inicio → Institucional → Carreras; Institucional compacto, accesible con clic, teclado y celular | Botón con `aria-expanded`, Escape y clic afuera; menú móvil desplegable; 5 apartados agrupados | `Header.tsx` (`MenuInstitucional`), `MobileMenu.tsx`, `navegacion.ts` | E2E 2 · `header.test` · `revision-20261128.test` · axe (desplegable y menú móvil abiertos) | — |
| 4 | Ingresantes, Alumnos, Docentes y Graduados | Barra superior y pie; `/graduados` nuevo (`/egresados` redirige); se conservan las claves internas | `MENU_SECUNDARIO`, `GraduadosPage.tsx`, `AppRouter.tsx` | E2E 2 | — |
| 5 | FAQ con una fuente única: general filtrable y por público | `/faq` con todas (también trámites) y filtro por público (`?publico=`); cada sección usa la misma consulta | `FaqPage.tsx`, `constants/publicos.ts`, `useTodasLasFaqs` | E2E 4 · `revision-20261128.test` | — |
| 5 | Panel: pregunta, respuesta, orden, publicación y público | Ya existía (CRUD con baja/reactivación). Se rotuló «Público (categoría)» y «Graduados», y se describió el uso | `admin.ts` (`faqs`), `/api/v1/faqs` | E2E 5 con cuenta Editor: alta, cambio de público, orden, despublicar, sin duplicados | — |
| 5 | Trámites sin dos versiones | Los trámites siguen siendo preguntas de categoría `tramites` / `tramites_docentes`; aparecen en su sección y en /faq (mismo registro) | `FaqPage.tsx`, `publicos.ts` | E2E 4 (Alumnos = 20 = 13 + 7 trámites) | — |
| 6 | Quitar la tabla «Turno, modalidad y horarios» de Carreras | Quitada; las tarjetas ya tienen el dato | `CarrerasPage.tsx` | E2E 16 · `carreras.test` | — |
| 6 | Turno y horario unidos y discretos en la ficha | «Matutino · 9:00 a 13:00 h» en un solo dato, recuadros compactos | `CarreraDetallePage.tsx` (`turnoYHorario`) | `carrera-detalle.test` · captura | — |
| 6 | «En esta carrera»: discreto + mostrar/ocultar por carrera, sin anclas rotas | Índice discreto; enlaces armados con los apartados visibles | Campo `carreras.mostrar_indice` (0005, inicial TRUE), `PATCH /carreras/{id}`, panel › Carreras | E2E 6 y 8 (cinco fichas sin anclas rotas) · `test_administrable` · `carrera-detalle.test` | — |
| 6 | Cuerpo docente: mostrar/ocultar, inicialmente oculto, sin borrar | Sección y entrada del índice solo si `mostrar_cuerpo_docente` | Campo `carreras.mostrar_cuerpo_docente` (0005, inicial FALSE); tabla `cuerpo_docente` sin cambios | E2E 6 y 7 (13 → 13 registros, guardar, recargar, mostrar y ocultar) · `VisibilidadCarrerasTests` | — |
| 6 | Quitar «Otras carreras» | Quitado; se conservan «¿Querés inscribirte?» y «Consultar por esta carrera» con la carrera | `CarreraDetallePage.tsx` | `carrera-detalle.test` · E2E 11 | — |
| 7 | Reducir Régimen de Convivencia y Enlaces en el menú; agrupar | «Normativa y documentos» agrupa Régimen de Estudios, Régimen de Convivencia y Enlaces (anclas `#b-estudios`, `#b-convivencia` y `#b-enlaces` conservadas) | `InstitucionalPage.tsx` `#b-normativa` | E2E 2 y 18 | — |
| 7 | Pendiente de carga ≠ despublicado | Visitante: «Información pendiente de carga.». Panel: estado «Pendiente de carga» (valor vacío) o «Inactivo» (baja). Lo despublicado no vuelve con texto fijo | `Kit.tsx` (`PENDIENTE_CARGA`), `AdminCrudPanel.tsx` (`campoPendiente`) | E2E 10 y 13 · `revision-20261128.test` | — |
| 7 | Tutoría dentro de Alumnos | Miga Alumnos › Tutoría; foto, texto y correo editables; sin correo inventado ni repositorio | `TutoriasPage.tsx` | E2E 18 | Correo de Tutoría |
| 8 | Atención hasta 21:30 (la cursada no cambia) | Corrección condicional de `horario_atencion`, `horario_atencion_corto` y de la pregunta de Bedelía | `deploy/contenido_20261128.json` | E2E 16 · `test_migraciones` | — |
| 8 | JTP y ATP por apellido; Estela Alonso | Campo «Orden» corregido; renombre sin duplicar (las cargas viejas reconocen el nombre nuevo) | `personas_institucionales.orden` y `.nombre` | E2E 15 · `test_revision_20261128_personas_y_visibilidad` | — |
| 9 | Certificados, título en trámite y Campus (textos de Edith) | Alumno regular y materias aprobadas (72 h, SIU); examen presencial (48 h desde la entrega) y virtual (48 h desde la nómina del docente); retiro 9:30–12:30 o 18:45–20:30 dentro del texto, separado de atención y cursada; título en trámite (Graduados); recuperación de Campus | `faqs` (tramites, egresados, estudiantes), fuente en `deploy/fuentes.json` | E2E 16 y 17 · `test_migraciones` | Vigencia del retiro matutino y días de retiro; PDF editable del certificado; correos de las carreras |
| 9 | PDF editable de certificado de examen | Buscado en el proyecto, en sus PDF (sin adjuntos incrustados), en el docx de Edith y en Drive: no está. No se publica enlace ni se fabrica un formulario. El texto dice «pendiente de carga» | — | — | **Archivo pendiente** |
| 10 | Mantener las correcciones del 26/11 | Configuración retirada, ancla del calendario, Contacto con la carrera y sin política obligatoria, Tutoría, Apto Médico y Régimen de Estudios | (heredado) | E2E 10, 11, 13, 18 · regresión 23/23 y 11/11 | — |
| 10 | Error real de API | Con el backend detenido: «No pudimos cargar…», sin inventar datos | — | E2E 14 | — |
| 10 | Contacto: confirmación honesta, sin correo | «Consulta registrada…», sin afirmar envío; se gestiona desde el panel | `FormularioConsulta.tsx`, `/contacto` | E2E 11 | Buzón y responsable; SMTP no implementado |
| 11 | Carga incremental, repetible, con conflictos y registro | `cargar_20261128`: compara con el valor anterior, informa `[CAMBIO]` y `[CONFLICTO]` (no pisa) y guarda el detalle con `--registro` | `scripts/cargar_contenido_edith.py` | Base existente con usuarios y consultas: 16 cambios y 2 altas, 2.ª corrida en 0, nada borrado (`evidencia_actualizacion_base_existente.txt`) · `test_revision_20261128_conflictos_no_se_pisan` | — |
| Ariel 28/11 | Notas destacadas en el carrusel, clicables y administrables | Las novedades publicadas y marcadas «Destacada» entran primero al carrusel (hasta 3, las más recientes). Al hacer clic en la diapositiva o en «Leer la nota» se abre la nota. Sin foto, usan un fondo del diseño. Sin cambios de backend: se usa el campo `destacado` de la base de los alumnos | `CarruselFotos.tsx` (`href`, `accion`), `HomePage.tsx` (`notasDestacadas`), Panel › Novedades › «Destacada» | E2E carrusel 6/6 (alta con cuenta Editor, foto, clic, teclado, quitar destacada) · `home-page.test` | Que el instituto publique notas |
| 13 | Persistencia tras reiniciar | Reinicio real del backend en medio de la prueba | — | E2E 12 | — |

## Pruebas

**Efectivamente ejecutadas (local):**

| Prueba | Resultado |
|---|---|
| Backend `python -m unittest discover -s tests` | 48 ejecutadas, 48 OK, **0 omitidas** |
| Frontend | biome OK, `tsc` OK, Vitest 236/236, build OK |
| E2E revisión 28/11 (los 20 puntos) | **74/74** (`evidencia_e2e_revision_28-11.txt`) |
| E2E carrusel con notas destacadas | 6/6 (`evidencia_e2e_carrusel_destacadas.txt`) |
| Regresión: panel | 23/23 |
| Regresión: API y permisos | 11/11 |
| axe (WCAG A/AA) | 0 violaciones en 18 páginas y estados, incluidos el desplegable y el menú móvil |
| Repeticiones chico/grande | 0 en 14 páginas |
| Swagger | válido: 39 rutas y 101 operaciones |
| Migración y carga sobre una base existente; retroceso de 0005 y nueva subida | OK, sin pérdida de filas |

Los recorridos E2E del 25/11 y del 26/11 no se volvieron a correr tal cual: verificaban
decisiones reemplazadas (Campus en Inicio, «A confirmar»). Los puntos vigentes están dentro de
la E2E del 28/11.

**Omitidas:** ninguna (0 pruebas `skipped`).

**No pudieron realizarse:**
- Servidor TEST o producción (fuera de alcance: no se despliega).
- PostgreSQL.
- Envío real de correos: no existe en el sistema.
- Firefox y Safari.
- Inicio de sesión y guardado en el artefacto: es una vista previa sin servidor.

## Pendientes de información institucional

Sin cambios de código: se cargan desde el panel cuando lleguen.

- Días de retiro de certificados y vigencia del turno matutino de retiro (Consultas para Edith,
  punto 1).
- PDF editable del certificado de examen.
- Correos vigentes de cada carrera, de Bedelía y de pases.
- Destinatario y responsable de las consultas de Contacto.
- Correo de Tutoría.
- Modalidad de Gestión Parlamentaria.
- Duración en cuatrimestres de Gestión Parlamentaria y de Políticas Culturales.
- Preguntas restantes por público: Docentes no tiene ninguna; Graduados tiene una.
- Calendario académico.
- Integrantes actuales del Consejo de Convivencia.
- Texto aprobado sobre el uso de los datos del formulario.

## Lo que sigue fijo en el código (no administrable, a propósito)

- Leyenda del convenio UPCN (pedido expreso: sin campo propio).
- Nombres de menú y títulos de bloque.
- Colores.
- Mapa dibujado de Once.
- Correlatividades: remiten al PDF del plan; no hay editor de relaciones.
