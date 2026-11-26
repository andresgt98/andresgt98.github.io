/* Contenido del portafolio. Para agregar un proyecto, copia un bloque de PROJECTS
   y pon su imagen en assets/img/projects/ (proporción 808 x 632). */

const BEHANCE = "https://www.behance.net/gallery/";

/* Orden de los proyectos destacados en el menú de la portada. */
const FEATURED = ["nine-years-mobile", "next-legends", "hidrocarburos-floorhand", "captain-toonhead", "vial-security"];

const FILTERS = ["all", "vr", "games", "ports", "web"];

const PROJECTS = [
  {
    id: "nine-years-mobile",
    tags: ["games", "ports"],
    tech: "Unity 2D",
    title: { es: "9 Years of Shadows para móviles", en: "9 Years of Shadows on mobile" },
    text: {
      es: "Adaptación a móviles: controles táctiles, envío a las tiendas e integración de la API de Crunchyroll para gestionar suscripciones.",
      en: "Mobile port: touch controls, store submissions and Crunchyroll API integration to manage subscriptions."
    },
    studio: "Halberd Studios, Indie Level Studio",
    videos: ["ExNoaf1uoX8"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.crunchyroll.gv.nineyearsofshadows.game" },
      { label: "App Store", url: "https://apps.apple.com/us/app/crunchyroll-9-years-of-shadows/id6633443942" }
    ],
    behance: "226030879/9-Years-of-shadow-mobiles-porting"
  },
  {
    id: "next-legends",
    tags: ["games"],
    tech: "Unity 3D",
    title: { es: "Muhammad Ali: The Next Legends", en: "Muhammad Ali: The Next Legends" },
    text: {
      es: "Líder de desarrollo en este juego de boxeo.",
      en: "Development lead on this boxing game."
    },
    studio: "Futureverse, Polygonus",
    videos: ["pEft1ea0JWI"],
    behance: "214453353/THE-NEXT-LEGENDS-Futurevers-Polygonus"
  },
  {
    id: "hidrocarburos-floorhand",
    tags: ["vr"],
    tech: "Unity, Meta Quest 2",
    title: { es: "Entrenamiento de cuñero en VR", en: "VR floorhand training" },
    text: {
      es: "Simulador para aprender el trabajo de cuñero en un pozo de hidrocarburos: se viven los riesgos reales en un entorno seguro.",
      en: "Simulator to learn the floorhand job on an oil rig, facing the real risks in a safe environment."
    },
    studio: "Indie Level Studio",
    videos: ["GCHyZ7c7nUk"],
    behance: "149341471/Hidrocarbons-Oculus-quest-2-made-with-Indie-Level"
  },
  {
    id: "captain-toonhead",
    tags: ["games"],
    tech: "Unreal Engine 4",
    title: { es: "Captain Toonhead vs the Punks from Outer Space", en: "Captain Toonhead vs the Punks from Outer Space" },
    text: {
      es: "Implementación de la localización del juego a varios idiomas.",
      en: "Implemented the game’s localization into multiple languages."
    },
    studio: "Teravision, Indie Level Studio",
    videos: [],
    behance: "217787941/Captain-Toon-head-Localization-implementation"
  },
  {
    id: "vial-security",
    tags: ["vr"],
    tech: "Unity 3D, VR, PC",
    title: { es: "Simulador de seguridad vial", en: "Road safety driving simulator" },
    text: {
      es: "Recrea situaciones como lluvia o conducir en estado de ebriedad y evalúa errores de velocidad y semáforos. Funciona en VR con seguimiento de manos y en PC.",
      en: "Recreates situations such as rain or drunk driving and scores mistakes like speeding and running lights. Runs in VR with hand tracking and on PC."
    },
    studio: "Indie Level Studio",
    videos: ["Ctt-9T1OSvI", "njfQVCf_amc", "DhKsTKb_4oE"],
    behance: "123355087/Vial-Security-Made-with-IndieLevelStudio"
  },
  {
    id: "nine-years-patch",
    tags: ["games", "ports"],
    tech: "Unity 2D, FMOD",
    title: { es: "9 Years of Shadows: parche para Steam y Switch", en: "9 Years of Shadows: Steam and Switch patch" },
    text: {
      es: "Reemplacé Rewired por el nuevo Input System de Unity.",
      en: "Replaced Rewired with Unity’s new Input System."
    },
    studio: "Halberd Studios, Indie Level Studio",
    videos: [],
    behance: "226031893/9-Years-of-shadow-patch"
  },
  {
    id: "hidrocarburos-sim",
    tags: ["vr"],
    tech: "Unity, Meta Quest 2",
    title: { es: "Entrenamiento de encuellador en VR", en: "VR derrickman training" },
    text: {
      es: "Simulador en realidad virtual del trabajo de encuellador en un pozo de hidrocarburos.",
      en: "Virtual reality simulator of the derrickman job on an oil rig."
    },
    studio: "Indie Level Studio",
    videos: ["FwM6JLurTF0"],
    behance: "149342149/Hidrocarbons-Quest-2-made-with-Indie-Level-Studio"
  },
  {
    id: "vds-laboratory",
    tags: ["vr"],
    tech: "Unity, Meta Quest 2",
    title: { es: "Laboratorio del Valle del Software", en: "Valle del Software laboratory" },
    text: {
      es: "Laboratorio interactivo en realidad virtual.",
      en: "Interactive virtual reality laboratory."
    },
    studio: "Indie Level Studio",
    videos: ["QPr4bPUnyz0"],
    behance: "149339849/VdS-Laboratory-Oculus-Quest-2-made-with-Indie-Level"
  },
  {
    id: "valle-del-software",
    tags: ["vr"],
    tech: "Unity, AR/VR",
    title: { es: "Centros del Valle del Software", en: "Valle del Software centers" },
    text: {
      es: "Experiencia inmersiva creada para los centros del Valle del Software.",
      en: "Immersive experience built for the Valle del Software centers."
    },
    studio: "Indie Level Studio",
    videos: ["vOcoCNaoeMs"],
    behance: "173802197/Valle-del-Software-centers-made-with-indie-level-studio"
  },
  {
    id: "terra-vr",
    tags: ["vr", "games"],
    tech: "Unity, HTC Vive, Rift, Quest",
    title: { es: "Terra: juegos educativos en VR", en: "Terra: educational VR games" },
    text: {
      es: "Diseño de juego, diseño de interacción y programación de juegos educativos en realidad virtual.",
      en: "Game design, interaction design and programming for educational VR games."
    },
    studio: "Indie Level Studio",
    videos: [],
    behance: "115000175/Terra-VR-Educational-Games-Indie-Level-Studio"
  },
  {
    id: "bodyguard",
    tags: ["games", "web"],
    tech: "Unity 2D, WebGL",
    title: { es: "Bodyguard", en: "Bodyguard" },
    text: {
      es: "Juego de acción 2D desarrollado para navegador.",
      en: "2D action game built for the browser."
    },
    studio: "Indie Level Studio",
    videos: ["oMeyoXYBsIg"],
    behance: "149337995/Bodyguard-Unity-Web-GL"
  },
  {
    id: "princesa-mitos",
    tags: ["games"],
    tech: "Unity 3D",
    title: { es: "La princesa de los mitos", en: "La princesa de los mitos" },
    text: {
      es: "Minijuego en el que trabajé en diseño de juego, programación y arte 3D.",
      en: "Minigame where I worked on game design, programming and 3D art."
    },
    studio: "Indie Level Studio",
    videos: [],
    behance: "114696099/Princesa-de-los-mitos-Minijuego-Indie-Level-Studio"
  }
];

