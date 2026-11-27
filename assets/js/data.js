/* Contenido del portafolio. Para agregar un proyecto, copia un bloque de PROJECTS
   y pon su imagen en assets/img/projects/ (proporción 808 x 632). */

/* Orden de los proyectos destacados en el menú de la portada. */
const FEATURED = ["nine-years-mobile", "next-legends", "tmnt-rooftop-mayhem", "hidrocarburos-floorhand", "captain-toonhead"];

const FILTERS = ["all", "vr", "games", "ports", "web"];

const PROJECTS = [
  {
    id: "nine-years-mobile",
    theme: { mode: 0, colors: ["#0b0b2a", "#6a1f96", "#37e0e6"] },
    short: { es: "9 Years of Shadows", en: "9 Years of Shadows" },
    focus: "72% center",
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
    ]
  },
  {
    id: "next-legends",
    theme: { mode: 1, colors: ["#100a09", "#b8431a", "#ffd9a0"] },
    short: { es: "The Next Legends", en: "The Next Legends" },
    focus: "28% center",
    tags: ["games"],
    tech: "Unity 3D",
    title: { es: "Muhammad Ali: The Next Legends", en: "Muhammad Ali: The Next Legends" },
    text: {
      es: "Líder de desarrollo en este juego de boxeo.",
      en: "Development lead on this boxing game."
    },
    studio: "Futureverse, Polygonus",
    videos: ["pEft1ea0JWI"]
  },
  {
    id: "tmnt-rooftop-mayhem",
    theme: { mode: 3, colors: ["#14123a", "#5b3aa6", "#6ee035"] },
    short: { es: "TMNT: Rooftop Mayhem", en: "TMNT: Rooftop Mayhem" },
    tags: ["games", "ports"],
    tech: "Unity 6, URP, C#, Nex Playground",
    title: { es: "Teenage Mutant Ninja Turtles: Rooftop Mayhem", en: "Teenage Mutant Ninja Turtles: Rooftop Mayhem" },
    text: {
      es: "Actualizaciones de este juego de acción controlado con el cuerpo: carga con Addressables, localización de la interfaz y herramientas de pruebas.",
      en: "Updates for this body-controlled action game: Addressables loading, UI localization and testing tools."
    },
    studio: "Teravision",
    videos: [],
    gallery: [
      { file: "menu", alt: { es: "Menú principal", en: "Main menu" } },
      { file: "boss-fight", alt: { es: "Pelea contra el jefe Bebop", en: "Boss fight against Bebop" } },
      { file: "sewers", alt: { es: "Nivel de las alcantarillas", en: "Sewers level" } },
      { file: "rooftops", alt: { es: "Nivel de las azoteas", en: "Rooftops level" } },
      { file: "billboard", alt: { es: "Recorrido por las azoteas", en: "Running across the rooftops" } },
      { file: "turtle-select", alt: { es: "Selección de tortugas", en: "Turtle selection" } }
    ],
    links: [
      { label: "Nex Playground", url: "https://www.nexplayground.com/en-gb/games/teenage-mutant-ninja-turtles-rooftop-mayhem" }
    ]
  },
  {
    id: "hidrocarburos-floorhand",
    theme: { mode: 2, colors: ["#150a0a", "#c2181f", "#ffd21f"] },
    short: { es: "Cuñero VR", en: "Floorhand VR" },
    focus: "60% center",
    tags: ["vr"],
    tech: "Unity, Meta Quest 2",
    title: { es: "Entrenamiento de cuñero en VR", en: "VR floorhand training" },
    text: {
      es: "Simulador para aprender el trabajo de cuñero en un pozo de hidrocarburos: se viven los riesgos reales en un entorno seguro.",
      en: "Simulator to learn the floorhand job on an oil rig, facing the real risks in a safe environment."
    },
    studio: "Indie Level Studio",
    videos: ["GCHyZ7c7nUk"]
  },
  {
    id: "captain-toonhead",
    theme: { mode: 3, colors: ["#13324f", "#e8286f", "#ffd53d"] },
    short: { es: "Captain Toonhead", en: "Captain Toonhead" },
    focus: "40% center",
    tags: ["games"],
    tech: "Unreal Engine 4",
    title: { es: "Captain Toonhead vs the Punks from Outer Space", en: "Captain Toonhead vs the Punks from Outer Space" },
    text: {
      es: "Implementación de la localización del juego a varios idiomas.",
      en: "Implemented the game’s localization into multiple languages."
    },
    studio: "Teravision, Indie Level Studio",
    videos: []
  },
  {
    id: "vial-security",
    theme: { mode: 4, colors: ["#08121f", "#2f5570", "#ff5a52"] },
    short: { es: "Seguridad vial", en: "Road safety" },
    focus: "62% center",
    tags: ["vr"],
    tech: "Unity 3D, VR, PC",
    title: { es: "Simulador de seguridad vial", en: "Road safety driving simulator" },
    text: {
      es: "Recrea situaciones como lluvia o conducir en estado de ebriedad y evalúa errores de velocidad y semáforos. Funciona en VR con seguimiento de manos y en PC.",
      en: "Recreates situations such as rain or drunk driving and scores mistakes like speeding and running lights. Runs in VR with hand tracking and on PC."
    },
    studio: "Indie Level Studio",
    videos: ["Ctt-9T1OSvI", "njfQVCf_amc", "DhKsTKb_4oE"]
  },
  {
    id: "nine-years-patch",
    theme: { mode: 5, colors: ["#04121c", "#8a3606", "#ffab33"] },
    tags: ["games", "ports"],
    tech: "Unity 2D, FMOD",
    title: { es: "9 Years of Shadows: parche para Steam y Switch", en: "9 Years of Shadows: Steam and Switch patch" },
    text: {
      es: "Reemplacé Rewired por el nuevo Input System de Unity.",
      en: "Replaced Rewired with Unity’s new Input System."
    },
    studio: "Halberd Studios, Indie Level Studio",
    videos: []
  },
  {
    id: "hidrocarburos-sim",
    theme: { mode: 6, colors: ["#0b130e", "#2c8f55", "#ff5a45"] },
    tags: ["vr"],
    tech: "Unity, Meta Quest 2",
    title: { es: "Entrenamiento de encuellador en VR", en: "VR derrickman training" },
    text: {
      es: "Simulador en realidad virtual del trabajo de encuellador en un pozo de hidrocarburos.",
      en: "Virtual reality simulator of the derrickman job on an oil rig."
    },
    studio: "Indie Level Studio",
    videos: ["FwM6JLurTF0"]
  },
  {
    id: "vds-laboratory",
    theme: { mode: 2, colors: ["#120a1c", "#7a2fd0", "#ff8a1f"] },
    tags: ["vr"],
    tech: "Unity, Meta Quest 2",
    title: { es: "Laboratorio del Valle del Software", en: "Valle del Software laboratory" },
    text: {
      es: "Laboratorio interactivo en realidad virtual.",
      en: "Interactive virtual reality laboratory."
    },
    studio: "Indie Level Studio",
    videos: ["QPr4bPUnyz0"]
  },
  {
    id: "valle-del-software",
    theme: { mode: 6, colors: ["#06151f", "#1a9fbf", "#b8ff4d"] },
    tags: ["vr"],
    tech: "Unity, AR/VR",
    title: { es: "Centros del Valle del Software", en: "Valle del Software centers" },
    text: {
      es: "Experiencia inmersiva creada para los centros del Valle del Software.",
      en: "Immersive experience built for the Valle del Software centers."
    },
    studio: "Indie Level Studio",
    videos: ["vOcoCNaoeMs"]
  },
  {
    id: "terra-vr",
    theme: { mode: 7, colors: ["#250405", "#a8140d", "#6dff8a"] },
    tags: ["vr", "games"],
    tech: "Unity, HTC Vive, Rift, Quest",
    title: { es: "Terra: juegos educativos en VR", en: "Terra: educational VR games" },
    text: {
      es: "Diseño de juego, diseño de interacción y programación de juegos educativos en realidad virtual.",
      en: "Game design, interaction design and programming for educational VR games."
    },
    studio: "Indie Level Studio",
    videos: []
  },
  {
    id: "bodyguard",
    theme: { mode: 8, colors: ["#14123a", "#6a55d6", "#5ff0e8"] },
    tags: ["games", "web"],
    tech: "Unity 2D, WebGL",
    title: { es: "Bodyguard", en: "Bodyguard" },
    text: {
      es: "Juego de acción 2D desarrollado para navegador.",
      en: "2D action game built for the browser."
    },
    studio: "Indie Level Studio",
    videos: ["oMeyoXYBsIg"]
  },
  {
    id: "princesa-mitos",
    theme: { mode: 9, colors: ["#052019", "#1f9c7a", "#f3ee8a"] },
    tags: ["games"],
    tech: "Unity 3D",
    title: { es: "La princesa de los mitos", en: "La princesa de los mitos" },
    text: {
      es: "Minijuego en el que trabajé en diseño de juego, programación y arte 3D.",
      en: "Minigame where I worked on game design, programming and 3D art."
    },
    studio: "Indie Level Studio",
    videos: []
  },
  {
    id: "lazo-de-petra",
    theme: { mode: 8, colors: ["#1a1016", "#a8481f", "#fbdfb7"] },
    tags: ["games"],
    tech: "Unreal Engine 5, C++, PaperZD",
    title: { es: "El lazo de Petra", en: "El lazo de Petra" },
    text: {
      es: "Persecución a caballo en pixel art. Programé el movimiento de Petra, el ataque y la defensa con el lazo, el comportamiento del rival y los obstáculos.",
      en: "Pixel art chase on horseback. I programmed Petra’s movement, the lasso attack and defence, the rival’s behaviour and the obstacles."
    },
    videos: []
  }
];

