/**
 * ============================================================================
 * CONTENIDO DE LOS 31 DÍAS DEL CALENDARIO DE ADVIENTO
 * ============================================================================
 * Guía rápida para personalizar cualquier día:
 * - day: Número del día (1 al 31 de diciembre).
 * - size: Tamaño de la tarjeta en el mosaico ("2x2", "2x1", "1x2" o "1x1").
 * - colorTheme: Color festivo ("red", "green", "white", "gold" o "purple").
 * - cardType: "gift" (cajita de regalo con cinta) o "envelope" (sobre festivo).
 * - category: Etiqueta breve dentro de la ventana modal.
 * - title: Título romántico de la sorpresa.
 * - message: Dedicatoria principal.
 * - coupon: Texto del cupón canjeable del día.
 * - extraLabel / extraText (opcional): Idea o espacio sugerido para personalizar.
 * ============================================================================
 */

window.ADVENT_CONFIG = {
  targetYear: 2026,
  targetMonthIndex: 11 // 11 = Diciembre en JavaScript (0 = Enero ... 11 = Diciembre)
};

window.ADVENT_DAYS = [
  {
    day: 1,
    size: "2x2",
    colorTheme: "purple",
    cardType: "gift",
    category: "Día 1 • Bienvenida",
    title: "Bienvenida Andreita, a nuestra bella cuenta regresiva a navidad y nuevo año",
    message:
      "Cada dia de este mes, se ira desbloqueando una pequeña sorpresita para ti. Cada detallito se ira desbloqueando con mucho amor y dedicacion, espero lo disfrutes mucho y no olvides nunca, que te amo con toda mi alma Andreita 💜",
    coupon:
      "Cupon para una sesion de besitos especiales donde y donde tu quieras 😚"
  },
  {
    day: 2,
    size: "1x2",
    colorTheme: "red",
    cardType: "envelope",
    viewType: "artwork",
    phrase: "Eres el solecito que ilumina y da vida a toda mi galaxia",
    imageSrc: "img/dia2-dibujo.jpg",
    imageAlt: "Dibujo de galaxia morada con un corazón que dice Tu, Mercurio, Venus, Tierra, Luna y estrellas",
    downloadFilename: "dibujito-galaxia-dia2.jpg",
    downloadLabel: "descargar dibujito 💜"
  },
  {
    day: 3,
    size: "2x1",
    colorTheme: "green",
    cardType: "gift",
    viewType: "story",
    badge: "3 de Diciembre",
    songLabel: "Mama Drama — The Neighbourhood",
    imageSrc: "img/IMG_3505.JPG",
    imageAlt: "Mi primera canción de 2026: Mama Drama de The Neighbourhood, el 1 de enero a las 12:01 a.m.",
    paragraphs: [
      "El 1 de enero a las 12:01 am, cuando aun no nos reencontrabamos, decidí darle la bienvenida al 2026 escuchando *Mama Drama* de The Neighbourhood. Su ritmo bonito basto para atraparme en una nostalgia taaaaan dulce, recordándome muchas veces de lo feliz que fui a tu lado, lo lindo que se sentía compartir mis dias contigo y lo bonito que era tenerte en mi vida...",
      "Como iniciaba este año de 2026, luego del pesado año de 2025, pedia a Diosito que me permitiera lograr notas increibles, pero aparte de todo lo academico que ya es costumbre JHASJHHJASHJA pedia experiencias inolvidables, risas, momentos bonitos de vida plena, pero sobre todo, luego de experiencias agotadoras, pedia a Diosito que pusiera frente a mi, al amor de mi vida, y la cancion de The NBHD era indirectamente la forma de llamarte a ti como el amor de mi vida, porque de ello no tengo ningun tipo de duda, desde que nos conocimos en un recreo de septiembre de 2023 hasta hoy, miercoles 2 de diciembre de 2026... noche de diciembre en la que escribo el regalito para el dia 3 jsjsjs y hasta el dia infinito del mes infinito del año infinito, seguire pensando exactamente lo mismo, pues nunca hubo ni habra una chica con una sonrisa y corazon mas dulce y bello como el tuyo... y por ello, te amo Andreita, te ame y amaba aquel recreo de 2023, te amo muchisimo en esta noche de diciembre y te amare mañana y toda mi vida para siempre con toda mi alma..."
    ]
  },
  {
    day: 4,
    size: "1x1",
    colorTheme: "white",
    cardType: "envelope",
    viewType: "hangman",
    badge: "4 de Diciembre • Intentos infinitos",
    phrase:
      "TE AMO MUCHISIMO GRACIAS POR SER MI LUGAR SEGURO MI PERSONA FAVORITA Y LO MAS BONITO DE TODOS MIS DIAS",
    missMessages: [
      "Esa letra no está hoy pero tú sigue que ya casi la armas mi niña",
      "Nop esa no iba aquí... tú puedes Andreita!!!!!",
      "Casi le atinas pero prueba con otra letra",
      "Esa se quedó fuera pero vas súper bien mi Andreita",
      "Tranquiiiiii tienes intentos infinitos, tan infinitos como mi amor por ti y solo para ti mi niña",
      "No es esa pero me encanta verte intentarlo siempre sin rendirte Andreita",
      "Frío frío... intenta con otra muejejejeje",
      "Ups, esa no era pero no te rindas!! que el mensaje vale la pena mi Andreita",
      "Te doy permiso de seguir adivinando todas las veces que quieras mi Andreita",
      "Error de cálculo recalibrando ruta... intenta otra letra mi niña",
      "JAJAJSHJHASJHAS amo escribir estos mensajes",
      "Muejejeje",
      "No adivinaras 😌",
      "JASJHHJSA entre tanto mensaje que escribi, capaz no sale este",
      "67",
      "te amo 💜",
      "No te rindaaaas",
      "Sera un mensajito tan dulce como tu",
      "<3",
      "me quede sin ideas de mensajes... BONITA 🥰",
      "QUE GUAPA TE VEEEES 😍",
      "Ahora me debes un abrazito muejejejej 😌"
    ]
  },
  {
    day: 5,
    size: "1x2",
    colorTheme: "gold",
    cardType: "gift",
    viewType: "simon",
    badge: "5 de Diciembre • Simón Dice Navideño",
    levelLengths: [4, 5, 6, 7, 8, 9, 10],
    missMessages: [
      "CASIIIII mi niña, intenta repetir la secuencia otra vez",
      "Esa luz no iba ahí porque la unica que brilla sos tu jsjsj tu puedes Andreita",
      "Se cruzaron los cables y explotaron PUUUUM y una gran estrella salio al cielo y no se que mas pero ahora esta brillando leyendo este mensajito JHSAJHJSHA te amo, intenta de nuevo mi Andreita",
      "No pasa nada mi niña mira bien las luces y vuelve a intentar",
      "Casi le atinas Andreita, otra veeeeez que casi lo tienes",
      "Esa luz se adelantó, maldita luz, la unica luz bonita que puede adelantarse a todos los demas es Andreita 😾 intenta de nuevo mi niña",
      "Tranquiiiiii Andreita, tienes intentos infinitos como mi amor por ti, así que tú sigue",
      "Ups esa no era, pero me encanta verte concentrada Andreita, estas muy guapa 🥰",
      "Casi casi Andreita, vuelve a intentarlo que ya vas súper bien",
      "TE AMOOOOOO",
      "bella 🥰",
      "Tu sos la estrellita que pondre en mi arbolito de navidad"
    ],
    victoryMessage:
      "LO LOGRASTEEEEE Andreita cada luz que seguiste brilla demasiado poco comparandose con el brillo de tu sonrisa cuando estamos juntos 💜"
  },
  {
    day: 6,
    size: "1x1",
    colorTheme: "purple",
    cardType: "envelope",
    viewType: "envelope",
    badge: "6 de Diciembre",
    promptText: "Toca el sello para abrir tu carta mi niña",
    message:
      "Feliz domingo mi niña hoy solo queria tomarme un momento para recordarte lo orgulloso que estoy de ti y de todo lo que logras cada dia eres una mujer increible y compartir mi vida contigo hace que cada momento valga la pena te amo muchisimo mi Andreita"
  },
  {
    day: 7,
    size: "2x1",
    colorTheme: "red",
    cardType: "gift",
    viewType: "constellation",
    badge: "7 de Diciembre",
    promptText: "Toca cada estrella para iluminar nuestro universo Andreita",
    fragments: [
      "Hoy es dia siete nuestro numero de la suerte",
      "y queria recordarte que coincidir contigo sigue siendo mi mayor fortuna",
      "porque desde que llegaste a mi vida todo tiene mas brillo y sentido",
      "me encanta cada risa cada platica y cada momento que compartimos juntos",
      "estoy muy orgulloso de la mujer tan increible y hermosa que eres mi niña",
      "y agradezco todos los dias por tenerte siempre a mi ladito iluminando mi camino",
      "te amo mucho muchisimo mi Andreita bella, con toda mi alma, hoy, mañana y siempre"
    ],
    finalParagraph:
      "Hoy es dia siete nuestro numero de la suerte y queria recordarte que coincidir contigo sigue siendo mi mayor fortuna porque desde que llegaste a mi vida todo tiene mas brillo y sentido me encanta cada risa cada platica y cada momento que compartimos juntos estoy muy orgulloso de la mujer tan increible y hermosa que eres mi niña y agradezco todos los dias por tenerte siempre a mi ladito iluminando mi camino, te amo mucho muchisimo mi Andreita bella,con toda mi alma, hoy mañana y siempre"
  },
  {
    day: 8,
    size: "1x1",
    colorTheme: "green",
    cardType: "envelope",
    viewType: "infinity",
    badge: "8 de Diciembre",
    promptText: "Toca el numero ocho para descubrir lo que significa hoy mi niña",
    message:
      "Un simple giro convierte el ocho en infinito igual que tu convertiste mis dias normales en los mejores de mi vida y no necesito prometer cosas imposibles para asegurarte que siempre voy a estar ahi apoyandote y amandote con todo mi corazón y con todo mi amor hasta el infinito +1 "
  },
  {
    day: 9,
    size: "1x2",
    colorTheme: "white",
    cardType: "gift",
    viewType: "ornament",
    badge: "9 de Diciembre",
    promptText: "Toca la esfera navideña para encender tu mensaje de hoy mi niña",
    message:
      "Ya llegamos a la mitad de la semanita mi niña, y hoy quiero mandarte muchisimos animos, fuerzas, suerte y todo mi amor para que tengas un dia increible junto con la proteccion de Diosito. Recuerda que eres capaz de lograr todo lo que te propongas y que aqui estoy siempre apoyandote y amandote muchisimo mi Andreita"
  },
  {
    day: 10,
    size: "2x1",
    colorTheme: "purple",
    cardType: "envelope",
    viewType: "hacker",
    badge: "10 de Diciembre",
    promptText: "Descifra la clave secreta para hackear el sistema mi niña",
    words: ["TE", "AMO", "GABO"],
    winHeadline: "> ACCESO CONCEDIDO: TAMBIEN TE AMO ANDREITA",
    streamPhrases: [
      "te amo Andreita",
      "bonita",
      "linda",
      "inteligente",
      "eres lo mejor de mi vida",
      "te amo te amo te amo",
      "mi niña preciosa",
      "te amo hasta el infinito"
    ]
  },
  {
    day: 11,
    size: "1x1",
    colorTheme: "red",
    cardType: "gift",
    viewType: "woodsign",
    badge: "11 de Diciembre",
    signText: "te amo"
  },
  {
    day: 12,
    size: "1x1",
    colorTheme: "green",
    cardType: "envelope",
    viewType: "clock",
    badge: "12 de Diciembre",
    promptText: "Toca el reloj para alinear nuestra hora espejo",
    paragraphs: [
      "Hoy es doce del doce, un dia espejo lleno de buena suerte y amor, jsjsjs ya lo conoces, pide tu deseo 💜",
      "yo ya pedí el mio, y se cumplió desde que te tengo a ti a mi ladito, gracias por ser mi primer pensamiento al desear algo y mi motivacion mas grande para darlo todo de mi, cada dia, y por hacer de mi vida, una mucho mas bonita, te amo muchisimo mi Andreita"
    ]
  },
  {
    day: 13,
    size: "1x2",
    colorTheme: "red",
    cardType: "gift",
    viewType: "starcatch",
    badge: "13 de Diciembre",
    targetScore: 10,
    intervalMs: 900,
    victoryMessage:
      "Reflejos de pilota mi niña, hoy te espera un dominguito muy bonito, como tu, lleno de cosas muy lindas, tambien como tu HJASHJASHJ te amo muchisimo mi Andreita"
  },
  {
    day: 14,
    size: "2x2",
    colorTheme: "white",
    cardType: "envelope",
    viewType: "differences",
    badge: "14 de Diciembre",
    promptText: "Encuentra las siete diferencias entre estas dos escenas, mi niña",
    totalDifferences: 7,
    victoryMessage:
      "Encontraste las siete diferencias mi estrellita, pero hay algo que nunca cambia, y es que entre millones y billones de personas tú sigues siendo única y mi favorita en todo el mundo. Te amo muchísimo mi Andreita"
  },
  {
    day: 15,
    size: "1x1",
    colorTheme: "gold",
    cardType: "gift",
    viewType: "flight",
    badge: "15 de Diciembre • Punto Medio",
    buttonText: "Despegar hacia la mitad de mes",
    victoryMessage:
      "Ya llegamos a la mitad de este calendario mi Andreita, y cada día contigo ha sido el mejor viaje de mi vida. Gracias por ser mi copiloto favorita en todo aspecto de mi vida. Todavía nos quedan dieciséis días más de sorpresitas juntos. Te amo muchísimo mi Andreita"
  },
  {
    day: 16,
    size: "2x1",
    colorTheme: "green",
    cardType: "envelope",
    viewType: "roulette",
    badge: "16 de Diciembre • Ruleta de Mitad de Semana",
    promptText: "Gira la ruleta para descubrir qué premio te toca cobrarme hoy mi niña",
    options: [
      "Postre favorito",
      "Sesión de besitos",
      "Tú eliges la cena",
      "Abrazote de tiempo ilimitado",
      "Antojo sorpresa",
      "Comodín libre"
    ],
    victoryMessage:
      "Te ganaste ese premio sin excusas ni peros mi Andreita. Gracias por hacer que hasta los miércoles normales se sientan bonitos, te amo muchísimo mi Andreita"
  },
  {
    day: 17,
    size: "1x1",
    colorTheme: "purple",
    cardType: "gift",
    viewType: "tree",
    badge: "17 de Diciembre - A 7 días de Navidad",
    promptText:
      "Toca cada espacio del árbol para encender los siete días que faltan para Navidad mi niña",
    totalOrnaments: 7,
    victoryMessage:
      "Gracias por ser mi mejor regalo desde mucho antes de que llegara diciembre. Que tengas un jueves muy bonito, te amo con toda mi alma"
  },
  {
    day: 18,
    size: "1x1",
    colorTheme: "red",
    cardType: "envelope",
    viewType: "lantern",
    badge: "18 de Diciembre",
    promptText:
      "Desliza tu dedo por el cielo oscuro para encontrar el mensaje escondido, mi niña",
    victoryMessage:
      "Faltan muuuuuuy poquito para Navidad, y hasta en los días oscuros o cansados tú sigues siendo la luz más bonita y brillante de mi dia a dia. Te amo muchísimo mi Andreita"
  },
  {
    day: 19,
    size: "1x2",
    colorTheme: "green",
    cardType: "gift",
    viewType: "takeoff",
    badge: "19 de Diciembre • Buen Viaje",
    buttonText: "Despegar",
    victoryMessage:
      "FELIZ VIAJE MI NIÑAAAA. Que tengas un vuelo y vacaciones súper tranquilas, sin contratiempos y siempre bajo la protección de Diosito. Aprovecha cada momentito por allá, disfruta muchísimo y recuerda que aunque estemos lejos unos días, mi corazón viaja siempre contigo, mantiendo siempre esa calidez y amor por ti. Te amo mucho mucho mucho mucho mucho muchísimooooo mi Andreita, te amo con mi almita entera"
  },
  {
    day: 20,
    size: "2x1",
    colorTheme: "purple",
    cardType: "envelope",
    viewType: "garland",
    badge: "20 de Diciembre",
    promptText: "Enciende las cinco luces para ver el mensaje de hoy",
    totalBulbs: 5,
    victoryMessage:
      "Cinco días para Navidad y mi plan favorito de diciembre sigue siendo pasar tiempo contigo, reírnos de cualquier cosa y disfrutar los domingos tranquilos. Te extraño mucho mi Andreita..."
  },
  {
    day: 21,
    size: "1x1",
    colorTheme: "white",
    cardType: "gift",
    viewType: "gaboGift",
    badge: "21 de Diciembre • 4 Meses",
    statusInitial: "Aún no encuentras el regalo ideal...",
    statusFound: "¡Encontraste el regalo ideal! ✨",
    initialDialogue: "A ver qué me vas a regalar hoy por nuestros cuatro meses, mi niña...",
    hugButtonText: "🫂 Darle un abrazo a Gabo",
    hugDialogue: "No hay nada en el mundo que quiera más que un abrazo tuyo, mi Andreita",
    unlockThreshold: 3,
    finalMessage:
      "Es el regalo más valioso que me puedes dar, tu sola presencia en mi vida, alegría y corazón, vale más que cualquier cosa en el mundo.",
    whatsappButtonText: "Una última cosa",
    whatsappUrl:
      "https://wa.me/50377961556?text=Felices%204%20mesesitos%2C%20te%20amo%20muchisimo%20%F0%9F%92%9C",
    gifts: [
      { id: "frappe", emoji: "☕", name: "Frappe de moka helado", face: "😊", dialogue: "Rico para estas navidades" },
      { id: "calcetines", emoji: "🧦", name: "Calcetines de pollo", face: "😂", dialogue: "Pues sí, al parecer tengo patas de pollo JHAHJSJH" },
      { id: "despertador", emoji: "⏰", name: "Despertador a las 5:00 AM", face: "😭", dialogue: "ESTOY DE VACACIONES 😭" },
      { id: "carta-mano", emoji: "💌", name: "Carta escrita a mano", face: "🥹", dialogue: "Me encanta sentirme recordado y amado en un papelito" },
      { id: "monster", emoji: "🤍", name: "Monster blanca sin azúcar", face: "🤓", dialogue: "La mejor para estudiar 🤓" },
      { id: "papa-frita", emoji: "🍟", name: "Una sola papa frita", face: "😾", dialogue: "Me molesto porque está muy chiquita, y la quería compartir contigo" },
      { id: "peluche-suave", emoji: "🐻", name: "Peluche suave para abrazar", face: "🥰", dialogue: "Nunca dejaré de abrazarlo 🥰" },
      { id: "peluche-triste", emoji: "🧸", name: "Peluche solo con cara triste", face: "😔", dialogue: "Está bello pero te extraño" },
      { id: "papelito-encantas", emoji: "📄", name: "Papelito: \"Me encantas, Gabo\"", face: "😳", dialogue: "🥰" },
      { id: "cheesecake", emoji: "🍮", name: "Porción de cheesecake casero", face: "❤️", dialogue: "Solo acepto los preparados por ti" },
      { id: "pollo-hule", emoji: "🐔", name: "Pollo de hule chillón", face: "😂", dialogue: "Jajaja ¿de dónde sacaste esto? 😂" },
      { id: "maleta", emoji: "🧳", name: "Maleta lista para el aeropuerto", face: "😞", dialogue: "Ya sabes que me duele que te vayas a ir tan lejos 😭" },
      { id: "tres-leches", emoji: "🍰", name: "Porción de tres leches", face: "😊", dialogue: "Hace mucho no como uno" },
      { id: "examen", emoji: "📝", name: "Examen sorpresa", face: "😭", dialogue: "Aún no estudio para él 😭" },
      { id: "patito", emoji: "🦆", name: "Patito de hule con gafas", face: "🤓", dialogue: "Soy yo por programador 🤓" },
      { id: "llavero", emoji: "🔑", name: "Llavero en pareja (matching)", face: "🥰", dialogue: "Se los presumiré a todos 🥰" },
      { id: "gorrito", emoji: "🎅", name: "Gorrito navideño exagerado", face: "😂", dialogue: "Imposible tomarse en serio con eso JASJHSAJH" },
      { id: "carta-no-ver", emoji: "✉️", name: "Carta: \"Hoy no nos podemos ver\"", face: "😭", dialogue: "😭" },
      { id: "sudadera", emoji: "🖤", name: "Sudadera negra", face: "😊", dialogue: "Amo usar sudaderas" },
      { id: "flores", emoji: "💐", name: "Ramo de flores", face: "🤓", dialogue: "No soy jardinero pero hoy empiezo 🤓" }
    ]
  },
  {
    day: 22,
    size: "1x2",
    colorTheme: "red",
    cardType: "envelope",
    viewType: "pipes",
    badge: "22 de Diciembre",
    subtitle: "Conecta la luz desde la estrella hasta el corazón pasando por todos los destellos",
    defaultSize: 10,
    sizes: [5, 10, 20],
    victoryMessage:
      "LO LOGRASTEEE, ningun laberinto te puede detener. Pero aun con esa brillante luz, tu sigues siendo la luz más bonita de mi vida. Te amo con toda mi almita"
  },
  {
    day: 23,
    size: "1x1",
    colorTheme: "green",
    cardType: "gift",
    viewType: "meltHeart",
    badge: "23 de Diciembre",
    subtitle: "Frota el corazón con tu dedo para derretir el hielo",
    minTemp: -15,
    maxTemp: 37,
    meltThreshold: 0.85,
    autoMeltIntervalMs: 7000,
    autoMeltStepPercent: 0.05,
    statusStages: [
      { min: 0, text: "Hace mucho frío... está totalmente congelado" },
      { min: 0.25, text: "Mmm, ya se empieza a sentir el calorcito de tus manos" },
      { min: 0.55, text: "Ya casi se derrite todo el hielo..." },
      { min: 0.85, text: "Ya está empezando a latir" },
      { min: 1, text: "Corazón derretido 💜" }
    ],
    victoryMessage:
      "Con solo estar cerca tuyo, hasta el día más frío se vuelve cálido. Mañana ya es 24 y no puedo dejar de agradecer por tenerte en mi vida mi Andreita. Gracias por llenar todos mis días de alegria y luz y hacerme latir de una forma tan unica y bonita. Gracias por ser aquel amor que derrite y hace latir con tanta fuerza mi corazon",
    resetButtonText: "Volver a congelar ❄️"
  },
  {
    day: 24,
    size: "2x2",
    colorTheme: "red",
    cardType: "envelope",
    viewType: "eveStar",
    badge: "24 de Diciembre - Nochebuena",
    subtitleInitial: "A este árbol solo le falta lo más importante para brillar esta noche...",
    subtitleLit: "Ahora sí, la estrella más bonita ya está en su lugar",
    activateButtonText: "Colocar la estrella ✨",
    stopCameraText: "Apagar cámara",
    fallbackNote:
      "Aunque la cámara no se encendió, sabes perfectamente que la estrella de este árbol eres tú 💜",
    victoryMessage:
      "Feliz Nochebuena mi Andreita. Y pues, de todas las luces de estas navidades, ninguna brilla tanto como tú. Gracias por iluminar mi vida este año y por hacer que esta Navidad sea tan unica y especial solo por tenerte conmigo a mi lado. Gracias por amarme de la forma tan bonita en que lo haces y gracias por todo Andreita, enserio... gracias 💜"
  },
  {
    day: 25,
    size: "2x2",
    colorTheme: "gold",
    cardType: "gift",
    viewType: "xmasGift",
    badge: "25 de Diciembre - Feliz Navidad 🎄",
    subtitleInitial: "Llego la navidad a este calendario... toca tu regalo para abrirlo mi niña 🎁",
    subtitleRevealed: "FELIZ NAVIDAD MI ANDREITA",
    envelopeHint: "Toca el sobre para sacar tu tarjeta ✨",
    cardAmountText: "Valor: $30.00",
    cardSubnote:
      "Válida para estrenar algo hermoso (y el sobre físico ya te espera conmigo + un abrazito 💜)",
    victoryMessage:
      "Feliz Navidad mi niña, Quise que para este 25 de diciembre, apareciera un detallito para que te consientas y elijas lo que más te guste en ZARA. Gracias por haber abierto cada día conmigo, por estos cuatro meses tan bonitos y por ser el mejor regalo de mi año. Te amo con todo mi corazoncito y con toda mi alma mi Andreita.",
    whatsappButtonText: "Reclamar mi giftcard física 🎁",
    whatsappUrl:
      "https://wa.me/50377961556?text=%C2%A1Feliz%20Navidad%20mi%20amor!%20Me%20encant%C3%B3%20mi%20regalo%20de%20Zara%20%F0%9F%92%9C%E2%9C%A8",
    replayButtonText: "Volver a abrir el regalo"
  },
  {
    day: 26,
    size: "1x1",
    colorTheme: "white",
    cardType: "envelope",
    viewType: "rescueBoss",
    bossType: "sentinel",
    sealIndex: 1,
    badge: "26 de Diciembre • Mini-Jefe 1",
    missionLore:
      "Un escuadrón misterioso secuestró a Gabo por 3 días para mantenerlo lejos de ti. Vence a los 2 mini jefes y al Jefe Final para traerlo de vuelta!!!",
    bossName: "Centinela de la Puerta",
    bossSubtitle: "Mago Oscuro • Piedra, Papel o Tijera (a 3 victorias)",
    introDialogue:
      "¡Alto ahí! Si quieres pasar la primera puerta y acercarte a Gabo, tendrás que vencerme primero",
    winTarget: 3,
    turnDialogues: {
      playerWin: [
        "¡Qué?! ¿Cómo leíste mi hechizo?",
        "Maldición... esa luz morada quema mis runas",
        "No te confíes... aún protejo esta puerta"
      ],
      bossWin: [
        "Jajaja, mis artes oscuras previeron tu jugada",
        "No podrás cruzar tan fácil la primera puerta",
        "Un punto más para las sombras..."
      ],
      tie: [
        "Empate... tu intuición es peligrosa",
        "Nuestras energías chocaron por igual, intenta otra vez"
      ]
    },
    defeatDialogue: "NOOOOO, me derrotaron, la primera puerta se abre...",
    victoryMessage:
      "Hace mucho frío en esta celda, extraño poder vivir estas épocas de frío a tu lado Andreita...",
    replayButtonText: "Volver a pelear"
  },
  {
    day: 27,
    size: "1x2",
    colorTheme: "purple",
    cardType: "gift",
    viewType: "rescueBoss",
    bossType: "strategist",
    sealIndex: 2,
    badge: "27 de Diciembre • Mini-Jefe 2",
    missionLore:
      "Un escuadrón misterioso secuestró a Gabo por 3 días para mantenerlo lejos de ti. Vence a los 2 mini jefes y al Jefe Final para traerlo de vuelta!!!",
    bossName: "El Estratega Sombra",
    bossSubtitle: "Comandante Exmilitar • Gato Infinito 3×3",
    introDialogue:
      "Nadie cruza mi tablero. Aquí solo caben 3 fichas por jugador... cuando pongas la cuarta, tu ficha más vieja desaparecerá.",
    bossWinDialogue: "Casi me engañas... OTRA VEEEZ",
    defeatDialogue:
      "IMPOSIBLE!!!! Has desactivado la cerradura final... te he fallado jefe...",
    aiBlockChance: 0.75,
    victoryMessage:
      "Me dan los 3 tiempos de comida, agua, juegos, tele, pelota, patio para jugar, libros, cuadernos, compus, pero nada de eso eres tu... el tiempo sin ti es imposible de vivir...",
    replayButtonText: "Jugar revancha"
  },
  {
    day: 28,
    size: "2x1",
    colorTheme: "green",
    cardType: "envelope",
    viewType: "rescueBoss",
    bossType: "king",
    sealIndex: 3,
    badge: "28 de Diciembre • Jefe Final",
    missionLore:
      "Un escuadrón misterioso secuestró a Gabo por 3 días para mantenerlo lejos de ti. Vence a los 2 mini jefes y al Jefe Final para traerlo de vuelta!!!",
    bossName: "El Rey de la Distancia",
    bossSubtitle: "Entidad Suprema • 18 golpes en 25 segundos",
    introDialogue:
      "¡Soy el Rey de la Distancia! Si no me derrotas en 25 segundos, Gabo se queda atrapado aquí.",
    maxHp: 18,
    durationSec: 25,
    spawnMinMs: 650,
    spawnMaxMs: 850,
    timeoutDialogue:
      "¡El tiempo se acabó! La distancia aún me pertenece... vuelve a intentarlo si te atreves.",
    defeatDialogue:
      "¡NO! Tu luz está rompiendo mis kilómetros... ¡el sello final se destruye!",
    rescueStep1Dialogue:
      "LO LOGRASTE MI ANDREITA, me rescataste de esos randoms que me secuestraron por estos 3 dias 🤧 Sabía que nunca me dejarías atrapado aquí 🥹",
    rescueButtonText: "Desatar y abrazar a Gabo",
    victoryMessage:
      "Oficialmente libre y de vuelta contigo mi Andreita, gracias por esperarme estos tres días, por ganarle a todos esos randoms que me secuestraron y por hacer que cada regreso valga mil veces la pena. Muero por verte y darte este abrazo en personita. Te amo con todo mi corazoncito mi niña 💜",
    replayButtonText: "Volver a pelear"
  },
  {
    day: 29,
    size: "1x1",
    colorTheme: "red",
    cardType: "gift",
    category: "Mirando al Cielo",
    title: "Nuestros mejores momentos del año",
    message:
      "Faltan solo dos días para despedir el año. Si miro atrás, cada momento en el que estuviste tú fue automáticamente el mejor del calendario.",
    coupon: "Vale por una caminata o momento tranquilo bajo las estrellas hablando de nuestros sueños."
  },
  {
    day: 30,
    size: "2x1",
    colorTheme: "white",
    cardType: "envelope",
    category: "Casi Año Nuevo",
    title: "Preparando el corazón para un nuevo comienzo",
    message:
      "Mañana cerramos un ciclo hermoso para abrir otro lleno de posibilidades. Solo quiero una cosa fija en todos los años que vienen: seguir tomados de la mano.",
    coupon: "Vale por una carta escrita a mano con mis deseos para nosotros en el nuevo año."
  },
  {
    day: 31,
    size: "2x2",
    colorTheme: "purple",
    cardType: "gift",
    category: "Gran Final • Año Nuevo",
    title: "Feliz Año Nuevo, amor de mi vida",
    message:
      "Llegamos al día 31. Gracias por cada risa, cada abrazo, cada mirada y cada instante de este diciembre inolvidable. Brindo por un Año Nuevo lleno de amor, salud, aventuras y mil momentos más juntos.",
    coupon: "Vale por un beso de Año Nuevo inolvidable y 365 días más de amor incondicional."
  }
];