/* Textos de la interfaz. El español vive en index.html; aquí va la traducción
   y las cadenas que solo crea JavaScript. */
const UI = {
  es: {
    pageTitle: "Andrés Galvis, desarrollador de videojuegos y VR",
    watch: "Ver video",
    watchN: "Video",
    behance: "Ver en Behance",
    youtube: "Abrir en YouTube",
    madeWith: "Con",
    all: "Todos",
    vr: "Realidad virtual",
    games: "Juegos",
    ports: "Consola y móvil",
    web: "Web",
    shown: "proyectos visibles",
    copiedOk: "Correo copiado.",
    copiedNo: "No se pudo copiar. Selecciona el correo y cópialo."
  },
  en: {
    pageTitle: "Andrés Galvis, game and VR developer",
    skip: "Skip to content",
    navLabel: "Main",
    navProjects: "Projects",
    navSoftware: "Software",
    navAbout: "Profile",
    navContact: "Contact",
    langLabel: "Language",
    heroTitle: "I make video games and virtual reality experiences.",
    heroText: "I’m Andrés Galvis, a senior game and VR developer based in Medellín, Colombia. Available for full-time work.",
    ctaMail: "Email me",
    featuredLabel: "Featured projects",
    hint: "Use the arrow keys to switch projects.",
    workTitle: "All projects",
    filterLabel: "Filter projects",
    softTitle: "Point of sale for a pastry shop",
    softStatus: "In development with React",
    softText: "I also build business software. This system brings counter sales and business control together in one application.",
    feat1: "Cash register",
    feat1d: "Records the day’s sales at the counter.",
    feat2: "Sales overview",
    feat2d: "An app to check how sales are going.",
    feat3: "Monthly records",
    feat3d: "Sales history organized by month.",
    feat4: "Cash closing",
    feat4d: "Closes and reconciles the register at the end of each day.",
    aboutTitle: "Profile",
    aboutText1: "I have more than 6 years of Unity development, focused on Meta Quest, 2D games, WebGL and Kinect V2. I have worked on training simulators, educational games, mobile ports and patches for Steam and Nintendo Switch.",
    aboutText2: "I like writing compact, modular code that is easy to restructure. I was the development lead on The Next Legends.",
    aboutText3: "I have collaborated with Indie Level Studio, Halberd Studios, Teravision, Futureverse and Polygonus.",
    stackEngines: "Engines and languages",
    stackPlatforms: "Platforms",
    stackPlatformsV: "Nintendo Switch, Steam, Android, iOS, WebGL and PC",
    stackXR: "Virtual reality and sensors",
    stackXRV: "Meta Quest 2, Oculus Rift, HTC Vive, hand tracking and Kinect V2",
    stackWork: "Project experience",
    stackWorkV: "Unity Input System, localization, touch controls, store publishing and Crunchyroll API integration",
    stackTools: "Tools",
    contactTitle: "Do you have a game or a simulator to build?",
    copy: "Copy email",
    rights: "Images, trademarks and videos of each project belong to their respective owners.",
    close: "Close",
    watch: "Watch video",
    watchN: "Video",
    behance: "View on Behance",
    youtube: "Open on YouTube",
    madeWith: "With",
    all: "All",
    vr: "Virtual reality",
    games: "Games",
    ports: "Console and mobile",
    web: "Web",
    shown: "projects shown",
    copiedOk: "Email copied.",
    copiedNo: "Couldn’t copy. Select the email and copy it."
  }
};
