# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Production build
npm run lint         # TypeScript & Next.js lint
```

## Architecture Overview

**ZACRO** is a Next.js 15 fullstack web app with a retro CRT aesthetic. The architecture is content-first and component-driven:

### Core Principle: Content Centralization
**All editable content (text, media, metadata) lives in `src/data/siteContent.ts`.** No hardcoded content in components. This file exports typed interfaces and data objects that pages and components consume.

### Layout Structure

The entire site is wrapped in a **CRT frame component** (`CRTFrame.tsx`) that simulates a vintage television screen. The frame:
- Adapts its aspect ratio based on viewport proportions (mobile, tablet, desktop variants)
- Uses real images (`/frame/frame-*.png`) with transparent cutouts for the screen area
- Positions content inside the cutout using CSS custom properties (`--inset-l`, `--inset-r`, `--inset-t`, `--inset-b`)
- Scrolls content internally without horizontal scroll on any device size

### Page Organization

| Route | Purpose | Key Component | Tone |
|-------|---------|---------------|------|
| `/` | Entry screen | `EnterScreen.tsx` | Light (pixel art) |
| `/home` | Menu grid | `MenuTiles.tsx` | Light with static effect |
| `/archive` | Grid showcase | `ArchiveGrid.tsx` | Dark |
| `/photos` | Photo gallery | `PhotoGrid.tsx` | Dark with video background |
| `/videos` | Video list | Uses data from `videoItems` | Starfield background |
| `/artists` | Artist cards | `ArtistCard.tsx` | Starfield background |
| `/about` | Brand statement | Text-only | Starfield background |
| `/shop` | Teleshopping channel | `Teleshop.tsx`, `PriceWindow.tsx` | Picture + light order panel |

### Component Hierarchy

- **Layout wrappers**: `CRTFrame.tsx` (global), `Layout.tsx` (inner sections)
- **Content containers**: `ScreenNav.tsx` (navigation), `SectionHeader.tsx` (titles)
- **Media**: `PlaceholderMedia.tsx` (img/video fallback with label), `ArchiveItem.tsx`, `ArtistCard.tsx`
- **Visual effects**: `Starfield.tsx` (parallax stars), `StaticEffect.tsx` (TV static), `PixelEarth.tsx` (globe)

### Font & Color System

**Fonts** (defined in `layout.tsx`, exposed as CSS variables):
- `font-pixel`: Press Start 2P (bitmap NES style for UI labels, prompts)
- `font-term`: VT323 (terminal/tube aesthetic for body text)
- `font-display`: Oswald (condensed, rare usage)
- `font-logo`: Bungee (ZACRO wordmark)

**Colors** (in `tailwind.config.ts`, custom palette):
- **Blacks/Grays**: `void`, `ash`, `smoke`, `line`, `dust` (screen backgrounds and borders)
- **Lights**: `bone` (main text), `panel` (light menu), `shellLight` (frame highlights)
- **CRT shell**: `shell`, `shellDark`, `bezel`, `nameplate` (physical TV appearance)
- **Accents**: `menuOrange`, `menuGreen`, `menuRed` (flat, non-neon console colors)
- **LED**: `led` (power indicator)

### Data Types

Key interfaces from `siteContent.ts`:
- `MediaPlaceholder`: { label, aspect (Tailwind ratio), src?, poster? } — use for images/videos
- `ArchiveItem`: code, title, category, year, media, span (grid size)
- `MenuTile`: label, href, icon (path to `/icons/*.png`)
- `NavigationItem`: label, href, index (string like "00 / 01 / 02")

**Content is replaced when real assets exist:** Set `src` on a `MediaPlaceholder` to remove the placeholder label overlay.

## Development Practices

### Editing Content
1. **Text, images, video sources**: Edit `src/data/siteContent.ts`
2. **Colors, fonts, animations**: Edit `tailwind.config.ts` (theme) or `src/styles/globals.css` (utilities)
3. **Page structure**: Edit page files in `src/app/[route]/page.tsx`
4. **Reusable components**: Edit or create in `src/components/`

### TypeScript & Strict Mode
- Strict mode is enabled (`tsconfig.json: strict: true`)
- Use type exports from `siteContent.ts` when consuming data (e.g., `ArchiveItem[]`)
- Path alias `@/` points to `src/`

### Responsive Design Notes
- **No breakpoints for the CRT frame**: Aspect ratio detection in CSS (`.tv-box`, `.tv-frame-*` in `globals.css`) selects the frame image and insets
- **All content inside the frame**: Never escapes the CRT boundary
- **No horizontal scroll**: Mobile layout is verified to prevent horizontal overflow
- **Animations**: Custom keyframes (flicker, scanline, fadeIn, blockIn, twinkle) are Tailwind-powered

### Adding a New Page
1. Create `src/app/[path]/page.tsx`
2. Wrap content in `<CRTFrame>` and optional `<Layout>`
3. Import data from `siteContent.ts` and render with components
4. Add route to `navigationItems` in `siteContent.ts`

### Adding a New Component
1. Create in `src/components/YourComponent.tsx`
2. Accept data as props (derived from `siteContent.ts`)
3. Use Tailwind classes and custom fonts (pixel, term, display, logo)
4. Keep styling self-contained (no global CSS overrides unless shared)

## Testing & Verification

Run linting:
```bash
npm run lint
```

The project uses TypeScript strict mode to catch type errors. No Jest or test runner is configured; verification is done via:
- Type checking (TypeScript)
- Visual testing in browser (run `npm run dev` and navigate)
- Responsive testing (change viewport proportions, verify CRT frame adapts)

## Deployment

```bash
npm run build
npm run start
```

Or deploy to Vercel (recommended for Next.js):
```bash
vercel
```

Project is configured for zero-config Vercel deployment (environment already set up).

## Key Files & Purposes

| File | Purpose |
|------|---------|
| `src/data/siteContent.ts` | **All editable content (MASTER SOURCE)** |
| `src/components/CRTFrame.tsx` | TV frame wrapper, handles aspect ratio & insets |
| `src/components/Layout.tsx` | Inner section wrapper (padding, ScreenNav) |
| `src/styles/globals.css` | CRT insets (custom properties), utilities, scanlines |
| `tailwind.config.ts` | Color palette, fonts, animations, keyframes |
| `src/app/layout.tsx` | Root layout, font setup, metadata |
| `next.config.mjs` | Next.js config (image optimization, redirects) |

## Common Edits

**Change brand name or tagline:**
```ts
// src/data/siteContent.ts
export const brandName = "YOUR_NAME";
export const tagline = "YOUR_TAGLINE";
```

**Add a new archive item:**
```ts
archiveItems.push({
  id: "a9",
  code: "ZC-A009",
  title: "YOUR TITLE",
  category: "CATEGORY",
  year: "2025",
  span: "lg",
  media: { label: "PLACEHOLDER", aspect: "16/9", src: "/path/to/image.jpg" },
});
```

**Adjust CRT frame insets or add a new viewport ratio:**
- Measure the transparent cutout in `/frame/frame-*.png` as percentages of the image bounds
- Set `--inset-l`, `--inset-r`, `--inset-t`, `--inset-b` in `globals.css` under `.tv-frame-*`
- Next.js will hot-reload the layout

**Change the color palette:**
- Edit `tailwind.config.ts` theme.extend.colors
- All colors are semantic (bone = text, void = dark bg) — understand the aesthetic before changing

## Special Notes

- **Shop** (`/shop`) builds the WhatsApp order link in `src/lib/whatsapp.ts`; number, price and stock live in `siteContent.ts`
- **Background videos** (photos, artists pages) are defined in `siteContent.ts` and passed to `CRTFrame` or rendered with static layers
- **Static/flicker effect** is a repeating scanline animation + optional opacity flicker (see `StaticEffect.tsx` and Tailwind keyframes)
- **Language**: Content is primarily Spanish; keep translations consistent if adding English variants
- **ES modules**: All imports/exports use ES module syntax (no CommonJS)

