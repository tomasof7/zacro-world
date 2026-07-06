// ============================================================================
// ZACRO — Contenido centralizado del sitio.
// Regla: NADA de texto/imagen/video debe hardcodearse en los componentes.
// Todo el contenido editable vive aquí. Reemplaza los placeholders por los
// assets finales cambiando `src` / `poster` cuando estén listos.
// ============================================================================

export type MediaKind = "video" | "photo" | "document";

export interface MediaPlaceholder {
  /** Etiqueta pequeña que se muestra sobre el placeholder. */
  label: string;
  /** Proporción del bloque (Tailwind aspect-*). Ej: "16/9", "3/4", "1/1". */
  aspect: string;
  /** Fuente final del asset (déjalo vacío mientras sea placeholder). */
  src?: string;
  /** Poster para videos (opcional). */
  poster?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  /** Índice de archivo, estilo "00 / 01 / 02". */
  index: string;
  external?: boolean;
}

// Entrada del menú de iconos del home (rejilla tipo consola).
export interface MenuTile {
  label: string;
  href: string;
  external?: boolean;
  /** Ruta a la imagen del ícono (public/icons/...). */
  icon: string;
}

export interface ArchiveItem {
  id: string;
  code: string; // código de archivo, ej "ZC-A001"
  title: string;
  category: string;
  year: string;
  media: MediaPlaceholder;
  /** Tamaño en la grilla experimental. */
  span?: "sm" | "md" | "lg" | "wide" | "tall";
}

export interface PhotoItem {
  id: string;
  caption: string;
  location: string;
  media: MediaPlaceholder;
}

export interface VideoItem {
  id: string;
  code: string;
  /** Etiqueta corta de lista, tipo "Vol. 1". */
  vol: string;
  title: string;
  runtime: string;
  media: MediaPlaceholder;
}

export interface ArtistItem {
  id: string;
  name: string;
  role?: string;
  origin?: string;
  media: MediaPlaceholder;
}

export const brandName = "ZACRO";

export const tagline = "TRANSMISIÓN NO AUTORIZADA";

export const shopUrl = "https://i15jxn-zf.myshopify.com";

export const navigationItems: NavigationItem[] = [
  { label: "INICIO", href: "/home", index: "00" },
  { label: "ARCHIVO", href: "/archive", index: "01" },
  { label: "FRAGMENTOS", href: "/photos", index: "02" },
  { label: "VIDEOS", href: "/videos", index: "03" },
  { label: "ARTISTAS", href: "/artists", index: "04" },
  { label: "SOBRE NOSOTROS", href: "/about", index: "05" },
  { label: "COMPRAR", href: "/shop", index: "06", external: true },
];

// Rejilla de iconos del home (2x2), estilo menú de consola de la referencia.
export const homeMenuTiles: MenuTile[] = [
  { label: "COMPRAR", href: shopUrl, icon: "/icons/comprar.png", external: true },
  { label: "ARTISTAS", href: "/artists", icon: "/icons/artistas.png" },
  { label: "FRAGMENTOS", href: "/photos", icon: "/icons/fotos.png" },
  { label: "SOBRE NOSOTROS", href: "/about", icon: "/icons/sobre-nosotros.png" },
];

// Animación de transición entre "/" (entrada) y "/home" (menú): el caballo,
// a pantalla completa, reemplaza el viejo efecto de apagado/encendido de tubo.
export const enterTransitionVideo: MediaPlaceholder = {
  label: "ENTRADA — TRANSICIÓN AL MENÚ",
  aspect: "16/9",
  src: "/animacion/caballo.mp4",
};

export const heroContent = {
  /** Texto de la pantalla de entrada (consola encendiendo). */
  enter: {
    signal: "SEÑAL DETECTADA",
    prompt: "PRESS START",
    subtitle: "ARCHIVO VISUAL · CANAL PRIVADO",
    channel: "CH 04",
    copyright: "© " + new Date().getFullYear() + " ZACRO",
  },
  /** Bloque hero dentro de /home. */
  home: {
    kicker: "CANAL 04 — EN VIVO",
    headline: "ARCHIVO DE TRANSMISIÓN",
    body:
      "Colección de piezas, campañas y fragmentos capturados de la señal. " +
      "Fútbol, calle, botas e interferencia. Todo aquí es material de archivo.",
    heroMedia: {
      label: "HERO VIDEO PLACEHOLDER",
      aspect: "16/9",
    } as MediaPlaceholder,
  },
};

