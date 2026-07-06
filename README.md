# ZACRO — Conceptual Web

Una web experimental tipo archivo visual, construida con referencia a la estética de AWGE. Transmisión pirata, televisor antiguo, interferencia elegante.

## Stack

- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** (custom color palette + utilities)
- **Framer Motion** (animations)
- **Press Start 2P** + **VT323** (bitmap & terminal fonts)

## Estructura

```
src/
  app/                    # Rutas principales
    page.tsx              # / (entrada)
    home/page.tsx         # /home (menú)
    archive/page.tsx      # /archive
    photos/page.tsx       # /photos
    videos/page.tsx       # /videos
    artists/page.tsx      # /artists
    about/page.tsx        # /about
    shop/page.tsx         # /shop (redirección)
    layout.tsx            # Root layout + fuentes

  components/
    CRTFrame.tsx          # 📺 Marco del televisor (envuelve toda la web)
    EnterScreen.tsx       # Pantalla de entrada (pixelada)
    ScreenNav.tsx         # Navegación dentro de la pantalla
    MenuTiles.tsx         # Rejilla de iconos del menú
    Starfield.tsx         # Campo estelar (fondos)
    PixelEarth.tsx        # Globo terráqueo pixelado
    PlaceholderMedia.tsx  # Placeholders para media (imágenes/videos)
    Layout.tsx            # Shell para secciones internas
    ArchiveGrid.tsx       # Grilla del archivo
    ArchiveItem.tsx       # Pieza individual de archivo
    PhotoGrid.tsx         # Galería de fotos
    ArtistCard.tsx        # Tarjeta de artista
    SectionHeader.tsx     # Encabezado de sección
    StaticEffect.tsx      # Efecto de estática
    ScreenNav.tsx         # Nav dentro de pantalla

  data/
    siteContent.ts        # 📝 CONTENIDO CENTRALIZADO (editable)

  styles/
    globals.css           # Utilidades + efectos globales
```

## Instalación & Desarrollo

```bash
npm install
npm run dev
# Abre http://localhost:3000
```

## Build de Producción

```bash
npm run build
npm run start
```

## Editar Contenido

**TODO el texto, imágenes, placeholders, colores y metadatos están en [`src/data/siteContent.ts`](src/data/siteContent.ts).**

Ejemplos:
- Cambiar marca / tagline: `brandName`, `tagline`
- Editar menú: `homeMenuTiles` (glifo, label, color)
- Reemplazar placeholders: `archiveItems`, `photoItems`, `videoItems`, `artistItems`
  - Cada item tiene un campo `media` → cuando tengas assets, reemplaza el `src` y desaparece el placeholder
- Editar textos de about: `aboutContent`

## Diseño Responsivo

- **Desktop/Tablet**: Marco CRT a escala completa, navegación visual
- **Mobile**: Marco CRT adaptado a vertical, sin scroll horizontal (verificado)

## Rutas

| Ruta | Pantalla | Descripción |
|------|----------|-------------|
| `/` | Clara (pixel) | Entrada: ZACRO + PRESS START |
| `/home` | Estática + caja menú | Rejilla de iconos 3×2, ventana MEDIA |
| `/archive` | Oscura | Grilla de piezas de archivo |
| `/photos` | Oscura | Galería editorial collage |
| `/videos` | Estrellas | Lista Vol. 1/2/3 centrada |
| `/artists` | Estrellas | Tarjetas con media de fondo + datos |
| `/about` | Estrellas | REGLAS + sub-navegación |
| `/shop` | (redirección) | → https://shop.zacro.co |

## Features

✅ Pantalla CRT con marco beige envejecido, LED, marca grabada  
✅ Tipografía bitmap (Press Start 2P) + terminal (VT323)  
✅ Placeholders profesionales reemplazables  
✅ Menú tipo DOS con estática de fondo  
✅ Campo estelar con estrellas que parpadean  
✅ Cero overflow horizontal en móvil  
✅ Contenido 100% centralizado (siteContent.ts)  
✅ Responsive automático (CRT se adapta a todos los tamaños)  
✅ Animaciones sutiles (fade, flicker, scanlines)  
✅ Redirección /shop a Shopify externa  

## Próximos Pasos

1. Reemplazar glyphs de menú (▚ ◈ ▦) con iconos finales
2. Meter tus fotos/videos en `media.src`
3. Editar textos de `siteContent.ts`
4. Ajustar colores en `tailwind.config.ts` si lo necesitas
5. Deploy a Vercel / tu hosting

## Deploy

```bash
# Vercel (recomendado para Next.js)
npm install -g vercel
vercel
```

O sube el repo a GitHub y conecta a Vercel desde el dashboard.

---

**Hecho con Opus 4.8** 🎬
