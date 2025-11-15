
export const lolData = {
  resumen: {
    titulo: "Documento Informativo sobre Estrategias y Roles en League of Legends",
    resumenEjecutivo: `Este documento sintetiza los conceptos estratégicos fundamentales de League of Legends, abarcando la estructura de roles, los arquetipos de campeones y las composiciones de equipo. El análisis revela que el éxito en el juego depende de una comprensión profunda de las interacciones entre cinco roles distintos (Top, Jungla, Mid, AD Carry y Support), cada uno con funciones y campeones específicos. La calle superior (Top) es la más afectada por la selección de campeones de contraataque (counter-picking) debido a su naturaleza aislada, mientras que el rol de AD Carry es el menos afectado.

Las estrategias de equipo se articulan en torno a cinco temáticas principales: Iniciación (combos de área de efecto), Protección (enfocada en defender a un hipercarry), Caza (crear ventajas numéricas mediante emboscadas), Asedio/Poke (desgastar al enemigo a distancia) y Split Push (dividir la presión en el mapa). Estas temáticas operan en una dinámica de contrapesos, destacando el "triángulo estratégico" de Poke, Engage y Sustain, donde cada estilo contrarresta a otro. El análisis de los tipos de daño (Físico, Mágico y Verdadero) muestra que la diversificación del daño, como en el caso de Kog'Maw, dificulta la defensa del oponente, mientras que la concentración, como en Aatrox, es vulnerable a contraataques específicos pero potente contra enemigos sin las defensas adecuadas. Las composiciones de equipo modernas rara vez se adhieren a una sola temática, optando por combinaciones híbridas para cubrir debilidades y aumentar la flexibilidad estratégica.`,
  },
  introduccion: {
    titulo: "Introducción a Campeones y Roles",
    contenido: `En League of Legends, los jugadores eligen "campeones", personajes únicos con un kit de cinco habilidades (cuatro activas y una pasiva) que no se pueden cambiar durante la partida. Hay más de 100 campeones distintos. Antes de las partidas competitivas, existe una fase de "picks y bans" donde los entrenadores prohíben (banean) ciertos campeones y seleccionan (piquean) los que usarán sus jugadores.

Cada uno de los cinco jugadores de un equipo asume un "rol" o posición fija, similar a las posiciones en el fútbol. Estos roles determinan su ubicación en el mapa (la Grieta del Invocador) y sus responsabilidades.`,
  },
  roles: [
    {
      nombre: "Top Laner",
      descripcion: "Juega en el carril superior. Suelen ser campeones tanques o luchadores que buscan ser muy resistentes y aguantar mucho daño.",
      arquetipos: [
        {
          nombre: "Tanques",
          descripcion: "Se valoran por sus habilidades de control de masas (CC) y no por su daño.",
          subtipos: [
            {
              nombre: "Vanguardias",
              ejemplos: "Malphite, Ornn",
              descripcion: "Inician peleas de forma agresiva, lanzándose contra el enemigo.",
            },
            {
              nombre: "Guardianes",
              ejemplos: "Shen, Poppy",
              descripcion: "Son defensivos y protegen a sus aliados de las agresiones enemigas.",
            },
          ],
        },
        {
          nombre: "Luchadores/Bruisers",
          descripcion: "Su objetivo es pelear y dominar la partida a través de la ventaja temprana (snowball).",
          subtipos: [
            {
              nombre: "Colosos (Juggernauts)",
              ejemplos: "Garen, Darius, Sett",
              descripcion: "Titanes de baja movilidad pero con daño y defensas enormes a corta distancia.",
            },
            {
              nombre: "Divers",
              ejemplos: "Camille, Irelia, Wukong",
              descripcion: "Menos robustos pero con alta movilidad para alcanzar y eliminar objetivos clave.",
            },
          ],
        },
        {
          nombre: "Duelistas",
          ejemplos: "Fiora, Jax",
          descripcion: "Un híbrido entre Colosos y Divers, destacan en peleas extendidas y son excelentes en el split-push. Son débiles en peleas de equipo tradicionales, por lo que prefieren presionar carriles laterales en solitario para ganar a través de la macroestrategia.",
        },
      ],
    },
    {
      nombre: "Jungler",
      descripcion: "No tiene un carril asignado. Se mueve por la jungla del mapa, matando monstruos neutrales y buscando emboscar (gankear) a los enemigos en los carriles para crear ventajas numéricas. Es el rol más estratégico.",
      arquetipos: [
        {
          nombre: "Arquetipos Comunes",
          descripcion: "Se juegan Tanques para iniciar peleas o Asesinos para eliminar objetivos rápidamente. Un ejemplo de Asesino es Shaco, que usa la invisibilidad y trampas para sorprender a los enemigos.",
        },
      ],
    },
    {
      nombre: "Mid Laner",
      descripcion: "Juega en el carril central. Típicamente son campeones con alto daño explosivo (mucho daño en poco tiempo).",
      arquetipos: [
        {
          nombre: "Magos",
          subtipos: [
            {
              nombre: "Magos de Ráfaga",
              ejemplos: "Annie, Syndra",
              descripcion: "Se centran en eliminar a un objetivo instantáneamente. Se posicionan en los flancos para acceder a la retaguardia.",
            },
            {
              nombre: "Magos de Batalla",
              ejemplos: "Viktor, Vladimir",
              descripcion: "Tienen menor alcance pero más daño sostenido (DPS) y herramientas de control o evasión. Pelean en la vanguardia o en el centro de la formación.",
            },
            {
              nombre: "Magos de Artillería",
              ejemplos: "Xerath, Vel'koz",
              descripcion: "Desgastan a los enemigos desde una distancia muy segura antes de ejecutarlos. Se posicionan en la retaguardia del equipo.",
            },
          ],
        },
        {
          nombre: "Asesinos",
          ejemplos: "Zed, Fizz, Akali",
          descripcion: "Su único objetivo es encontrar y eliminar al carry más importante del equipo enemigo. Poseen alta movilidad para entrar y salir de las peleas. Esperan a que el combate comience para evitar el CC y el daño inicial, y luego flanquean para atacar a su objetivo.",
        },
      ],
    },
    {
      nombre: "AD Carry",
      descripcion: "Juega en el carril inferior junto al Support. Se especializa en infligir daño constante a lo largo del tiempo con ataques a distancia. Son débiles al principio pero se vuelven muy poderosos al final de la partida.",
    },
    {
      nombre: "Support",
      descripcion: "Acompaña al ADC en el carril inferior. Su función es ayudar y proteger al equipo mediante curaciones, escudos e iniciando peleas.",
      subclases: [
        {
          nombre: "Encantadores (Enchanters)",
          ejemplos: "Lulu, Janna, Sona",
          descripcion: "Protegen y potencian a sus aliados con curaciones y escudos. Se posicionan detrás de sus carries.",
        },
        {
          nombre: "Tanques de Engage",
          ejemplos: "Leona, Rell, Alistar",
          descripcion: "Inician peleas y controlan a los enemigos con CC. Se posicionan al frente del equipo.",
        },
        {
          nombre: "Magos de Apoyo",
          ejemplos: "Lux, Brand, Zyra",
          descripcion: "Infligen daño mágico y presionan el carril. Se posicionan en línea con sus carries.",
        },
        {
          nombre: "Soportes de Roaming/Catchers",
          ejemplos: "Thresh, Pyke, Blitzcrank",
          descripcion: "Crean presión por todo el mapa con su movilidad y capacidad para atrapar enemigos fuera de posición.",
        },
      ],
    },
  ],
  composiciones: {
    titulo: "Composiciones Estratégicas de Equipo",
    descripcion: "La estrategia de un equipo se define por su 'composición', que es la sinergia entre los campeones elegidos. Las composiciones modernas suelen combinar varias temáticas para ser más versátiles.",
    tematicas: [
      {
        nombre: "Iniciación (Engage/Wombo Combo)",
        descripcion: "Busca peleas de equipo 5v5 con habilidades de área de efecto (AoE) devastadoras. Depende de definitivas clave (ultis).",
        fortaleza: "Fuerte contra Asedio y Split Push.",
        debilidad: "Débil contra Protección (Protect) y Caza (Catch). Mal juego temprano.",
      },
      {
        nombre: "Protección (Protect the Carry)",
        descripcion: "Se centra en defender a uno o dos hipercarries de late game, permitiéndoles escalar y ganar la partida con su alto DPS.",
        fortaleza: "Fuerte contra Iniciación y Caza.",
        debilidad: "Débil contra Asedio/Poke y Split Push.",
      },
      {
        nombre: "Caza (Catch/Skirmish)",
        descripcion: "Evita las peleas 5v5 y se enfoca en atrapar a enemigos aislados para crear ventajas numéricas y hacer snowball.",
        fortaleza: "Fuerte contra Iniciación y Split Push.",
        debilidad: "Débil contra Protección y Asedio agrupado. Depende de obtener ventaja temprana.",
      },
      {
        nombre: "Asedio (Siege/Poke)",
        descripcion: "Utiliza una ventaja de rango para desgastar a los enemigos lentamente, forzándolos a abandonar objetivos o pelear con poca vida.",
        fortaleza: "Fuerte contra Protección y Caza.",
        debilidad: "Débil contra Iniciación fuerte y Split Push.",
      },
      {
        nombre: "Split Push",
        descripcion: "Un duelista fuerte presiona un carril lateral mientras los otros cuatro miembros del equipo presionan en otro lugar del mapa.",
        fortaleza: "Fuerte contra Protección y Asedio.",
        debilidad: "Débil contra Caza e Iniciación (composiciones que colapsan bien).",
      },
    ],
  },
  trianguloEstrategico: {
    titulo: "El Triángulo Estratégico: Poke, Engage, Sustain",
    descripcion: `Una forma fundamental de entender las interacciones en el juego es el modelo "piedra, papel o tijera" entre Poke, Engage y Sustain.`,
    interacciones: [
      {
        nombre: "Poke Vence a Engage",
        descripcion: "Los campeones de poke pueden desgastar a los campeones de engage desde una distancia segura, dejándolos con tan poca vida que no pueden iniciar una pelea de manera efectiva.",
      },
      {
        nombre: "Engage Vence a Sustain",
        descripcion: "Los campeones de engage pueden iniciar una pelea y eliminar a los campeones de sustain con daño de ráfaga antes de que tengan la oportunidad de curar el daño recibido.",
      },
      {
        nombre: "Sustain Vence a Poke",
        descripcion: "Los campeones de sustain pueden curar el daño incremental del poke, neutralizando su estrategia de desgaste y ganando por pura resistencia.",
      },
    ],
  },
  tiposDeDano: {
    titulo: "Análisis de Tipos de Daño",
    tipos: [
      {
        nombre: "Daño Físico (AD)",
        descripcion: "Contrarrestado por la armadura.",
      },
      {
        nombre: "Daño Mágico (AP)",
        descripcion: "Contrarrestado por la resistencia mágica.",
      },
      {
        nombre: "Daño Verdadero (TD)",
        descripcion: "No puede ser mitigado por armadura ni resistencia mágica; solo el aumento de la salud es una defensa efectiva.",
      },
    ],
    perfiles: {
      titulo: "Perfiles de Daño y Diversificación",
      puntos: [
        "Campeones como Jayce (jugado en Mid) tienden a tener el mayor daño total promedio en las partidas.",
        "El metajuego actual tiende a favorecer a los campeones con predominancia de daño AP.",
        `**Daño Concentrado:** Un campeón como Aatrox Top inflige casi exclusivamente daño físico (99.5%). Esto lo hace extremadamente vulnerable a la acumulación de armadura por parte de los enemigos, pero muy efectivo contra quienes no la construyen.`,
        `**Daño Diversificado:** Un campeón como Kog'Maw ADC es el más diversificado del juego, con un perfil de daño de aproximadamente 46.6% físico, 43.1% mágico y 10.3% verdadero. Esto lo hace muy difícil de contrarrestar con objetos defensivos, ya que los enemigos necesitarían una combinación de armadura, resistencia mágica y salud.`,
      ],
    },
  },
  counterPicking: {
    titulo: "Impacto del Counter-Picking por Rol",
    descripcion: "El counter-picking (seleccionar un campeón que tiene una ventaja inherente sobre el campeón del oponente) impacta a cada rol de manera diferente, tanto en partidas clasificatorias (solo queue) como en juego profesional.",
    ranking: [
      {
        rango: 1,
        rol: "Top",
        impacto: "Muy Alto",
        justificacion: "Es un carril largo y aislado. Un mal enfrentamiento puede denegar completamente el acceso a oro y experiencia, haciendo la partida injugable para el jugador en desventaja.",
      },
      {
        rango: 2,
        rol: "Support",
        impacto: "Alto",
        justificacion: "Especialmente en juego de alto nivel. El enfrentamiento de supports a menudo determina el control del carril inferior y puede contrarrestar la estrategia general del equipo enemigo.",
      },
      {
        rango: 3,
        rol: "Mid",
        impacto: "Medio",
        justificacion: "El carril es más corto y seguro, permitiendo a muchos magos farmear a distancia incluso en enfrentamientos desfavorables. Hay muchos campeones 'ciegos' (blind-pickable) seguros.",
      },
      {
        rango: 4,
        rol: "Jungle",
        impacto: "Bajo",
        justificacion: "Los junglers no se enfrentan directamente en un carril. Pueden evitar al jungler enemigo y centrarse en diferentes lados del mapa si el enfrentamiento 1v1 es desfavorable.",
      },
      {
        rango: 5,
        rol: "ADC",
        impacto: "Muy Bajo",
        justificacion: "El rol de ADC tiene menos variaciones de enfrentamiento directo. El resultado del carril depende más del support.",
      },
    ],
  },
};
