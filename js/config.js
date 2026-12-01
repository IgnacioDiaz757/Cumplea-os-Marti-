/* =====================================================================
   UN PEDACITO DE NOSOTROS — CONFIGURACIÓN CENTRAL
   =====================================================================
   Todo el contenido de la plataforma vive acá. Editás este archivo y
   no hace falta tocar ningún otro.

   • Los textos aceptan {{name}} (nombre de ella) y {{me}} (tu nombre).
   • Todo lo marcado con  ★ EDITÁ  es un placeholder de ejemplo.
   • Las fotos se ponen en assets/memories/ (o donde quieras) y se
     referencian con su ruta. Si el archivo no existe, se muestra un
     marco de ejemplo elegante: nunca se rompe nada.
   ===================================================================== */

window.NOS_CONFIG = {

  /* ---------- 1. DATOS BÁSICOS ---------- */
  herName: "Marti",                    // ★ EDITÁ — nombre de ella
  myName: "Juani",                      // ★ EDITÁ — tu nombre / cómo firmás
  startDate: "2026-07-11T00:00:00",    // ★ EDITÁ — inicio de la relación (AAAA-MM-DDTHH:MM:SS)
  importantDate: {                     // ★ EDITÁ — fecha que se muestra en la bienvenida
    label: "Nuestro día",
    date: "2026-07-11"
  },
  // Fecha en la que se abre la caja "regalo del futuro".
  futureGiftDate: "2027-06-01",        // ★ EDITÁ

  /* ---------- SECCIONES ACTIVAS ----------
     Versión compacta de cumpleaños. Para volver a activar alguna, agregá su id:
     story, letters, quiz, gifts, badday, dreams, music, heart, album, future, progress, finale */
  enabledSections: ["dashboard", "story", "letters", "gifts", "album", "music", "game", "night", "finale"],

  /* Cumpleaños (mes-día). ★ EDITÁ con la fecha real. */
  birthday: { date: "12-06", label: "tu cumpleaños" },

  /* ---------- 2. ACCESO (opcional) ----------
     ⚠ No es seguridad real: cualquiera que inspeccione el código puede
     ver la contraseña. Sirve como un "toc toc" romántico, nada más. */
  access: {
    enabled: false,                    // ← poné true para activar la pantalla de acceso
    password: "mi lugar favorito",     // ★ EDITÁ (no distingue mayúsculas ni tildes)
    title: "Antes de entrar…",
    prompt: "Para entrar necesitás decir las palabras que solo nosotros sabemos.",
    placeholder: "Escribí la contraseña",
    hint: "Pista: es lo que vos sos para mí."   // aparece después de 3 intentos
  },

  /* ---------- 3. BIENVENIDA ---------- */
  welcome: {
    lines: [
      "Hay lugares a los que uno llega sin buscarlos...",
      "y personas que terminan convirtiéndose en su lugar favorito."
    ],
    closing: "Y vos sos el mío.",
    button: "Entrar a nuestro mundo"
  },

  /* ---------- 4. DASHBOARD ---------- */
  dashboardMessages: [
    "Hoy te elegí otra vez, como todos los días.",
    "Si estás leyendo esto, quiere decir que pensé en vos. O sea: siempre.",
    "Sos mi parte favorita del día.",
    "No sé qué hice bien para encontrarte, pero no pienso soltarlo.",
    "Con vos hasta lo común se vuelve lindo.",
    "Que tengas un día tan lindo como vos me hacés sentir.",
    "Me alegra que existas, y más que estés conmigo.",
    "Una sonrisa tuya me arregla cualquier día."
  ],

  /* ---------- 5. RECUERDOS (Nuestra historia) ----------
     photos: lista de rutas. Podés poner varias por recuerdo. */
  memories: [
    { id: "conocernos", date: "2026-05-10", hideDate: true, title: "Cómo nos conocimos",
      summary: "El día en que todo empezó sin que lo supiéramos.",
      description: "No es la foto del cine, pero es una de las primeras fotos de cuando nos conocimos.",
      personal: "Si hubiese sabido lo que ese día iba a significar, te hubiera hablado mucho antes. Gracias por todo.",
      photos: ["assets/memories/conocimos.jpeg"] },
    { id: "comienzo", date: "2026-06-20", hideDate: true, title: "El comienzo de nuestra historia", sample: true,
      summary: "Cuando empezamos a hablar todos los días.",
      description: "★ EDITÁ — Los primeros mensajes, las primeras charlas largas, el momento en que me di cuenta de que esperaba tu respuesta más que cualquier otra cosa.",
      personal: "Ahí entendí que no era una charla más.",
      photos: ["assets/memories/tu.jpeg"] },
    { id: "primera-salida", date: "2026-07-02", hideDate: true, title: "Nuestra primera salida",
      summary: "Por más comidas juntos.",
      description: "Por más comidas juntos. Y que la próxima terminemos la comida y pidamos uno solo para los dos.",
      personal: "Volvería a vivir esa tarde mil veces.",
      photos: ["assets/memories/comida.jpeg", "assets/memories/helado.jpeg"] },
    { id: "primer-beso", date: "2026-07-11", hideDate: true, title: "Nuestras siestas",
      summary: "Por más siestas juntos, dormilones.",
      description: "Por más siestas juntos, dormilones. Esas tardes en las que no hacemos nada más que quedarnos abrazados, con la cabeza apoyada en el otro, sin apuro y sin ganas de que termine el día.",
      personal: "Mi lugar favorito para dormir es al lado tuyo.",
      photos: ["assets/memories/durmiendo.jpeg"] },
    { id: "momento-importante", date: "2026-08-15", hideDate: true, title: "Un momento importante", sample: true,
      summary: "Uno de esos días que se quedan para siempre.",
      description: "★ EDITÁ — Una fecha, un festejo, una charla importante, algo que marcó un antes y un después.",
      personal: "Gracias por estar en los días que más importan.",
      photos: ["assets/memories/rica-merienda.jpeg"] },
    { id: "primer-viaje", date: "2026-09-19", hideDate: true, title: "Nuestras meriendas",
      summary: "Por más meriendas dulces o saladas.",
      description: "Por más meriendas dulces o saladas, jajajaja, si es que encontramos lugares.",
      personal: "Me gusta cualquier lugar si es con vos.",
      photos: ["assets/memories/meriendax2.jpeg"] },
    { id: "dia-divertido", date: "2026-10-10", hideDate: true, title: "Un día que nos reímos hasta llorar",
      summary: "Cuando nos reímos en el Mostaza.",
      description: "Cuando nos reímos en el Mostaza, hasta llorar, hasta que nos dolió la panza y no podíamos parar. Ese día que ninguno de los dos puede contar sin volver a reírse.",
      personal: "Tu risa es mi sonido favorito. No es opinión, es un hecho.",
      photos: ["assets/memories/reir.jpeg"] },
    { id: "superamos", date: "2026-11-02", hideDate: true, title: "Lo que superamos juntos", sample: true,
      summary: "No todo fue fácil, y justamente por eso valió.",
      description: "★ EDITÁ — Un momento difícil que atravesaron, y cómo salieron más fuertes. Escribilo con cariño y sin dramatizar.",
      personal: "Me quedo con que, aun en lo difícil, elegimos seguir de la mano.",
      photos: ["assets/memories/enojada.jpeg", "assets/memories/merienda.jpeg"] },
    { id: "conservar", date: "2026-11-15", hideDate: true, title: "Un recuerdo que quiero conservar",
      summary: "Por más salidas al dique y más mateadas juntos.",
      description: "Por más salidas al dique, más mateadas juntos y más tardes simples a tu lado. Lo simple, con vos, es lo más grande que tengo.",
      personal: "Quiero muchos días así con vos.",
      photos: ["assets/memories/juntos.jpeg"] },
    { id: "paseos", date: "2026-11-25", hideDate: true, title: "Nuestros paseos",
      summary: "Por más paseos largos y más salidas juntos.",
      description: "Por más paseos largos, más salidas juntos y más lugares para descubrir de tu mano. No importa a dónde vayamos, lo mejor es el camino con vos.",
      personal: "Caminemos todo lo que quede.",
      photos: ["assets/memories/vcp.jpeg"] },
    { id: "presente", date: "2026-12-01", hideDate: true, title: "Nuestro presente", sample: true,
      summary: "Hoy: nosotros, y todo lo que falta.",
      description: "★ EDITÁ — Cómo estamos hoy, qué sentís, qué siento, y lo que viene.",
      personal: "Estoy donde quiero estar.",
      photos: ["assets/memories/nosotros.jpeg"] }
  ],

  /* ---------- 6. CARTAS ---------- */
  letters: [
    { id: "siento", title: "Lo que siento por vos", teaser: "Para empezar por lo más importante.",
      paragraphs: [
        "{{name}}, esta es de esas cosas que cuesta decir en voz alta, así que las escribo.",
        "Lo que siento por vos es tranquilo y enorme a la vez. Es llegar a un lugar y sentir que ahí está lo que buscaba. Es querer contarte todo, hasta lo que no tiene importancia, solo porque quiero que estés en mis días.",
        "No sé en qué momento exacto pasó, pero un día me di cuenta de que ya no imaginaba las cosas sin vos en ellas.",
        "Gracias por dejarme quererte."
      ], sign: "{{me}}" },
    { id: "admiro", title: "Lo que admiro de vos", teaser: "Una lista que se queda corta.",
      paragraphs: [
        "Admiro cómo sos con la gente que querés. Cómo te importa, cómo te acordás de los detalles, cómo estás.",
        "Admiro tu forma de seguir adelante aun cuando el día te pesa. Muchas veces no te das cuenta de lo fuerte que sos, pero yo sí.",
        "Admiro tus ganas, tu forma de reírte de vos misma y esa manera tuya de hacer que todo parezca un poco más liviano.",
        "Y amo que me sacás adelante siempre, aunque yo solo tenga ganas de dormir."
      ], sign: "{{me}}" },
    { id: "dia-dificil", title: "Cuando tengas un día difícil", teaser: "Para abrir cuando todo pese un poco más.",
      paragraphs: [
        "Si estás leyendo esto es porque hoy no fue un buen día. Primero: un abrazo enorme, de esos largos.",
        "No hace falta que estés bien ahora. No hace falta que lo entiendas todo ni que seas fuerte. Podés estar cansada, enojada o simplemente triste, y está bien.",
        "Lo que sí quiero que recuerdes es que los días malos pasan, y que yo estoy de este lado. Para escucharte o para quedarme callado al lado tuyo, lo que necesites.",
        "Respirá hondo. Tomá agua. Y cuando puedas, escribime. Acá estoy."
      ], sign: "{{me}}" },
    { id: "dudas", title: "Si alguna vez dudás de cuánto te amo", teaser: "Por si el mundo te susurra otra cosa.",
      paragraphs: [
        "Si alguna vez dudás, que sea por un rato y no más.",
        "Pensá en que te elegí cuando no tenía por qué hacerlo, y que sigo eligiéndote cuando es fácil y cuando es difícil. Pensá en las veces que dejé todo para estar con vos y en todas las que quise hacerlo y no pude.",
        "El amor no siempre se ve como en las películas. A veces es un mensaje a la mañana, un 'avisame cuando llegues', una paciencia que no sabía que tenía.",
        "Eso soy yo con vos. Siempre."
      ], sign: "{{me}}" },
    { id: "sueno", title: "Lo que sueño vivir con vos", teaser: "Cosas que imagino cuando me quedo mirando la nada.",
      paragraphs: [
        "A veces me quedo pensando en cosas simples: despertarnos sin apuro, cocinar mal algo juntos, planear un viaje que quizás nunca hagamos.",
        "Sueño con conocer lugares a tu lado. Con tener una casa donde se sienta que somos nosotros. Con sobremesas largas y una playlist que ya sea de los dos.",
        "Pero sobre todo sueño con las cosas chiquitas: tu mano, tu risa, tu cabeza apoyada en mi hombro mientras vemos algo que ninguno está mirando realmente.",
        "Y uno bien concreto: ir a Europa con vos y subir una foto igual a la que subió Damon de Elena, jajaja."
      ], sign: "{{me}}" },
    { id: "futuro", title: "Una carta para nuestro futuro", teaser: "Para que la leamos juntos más adelante.",
      paragraphs: [
        "Si estás leyendo esto dentro de mucho tiempo, quiero que sepas que lo escribí con el corazón lleno y sin saber qué nos iba a pasar.",
        "Espero que hayamos conocido muchos lugares. Que sigamos riéndonos de las mismas cosas, y de otras nuevas. Que hayamos cuidado esto como se cuida lo que importa.",
        "Si algo se complicó, espero que lo hayamos resuelto abrazados y no de espaldas.",
        "Gracias por el camino hasta acá. Vamos por más."
      ], sign: "{{me}}, desde el pasado" },
    { id: "olvides", title: "Lo que nunca quiero que olvides", teaser: "Cuatro cosas para guardar.",
      paragraphs: [
        "Que sos suficiente. Tal como sos, un martes cansada o un sábado con ganas de todo.",
        "Que tu felicidad me importa de verdad, no como frase hecha.",
        "Que me haces mejor persona sin proponértelo.",
        "Y que, pase lo que pase, siempre vas a tener un lugar donde volver. Ese lugar soy yo."
      ], sign: "{{me}}" }
  ],

  /* ---------- 7. QUIZ ¿CUÁNTO ME CONOCÉS? ----------
     answer = posición de la respuesta correcta (0 = primera, 1 = segunda…).
     ★ EDITÁ las opciones y las respuestas correctas con tus datos reales. */
  quiz: {
    intro: "Quince preguntas sobre mí. No hay premio… bueno, sí: un mensaje al final.",
    questions: [
      { q: "¿Cuál es mi comida favorita?", options: ["Pizza", "Milanesas", "Pastas", "Asado"], answer: 0, note: "Lo sabías, la pizza nunca falla." },
      { q: "¿Qué cosa me hace enojar fácilmente?", options: ["Esperar mucho", "Que me interrumpan", "El tráfico", "Que no me contesten"], answer: 1, note: "Ya lo sé, trabajo en eso." },
      { q: "¿Cuál sería mi viaje soñado?", options: ["Europa", "Una playa tranquila", "La montaña", "Japón"], answer: 3, note: "Algún día vamos, lo prometo." },
      { q: "¿Qué fue lo primero que me gustó de vos?", options: ["Tu sonrisa", "Tu forma de ser", "Tu mirada", "Tu risa"], answer: 1, note: "Y después me gustó todo lo demás." },
      { q: "¿Qué hacemos cuando queremos pasar tiempo juntos?", options: ["Ver series", "Salir a caminar", "Comer algo rico", "Ninguna, hablar y ya"], answer: 3, note: "Con vos cualquier plan sirve." },
      { q: "¿Cuál de los dos es más celoso?", options: ["Vos", "Yo", "Los dos por igual", "Ninguno (mentira)"], answer: 1, note: "Un poquito, sí. Pero lo trabajo." },
      { q: "¿Quién se queda dormido primero?", options: ["Vos", "Yo", "Depende del día", "Nadie, hablamos hasta tarde"], answer: 1, note: "Siempre yo, ni discutir." },
      { q: "¿Quién pide perdón primero?", options: ["Vos", "Yo", "El que tiene más hambre", "Nadie, esperamos"], answer: 1, note: "Se aprende, se aprende." },
      { q: "¿Qué es lo que más disfruto cuando estoy con vos?", options: ["Reírnos", "Los abrazos", "Las charlas", "Que me escuches"], answer: 0, note: "Todo, pero sobre todo eso." },
      { q: "¿Cuál sería nuestro plan perfecto?", options: ["Cine + comida", "Un día de playa", "Un picnic", "Quedarnos en casa"], answer: 3, note: "Y sin mirar el reloj." },
      { q: "¿Qué canción me hace pensar en vos?", options: ["La canción 1", "La canción 2", "La canción 3", "Todas"], answer: 3, note: "★ EDITÁ con una canción real." },
      { q: "¿Cuál es mi color favorito?", options: ["Negro", "Azul", "Verde", "Rosa (por vos)"], answer: 0, note: "Aunque el rosa va ganando." },
      { q: "¿Qué me da más miedo?", options: ["Las alturas", "Perder a alguien que quiero", "Los bichos", "Hablar en público"], answer: 1, note: "Por eso te cuido tanto." },
      { q: "¿Cuál es mi mayor sueño?", options: ["Viajar por el mundo", "Tener mi propio proyecto", "Formar una familia", "Todas las anteriores"], answer: 3, note: "Y vos estás en todos." },
      { q: "¿Cuánto te quiero?", options: ["Mucho", "Muchísimo", "Más que ayer", "No hay forma de medirlo"], answer: 3, note: "No hay respuesta incorrecta en esta." }
    ],
    results: [
      { min: 0,  title: "Todavía tenés mucho por descubrir", text: "Menos mal que tenemos toda la vida para que me conozcas mejor." },
      { min: 40, title: "Me conocés bastante", text: "Más de lo que yo creía. Prestás atención hasta cuando no parece." },
      { min: 70, title: "Me conocés muy bien", text: "Casi me leés la mente. Qué suerte la mía." },
      { min: 95, title: "Me conocés de memoria", text: "Perfecto. Sos mi persona." }
    ],
    closing: "Sea cual sea tu resultado, lo importante es que me elijas para seguir descubriéndonos. Yo te elijo a vos."
  },

  /* ---------- 8. CAJITA DE SORPRESAS ----------
     unlock (opcional): { type, count } con type = letters | memories | quiz |
     dreams | hearts | secrets | gifts | sections | date */
  gifts: [
    { id: "g-mensaje", icon: "mail", title: "Un mensaje de amor", kind: "message",
      text: "{{name}}, quería dejarte este mensaje escondido: gracias por hacerme sentir que estoy en casa, aunque estemos en cualquier lado." },
    { id: "g-abrazo", icon: "heart", title: "Un abrazo virtual", kind: "hug",
      text: "Cerrá los ojos un segundo. Respirá. Imaginá que estoy ahí, apretándote fuerte." },
    { id: "g-beso", icon: "sparkles", title: "Un beso", kind: "kiss",
      text: "Uno de esos besos en la frente que dicen todo." },
    { id: "g-recuerdo", icon: "camera", title: "Un recuerdo especial", kind: "memory",
      text: "Mirá este recuerdo que elegí para vos:",
      unlock: { type: "memories", count: 3 } },
    { id: "g-cita", icon: "star", title: "Vale por una cita", kind: "voucher",
      voucher: "Vale por una cita",
      text: "Una salida planeada por mí: yo elijo el lugar y la sorpresa, vos solo ponés las ganas y tu mejor sonrisa.",
      fine: "Válido siempre. Sin vencimiento.",
      unlock: { type: "letters", count: 2 } },
    { id: "g-peli", icon: "play", title: "Vale por una noche de películas", kind: "voucher",
      voucher: "Noche de películas",
      text: "Manta, snacks y la película que quieras. Aunque sea la misma por quinta vez.",
      fine: "Incluye abrazos ilimitados.",
      unlock: { type: "letters", count: 3 } },
    { id: "g-comida", icon: "gift", title: "Vale por elegir qué comer", kind: "voucher",
      voucher: "Vos elegís qué comer",
      text: "Sin discutir, sin 'no sé, vos elegí'. Pedís lo que quieras y yo invito.",
      fine: "No se aceptan reclamos posteriores.",
      unlock: { type: "memories", count: 4 } },
    { id: "g-dia", icon: "sun", title: "Un día en el que vos elegís el plan", kind: "voucher",
      voucher: "Un día, tu plan",
      text: "Un día entero donde decidís vos todo: a dónde vamos, qué hacemos y a qué hora volvemos.",
      fine: "Yo solo acompaño y sonrío.",
      unlock: { type: "sections", count: 3 } },
    { id: "g-secreta", icon: "lock", title: "Una sorpresa secreta", kind: "voucher",
      voucher: "Vale por hacer lo que vos quieras",
      text: "Encontraste algo que no cualquiera encuentra. Este vale es para que hagamos lo que vos quieras, cuando quieras y como quieras.",
      fine: "Válido siempre. Sin vencimiento.",
      unlock: { type: "game", id: "secreta" } },
    { id: "g-futuro", icon: "moon", title: "Un regalo para más adelante", kind: "message",
      text: "Ya llegó el día. ★ EDITÁ — Acá va el regalo que se desbloquea con el tiempo: una carta, una entrada, un viaje.",
      unlock: { type: "date" } }
  ],

  /* ---------- 9. UN DÍA DIFÍCIL ----------
     anim: breathe | hearts | sparkle | pop | memory | miss | voice
     audio: ruta a un mp3/m4a/ogg grabado por vos (opcional)
     photo: foto opcional */
  badDay: [
    { id: "abrazo", label: "Necesito un abrazo", icon: "heart", anim: "breathe",
      title: "Venite, te abrazo",
      messages: [
        "Imaginate mi abrazo largo, de los que no se sueltan hasta que vos quieras. Respiremos juntos un ratito.",
        "Sé que ahora estoy lejos o que no puedo estar, pero mandame un pensamiento. Yo te abrazo con toda la fuerza que tengo."
      ] },
    { id: "sonreir", label: "Necesito sonreír", icon: "sun", anim: "sparkle",
      title: "A ver esa sonrisa",
      messages: [
        "Acordate de la vez que nos reímos tanto que no podíamos parar. Esa fuiste vos, así de linda.",
        "Dato: sos la única persona que logra que me ría de mí mismo. Y no lo hago con cualquiera."
      ] },
    { id: "querida", label: "Quiero sentirme querida", icon: "sparkles", anim: "hearts",
      title: "Sos muy querida",
      messages: [
        "Sos importante para mí todos los días, no solo cuando es fácil. No hay día que no piense en vos.",
        "Te quiero por cómo sos, por cómo te preocupás por los demás y hasta por cómo te enojás cuando tenés hambre."
      ] },
    { id: "triste", label: "Estoy triste", icon: "moon", anim: "breathe",
      title: "Está bien estar triste",
      messages: [
        "No tenés que explicarlo ahora. Está bien llorar, está bien no tener ganas de nada. Acá me quedo, sin apuro.",
        "Los días tristes también pasan. Y yo voy a estar cuando termine, y mientras tanto también."
      ] },
    { id: "enojada", label: "Estoy enojada", icon: "x", anim: "pop",
      title: "Descargá todo",
      messages: [
        "Enojate todo lo que necesites. Después, si querés, me contás. Y si no, también.",
        "Tenés derecho a estar molesta. Tocá la burbuja las veces que haga falta, hasta que se vaya."
      ] },
    { id: "recordar", label: "Quiero recordar algo lindo", icon: "camera", anim: "memory",
      title: "Algo lindo para vos",
      messages: ["Mirá lo que encontré para que sonrías un poquito:"] },
    { id: "extrano", label: "Extraño estar con vos", icon: "clock", anim: "miss",
      title: "Yo también te extraño",
      messages: [
        "Aunque no estemos juntos, estás en mi cabeza todo el tiempo. Cada día que pasa es un día menos para volver a verte.",
        "Extrañarte es la forma en que me doy cuenta de lo mucho que me importás."
      ], photo: "assets/memories/extrano-1.jpg" },
    { id: "voz", label: "Necesito escuchar tu voz", icon: "mic", anim: "voice",
      title: "Escuchame",
      messages: ["Te dejé un audio para que me escuches cuando me necesites. Dale play."],
      audio: "assets/audio/mensaje-1.mp3" }   // ★ EDITÁ — grabá tu audio y ponelo acá
  ],

  /* ---------- 10. SUEÑOS ---------- */
  dreams: {
    categories: [
      { id: "lugares", label: "Lugares", icon: "compass", items: [
        { id: "l1", text: "Conocer una ciudad nueva juntos" },
        { id: "l2", text: "Ver un atardecer frente al mar" },
        { id: "l3", text: "Visitar el lugar donde soñamos vivir" } ] },
      { id: "viajes", label: "Viajes", icon: "plane", items: [
        { id: "v1", text: "Un viaje largo, sin fecha de vuelta" },
        { id: "v2", text: "Una escapada de fin de semana espontánea" },
        { id: "v3", text: "Viajar a Japón" } ] },
      { id: "salidas", label: "Salidas", icon: "star", items: [
        { id: "s1", text: "Ir a un recital juntos" },
        { id: "s2", text: "Una cena que recordemos por años" },
        { id: "s3", text: "Bailar en cualquier lado, sin saber bailar" } ] },
      { id: "experiencias", label: "Experiencias", icon: "sparkles", items: [
        { id: "e1", text: "Ver las estrellas desde un lugar sin luces" },
        { id: "e2", text: "Hacer un curso juntos" },
        { id: "e3", text: "Hacernos una sesión de fotos" } ] },
      { id: "comidas", label: "Comidas", icon: "gift", items: [
        { id: "c1", text: "Probar comida de un país nuevo" },
        { id: "c2", text: "Cocinar algo difícil entre los dos" },
        { id: "c3", text: "Hacer una pizza casera desde cero" } ] },
      { id: "juntos", label: "Cosas juntos", icon: "heart", items: [
        { id: "j1", text: "Una noche de series sin culpa" },
        { id: "j2", text: "Tener una rutina que sea nuestra" },
        { id: "j3", text: "Armar un álbum de fotos impreso" } ] },
      { id: "metas", label: "Metas", icon: "flag", items: [
        { id: "m1", text: "Ahorrar para nuestro primer gran plan" },
        { id: "m2", text: "Apoyarnos en cada meta del otro" },
        { id: "m3", text: "Cuidar nuestra salud juntos" } ] },
      { id: "futuro", label: "Futuro", icon: "moon", items: [
        { id: "f1", text: "Tener nuestro lugar" },
        { id: "f2", text: "Seguir eligiéndonos cada día" },
        { id: "f3", text: "Envejecer y reírnos de esta lista" } ] }
    ]
  },

  /* ---------- 11. PLAYLIST ----------
     Poné tus MP3 en assets/music/ y listalos acá. */
  songs: [
    { id: "s1", title: "PPC", artist: "ROA x Hades66", file: "assets/music/ppc.mp3", cover: "assets/memories/nosotros.jpeg",
      why: "Me la hiciste conocer vos y desde ese día no puedo dejar de escucharla. Me representa mucho a mí, a vos y a nosotros: por eso es esta." }
  ],

  /* ---------- 12. CORAZÓN ---------- */
  heart: {
    goal: 100,   // para el % de progreso
    messages: [
      { from: 0,    text: "Tocá el corazón" },
      { from: 1,    text: "Cada latido me recuerda a vos" },
      { from: 10,   text: "Un poquito más de amor" },
      { from: 25,   text: "Seguí, que me gusta cómo se siente" },
      { from: 50,   text: "No hay contador que pueda medir esto" },
      { from: 100,  text: "Podría pasarme la vida eligiéndote" },
      { from: 200,  text: "Ya perdí la cuenta, pero no las ganas" },
      { from: 400,  text: "Sos la razón por la que late así" },
      { from: 777,  text: "Hasta la suerte se puso de nuestro lado" },
      { from: 1000, text: "Mil veces vos. Mil veces sí." }
    ],
    rewards: [
      { at: 25,   title: "Primer latido grande", text: "Llegaste a 25. Si estuviera ahí, ya te habría dado un beso por cada uno." },
      { at: 100,  title: "Cien veces vos", text: "100 latidos. Cien motivos, y me quedo corto. Gracias por tocar mi corazón, literal y figurado." },
      { at: 250,  title: "Un secreto del corazón", text: "Cada vez que sonreís sin darte cuenta, yo me enamoro un poquito más. ★ EDITÁ — Acá podés escribir una confesión." },
      { at: 500,  title: "Medio millar de amor", text: "500. Ya te ganaste un abrazo de oso, cobralo cuando quieras." },
      { at: 1000, title: "Mil latidos", text: "Mil. Podés tocar mil más. Te elegiría igual en cada uno." }
    ]
  },

  /* ---------- 13. ÁLBUM ---------- */
  album: {
    categories: [
      { id: "nosotros", label: "Nosotros" },
      { id: "salidas", label: "Salidas" },
      { id: "viajes", label: "Viajes" },
      { id: "graciosos", label: "Momentos graciosos" },
      { id: "especiales", label: "Recuerdos especiales" }
    ],
    // type: "photo" (por defecto) o "video"
    items: [
      { id: "a1", cat: "especiales", date: "2026-11-01", hideDate: true, src: "assets/memories/conocimos.jpeg", caption: "Cuando nos conocimos" },
      { id: "a2", cat: "nosotros", date: "2026-11-02", hideDate: true, src: "assets/memories/tu.jpeg", caption: "Vos" },
      { id: "a3", cat: "nosotros", date: "2026-11-03", hideDate: true, src: "assets/memories/juntos.jpeg", caption: "Juntos" },
      { id: "a4", cat: "salidas", date: "2026-11-04", hideDate: true, src: "assets/memories/vcp.jpeg", caption: "Paseos" },
      { id: "a5", cat: "graciosos", date: "2026-11-05", hideDate: true, src: "assets/memories/reir.jpeg", caption: "Reírnos" },
      { id: "a6", cat: "salidas", date: "2026-11-06", hideDate: true, src: "assets/memories/merienda.jpeg", caption: "Merienda" },
      { id: "a7", cat: "salidas", date: "2026-11-07", hideDate: true, src: "assets/memories/meriendax2.jpeg", caption: "Merienda de a dos" },
      { id: "a8", cat: "salidas", date: "2026-11-08", hideDate: true, src: "assets/memories/rica-merienda.jpeg", caption: "Rica merienda" },
      { id: "a9", cat: "salidas", date: "2026-11-09", hideDate: true, src: "assets/memories/comida.jpeg", caption: "Comida" },
      { id: "a10", cat: "salidas", date: "2026-11-10", hideDate: true, src: "assets/memories/helado.jpeg", caption: "Helado" },
      { id: "a11", cat: "graciosos", date: "2026-11-11", hideDate: true, src: "assets/memories/durmiendo.jpeg", caption: "Durmiendo" },
      { id: "a12", cat: "graciosos", date: "2026-11-12", hideDate: true, src: "assets/memories/enojada.jpeg", caption: "Enojada" }
    ]
  },

  /* ---------- JUEGO (estilo Mahjong) ----------
     Ganarlo abre la "sorpresa secreta" de la cajita. photos: fotos que aparecen en las fichas (se eligen 8 al azar por partida). */
  game: {
    title: "Juego de fichas",
    kicker: "Un poquito de desafío",
    subtitle: "Uní las fichas iguales. Solo se pueden mover las que tienen un costado libre y nada encima. Limpiá todo el tablero para abrir una sorpresa.",
    winTitle: "¡Lo lograste!",
    winText: "Abriste la sorpresa secreta. Tu vale para hacer lo que quieras ya está en la cajita.",
    photos: [
      "assets/memories/conocimos.jpeg", "assets/memories/tu.jpeg", "assets/memories/juntos.jpeg",
      "assets/memories/vcp.jpeg", "assets/memories/reir.jpeg", "assets/memories/merienda.jpeg",
      "assets/memories/meriendax2.jpeg", "assets/memories/rica-merienda.jpeg", "assets/memories/comida.jpeg",
      "assets/memories/helado.jpeg", "assets/memories/durmiendo.jpeg", "assets/memories/enojada.jpeg",
      "assets/memories/nosotros.jpeg"
    ]
  },

  /* ---------- 14. SECRETOS ----------
     Los disparadores están programados en easter-eggs.js.
     Acá editás el contenido que se muestra al encontrarlos. */
  secrets: [
    { id: "hiddenHeart", title: "El corazón escondido",
      message: "Lo encontraste. Ese corazoncito estaba ahí esperándote, como yo.",
      hint: "Hay un corazón escondido en alguna carta…" },
    { id: "brandTaps", title: "Siete toques",
      message: "Siete toques. Siete, como los días de la semana en los que pienso en vos.",
      hint: "El nombre de arriba no es solo un nombre." },
    { id: "magicWords", title: "Las palabras mágicas",
      message: "Lo escribiste. Y yo lo escribiría mil veces más.",
      hint: "Hay palabras que, escritas, abren cosas." },
    { id: "dateTaps", title: "Los días juntos",
      message: "Esos días juntos que contás no son un número: son todos los que quiero seguir sumando.",
      hint: "Ese número de días juntos tiene curiosidad por vos." },
    { id: "nightOwl", title: "Noctámbula",
      message: "Entraste de madrugada. Si estás despierta, ojalá sea porque estás pensando en algo lindo. Buenas noches, mi amor.",
      hint: "Algo especial pasa si venís cuando todo duerme." }
  ],

  /* ---------- 15. FUTURO ---------- */
  future: {
    title: "Lo que viene",
    intro: "Nada de esto está escrito. Pero lo quiero con todo.",
    cards: [
      { title: "Quiero seguir conociéndote", text: "Todavía me falta saber mil cosas de vos, y quiero descubrirlas despacio, una por una." },
      { title: "Quiero seguir riéndome con vos", text: "Que siempre haya un chiste que solo nosotros entendemos." },
      { title: "Quiero conocer lugares a tu lado", text: "No importa a dónde, importa que sea con tu mano en la mía." },
      { title: "Quiero que sigamos creciendo", text: "Cada uno en lo suyo, pero siempre juntos en lo importante." },
      { title: "Quiero estar en tus días buenos y malos", text: "En los buenos para festejarlos y en los malos para que no los pases sola." },
      { title: "Quiero seguir construyendo nuestra historia", text: "Hoja por hoja, recuerdo por recuerdo, hasta que no entre más." }
    ],
    promises: [
      "Prometo escucharte aunque esté cansado.",
      "Prometo acordarme de los detalles que a vos te importan.",
      "Prometo pedirte perdón cuando me equivoque.",
      "Prometo cuidar lo nuestro como se cuida lo que más importa."
    ]
  },

  /* ---------- 16. FINAL ---------- */
  finale: {
    requiredVisits: 3,   // cuántas secciones principales tiene que visitar para desbloquearlo
    teaser: "Algo te está esperando al final del recorrido.",
    paragraphs: [
      "Entre todas las cosas que podría hacer, todos los lugares a los que podría ir y todos los caminos que podría elegir, hay algo que tengo muy claro: me gusta compartir mi vida con vos.",
      "Y si tuviera que elegir de nuevo, te volvería a elegir.",
      "Gracias por ser parte de mi vida. Esto es solamente una pequeña forma de mostrarte todo lo que significás para mí."
    ],
    closing: "Siempre te elegiría.",
    signature: "Con amor, siempre."
  },

  /* ---------- AUDIO DE FONDO / EFECTOS ---------- */
  sounds: { defaultVolume: 0.6 }
};
