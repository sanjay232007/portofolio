# Architecture

## Current shape

The application uses Next.js App Router. `src/app` owns routing, the root layout, metadata, and global CSS. Components render on the server by default; client components will be introduced only for browser-only interactivity.

```text
Browser -> Next.js route (`src/app`) -> feature or shared component
```

## Source boundaries

| Location | Responsibility |
| --- | --- |
| `src/app` | Route segments, layouts, loading/error states, metadata, global styles |
| `src/components` | Reusable UI primitives and shared layout components |
| `src/features` | Domain-oriented modules such as projects, articles, and certifications |
| `src/lib` | Utilities, configuration, and future server-side service clients |
| `src/types` | Cross-feature TypeScript contracts |

## Design system delivery

Shared UI source lives in `src/components/ui`. Container controls page width and SectionHeading sets h2 typography. The shadcn configuration points at this directory and the existing source alias. Components forward native props and merge utility overrides through `src/lib/utils.ts`. All six can render on the server. Use a Client Component at the interaction boundary when a feature needs React state, effects, or browser event handlers.

Both bundlers compile Tailwind through PostCSS. During development Next.js also recognizes `page.dev.tsx`, which registers the design system preview. Production uses standard extensions and omits the preview page from the route manifest.

## Planned services

Supabase/PostgreSQL access will be server-side and isolated behind modules in `src/lib`. Kage AI will receive a separate server-side feature boundary; browser components must not access provider credentials. These are design directions only—no integrations exist in Sprint 01.

## Public portfolio

The root layout owns Header and Footer. Next links use the central route list in `src/components/site/links.ts`. Navigation reads the pathname and marks Projects as the current section for either nested case study. The menu closes on selection, blur or Escape. Escape restores toggle focus.

App Router maps the homepage, About, Projects, Skills, Certifications and Contact to their page files. The two case studies share `src/app/projects/[slug]/page.tsx`. The published records supply static parameters, metadata, diagrams, links and case study text. Unknown slugs call notFound. The site has no confirmed public origin, so sitemap and canonical URL configuration belong to release preparation.

The portfolio feature owns profile, education, learning milestones and interests in content.ts. Project records live in project-data.ts, with status, commit, source-backed features and optional media. skills.ts associates technologies with those projects. certifications.ts filters draft records before rendering. Shared contracts live in `src/types/portfolio.ts`. Keep private verification material outside this data layer. A future database adapter should validate records server-side and return the same public contracts.

Server Components render pages, headings, the footer, static artwork and project content. Field and Reveal wrap server-rendered children. Client code manages pointer coordinates, visibility observation, the menu, simulation state and clipboard results. ContactLinks passes only the published email to CopyEmail.

## Sprint 05 study guide

1. **App Router.** Follow `src/app/layout.tsx` into `projects/page.tsx` and `projects/[slug]/page.tsx`. The layout shares the header and footer across routes. A bracketed directory supplies a variable parameter. generateStaticParams lists the approved URLs to build up front. generateMetadata reads the same record for the page title, description and Open Graph fields.
2. **React composition.** ProjectCard receives a project prop, passes it to Stack and renders ProjectDiagram inside Field. The server can prepare an SVG and pass it as children to an interactive client wrapper. Simulation updates state on a deliberate button press. CopyEmail awaits browser permission and announces success or failure.
3. **Hooks and lifecycle.** usePointerField is a custom hook that combines a DOM ref with an effect. React attaches the ref on mount. The effect registers listeners and keeps the latest point in its closure. Cleanup cancels the scheduled frame and detaches listeners. Navigation uses a button ref to restore focus on Escape.
4. **Pointer math.** PointerEvent coordinates and getBoundingClientRect both use the viewport. Subtract the field's left edge and divide by width. A pointer one quarter across gives x = 0.25, a spotlight centered at 25% and a signed displacement of 2 × 0.25 − 1 = −0.5. The hero moves horizontally by −7px. CSS interpolates between transforms using an easing curve.
5. **Rendering cost.** Changing width can trigger layout, changing a gradient can trigger paint, and moving an already-painted layer with transform or opacity can often use compositing. The field queues at most one requestAnimationFrame callback at a time and writes custom properties directly. React skips mouse-move renders. IntersectionObserver starts a reveal once and disconnects. Touch devices avoid tracking work.
6. **TypeScript.** The Project interface describes the shape a card expects. A type alias such as Publication restricts values to a union of string literals. Optional fields such as demo describe data that can be absent. A verified repository can still have an unconfirmed release. A draft certificate stays unpublished even if its title is known.
7. **Changing the content source.** Keep the same public types and replace the static arrays with a validated server-side query when persistence is approved. Apply publication checks before sending a record to the UI. Types help during compilation, while incoming data also needs runtime validation.
