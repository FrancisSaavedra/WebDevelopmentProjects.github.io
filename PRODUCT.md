# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Visitors arriving from Francis R. Saavedra's main portfolio, plus Final Fantasy VII and Elden Ring fans who follow a project link. They may be recruiters or instructors checking range and execution, or players who just want to browse the character files and codex. Most arrive on a phone from a shared link. `[inferred]`

## Product Purpose

A public archive for Francis's smaller web builds and fan-made game interfaces. It gives each experiment a stable URL, a shared navigation shell, and a coherent visual system instead of leaving them as disconnected pages.

## Positioning

A student's working archive, not a commercial game site: real hand-built interfaces for Final Fantasy VII character dossiers and a live Elden Ring API browser, presented with the same care as the main portfolio while keeping each game's own material and character accents.

## Operating Context

- Static GitHub Pages deployment under `/WebDevelopmentProjects.github.io/`.
- The root now redirects to the Web Worlds index inside the main portfolio.
- WBACT1 redirects into WBACT2; the two are presented as one FFVII entry.
- WBACT3 depends on the public Elden Ring Fan API at runtime.
- No backend, authentication, database, build step, or package install is required.

## Capabilities and Constraints

- Root `index.html` redirects into the portfolio's Web Worlds index.
- **WBACT1:** an alias that redirects into WBACT2.
- **WBACT2:** a character index plus dossier pages for Sephiroth, Cloud, and Tifa, with per-character accents and a shared renderer.
- **WBACT3:** a browser for Elden Ring bosses, weapons, armor, items, and other categories, with search, filters, incremental loading, detail entries, keyboard navigation, loading, and error states.
- Existing folder paths and entry URLs must keep working.
- Fan artwork and character content remain attributed to Square Enix; Elden Ring data remains attributed to the fan API and its rights holders.
- No fabricated game data, artwork, dates, or commercial claims.
- Missing artwork must show a labelled placeholder rather than a broken image.

## Brand Commitments

- Existing FRS mark at `images/logo.svg`.
- Shared "Chrome Index" language: ink and bone grounds, hairline rules, Bricolage Grotesque display type, Schibsted Grotesk body text, DM Mono metadata.
- Per-project character accents: FFVII crimson / mako / amber; Elden Ring gold.
- Direct, modest voice. These are fan projects and student work, not official products.

## Evidence on Hand

- Final Fantasy VII artwork under `images/`.
- Existing character data in `WBACT2/assets/profile.js`.
- Existing Elden Ring interaction logic in `WBACT3/index.html`.
- Live external links: portfolio, GitHub, the Elden Ring Fan API, and the FFVII project pages.
- Absent: official certification for the fan projects, commercial artwork rights, or a backend for saved data.

## Product Principles

1. **Keep the game's identity.** Shared chrome, not a shared skin over every world.
2. **Preserve the working path.** Existing URLs, data, and interactions survive the redesign.
3. **Fan work stays honest.** Attribute the source, never imply official status.
4. **Readable before spectacular.** Large imagery never hides the name, the entry, or the next action.
5. **No dead ends.** Missing assets, API failures, and empty searches get a visible, useful state.

## Accessibility & Inclusion

Semantic landmarks and headings, visible focus, keyboard-operable codex navigation, reduced-motion support, text alternatives for meaningful imagery, touch targets of at least 44px, and responsive layouts from 320px upward.