export const archiveItems: ArchiveItem[] = [
  {
    id: "a1",
    code: "ZC-A001",
    title: "DROP 001 / PROTOTIPO",
    category: "DROP",
    year: "2025",
    span: "lg",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "4/3" },
  },
  {
    id: "a2",
    code: "ZC-A002",
    title: "CAMPAÑA NOCTURNA",
    category: "CAMPAÑA",
    year: "2025",
    span: "tall",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "3/4" },
  },
  {
    id: "a3",
    code: "ZC-A003",
    title: "FRAGMENTO EDITORIAL",
    category: "EDITORIAL",
    year: "2024",
    span: "sm",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "1/1" },
  },
  {
    id: "a4",
    code: "ZC-A004",
    title: "SEÑAL INTERCEPTADA",
    category: "VIDEO",
    year: "2024",
    span: "wide",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "16/9" },
  },
  {
    id: "a5",
    code: "ZC-A005",
    title: "BOTAS / SERIE FÍSICA",
    category: "OBJETO",
    year: "2025",
    span: "md",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "1/1" },
  },
  {
    id: "a6",
    code: "ZC-A006",
    title: "MANIFIESTO IMPRESO",
    category: "DOCUMENTO",
    year: "2023",
    span: "md",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "3/4" },
  },
  {
    id: "a7",
    code: "ZC-A007",
    title: "TRIBUNA / REGISTRO",
    category: "CAMPAÑA",
    year: "2024",
    span: "wide",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "16/9" },
  },
  {
    id: "a8",
    code: "ZC-A008",
    title: "TEST DE COLOR",
    category: "EDITORIAL",
    year: "2025",
    span: "sm",
    media: { label: "ARCHIVE ITEM PLACEHOLDER", aspect: "1/1" },
  },
];

export const photoItems: PhotoItem[] = [
  {
    id: "p1",
    caption: "CAMPAÑA — CAJA ZACRO",
    location: "SET NOCTURNO",
    media: { aspect: "2/3", src: "/photos/campaign-caja-zacro.jpg", label: "CAMPAÑA — CAJA ZACRO" },
  },
  {
    id: "p2",
    caption: "ESPALDAS / SERIE TATTOO",
    location: "ESTUDIO",
    media: { aspect: "2/3", src: "/photos/campaign-espaldas-tattoo.jpg", label: "ESPALDAS / SERIE TATTOO" },
  },
  {
    id: "p3",
    caption: "DETALLE DE BOTA",
    location: "ESTUDIO",
    media: { aspect: "2/3", src: "/photos/campaign-detalle-bota.jpg", label: "DETALLE DE BOTA" },
  },
  {
    id: "p4",
    caption: "SERIE MÁSCARA ROSA",
    location: "ESTUDIO",
    media: { aspect: "2/3", src: "/photos/campaign-mascara-rosa.jpg", label: "SERIE MÁSCARA ROSA" },
  },
  {
    id: "p5",
    caption: "CAJAS APILADAS",
    location: "ESTUDIO",
    media: { aspect: "2/3", src: "/photos/campaign-cajas-apiladas.jpg", label: "CAJAS APILADAS" },
  },
  {
    id: "p6",
    caption: "RETRATO / BUFANDA ZACRO",
    location: "ESTUDIO",
    media: { aspect: "2/3", src: "/photos/campaign-retrato-bufanda.jpg", label: "RETRATO / BUFANDA ZACRO" },
  },
  {
    id: "p7",
    caption: "TRANSMISIÓN NOCTURNA",
    location: "SET NOCTURNO",
    media: { aspect: "2/3", src: "/photos/campaign-grupo-noche.jpg", label: "TRANSMISIÓN NOCTURNA" },
  },
  // NOTA: caption/location son placeholders, edítalos cuando tengas el texto final.
  {
    id: "p8",
    caption: "REGISTRO DE ARCHIVO — 01",
    location: "SIN CLASIFICAR",
    media: { aspect: "2/3", src: "/photos/IMG_5905.jpg", label: "REGISTRO DE ARCHIVO — 01" },
  },
  {
    id: "p9",
    caption: "REGISTRO DE ARCHIVO — 02",
    location: "SIN CLASIFICAR",
    media: { aspect: "2/3", src: "/photos/IMG_6032.jpg", label: "REGISTRO DE ARCHIVO — 02" },
  },
  {
    id: "p10",
    caption: "REGISTRO DE ARCHIVO — 03",
    location: "SIN CLASIFICAR",
    media: { aspect: "2/3", src: "/photos/IMG_6161.jpg", label: "REGISTRO DE ARCHIVO — 03" },
  },
  {
    id: "p11",
    caption: "REGISTRO DE ARCHIVO — 04",
    location: "SIN CLASIFICAR",
    media: { aspect: "2/3", src: "/photos/IMG_6185.jpg", label: "REGISTRO DE ARCHIVO — 04" },
  },
  {
    id: "p12",
    caption: "REGISTRO DE ARCHIVO — 05",
    location: "SIN CLASIFICAR",
    media: { aspect: "2/3", src: "/photos/IMG_6276.jpg", label: "REGISTRO DE ARCHIVO — 05" },
  },
];

