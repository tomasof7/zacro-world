# ZACRO — Conceptual Web

An experimental visual-archive site with a retro CRT aesthetic: pirate broadcast, vintage television set, elegant interference.

## Stack

- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** (custom color palette + utilities)
- **Framer Motion** (animations)
- **Press Start 2P** + **VT323** (bitmap & terminal fonts)

## Architecture

The entire site is wrapped in a **CRT frame** (`CRTFrame.tsx`) that simulates a vintage TV. The frame selects one of four real frame photos (`public/frame/`) based on the viewport's aspect ratio and positions each route's content inside the transparent screen cutout using percentage insets (CSS custom properties in `globals.css`).

**All editable content lives in `src/data/siteContent.ts`** — text, media sources and metadata. Components never hardcode content; they consume typed data from this single source.

```
src/
  app/                    # Routes
    page.tsx              # /        enter cover
    home/page.tsx         # /home    menu
    archive/page.tsx      # /archive piece grid
    photos/page.tsx       # /photos  editorial gallery
    videos/page.tsx       # /videos  volume list
    artists/page.tsx      # /artists artist polaroids
    about/page.tsx        # /about   brand statement
    shop/page.tsx         # /shop    teleshopping channel → WhatsApp
    layout.tsx            # Root layout + fonts

  components/
    CRTFrame.tsx          # TV frame wrapper (aspect ratio + insets)
    Layout.tsx            # Shell for inner sections (nav + footer)
    ScreenNav.tsx         # In-screen overlay navigation
    MenuPanel.tsx         # Menu box (title bar + icon grid)
    MenuTiles.tsx         # 2x2 icon grid
    EnterScreen.tsx       # Enter cover + transition
    Starfield.tsx         # Parallax star background
    StaticEffect.tsx      # Looping video / static background
    PixelEarth.tsx        # Pixel globe (SVG)
    PlaceholderMedia.tsx  # Image/video with placeholder fallback
    ArchiveGrid.tsx       # Archive collage grid
    ArchiveItem.tsx       # Single archive piece
    PhotoGrid.tsx         # Photo collage gallery
    ArtistCard.tsx        # Artist polaroid card
    SectionHeader.tsx     # Section title + metadata

  data/
    siteContent.ts        # Centralized, editable content (master source)

  styles/
    globals.css           # CRT insets, utilities, scanlines
```

## Getting Started

```bash
npm install
npm run dev
# http://localhost:3000
```

## Production Build

```bash
npm run build
npm run start
```

## Shop (WhatsApp teleshopping)

`/shop` is a channel inside the TV. The visitor picks a size and WhatsApp opens
with the order already written. Everything is edited in `src/data/siteContent.ts`:

- `whatsappNumber` — number that receives the orders (digits only, with country code).
- `shopContent.product.sizes` — pairs left per size. Update it after every sale; `0` shows the size as sold out.
- `instagramUrl` — empty hides the INSTAGRAM link; paste the new profile URL to bring it back.

Share links with a tag to know which post sells: `zacro.world/?via=reel-caballo`
makes the order arrive with `Ref: REEL-CABALLO`.
