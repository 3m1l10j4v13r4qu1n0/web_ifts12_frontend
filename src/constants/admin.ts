import type { OpcionAdmin, SeccionAdmin } from '../types/api/admin.types';

const opciones = (pares: [string, string][]): OpcionAdmin[] =>
  pares.map(([valor, etiqueta]) => ({ valor, etiqueta }));

const CATEGORIAS_FAQ = opciones([
  ['ingresantes', 'Ingresantes'],
  ['estudiantes', 'Alumnos'],
  ['docentes', 'Docentes'],
  ['institucional', 'Institucional'],
  ['contacto', 'Contacto'],
]);
const SECCIONES_DOCUMENTO = opciones([
  ['carreras', 'Carreras (plan o resolución)'],
  ['ingresantes', 'Ingresantes'],
  ['estudiantes', 'Alumnos'],
  ['tutorias', 'Tutorías (material de apoyo)'],
  ['docentes', 'Docentes'],
  ['institucional', 'Institucional (normativa)'],
]);
const TIPOS_DOCUMENTO = opciones([
  ['plan', 'Plan de estudios'],
  ['resolucion', 'Resolución'],
  ['calendario', 'Calendario académico'],
  ['normativa', 'Normativa'],
  ['instructivo', 'Instructivo'],
  ['formulario', 'Formulario'],
  ['material', 'Material de apoyo'],
  ['enlace', 'Enlace oficial'],
  ['otro', 'Otro'],
]);
const TIPOS_EVENTO = opciones([
  ['cursada', 'Cursada'],
  ['inscripcion', 'Inscripción'],
  ['mesa_examen', 'Mesa de examen (se destaca)'],
  ['receso', 'Receso'],
  ['feriado', 'Feriado'],
  ['institucional', 'Institucional'],
  ['otro', 'Otro'],
]);
const GRUPOS_PERSONA = opciones([
  ['autoridades', 'Autoridades (Equipo de Conducción)'],
  ['equipo_pedagogico', 'Equipo pedagógico: Asesora Pedagógica y Tutora'],
  ['jtp', 'Equipo pedagógico: JTP'],
  ['atp', 'Equipo pedagógico: ATP'],
  ['bedelia', 'Equipo de Bedelía'],
  ['consejo_convivencia', 'Consejo de Convivencia'],
  ['consejo_directivo', 'Consejo Directivo (vencido, no se publica)'],
  ['administrativo', 'Plantel administrativo (no se publica)'],
]);