// Video de fondo detrás de la grilla en /photos (ver Layout `background`).
export const photosBackgroundVideo: MediaPlaceholder = {
  label: "FRAGMENTOS — VIDEO DE FONDO",
  aspect: "16/9",
  src: "/video/photos-background.mp4",
};

// Video de fondo detrás de las polaroids en /artists (también se reusa en el
// fondo del menú, ver StaticEffect — ver CRTFrame `background`).
export const artistsBackgroundVideo: MediaPlaceholder = {
  label: "ARTISTAS — VIDEO DE FONDO",
  aspect: "16/9",
  src: "/video/artists-background.mp4",
};

export const videoItems: VideoItem[] = [
  {
    id: "v1",
    code: "ZC-V001",
    vol: "Vol. 1",
    title: "TRAILER DE TEMPORADA",
    runtime: "01:24",
    media: { label: "CAMPAIGN VIDEO PLACEHOLDER", aspect: "16/9" },
  },
  {
    id: "v2",
    code: "ZC-V002",
    vol: "Vol. 2",
    title: "BACKSTAGE / CAMPAÑA 001",
    runtime: "03:07",
    media: { label: "CAMPAIGN VIDEO PLACEHOLDER", aspect: "16/9" },
  },
  {
    id: "v3",
    code: "ZC-V003",
    vol: "Vol. 3",
    title: "LOOP DE INTERFERENCIA",
    runtime: "00:42",
    media: { label: "CAMPAIGN VIDEO PLACEHOLDER", aspect: "9/16" },
  },
];

export const artistItems: ArtistItem[] = [
  {
    id: "ar1",
    name: "Juseb",
    media: { label: "Juseb", aspect: "4/5", src: "/artists/juseb.png" },
  },
  {
    id: "ar2",
    name: "Tyler",
    media: { label: "Tyler", aspect: "4/5", src: "/artists/tyler.png" },
  },
  {
    id: "ar3",
    name: "Tomás",
    media: { label: "Tomás", aspect: "4/5", src: "/artists/tomas.png" },
  },
  {
    id: "ar4",
    name: "Thiago",
    media: { label: "Thiago", aspect: "4/5", src: "/artists/thiago.png" },
  },
  {
    id: "ar5",
    name: "Cris",
    media: { label: "Cris", aspect: "4/5", src: "/artists/cris.png" },
  },
];

// About: pantalla limpia, sólo el texto de marca (sin links ni sub-nav).
export const aboutContent = {
  paragraphs: [
    "ZACRO es una marca de streetwear creada para quienes viven la moda como identidad, no como uniforme.",
    "Cada pieza está pensada para sentirse distinta: fuerte, visual, limitada y con una historia detrás. Mezclamos estética urbana, fútbol, cultura callejera y detalles gráficos para construir prendas que no pasan desapercibidas.",
    "No hacemos ropa para todos.\nHacemos piezas para quienes saben llevarlas.",
  ],
};

export const instagramUrl =
  "https://www.instagram.com/zacro_______________?igsh=ZDlqeTBvNWpzYXRm&utm_source=qr";

export const footerContent = {
  brandLine: "ZACRO — TRANSMISIÓN NO AUTORIZADA",
  colophon: "TODO EL CONTENIDO ES MATERIAL DE ARCHIVO · PLACEHOLDERS TEMPORALES",
  channel: "CH 04",
  year: "© " + new Date().getFullYear() + " ZACRO",
  links: [
    { label: "INSTAGRAM", href: instagramUrl, external: true },
    { label: "TIENDA", href: shopUrl, external: true },
    { label: "CONTACTO", href: instagramUrl, external: true },
  ],
};
