// ============================================================
//  DATOS DEL SITIO — Instituto Orígenes
//  ------------------------------------------------------------
//  Todos los textos, links y cursos viven acá.
//  Para cambiar algo de la página (un link, una pregunta,
//  un curso nuevo), se edita ESTE archivo y no los componentes.
//  Mañana, cuando exista el backend, estos datos podrán venir
//  de la API en lugar de estar escritos a mano.
// ============================================================

export const contacto = {
  whatsapp: 'https://wa.link/tvrr0p', // link de la bio de Instagram
  instagram: 'https://www.instagram.com/instituto.origenes/',
  instagramUser: '@instituto.origenes',
  email: '', // ← poner acá el mail de la academia, por ejemplo 'contacto@institutoorigenes.com.ar'
  ubicacion: 'San Luis, Capital',
}

export const navegacion = [
  { id: 'diferencia', texto: 'Por qué Orígenes' },
  { id: 'materias', texto: 'Materias' },
  { id: 'curso', texto: 'El curso' },
  { id: 'metodo', texto: 'Cómo trabajamos' },
  { id: 'experiencias', texto: 'Experiencias' },
  { id: 'preguntas', texto: 'Preguntas' },
]

// Lo que distingue a Orígenes (sin compararse con nadie)
export const diferencial = {
  titulo: 'Mucho más que prepararte',
  tituloMano: 'para el ingreso',
  bajada: 'En Orígenes construimos las bases científicas y desarrollamos las herramientas de razonamiento y aprendizaje que vas a necesitar durante tu carrera universitaria.',
  puntos: [
    'La base de ciencias que sirve para cualquier carrera',
    'Llegás preparado a la universidad que elijas',
    'Entendés los temas, no los repetís',
    'Aprendés a reconocer y corregir tus propios errores',
    'Grupos reducidos con seguimiento real',
  ],
  lema: 'Aprendés a pensar.',
  lema2: 'Aprendés a aprender.',
}

// Por qué hace falta prepararse (del posteo de Instagram)
export const motivos = [
  { titulo: 'Lo que te evalúan no siempre se vio', texto: 'En el secundario muchas veces no llegan a enseñarte los temas que el ingreso da por sabidos.' },
  { titulo: 'El ingreso tiene su propia lógica', texto: 'Otro nivel, otro ritmo y otra forma de preguntar. Conviene conocerla antes de empezar.' },
  { titulo: 'Los videos solos no alcanzan', texto: 'Mirar explicaciones ayuda, pero sin práctica guiada y alguien que corrija, cuesta avanzar.' },
  { titulo: 'Un buen comienzo ahorra mucho', texto: 'Llegar con base te ahorra tiempo, frustraciones y materias recursadas.' },
]

// Para quién es el curso
export const perfiles = [
  { icono: 'school', titulo: 'Estás terminando el secundario', texto: 'Cursás los dos últimos años: 5.º y 6.º, o 6.º y 7.º si vas a una técnica. Querés llegar al ingreso con los temas firmes, sin improvisar.' },
  { icono: 'grad', titulo: 'Ya terminaste', texto: 'Egresaste hace poco y sabés que necesitás reforzar antes de empezar tu carrera.' },
  { icono: 'adult', titulo: 'Querés retomar', texto: 'Pasaron años desde el secundario y hoy es tu momento de empezar una carrera.' },
]

