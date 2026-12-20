/* Site content per locale. Project titles, the tech stacks and the social
   network names stay untranslated on purpose: they are proper nouns. */

export const LOCALES = ['en', 'nl'] as const
export type Locale = (typeof LOCALES)[number]

export type Project = { tag: string; desc: string }

/* Project ids, in the order they are listed on the page. */
export const PROJECT_IDS = ['ice', 'downloader', 'court', 'ar', 'motionhand'] as const
export type ProjectId = (typeof PROJECT_IDS)[number]
export type Fact = { term: string; value: string }

export type Copy = {
  label: string
  nav: { work: string; about: string; contact: string }
  hero: { index: string; role: string; lede: string; based: string }
  work: { index: string; sub: string; live: string; code: string }
  projects: Record<ProjectId, Project>
  about: { index: string; text: string; facts: Fact[] }
  contact: { index: string }
  langToggle: string
  newTab: string
  navLabel: string
}

export const copy: Record<Locale, Copy> = {
  en: {
    label: 'English',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    hero: {
      index: 'Index',
      role: 'Software Developer',
      lede: "I'm a developer who likes building things people can see, click and play with. Lately I've been getting into creative programming with Rust, which I'm still learning. I like code that's simple to read and easy to change.",
      based: 'Based / Zuid-Holland, Netherlands',
    },
    work: {
      index: 'Work',
      sub: 'Selected Projects',
      live: 'Live',
      code: 'Code',
    },
    projects: {
      ice: {
        tag: "Web Game",
        desc: "A game about saving a penguin by stopping the ice caps from melting before time runs out. Made with 2 friends during a 3-⁠day makeathon. The idea was mine, and so were the game logic, the sound effects and the music. They built most of the front end and drew the art.",
      },
      downloader: {
        tag: "Web Tool",
        desc: "A simple web interface for yt-dlp that runs on your own machine. Paste a link, pick MP4, MP3 or WAV, and download without the pop-ups other sites throw at you. It's on GitHub so anyone can host it for themselves.",
      },
      court: {
        tag: "CRUD Website",
        desc: "A padel tennis tournament site to track a tournament and its players, with match outcomes and player data. Built with 1 other developer.",
      },
      ar: {
        tag: "Web Experiment",
        desc: "A practice project with 3D and the camera. It puts a 3D t-shirt model over your live camera feed, and you can drag and resize it to line it up.",
      },
      motionhand: {
        tag: 'Unity Game',
        desc: 'Tracks one of your hands through the camera. Open your hand to drop a marble into an on-screen bowl. First to 10 wins. A solo prototype exploring motion tracking.',
      },
    },
    about: {
      index: 'About',
      text: "At Grafisch Lyceum Rotterdam I study Creative Software Development. What I enjoy most is picking up something I don't know yet: a new framework, a new language, a problem I haven't solved before. Right now that's Rust. I'm learning it through small creative programming experiments, mostly to get a feel for it. On the web side I like the front end best, and I use a bit of TypeScript here and there. Outside of code I make music in FL Studio. I don't release any of it, I just open it up now and then. It scratches the same itch as code: taking something apart to see how it works, then putting it back together.",
      facts: [
        { term: 'Focus', value: 'Front-End Development, Creative Programming' },
        {
          term: 'Tools',
          value:
            'React, JavaScript/TypeScript, Rust, PHP, Laravel, Unity, Three.js, Bootstrap',
        },
        { term: 'Education', value: 'Grafisch Lyceum Rotterdam, 2024 – Present' },
      ],
    },
    contact: { index: 'Contact' },
    langToggle: 'Switch language',
    newTab: '(opens in a new tab)',
    navLabel: 'Sections',
  },

  nl: {
    label: 'Nederlands',
    nav: { work: 'Werk', about: 'Over', contact: 'Contact' },
    hero: {
      index: 'Index',
      role: 'Software Developer',
      lede: "Ik ben een developer die graag dingen bouwt die je kunt zien, aanklikken en spelen. De laatste tijd ben ik bezig met creative programming in Rust, dat ik nog aan het leren ben. Ik hou van code die simpel te lezen en makkelijk aan te passen is.",
      based: 'Gevestigd / Zuid-Holland, Nederland',
    },
    work: {
      index: 'Werk',
      sub: 'Geselecteerde Projecten',
      live: 'Live',
      code: 'Code',
    },
    projects: {
      ice: {
        tag: "Webgame",
        desc: "Een game waarin je een pinguïn redt door het smelten van de ijskappen te stoppen voordat de tijd om is. Gemaakt met 2 vrienden tijdens een driedaagse makeathon. Het idee was van mij, net als de gamelogica, de geluidseffecten en de muziek. Zij bouwden het grootste deel van de front-end en tekenden de art.",
      },
      downloader: {
        tag: "Webtool",
        desc: "Een simpele webinterface voor yt-dlp die op je eigen computer draait. Plak een link, kies MP4, MP3 of WAV en download zonder de pop-ups van andere sites. Hij staat op GitHub, zodat iedereen hem zelf kan hosten.",
      },
      court: {
        tag: "CRUD-website",
        desc: "Een padel-toernooisite om een toernooi en de spelers bij te houden, met wedstrijduitslagen en spelersgegevens. Gemaakt met 1 andere ontwikkelaar.",
      },
      ar: {
        tag: "Webexperiment",
        desc: "Een oefenproject met 3D en de camera. Het zet een 3D-model van een T-shirt over je live camerabeeld, en je kunt het verslepen en vergroten om het goed te plaatsen.",
      },
      motionhand: {
        tag: 'Unity-game',
        desc: 'Volgt één van je handen via de camera. Open je hand om een knikker in een bak op het scherm te laten vallen. De eerste tot 10 wint. Een soloprototype om motion tracking te verkennen.',
      },
    },
    about: {
      index: 'Over',
      text: "Aan het Grafisch Lyceum Rotterdam studeer ik Creative Software Development. Wat ik het leukst vind, is iets oppakken wat ik nog niet ken: een nieuw framework, een nieuwe taal, een probleem dat ik nog niet eerder heb opgelost. Op dit moment is dat Rust. Dat leer ik met kleine creative-programming-experimenten, vooral om er gevoel voor te krijgen. Aan de webkant vind ik de front-end het leukst, en ik gebruik hier en daar wat TypeScript. Naast het programmeren maak ik muziek in FL Studio. Ik breng niks uit, ik open het gewoon af en toe. Het kriebelt op dezelfde manier als code: iets uit elkaar halen om te snappen hoe het werkt, en het dan weer in elkaar zetten.",
      facts: [
        { term: 'Focus', value: 'Front-end development, creative programming' },
        {
          term: 'Tools',
          value:
            'React, JavaScript/TypeScript, Rust, PHP, Laravel, Unity, Three.js, Bootstrap',
        },
        { term: 'Opleiding', value: 'Grafisch Lyceum Rotterdam, 2024 – heden' },
      ],
    },
    contact: { index: 'Contact' },
    langToggle: 'Taal wisselen',
    newTab: '(opent in een nieuw tabblad)',
    navLabel: 'Secties',
  },
}

