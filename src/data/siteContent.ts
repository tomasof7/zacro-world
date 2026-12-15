// Centralized site content. All editable text, media and metadata live here;
// components never hardcode content. Replace placeholders by setting `src`.

export type MediaKind = "video" | "photo" | "document";

export interface MediaPlaceholder {
  label: string;
  /** Tailwind aspect ratio, e.g. "16/9", "3/4", "1/1". */
  aspect: string;
  /** Final asset source. Leave empty while it is a placeholder. */
  src?: string;
  poster?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  /** Archive index, e.g. "00", "01", "02". */
  index: string;
  external?: boolean;
}

export interface MenuTile {
  label: string;
  href: string;
  external?: boolean;
  /** Icon path under public/icons/. */
  icon: string;
}

export interface ArchiveItem {
  id: string;
  code: string;
  title: string;
  category: string;
  year: string;
  media: MediaPlaceholder;
  /** Size within the experimental grid. */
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

export interface ShopSize {
  size: number;
  /** Pairs left. 0 shows the size as sold out. Update after every sale. */
  stock: number;
}

export interface ShopView {
  label: string;
  src: string;
  /** Pixel-art thumbnail (44x44) for the inventory slot. */
  thumb: string;
  kind: "video" | "cutout" | "photo";
  alt: string;
}

export const brandName = "ZACRO";

export const tagline = "TRANSMISIÓN NO AUTORIZADA";

// The shop lives inside the TV (route "/shop"); orders close on WhatsApp.
export const shopUrl = "/shop";

// Full international number, digits only. This is the only place to change it.
export const whatsappNumber = "573017873862";

export const navigationItems: NavigationItem[] = [
  { label: "INICIO", href: "/home", index: "00" },
  { label: "ARCHIVO", href: "/archive", index: "01" },
  { label: "FRAGMENTOS", href: "/photos", index: "02" },
  { label: "VIDEOS", href: "/videos", index: "03" },
  { label: "ARTISTAS", href: "/artists", index: "04" },
  { label: "SOBRE NOSOTROS", href: "/about", index: "05" },
  { label: "COMPRAR", href: "/shop", index: "06" },
];

export const homeMenuTiles: MenuTile[] = [
  { label: "COMPRAR", href: shopUrl, icon: "/icons/comprar.webp" },
  { label: "ARTISTAS", href: "/artists", icon: "/icons/artistas.webp" },
  { label: "FRAGMENTOS", href: "/photos", icon: "/icons/fotos.webp" },
  { label: "SOBRE NOSOTROS", href: "/about", icon: "/icons/sobre-nosotros.webp" },
];

// Full-screen transition played between "/" (enter) and "/home" (menu).
export const enterTransitionVideo: MediaPlaceholder = {
  label: "ENTRADA — TRANSICIÓN AL MENÚ",
  aspect: "16/9",
  src: "/animacion/caballo.mp4",
};

export const heroContent = {
  enter: {
    signal: "SEÑAL DETECTADA",
    prompt: "PRESS START",
    subtitle: "ARCHIVO VISUAL · CANAL PRIVADO",
    channel: "CH 04",
    copyright: "© " + new Date().getFullYear() + " ZACRO",
  },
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

export const photosBackgroundVideo: MediaPlaceholder = {
  label: "FRAGMENTOS — VIDEO DE FONDO",
  aspect: "16/9",
  src: "/video/photos-background.mp4",
};

// Also reused as the menu background (see StaticEffect / CRTFrame).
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
    media: { label: "Juseb", aspect: "4/5", src: "/artists/juseb.webp" },
  },
  {
    id: "ar2",
    name: "Tyler",
    media: { label: "Tyler", aspect: "4/5", src: "/artists/tyler.webp" },
  },
  {
    id: "ar3",
    name: "Tomás",
    media: { label: "Tomás", aspect: "4/5", src: "/artists/tomas.webp" },
  },
  {
    id: "ar4",
    name: "Thiago",
    media: { label: "Thiago", aspect: "4/5", src: "/artists/thiago.webp" },
  },
  {
    id: "ar5",
    name: "Cris",
    media: { label: "Cris", aspect: "4/5", src: "/artists/cris.webp" },
  },
];

