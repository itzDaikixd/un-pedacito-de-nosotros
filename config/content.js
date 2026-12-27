/* PERSONALIZA AQUÍ: cambia nombres, textos, fechas, recuerdos y música.
   Para el título y la firma con nombres reales, reemplaza herName y yourName. */
window.LOVE_CONFIG = {
  herName: "Mi amor",
  yourName: "Con todo mi amor",
  dedication: "Qué suerte la mía de coincidir contigo.",
  startDate: "2026-09-01T00:00:00", // Fecha de inicio para el contador en vivo
  firstMeeting: "El día que empezó nuestro siempre",
  letter: "A veces me pregunto cómo se veía mi vida antes de ti. Debía ser bonita, sí, pero le faltaba esa luz que aparece cuando sonríes.\n\nGracias por cada conversación que se alarga, cada abrazo que arregla el día y cada pequeño momento que, contigo, se vuelve inolvidable. Me encanta seguir descubriéndote y construir recuerdos a tu lado.\n\nEsta Navidad solo quiero recordarte cuánto te quiero y lo feliz que me hace compartir este pedacito de vida contigo.",
  finalMessage: "Mi lugar favorito siempre será a tu lado.",
  // Cápsulas del tiempo: se abren solas al llegar la fecha, o antes con la clave (si la pones).
  timeCapsules: [
    {
      id: "navidad-2026",
      icon: "❄",
      title: "Nuestra primera Navidad",
      unlockAt: "2026-12-24T18:00:00",
      hint: "Un mensaje guardado para nuestra primera Navidad juntos.",
      message: "Si estás leyendo esto, ya cumplimos nuestro primer diciembre. Gracias por hacer que hasta los días fríos se sientan como un hogar. Este es el primero de muchos diciembres contigo. ♡"
    },
    {
      id: "ano-nuevo-2027",
      icon: "✧",
      title: "Cuando brindemos por el año nuevo",
      unlockAt: "2027-01-01T00:00:00",
      hint: "Guárdalo para el momento en que el año cambie… o descubre la clave.",
      code: "2027",
      message: "Año nuevo, misma persona favorita. Ojalá este año nos regale más abrazos, más risas sin motivo y menos distancia. Y si hoy lo abriste antes de tiempo, También válido: yo ya te elegiría en cualquier fecha. ♡"
    },
    {
      id: "aniversario-2027",
      icon: "♡",
      title: "Nuestro primer aniversario",
      unlockAt: "2027-09-01T00:00:00",
      hint: "Para el día en que celebremos un año entero de nosotros.",
      message: "Un año de conversaciones que no se acaban, de planes pequeños y de elegirnos una y otra vez. Si llegaste hasta aquí, gracias por seguir escribiendo esta historia conmigo. Lo que viene también es tuyo. ♡"
    }
  ],
  wrapped: {
    year: 2026,
    firstTalk: "3 de agosto de 2026",
    becameCouple: "Septiembre de 2026",
    choseAgain: "10 de octubre de 2026",
    herMessages: "26.483",
    yourMessages: "36.254",
    callHours: "400+",
    specialMemory: "Pasarnos Expedición Antártida en Roblox",
    song: "Reina Pepiada",
    insidePhrases: ["Ostia, tío", "Quiero sushi"],
    nextYearWish: "Verte en persona y darnos ese abrazo que tenemos pendiente."
  },
  // Música: la playlist arranca sola al abrir el sobre (los navegadores exigen una interacción previa)
  // y pasa automáticamente de una canción a la siguiente sin cortarse.
  // Para que "Reina Pepiada" suene también en la página, coloca tu MP3 en
  // assets/music/reina-pepiada.mp3 y pon esa ruta en el campo src de la primera canción.
  music: "assets/music/love-guitar.mp3",
  playlist: [
    {
      title: "Reina Pepiada",
      artist: "Álvaro Díaz",
      src: "",
      link: "https://open.spotify.com/track/03V0FZwKTJhXeW2zVNkyP7",
      special: true
    },
    { title: "A Short Acoustic Guitar Love Song", artist: "JuliusH", src: "assets/music/love-guitar.mp3" },
    { title: "A Simple Love Song", artist: "JuliusH", src: "assets/music/love-piano.mp3" },
    { title: "Amore Italiano", artist: "JuliusH", src: "assets/music/amore-italiano.mp3" }
  ],
  memories: [
    { date: "Un retrato para guardar", title: "Tú, mi persona favorita", text: "Una de esas fotos tuyas que siempre me alegra volver a mirar.", image: "assets/images/retrato-especial.png", alt: "Retrato especial en blanco y negro" },
    { date: "Un momento contigo", title: "Tu sonrisa", text: "Un recuerdo bonito de ti que quiero tener siempre cerca.", image: "assets/images/retrato-espejo.png", alt: "Retrato frente al espejo" },
    { date: "Una Navidad bonita", title: "Un recuerdo entre luces", text: "Una noche especial, rodeada de luces y con una sonrisa que quiero guardar.", image: "assets/images/navidad-juntos.png", alt: "Recuerdo navideño entre luces" }
  ],
  bucketList: [
    { text: "Darnos ese abrazo pendiente en persona", done: false },
    { text: "Ver la nieve juntos por primera vez", done: false },
    { text: "Pasar una tarde entera comiendo sushi", done: false },
    { text: "Hacer un viaje largo los dos solos", done: false },
    { text: "Ver una peli con chocolate caliente", done: true }
  ],
  surprises: [
    { kind: "recordatorio", title: "Un recordatorio", icon: "♡", message: "Eres muchísimo más increíble de lo que a veces alcanzas a ver. Ojalá hoy puedas mirarte un poquito con mis ojos." },
    { kind: "deseo", title: "Un deseo", icon: "✧", message: "Deseo que este año te regale motivos nuevos para sonreír, sueños que se cumplan y muchos abrazos que duren un ratito más." },
    { kind: "promesa", title: "Una promesa", icon: "∞", message: "Prometo seguir eligiéndote en los días luminosos y en los nublados, y cuidar con ternura todo lo bonito que construimos." },
    { kind: "recuerdo", title: "Un recuerdo especial", icon: "❀", message: "Guardo en el corazón esos momentos sencillos contigo que quizá pasaron rápido, pero que yo quisiera volver a vivir una y otra vez." },
    { kind: "secreta", title: "Una sorpresa secreta", icon: "✦", message: "¡Tu sorpresa secreta es un deseo cumplido por adelantado! Esta Navidad tienes un abrazo largo pendiente, sin fecha de vencimiento. 🎁" }
  ]
};