/* Locale-independent project facts, merged with the translated bits above.
   Each project's plate is the small abstract drawing beside it. */
export type ProjectMeta = {
  id: ProjectId
  title: string
  year: string
  tech: string
  live?: string
  code?: string
}

export const projectMeta: ProjectMeta[] = [
  {
    id: 'ice',
    title: 'Ice To Meet You',
    year: '2026',
    tech: 'React, JavaScript',
    live: 'https://iwandjudaric.github.io/Ice-To-Meet-You/',
    code: 'https://github.com/IwanDjudaric/Ice-To-Meet-You',
  },
  {
    id: 'downloader',
    title: 'Media Downloader',
    year: '2026',
    tech: 'Node.js, Express, yt-dlp',
    code: 'https://github.com/IwanDjudaric/Media-Downloader',
  },
  {
    id: 'court',
    title: 'King Of The Court',
    year: '2026',
    tech: 'PHP, MySQL',
    code: 'https://github.com/IwanDjudaric/King-Of-The-Court',
  },
  {
    id: 'ar',
    title: 'React AR',
    year: '2026',
    tech: 'React, Three.js',
    code: 'https://github.com/IwanDjudaric/React-AR',
  },
  { id: 'motionhand', title: 'MotionHand', year: '2026', tech: 'Unity, C#' },
]