// Campos verificados contra CARRERA_FIELDS, los *_FIELDS de apps/academic/routes.py y los
// de apps/content, apps/news y apps/institutional (Backend feature/edith-integral-20261113).
export const SECCIONES_ADMIN: SeccionAdmin[] = [
  {
    id: 'carreras',
    etiqueta: 'Carreras',
    estado: 'activa',
    campos: [
      { clave: 'nombre', etiqueta: 'Nombre', requerido: true, maxLength: 150 },
      { clave: 'titulo_otorgado', etiqueta: 'Título otorgado', maxLength: 200 },
      {
        clave: 'turno',
        etiqueta: 'Turno',
        maxLength: 40,
        ayuda: 'Ej.: Vespertino o Matutino. Vacío = a confirmar.',
        columna: true,
      },
      {
        clave: 'horario',
        etiqueta: 'Horario de cursada',
        maxLength: 80,
        ayuda: 'Ej.: 18:30 a 22:30 h',
      },
      { clave: 'modalidad', etiqueta: 'Modalidad', maxLength: 120, ayuda: 'Ej.: Híbrida' },
      { clave: 'descripcion', etiqueta: 'Presentación', tipo: 'textarea' },
    ],
  },
  {
    id: 'planes-estudio',
    etiqueta: 'Planes de estudio',
    estado: 'activo',
    campos: [
      { clave: 'carrera_id', etiqueta: 'Carrera', referencia: 'carreras', requerido: true },
      { clave: 'nombre', etiqueta: 'Nombre del plan', maxLength: 150 },
      { clave: 'codigo', etiqueta: 'Código', maxLength: 80 },
      { clave: 'resolucion', etiqueta: 'Resolución', maxLength: 150 },
      {
        clave: 'duracion',
        etiqueta: 'Duración (texto)',
        maxLength: 80,
        ayuda: 'Ej.: 5 cuatrimestres',
      },
      { clave: 'duracion_anios', etiqueta: 'Duración en años', tipo: 'number', max: 32767 },
      { clave: 'vigente_desde', etiqueta: 'Vigente desde', tipo: 'date' },
      { clave: 'vigente_hasta', etiqueta: 'Vigente hasta', tipo: 'date' },
    ],
  },
  {
    id: 'materias',
    etiqueta: 'Materias',
    estado: 'activa',
    campos: [
      { clave: 'nombre', etiqueta: 'Nombre', requerido: true, maxLength: 180 },
      { clave: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' },
      { clave: 'programa_url', etiqueta: 'Enlace al programa' },
    ],
  },
  {
    id: 'docentes',
    etiqueta: 'Docentes',
    estado: 'activo',
    campos: [
      { clave: 'nombre', etiqueta: 'Nombre', requerido: true, maxLength: 120 },
      { clave: 'apellido', etiqueta: 'Apellido', requerido: true, maxLength: 120 },
      { clave: 'email', etiqueta: 'Correo electrónico', tipo: 'email', maxLength: 254 },
      { clave: 'foto_url', etiqueta: 'Enlace a la foto' },
      { clave: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' },
    ],
  },
  {
    id: 'planes-materias',
    etiqueta: 'Materias por plan',
    campos: [
      {
        clave: 'plan_estudio_id',
        etiqueta: 'Plan de estudio',
        referencia: 'planes-estudio',
        requerido: true,
      },
      { clave: 'materia_id', etiqueta: 'Materia', referencia: 'materias', requerido: true },
      { clave: 'anio', etiqueta: 'Año de cursada (o completar área)', tipo: 'number', max: 32767 },
      { clave: 'area', etiqueta: 'Área formativa (planes por área)', maxLength: 120 },
      { clave: 'cuatrimestre', etiqueta: 'Cuatrimestre', tipo: 'number', max: 4 },
      { clave: 'orden', etiqueta: 'Orden', tipo: 'number', max: 32767 },
    ],
  },
  {
    id: 'docentes-materias',
    etiqueta: 'Docentes por materia',
    campos: [
      { clave: 'docente_id', etiqueta: 'Docente', referencia: 'docentes', requerido: true },
      { clave: 'materia_id', etiqueta: 'Materia', referencia: 'materias', requerido: true },
    ],
  },
  {
    id: 'novedades',
    etiqueta: 'Novedades',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion:
      'Las novedades se guardan como borrador hasta marcar «Publicada». Solo las publicadas y activas aparecen en el sitio.',
    campos: [
      { clave: 'titulo', etiqueta: 'Título', requerido: true, maxLength: 200, columna: true },
      { clave: 'fecha', etiqueta: 'Fecha', tipo: 'date', columna: true },
      { clave: 'copete', etiqueta: 'Copete', tipo: 'textarea' },
      { clave: 'cuerpo', etiqueta: 'Cuerpo', tipo: 'textarea' },
      { clave: 'categoria', etiqueta: 'Categoría', maxLength: 60 },
      { clave: 'imagen_url', etiqueta: 'Foto', tipo: 'imagen' },
      { clave: 'imagen_alt', etiqueta: 'Texto alternativo de la foto', maxLength: 255 },
      { clave: 'destacado', etiqueta: 'Destacada', tipo: 'boolean', porDefecto: false },
      { clave: 'publicada', etiqueta: 'Publicada', tipo: 'boolean', porDefecto: false },
    ],
  },
  {
    id: 'slider',
    etiqueta: 'Carrusel de Inicio',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion: 'Fotos institucionales de la portada. El orden define la secuencia.',
    campos: [
      { clave: 'imagen_url', etiqueta: 'Foto', tipo: 'imagen', requerido: true },
      { clave: 'titulo', etiqueta: 'Título', maxLength: 150, columna: true },
      { clave: 'subtitulo', etiqueta: 'Texto', maxLength: 255 },
      { clave: 'imagen_alt', etiqueta: 'Texto alternativo de la foto', maxLength: 255 },
      { clave: 'orden', etiqueta: 'Orden', tipo: 'number', max: 32767, columna: true },
    ],
  },
  {
    id: 'faqs',
    etiqueta: 'Preguntas frecuentes',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion:
      'No se aceptan marcadores [INSERTAR…]: completá el dato o dejá la pregunta inactiva como borrador.',
    campos: [
      { clave: 'pregunta', etiqueta: 'Pregunta', requerido: true, maxLength: 255, columna: true },
      { clave: 'respuesta', etiqueta: 'Respuesta', tipo: 'textarea', requerido: true },
      {
        clave: 'categoria',
        etiqueta: 'Categoría',
        tipo: 'select',
        opciones: CATEGORIAS_FAQ,
        requerido: true,
        columna: true,
      },
      { clave: 'orden', etiqueta: 'Orden', tipo: 'number', max: 32767 },
      { clave: 'fuente', etiqueta: 'Procedencia (interna)', maxLength: 255 },
    ],
  },
  {
    id: 'documentos',
    etiqueta: 'Documentos',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion:
      'Planes, resoluciones, calendario, normativa e instructivos. Subí un PDF o indicá un enlace https://. Al reemplazar un archivo, el anterior no se borra.',
    campos: [
      { clave: 'titulo', etiqueta: 'Título', requerido: true, maxLength: 200, columna: true },
      {
        clave: 'seccion',
        etiqueta: 'Sección',
        tipo: 'select',
        opciones: SECCIONES_DOCUMENTO,
        requerido: true,
        columna: true,
      },
      {
        clave: 'tipo',
        etiqueta: 'Tipo',
        tipo: 'select',
        opciones: TIPOS_DOCUMENTO,
        requerido: true,
      },
      { clave: 'carrera_id', etiqueta: 'Carrera', referencia: 'carreras', columna: true },
      { clave: 'plan_estudio_id', etiqueta: 'Plan de estudio', referencia: 'planes-estudio' },
      { clave: 'archivo_id', etiqueta: 'Archivo (PDF o imagen)', tipo: 'archivo' },
      {
        clave: 'url_externa',
        etiqueta: 'o enlace externo (https://)',
        tipo: 'url',
        maxLength: 2000,
      },
      { clave: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' },
      { clave: 'fecha_actualizacion', etiqueta: 'Fecha de actualización', tipo: 'date' },
      { clave: 'orden', etiqueta: 'Orden', tipo: 'number', max: 32767, porDefecto: '1' },
      { clave: 'fuente', etiqueta: 'Procedencia (interna)', maxLength: 255 },
    ],
  },
  {
    id: 'calendario',
    etiqueta: 'Calendario académico',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion:
      'Fechas oficiales del ciclo. Las mesas de examen se destacan solas; no hace falta cargarlas aparte.',
    campos: [
      {
        clave: 'ciclo',
        etiqueta: 'Ciclo (año)',
        tipo: 'number',
        requerido: true,
        max: 2100,
        columna: true,
      },
      { clave: 'titulo', etiqueta: 'Actividad', requerido: true, maxLength: 200, columna: true },
      { clave: 'tipo', etiqueta: 'Tipo', tipo: 'select', opciones: TIPOS_EVENTO, requerido: true },
      { clave: 'fecha_desde', etiqueta: 'Desde', tipo: 'date', requerido: true },
      { clave: 'fecha_hasta', etiqueta: 'Hasta', tipo: 'date' },
      { clave: 'descripcion', etiqueta: 'Detalle', tipo: 'textarea' },
      { clave: 'destacado', etiqueta: 'Destacar en negrita', tipo: 'boolean', porDefecto: false },
    ],
  },
  {
    id: 'personas',
    etiqueta: 'Autoridades y plantel',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion: 'Nombres y cargos de Institucional › Nosotros.',
    campos: [
      {
        clave: 'nombre',
        etiqueta: 'Nombre y apellido',
        requerido: true,
        maxLength: 160,
        columna: true,
      },
      { clave: 'cargo', etiqueta: 'Cargo', maxLength: 120 },
      {
        clave: 'detalle',
        etiqueta: 'Aclaración bajo el nombre (ej.: Turno Noche)',
        maxLength: 120,
      },
      {
        clave: 'grupo',
        etiqueta: 'Grupo',
        tipo: 'select',
        opciones: GRUPOS_PERSONA,
        requerido: true,
        columna: true,
      },
      { clave: 'orden', etiqueta: 'Orden', tipo: 'number', max: 32767, porDefecto: '1' },
      { clave: 'fuente', etiqueta: 'Procedencia (interna)', maxLength: 255 },
    ],
  },
  {
    id: 'cuerpo-docente',
    etiqueta: 'Cuerpo docente por carrera',
    grupo: 'contenidos',
    estado: 'activo',
    descripcion:
      'Nómina que publica la ficha de cada carrera, tal como la informa el instituto. Las materias son opcionales: completarlas solo si la fuente las indica.',
    campos: [
      {
        clave: 'carrera_id',
        etiqueta: 'Carrera',
        referencia: 'carreras',
        requerido: true,
        columna: true,
      },
      {
        clave: 'nombre',
        etiqueta: 'Nombre y apellido',
        requerido: true,
        maxLength: 160,
        columna: true,
      },
      { clave: 'materias', etiqueta: 'Materias a cargo (opcional)', maxLength: 500 },
      { clave: 'orden', etiqueta: 'Orden', tipo: 'number', max: 32767 },
      { clave: 'fuente', etiqueta: 'Procedencia (interna)', maxLength: 255 },
    ],
  },
];