// Materias del curso — cada una se muestra en su solapa,
// presentada por el científico con la pose indicada.
// pose: saludo | eureka | tubo | pizarron | lupa | iman
// ayudante: true = aparece Patito Mat al lado
export const materias = [
  {
    id: 'matematica',
    nombre: 'Matemática',
    pose: 'eureka',
    frase: '¡La matemática es el idioma de todas las ciencias!',
    detalle: 'La herramienta que vas a usar en Física, en Química y en toda la carrera.',
    temas: ['Números y operaciones', 'Álgebra y ecuaciones', 'Funciones y gráficos', 'Trigonometría'],
    pizarron: ['f(x) = 2x + 1', 'x² − 5x + 6 = 0'],
    ayudante: true,
  },
  {
    id: 'fisica',
    nombre: 'Física',
    pose: 'iman',
    frase: '¿Por qué se mueven las cosas? ¡Vamos a descubrirlo!',
    detalle: 'Entendemos el porqué de cada fórmula, sin memorizar.',
    temas: ['Magnitudes y unidades', 'Cinemática', 'Dinámica y fuerzas', 'Trabajo y energía'],
    pizarron: ['v = Δx / Δt', 'F = m · a'],
  },
  {
    id: 'quimica',
    nombre: 'Química',
    pose: 'tubo',
    frase: 'Todo lo que te rodea está hecho de química.',
    detalle: 'De qué está hecha la materia y cómo se transforma.',
    temas: ['Estructura atómica', 'Tabla periódica', 'Uniones químicas', 'Reacciones y estequiometría'],
    pizarron: ['2H₂ + O₂ → 2H₂O', 'n = m / M'],
  },
  {
    id: 'biologia',
    nombre: 'Biología',
    pose: 'lupa',
    frase: 'La vida, vista de cerca, es fascinante.',
    detalle: 'Según la carrera que elijas. Consultá disponibilidad.',
    temas: ['La célula', 'Biomoléculas', 'Genética básica', 'Funciones vitales'],
    pizarron: ['ADN → ARN → proteína'],
    opcional: true,
  },
]

// Cursos disponibles — agregar uno nuevo es sumar un objeto a esta lista
export const cursos = [
  {
    nombre: 'Curso de ingreso universitario',
    duracion: '4 meses',
    modalidad: 'Presencial',
    grupo: 'Grupos reducidos',
    materias: ['Matemática', 'Física', 'Química', 'Biología'],
    estado: 'Consultá la próxima fecha de inicio',
  },
]

// Las cuatro etapas del método (de la página anterior)
export const etapas = [
  { nombre: 'Conocer', texto: 'Vemos de dónde partís y qué necesitás para tu carrera.' },
  { nombre: 'Reforzar', texto: 'Afianzamos los contenidos fundamentales que el ingreso da por sabidos.' },
  { nombre: 'Practicar', texto: 'Ejercicios guiados desde el primer día, con dudas resueltas en el momento.' },
  { nombre: 'Prepararte', texto: 'Llegás al ingreso con base sólida y con confianza en lo que sabés.' },
]

// Cómo es una clase
export const clase = [
  { icono: 'users', titulo: 'Clases dinámicas', texto: 'Participativas, con preguntas y pizarrón.' },
  { icono: 'brain', titulo: 'Explicaciones claras', texto: 'Los temas difíciles, paso a paso.' },
  { icono: 'pencil', titulo: 'Ejercicios que hacen pensar', texto: 'Para entender, no para repetir.' },
  { icono: 'heart', titulo: 'Acompañamiento constante', texto: 'Seguimos tu avance de cerca.' },
]

// Experiencias: videos publicados en Instagram (no se inventan testimonios)
export const experiencias = [
  { titulo: 'Experiencia 1', texto: 'Un alumno cuenta cómo vivió el curso.', link: 'https://www.instagram.com/instituto.origenes/' },
  { titulo: 'Experiencia 2', texto: 'Otra mirada de quien ya pasó por Orígenes.', link: 'https://www.instagram.com/instituto.origenes/' },
]

export const preguntas = [
  { p: '¿A quién está dirigido el curso?', r: 'A quienes cursan los dos últimos años del secundario (5.º y 6.º, o 6.º y 7.º en las técnicas), a egresados que quieren reforzar y a adultos que quieren empezar una carrera de ciencias.' },
  { p: '¿Puedo hacerlo si terminé el secundario hace años?', r: 'Sí. La edad no importa: armamos la base desde los contenidos fundamentales para que llegues bien al ingreso.' },
  { p: '¿Me sirve para cualquier universidad?', r: 'Sí. No preparamos para una carrera o universidad puntual: damos la base de ciencias que piden todos los ingresos de carreras científicas.' },
  { p: '¿Qué materias se dan?', r: 'Matemática, Física y Química. Biología según la carrera que elijas: consultá disponibilidad.' },
  { p: '¿Las clases son presenciales?', r: 'Sí, son presenciales y en grupos reducidos, en San Luis Capital.' },
  { p: '¿Cómo me inscribo?', r: 'Escribinos por WhatsApp o por Instagram y te contamos fechas, horarios y cupos disponibles.' },
]
