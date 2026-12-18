---
name: Web Experiments
description: A shared chrome archive for Francis R. Saavedra's fan-built web interfaces.
colors:
  ink: "#08090b"
  ink-soft: "#101216"
  ink-raised: "#171a20"
  bone: "#f1eee7"
  bone-soft: "#e6e2d9"
  signal: "#ff4d00"
  gold: "#c8a96a"
  gold-bright: "#e6cf95"
  gold-deep: "#5f4720"
  ff7-crimson: "#c34a55"
  ff7-mako: "#43f5c8"
  ff7-amber: "#f2a65a"
  chrome: "#d3d6db"
  muted-dark: "#9a9fa8"
  muted-light: "#5b5e64"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(3.2rem, 8vw, 8rem)"
    fontWeight: 600
    lineHeight: 0.86
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4vw, 4rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Mono, Courier New, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  square: "0px"
  control: "2px"
spacing:
  gutter: "clamp(1.15rem, 4vw, 4rem)"
  section: "clamp(5rem, 10vw, 10rem)"
components:
  chrome-nav:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    height: "72px"
  primary-button:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.9rem 0.65rem 1.15rem"
    height: "46px"
  profile-switch:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    rounded: "{rounded.control}"
  dossier-piece:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  codex-entry:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
---

# Design System: Web Experiments

## Overview

**Creative North Star: "The Chrome Index, opened as a game archive"**

The project pages borrow the measuring-instrument language of Francis's main portfolio and let each game keep its own material. A fixed dark chrome bar holds the navigation; the pages below alternate between ink rooms for spectacle and bone sheets for reading. The FFVII dossiers are portrait-led and character-coded. The Elden Ring codex is a two-material workspace: a dark index on the left, a parchment entry sheet on the right.

The system is deliberately flat. Depth comes from full-bleed game artwork, oversized portraits, tonal fields, and hairline rules, not from rounded cards or stacked shadows. The portfolio's orbital geometry appears as a quiet archive motif rather than a second 3D scene.

**Key Characteristics:**
- One shared chrome shell across three entries.
- Ink and bone surfaces with per-project accents.
- Photographic character art at full scale.
- Square edges and hairline technical borders.
- Dossier reading, not marketing copy.

## Colors

A neutral instrument palette plus one accent per world. The accents never become a full-page field.

### Primary
- **Signal Orange** (#ff4d00): default archive accent, action emphasis, and the root orbital core.
- **Elden Gold** (#c8a96a): the codex index, runes, borders, and active entries.
- **FFVII Crimson** (#c34a55): Sephiroth's dossier accent.
- **FFVII Mako** (#43f5c8): Cloud's dossier accent.
- **FFVII Amber** (#f2a65a): Tifa's dossier accent.

### Neutral
- **Instrument Ink** (#08090b): page ground, navigation, and codex index.
- **Warm Bone** (#f1eee7): archive section ground and codex entry sheet.
- **Soft Bone** (#e6e2d9): inset codex attribute panel.
- **Chrome** (#d3d6db): metal detail and faint rules.

### Named Rules
**The One Accent Rule.** A page carries one project accent at a time; character switches may change it, but two accents never compete in one region.

**The Ink Room Rule.** Artwork and the index live on ink; long reading and the codex record live on bone.

## Typography

**Display / Body / Label-Mono Fonts:** Bricolage Grotesque, Schibsted Grotesk, and DM Mono. Bricolage gives titles an editorial, slightly irregular voice; Schibsted carries all prose; DM Mono is reserved for file codes, labels, and measured metadata.

### Hierarchy
- **Display** (600, `clamp(3.2rem, 8vw, 8rem)`, 0.86, -0.03em): archive titles and character names.
- **Headline** (600, `clamp(2.6rem, 6vw, 6rem)`, 0.9, -0.03em): picker and codex headings.
- **Title** (600, `clamp(2rem, 4vw, 4rem)`, 0.95, -0.03em): entry names, dossier values, codex item names.
- **Body** (400, 1rem, 1.6): Schibsted Grotesk at a 42–46ch measure for project copy.
- **Label** (400, 0.6875rem, 1.5, 0.08em): DM Mono uppercase for file codes, nav, filters, and captions.

## Layout

The shared shell is `min(calc(100% - 2 * gutter), 1640px)`, with a fixed 72px chrome bar. The repo root is now a redirect into the portfolio's Web Worlds index; the project pages keep their own routes. FFVII pages use a twelve-column subject hero with a dossier grid below. The Elden Ring codex uses a `minmax(0, 540px) / 1fr` split on desktop, collapsing to one column at 1180px.

Project media is intentionally asymmetric: a tall portrait plate, a wide landscape band, a small weapon study, and a full-width cinematic image all coexist. Breakpoints at 1180, 1000, 820, 760, 620, and 560px stack the reading order without changing the content.

## Elevation & Depth

No decorative shadows. The codex entry sheet is separated by its bone field against the ink index, with a single inset hairline frame. Dossier pieces are separated by one-pixel rules. The archive hero's orbital rings are drawn in CSS, flat on the ink ground.

**The Flat Instrument Rule.** If a region needs a blurred shadow to separate, the tonal composition is wrong. Use a field, a rule, or scale.

## Shapes

Square corners dominate. Buttons, inputs, and selects use a 2px radius. Images are hard-edged rectangles. Circles belong only to orbital paths, status marks, and the codex image plate. The FFVII dossier is a grid of rectangles; the Elden Ring codex is a rectangle split into a dark index and a light sheet.

## Components

**Chrome Navigation.** Fixed ink bar with the FRS mark, page identity in mono, and right-aligned archive/portfolio links. Links use a one-pixel underline on hover. The bar remains dark over both ink and bone sections.

**Profile Switch.** A bordered mono group inside the chrome bar. The current character takes their accent as a solid ground; inactive names stay muted. Hidden archive links on narrow screens keep the switch usable at 390px.

**Subject Hero.** Twelve-column portrait composition. The name is set in display caps; the portrait is a full-bleed image column with a gradient into ink. Alpha, beta, and gamma layouts shift the portrait to the right, left, or behind the copy.

**Dossier Piece.** A borderless editorial cell with a mono label, display value, and optional image. Bone is reserved for the analyst note; ink holds the art, the stats, the Limit Break, and the location.

**Codex Index.** Dark left column holding discipline, realm, search, reset, count, and a three-to-five-column tile grid. Tiles are square, image-first, with a name strip. Active tiles get a gold border and a diamond marker.

**Codex Entry Sheet.** Bone right column with an inset frame. A square dark image plate sits beside the item name; a two-column ledger carries marks, a lore block follows, and attributes sit in a soft-bone panel. Headings use a small gold diamond, not an emoji.

## Do's and Don'ts

### Do:
- **Do** keep the fixed chrome bar dark so it works over both ink and bone.
- **Do** give each game its own accent while sharing the same type and spacing system.
- **Do** preserve the existing entry URLs and the live API behavior.
- **Do** treat WBACT1 as an alias of WBACT2 rather than a second FFVII experience.
- **Do** caption fan art and missing assets honestly.
- **Do** use a full-bleed image when the source can carry it, and a small plate when it cannot.

### Don't:
- **Don't** add Bootstrap, a second font CDN, or a second component library.
- **Don't** turn every content block into an equal rounded card.
- **Don't** use neon glows, gradient text, or zero-offset halos.
- **Don't** set long captions in uppercase.
- **Don't** invent character stats, release dates, artwork, or API entries.
