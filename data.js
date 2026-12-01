/**
 * ============================================================================
 * CONTENIDO DE LOS 31 DÍAS DEL CALENDARIO DE ADVIENTO 💜
 * ============================================================================
 * Guía rápida para personalizar cualquier día:
 * - day: Número del día (1 al 31 de diciembre).
 * - size: Tamaño de la tarjeta en el mosaico ("2x2", "2x1", "1x2" o "1x1").
 * - colorTheme: Color festivo ("red", "green", "white", "gold" o "purple").
 * - cardType: "gift" (cajita de regalo con cinta) o "envelope" (sobre festivo).
 * - motif: Emoji decorativo para la portada de la tarjeta.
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
    motif: "💜",
    category: "💜 Día 1 • Bienvenida",
    title: "Bienvenida a nuestra bella cuenta regresiva a navidad y nuevo año 💜",
    message:
      "Empieza nuestra cuenta regresiva más especial. Cada día de este diciembre se desbloqueará una pequeña sorpresa hecha para ti. Gracias por hacer que esta época brille más que nunca 💜",
    coupon:
      "Vale por una sesión ilimitada de besitos especiales donde y cuando tú quieras 💜"
  },
  {
    day: 2,
    size: "1x2",
    colorTheme: "red",
    cardType: "envelope",
    motif: "🎵",
    category: "🎶 Regalito Digital",
    title: "La banda sonora de nuestro diciembre",
    message:
      "Hoy pensé en lo bonito que suena el mundo cuando estás cerca. Aquí te dejo una idea de playlist con canciones suaves, navideñas y románticas para escuchar juntos mientras nos abrazamos 💜",
    coupon: "Vale por elegir la música de nuestro próximo paseo o noche tranquila 💜",
    extraLabel: "💡 Idea fácil de reemplazar",
    extraText: "Pega aquí el enlace a tu playlist de Spotify/YouTube Music o escribe 3 canciones que te recuerden a ella."
  },
  {
    day: 3,
    size: "2x1",
    colorTheme: "green",
    cardType: "gift",
    motif: "☕",
    category: "☕ Cita Acogedora",
    title: "Un respiro calentito para tu día",
    message:
      "Incluso en los días más ocupados quiero recordarte que mereces calma, mimo y algo delicioso que te abrace por dentro. Hoy te mando un abrazo gigante de esos que recargan el alma 💜",
    coupon: "Vale por tu bebida caliente favorita (chocolate, café o té) preparada o invitada por mí 💜"
  },
  {
    day: 4,
    size: "1x1",
    colorTheme: "white",
    cardType: "envelope",
    motif: "💌",
    category: "💌 Cartita Corta",
    title: "Tres cosas que amo de tu sonrisa",
    message:
      "1. Cómo ilumina cualquier lugar al instante.\n2. Cómo me calma incluso sin decir palabras.\n3. Cómo hace que todo valga la pena.\n\nNunca dejes de sonreír así, mi lugar favorito en el mundo eres tú 💜",
    coupon: "Vale por 10 minutos de cumplidos sinceros y apapachos sin interrupciones 💜"
  },
  {
    day: 5,
    size: "1x2",
    colorTheme: "gold",
    cardType: "gift",
    motif: "📸",
    category: "📸 Espacio para Foto",
    title: "Mi recuerdo favorito contigo",
    message:
      "Cada foto contigo guarda un pedacito de felicidad que me encanta volver a mirar. Hoy celebramos nuestros momentos más bonitos y todos los que aún nos faltan por capturar 💜",
    coupon: "Vale por una mini sesión de fotos lindas juntos este fin de semana 💜",
    extraLabel: "🖼️ Espacio sugerido para foto",
    extraText: "Aquí puedes describir una foto especial de ustedes dos o añadir una historia detrás de su selfie favorita."
  },
  {
    day: 6,
    size: "1x1",
    colorTheme: "purple",
    cardType: "envelope",
    motif: "✨",
    category: "✨ Poema",
    title: "Estrellita de invierno",
    message:
      "Entre luces de diciembre y noches de viento frío,\ntu mano en la mía es el regalo más mío.\nNo importa la nieve ni el reloj al correr,\nsi al final de cada día te vuelvo a querer 💜",
    coupon: "Vale por un baile lento en la sala con luces navideñas de fondo 💜"
  },
  {
    day: 7,
    size: "2x1",
    colorTheme: "red",
    cardType: "gift",
    motif: "🎬",
    category: "🍿 Noche de Cine",
    title: "Maratón bajo las cobijas",
    message:
      "Hoy el plan perfecto no necesita salir de casa: solo tú, yo, una cobija calientita, algo rico para picar y nuestra película navideña o serie favorita 💜",
    coupon: "Vale por una noche de cine en casa donde tú eliges película y snacks 💜"
  },
  {
    day: 8,
    size: "1x1",
    colorTheme: "green",
    cardType: "envelope",
    motif: "🎨",
    category: "🎨 Espacio para Dibujo",
    title: "Un detalle ilustrado para ti",
    message:
      "Si pudiera dibujar lo que siento por ti, llenaría el cielo de destellos dorados, rojos, verdes y morados. Este espacio es para regalarte un dibujito hecho a mano o digital con mucho cariño 💜",
    coupon: "Vale por un dibujito o garabato romántico hecho por mí especialmente para ti 💜",
    extraLabel: "✏️ Idea creativa",
    extraText: "Puedes entregarle un dibujo en papel cuando la veas, o escribir aquí un retrato en palabras de cómo la ves."
  },
  {
    day: 9,
    size: "1x2",
    colorTheme: "white",
    cardType: "gift",
    motif: "🎲",
    category: "🎲 Mini Jueguito",
    title: "Verdad o Besito",
    message:
      "Mini reto romántico de hoy: dime cuál ha sido el momento más divertido que hemos vivido juntos este año... ¡y luego cóbrame el premio de inmediato! 💜",
    coupon: "Vale por ganar automáticamente cualquier ronda de nuestro próximo juego de mesa o cartas 💜",
    extraLabel: "💬 Pregunta para jugar hoy",
    extraText: "Si pudiéramos teletransportarnos hoy por 2 horas a cualquier lugar del mundo, ¿a dónde me llevarías?"
  },
  {
    day: 10,
    size: "2x1",
    colorTheme: "purple",
    cardType: "envelope",
    motif: "🌙",
    category: "🌙 Mensaje Nocturno",
    title: "Buenas noches llenas de magia",
    message:
      "Antes de que termine el día, recuerda que eres profundamente amada, admirada y cuidada. Que tus sueños de esta noche tengan la paz que tú me regalas todos los días 💜",
    coupon: "Vale por un masaje relajante en hombros y espalda antes de dormir 💜"
  },
  {
    day: 11,
    size: "1x1",
    colorTheme: "red",
    cardType: "gift",
    motif: "🍫",
    category: "🍬 Antojo Especial",
    title: "Dulce como tú",
    message:
      "Hoy se vale consentirse sin excusas. Pensé en tu postre favorito y en esa carita feliz que haces cuando pruebas algo que te encanta 💜",
    coupon: "Vale por tu postre o dulce favorito en el momento que más se te antoje 💜"
  },
  {
    day: 12,
    size: "1x1",
    colorTheme: "green",
    cardType: "envelope",
    motif: "🧣",
    category: "🧣 Detalle Invernal",
    title: "Mi abrigo favorito son tus abrazos",
    message:
      "Aunque diciembre traiga aire fresco, contigo nunca hace frío. Gracias por ser mi refugio, mi calma y mi compañía favorita en cada estación 💜",
    coupon: "Vale por un abrazo largo de al menos 60 segundos (renovable todo el día) 💜"
  },
  {
    day: 13,
    size: "1x2",
    colorTheme: "red",
    cardType: "gift",
    motif: "📖",
    category: "📖 Microhistoria",
    title: "Érase una vez nosotros",
    message:
      "Había una vez dos corazones que se encontraron y decidieron convertir los días normales en pequeñas aventuras. Spoiler: siguen escribiendo su capítulo favorito cada mañana 💜",
    coupon: "Vale por escribir juntos 3 metas o aventuras lindas para hacer el próximo año 💜"
  },
  {
    day: 14,
    size: "2x2",
    colorTheme: "white",
    cardType: "envelope",
    motif: "🌟",
    category: "🌟 Lista de Gratitud",
    title: "5 cosas que agradezco de ti",
    message:
      "1. Tu paciencia y ternura.\n2. Tu risa contagiosa.\n3. Cómo me escuchas con el corazón.\n4. Tu fuerza y tu dulzura.\n5. Simplemente existir en mi vida 💜",
    coupon: "Vale por un día entero libre de tareas aburridas: hoy yo me encargo por ti 💜"
  },
  {
    day: 15,
    size: "1x1",
    colorTheme: "gold",
    cardType: "gift",
    motif: "🎁",
    category: "🎁 Mitad de Mes",
    title: "¡Llegamos a la mitad del calendario!",
    message:
      "Ya van 15 días de magia y apenas estamos calentando motores para Navidad. Me encanta celebrar cada pequeña fecha contigo como si fuera extraordinaria 💜",
    coupon: "Vale por una sorpresa secreta adicional que te daré en nuestra próxima cita 💜"
  },
  {
    day: 16,
    size: "2x1",
    colorTheme: "green",
    cardType: "envelope",
    motif: "🧩",
    category: "🧩 Adivinanza",
    title: "Adivinanza romántica del día",
    message:
      "No es estrella, pero brilla en mi cielo.\nNo es canción, pero alegra mi alma.\nTiene el corazón morado en esta historia...\n¿Ya sabes quién es? ¡Exacto, eres tú! 💜",
    coupon: "Vale por una tarde de juegos, risas y cero prisas juntos 💜"
  },
  {
    day: 17,
    size: "1x1",
    colorTheme: "purple",
    cardType: "gift",
    motif: "🧁",
    category: "🍪 Plan Dulce",
    title: "Receta de felicidad compartida",
    message:
      "Ingredientes: 1 pizca de música navideña, 2 tazas de risas, 1 abrazo enorme y tú a mi lado. Resultado: el mejor recuerdo de la semana 💜",
    coupon: "Vale por cocinar o hornear algo delicioso juntos (¡con degustación incluida!) 💜"
  },
  {
    day: 18,
    size: "1x1",
    colorTheme: "red",
    cardType: "envelope",
    motif: "🎧",
    category: "🎙️ Regalito Digital",
    title: "Un audio guardado en el corazón",
    message:
      "A veces las palabras escritas se quedan cortas frente a lo que siento al escucharte. Hoy quiero dedicarte una nota de voz especial contándote por qué me encantas tanto 💜",
    coupon: "Vale por una nota de voz o llamada romántica dedicada solo para ti esta noche 💜",
    extraLabel: "🎧 Idea para personalizar",
    extraText: "Grábale un audio cortito por WhatsApp hoy y dile que este día del calendario va acompañado de ese mensaje."
  },
  {
    day: 19,
    size: "1x2",
    colorTheme: "green",
    cardType: "gift",
    motif: "🕯️",
    category: "🕯️ Momento Zen",
    title: "Una pausa solo para nosotros",
    message:
      "A días de Navidad el mundo corre mucho, así que hoy bajemos el ritmo. Respira hondo, suelta el estrés y recuerda que aquí estoy para cuidarte siempre 💜",
    coupon: "Vale por una sesión de spa casero: música suave, cremita y muchos mimos 💜"
  },
  {
    day: 20,
    size: "2x1",
    colorTheme: "purple",
    cardType: "envelope",
    motif: "✨",
    category: "✨ Poema Breve",
    title: "En tono lavanda, verde y oro",
    message:
      "Si el invierno pintara tus ojos de estrellas,\ny la luna trajera promesas más bellas,\nyo pediría tan solo un deseo al pasar:\nseguir caminando contigo sin parar 💜",
    coupon: "Vale por un paseo nocturno para ver las luces navideñas tomados de la mano 💜"
  },
  {
    day: 21,
    size: "1x1",
    colorTheme: "white",
    cardType: "gift",
    motif: "❄️",
    category: "❄️ Solsticio de Invierno",
    title: "La noche más larga, el amor más cálido",
    message:
      "Hoy empieza oficialmente el invierno y no existe mejor abrigo que saber que nos tenemos. Que nuestra calidez sea siempre más fuerte que cualquier frío 💜",
    coupon: "Vale por elegir la cena especial de esta noche (¡hoy no decides nada de cocinar!) 💜"
  },
  {
    day: 22,
    size: "1x2",
    colorTheme: "red",
    cardType: "envelope",
    motif: "📸",
    category: "📸 Collage de Recuerdos",
    title: "Nuestra galería invisible",
    message:
      "Guardo en mi mente tantas escenas tuyas: riendo, concentrada, recién despierta o mirando las luces. Eres arte en movimiento, amor mío 💜",
    coupon: "Vale por imprimir o enmarcar juntos nuestra foto favorita del año 💜",
    extraLabel: "💡 Sugerencia",
    extraText: "Puedes reemplazar este texto con 3 fechas importantes de su relación este año."
  },
  {
    day: 23,
    size: "1x1",
    colorTheme: "green",
    cardType: "gift",
    motif: "🔔",
    category: "🔔 Pre-Nochebuena",
    title: "¡Mañana es Nochebuena!",
    message:
      "Ya casi escuchamos las campanitas de Navidad y mi corazón late más fuerte solo de pensar en celebrarla contigo. Gracias por ser mi mejor regalo todo el año 💜",
    coupon: "Vale por un adelanto de cariño extra: 20 besitos en la frente y las mejillas 💜"
  },
  {
    day: 24,
    size: "2x2",
    colorTheme: "red",
    cardType: "envelope",
    motif: "🎄",
    category: "🎄 Nochebuena",
    title: "Feliz Nochebuena, mi amor 💜",
    message:
      "Esta noche no necesito pedirle nada a Santa ni a las estrellas, porque mi deseo más bonito ya está leyendo este mensaje. Que esta Nochebuena nos encuentre abrazados y felices 💜",
    coupon: "Vale por abrir un abrazo eterno a medianoche y pedir un deseo juntos 💜"
  },
  {
    day: 25,
    size: "2x2",
    colorTheme: "gold",
    cardType: "gift",
    motif: "🌟",
    category: "🎁 ¡Feliz Navidad!",
    title: "¡Feliz Navidad a mi persona favorita! 💜",
    message:
      "¡Llegó Navidad! Ojalá hoy sientas toda la alegría, paz y magia que tú traes a mi vida cada día. Te amo con todo mi corazón, hoy y siempre 💜",
    coupon: "Vale por un Deseo Navideño Mayor: pídemelo hoy y haré todo por cumplirlo 💜"
  },
  {
    day: 26,
    size: "1x1",
    colorTheme: "white",
    cardType: "envelope",
    motif: "🛋️",
    category: "🛋️ Descanso Post-Navidad",
    title: "Día oficial de pijama y cariño",
    message:
      "Después de la emoción navideña, hoy toca descansar sin culpa, recargar energías y disfrutar de nuestra compañía en modo cómodo y feliz 💜",
    coupon: "Vale por un desayuno o merienda llevada directamente a la cama o al sofá 💜"
  },
  {
    day: 27,
    size: "1x2",
    colorTheme: "purple",
    cardType: "gift",
    motif: "🎮",
    category: "🎮 Reto Divertido",
    title: "Torneo amoroso de pareja",
    message:
      "Hoy nos retamos a algo divertido: videojuegos, cartas, trivia o adivinanzas. Quien pierda prepara el cafecito... ¡y quien gane recibe premio doble de besos! 💜",
    coupon: "Vale por revancha asegurada y un premio romántico al terminar el juego 💜"
  },
  {
    day: 28,
    size: "2x1",
    colorTheme: "green",
    cardType: "envelope",
    motif: "📝",
    category: "📝 Cartita de Admiración",
    title: "Lo orgulloso que estoy de ti",
    message:
      "A veces no te lo digo suficiente, pero admiro muchísimo todo lo que has logrado este año, tu esfuerzo, tu corazón enorme y la forma tan bonita en que sigues adelante 💜",
    coupon: "Vale por una cita sorpresa planeada al 100% por mí en enero 💜"
  },
  {
    day: 29,
    size: "1x1",
    colorTheme: "red",
    cardType: "gift",
    motif: "🌌",
    category: "🌌 Mirando al Cielo",
    title: "Nuestros mejores momentos del año",
    message:
      "Faltan solo dos días para despedir el año. Si miro atrás, cada momento en el que estuviste tú fue automáticamente el mejor del calendario 💜",
    coupon: "Vale por una caminata o momento tranquilo bajo las estrellas hablando de nuestros sueños 💜"
  },
  {
    day: 30,
    size: "2x1",
    colorTheme: "white",
    cardType: "envelope",
    motif: "💫",
    category: "💫 Casi Año Nuevo",
    title: "Preparando el corazón para un nuevo comienzo",
    message:
      "Mañana cerramos un ciclo hermoso para abrir otro lleno de posibilidades. Solo quiero una cosa fija en todos los años que vienen: seguir tomados de la mano 💜",
    coupon: "Vale por una carta escrita a mano con mis deseos para nosotros en el nuevo año 💜"
  },
  {
    day: 31,
    size: "2x2",
    colorTheme: "purple",
    cardType: "gift",
    motif: "🎆",
    category: "🎆 Gran Final • Año Nuevo",
    title: "¡Feliz Año Nuevo, amor de mi vida! 💜",
    message:
      "Llegamos al día 31. Gracias por cada risa, cada abrazo, cada mirada y cada instante de este diciembre inolvidable. Brindo por un Año Nuevo lleno de amor, salud, aventuras y mil momentos más juntos 💜✨",
    coupon: "Vale por un beso de Año Nuevo inolvidable y 365 días más de amor incondicional 💜🎆"
  }
];