// Teleshopping channel (route "/shop"). Channel 01 sells the current drop,
// channel 02 is the scrambled teaser that collects the waitlist for the next.
export const shopContent = {
  onAir: "TELEVENTA",
  product: {
    channel: "CH 01",
    name: "ZACRAMENTO 001",
    price: "$380.000",
    edition: 30,
    // Show the exact pairs left. Keep false while the inventory is not up to
    // date: sizes stay selectable and stock is settled on WhatsApp.
    showStock: false as boolean,
    program: "ZACRAMENTO_001.EXE",
    pitch: "Numeradas del 01 al 30. Únicas.",
    payment: "Contra entrega en Bogotá",
    priceWindow: {
      title: "PRECIO.EXE",
      status: "NINGÚN NÚMERO SE REPITE",
      refuse: "IMPOSIBLE",
    },
    sizes: [
      { size: 38, stock: 0 },
      { size: 39, stock: 5 },
      { size: 40, stock: 6 },
      { size: 41, stock: 7 },
      { size: 42, stock: 2 },
      { size: 43, stock: 2 },
    ] as ShopSize[],
    views: [
      { label: "VIVO", src: "/shop/zacramento-001.mp4", thumb: "/shop/mini-vivo.png", kind: "video", alt: "Video de las botas Zacramento 001" },
      { label: "CABALLO", src: "/shop/lado-caballo.webp", thumb: "/shop/mini-caballo.png", kind: "cutout", alt: "Bota miel con el caballo grabado en el costado" },
      { label: "CRUZ", src: "/shop/lado-cruz.webp", thumb: "/shop/mini-cruz.png", kind: "cutout", alt: "Bota miel con la cruz grabada y el herraje de caballo en la lengua" },
      { label: "SUELA", src: "/shop/suela.webp", thumb: "/shop/mini-suela.png", kind: "cutout", alt: "Suela con el número 30 de 30" },
      { label: "CAJA", src: "/shop/caja.webp", thumb: "/shop/mini-caja.png", kind: "photo", alt: "Par de botas dentro de la caja Zacro" },
    ] as ShopView[],
    ticker: [
      "EDICIÓN DE 30 PARES",
      "CABALLO DE METAL EN LA LENGUA",
      "SUELA NUMERADA DEL 01 AL 30",
      "CONTRA ENTREGA EN BOGOTÁ",
      "LLAME YA",
      "SEÑAL PIRATA DESDE BOGOTÁ",
    ],
  },
  next: {
    channel: "CH 02",
    name: "SEÑAL CODIFICADA",
    pitch: "Aquí viene el próximo par. Es negro. No podemos mostrar más.",
    cta: "QUIERO LAS NEGRAS",
    src: "/shop/senal-codificada.png",
  },
  copy: {
    pickSize: "MARCA TU TALLA",
    soldOut: "AGOTADA",
    ctaIdle: "MARCA TU TALLA",
    question: "Preguntar",
  },
};

export const aboutContent = {
  paragraphs: [
    "ZACRO es una marca de streetwear creada para quienes viven la moda como identidad, no como uniforme.",
    "Cada pieza está pensada para sentirse distinta: fuerte, visual, limitada y con una historia detrás. Mezclamos estética urbana, fútbol, cultura callejera y detalles gráficos para construir prendas que no pasan desapercibidas.",
    "No hacemos ropa para todos.\nHacemos piezas para quienes saben llevarlas.",
  ],
};

// Leave empty to hide the INSTAGRAM link everywhere.
export const instagramUrl: string =
  "https://www.instagram.com/zacro______________/";

export const footerContent = {
  brandLine: "ZACRO — TRANSMISIÓN NO AUTORIZADA",
  colophon: "TODO EL CONTENIDO ES MATERIAL DE ARCHIVO · PLACEHOLDERS TEMPORALES",
  channel: "CH 04",
  year: "© " + new Date().getFullYear() + " ZACRO",
  links: [
    ...(instagramUrl
      ? [{ label: "INSTAGRAM", href: instagramUrl, external: true }]
      : []),
    { label: "TIENDA", href: shopUrl, external: false },
    {
      label: "CONTACTO",
      href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hola ZACRO, les escribo desde la página.",
      )}`,
      external: true,
    },
  ],
};