/* Textos de la interfaz. El español vive en index.html; aquí va la traducción
   y las cadenas que solo crea JavaScript. */
const UI = {
  es: {
    pageTitle: "Andrés Galvis, desarrollador de software: juegos, VR, apps y web",
    waText: "Hola Andrés, vi tu portafolio y me gustaría conversar contigo.",
    watch: "Ver video",
    watchN: "Video",
    youtube: "Abrir en YouTube",
    screenshots: "Ver capturas",
    screenshotN: "Captura",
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
    pageTitle: "Andrés Galvis, software developer: games, VR, apps and web",
    waText: "Hi Andrés, I saw your portfolio and I’d like to talk with you.",
    ctaWhats: "Chat on WhatsApp",
    softMore: "I also develop web, desktop and Android apps with React, Electron and Android Studio, supported by Claude Code, Gemini CLI and Codex.",
    aiTitle: "How I use AI",
    aiText: "I work with terminal agents that read the repository, propose changes, and run commands and tests. I review every change like a teammate’s pull request. That way I prototype faster, automate repetitive tasks and spend more time on design and technical decisions.",
    expTitle: "Experience",
    exp1a: "Led engineering on game, VR and simulator projects for mobile, PC, console and web.",
    exp1b: "Reviewed pull requests, upheld code quality and mentored new programmers.",
    exp1c: "Designed core systems across genres and prototyped alongside designers.",
    exp1d: "Shipped and ported games to Google Play, App Store, Steam and Nintendo Switch.",
    exp2when: "Jan – Jul 2018",
    exp2a: "Developed several projects with Kinect and motion detection.",
    exp2b: "Built WebGL and mobile games, including testing and bug fixing.",
    eduTitle: "Education and languages",
    edu1: "Technologist degree in video game development",
    edu2: "Technician degree in mobile development",
    langTitle: "Languages",
    langV: "Native Spanish, professional English",
    availTitle: "Availability",
    availV: "Full time, in Medellín or remote",
    skip: "Skip to content",
    navLabel: "Main",
    navHome: "Home",
    navProjects: "Collection",
    navSoftware: "Software",
    navAbout: "Profile",
    navContact: "Contact",
    langLabel: "Language",
    effects: "Effects",
    ready: "Available for full-time and project work",
    heroTitle: "I make apps, web, video games and virtual reality",
    heroText: "I’m Andrés Galvis, a senior developer of video games, VR, web and apps based in Medellín, Colombia.",
    ctaMail: "Email me",
    featuredLabel: "Featured projects",
    workTitle: "Project collection",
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
    aboutText1: "I’m a software developer with more than 8 years of experience building interactive products with Unity and C#, from mobile and console games to virtual reality simulators.",
    aboutText2: "I have led programming teams, reviewed code and taken projects from start to release. Today I’m expanding into web, mobile and desktop applications.",
    aboutText3: "I like writing compact, modular code that is easy to restructure. I have collaborated with Indie Level Studio, Halberd Studios, Teravision, Futureverse and Polygonus.",
    stackEngines: "Games and engines",
    stackApps: "Web and applications",
    stackAI: "AI-assisted development",
    stackPlatforms: "Platforms",
    stackPlatformsV: "Nintendo Switch, Steam, Android, iOS, WebGL and PC",
    stackXR: "Virtual reality and sensors",
    stackXRV: "Meta Quest 2, Oculus Rift, HTC Vive, hand tracking and Kinect V2",
    stackWork: "Engineering",
    stackWorkV: "Git, GitHub and GitLab, pull request review, performance optimization, localization, FMOD, technical leadership and mentoring",
    contactTitle: "Do you have a game, an app or a simulator to build?",
    copy: "Copy email",
    rights: "Images, trademarks and videos of each project belong to their respective owners.",
    close: "Close",
    watch: "Watch video",
    watchN: "Video",
    youtube: "Open on YouTube",
    screenshots: "Screenshots",
    screenshotN: "Screenshot",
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
