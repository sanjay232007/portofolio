# Design System

The homepage pairs oversized system type with a projected wireframe knot and a faint grid. Orbit draws the knot from 288 elliptical cross-sections, sorted by depth. Decorative SVG is hidden from assistive technology. The wordmark and browser icon share the angular S motif.

The homepage adds a filled action color (#5746DC with white text, #6554E4 on hover) and a bright accent (#998BFF in dark, #5443C7 in light). The primary and secondary calls to action navigate to Projects and About. Each project separates a simulation button, case study link and GitHub link.

## Color and themes

The source of truth is `src/app/globals.css`. CSS variables name a role such as `--card`. Tailwind v4's `@theme inline` maps that role to utilities such as `bg-card`. The same component follows the nearest theme scope.

| Role | Dark | Light |
| --- | --- | --- |
| Background / secondary / card | #09090B / #111113 / #18181B | #FAFAFA / #F1F1F4 / #FFFFFF |
| Foreground / muted text | #FAFAFA / #A1A1AA | #18181B / #52525B |
| Primary / hover / text on primary | #A5A7FF / #C2C3FF / #111113 | #4647AC / #35368E / #FFFFFF |
| Accent and focus ring | #22D3EE | #0E6776 |
| Decorative border / control border | #27272A / #71717A | #D4D4D8 / #71717A |
| Success / error / warning text | #22C55E / #FB7777 / #F59E0B | #166534 / #B42332 / #834800 |

Dark is the initial presentation. Setting `data-theme="light"` on the root applies light values and native control colors. A future switch can store a preference in a cookie and render that attribute in the root layout before first paint. Only the preference control needs browser interaction.

## Type and layout

Use system sans for prose and headings and system monospace for short labels. For custom type later, bundle a licensed WOFF2 with `next/font/local` and keep the system fallback. Use one h1 per page, h2 for sections and h3 for subsections. Body text starts at 1rem. Section titles step from 1.5rem to 1.875rem. The homepage name is display type.

Use Tailwind's quarter-rem spacing unit. Group related elements at 0.5–1rem and separate sections by 2.5rem or more. Container caps the page at 80rem with 1.25rem gutters, increasing to 2rem at 40rem and 3rem at 64rem. The hero splits at 48rem. Projects use one column on phones and two from 48rem. Homepage section titles scale from 1.85rem to 2.6rem. Controls use rounded-md, panels rounded-xl and badges rounded-full.

The header reserves scroll padding for fragment navigation. An underline and aria-current identify the current page or parent route. Reduced motion disables smooth scrolling, the satellite pulse and button movement. Underlined skills lead to their supporting project. Each accessible link name includes the project name.

## Interaction and accessibility

Buttons default to native button behavior and have a minimum height of 2.75rem. Primary and outline variants change fill on hover. Disabled uses the HTML attribute and reduced opacity. Keyboard focus uses a 2px accent outline with a 4px offset. Transitions take 150ms and reduce to zero with the reduced-motion preference. Pair status color with explicit text.

Indigo and red are lighter in the dark palette to support small labels. Calculated minimum contrasts across both themes are 5.77:1 for tested text on the three surfaces, 7.61:1 for filled button labels including hover, 5.78:1 for focus on surfaces and 3.66:1 for control borders. The decorative border is intended for grouping.

## Component preview

Run `npm run dev` and open `/design-system`. Compare the palettes, resize the container, edit the sample label and Tab to Reset. The form uses native reset behavior.

## Interactive illustrations

The existing wireframe sits inside a Field. Fine pointers can tilt it by up to eight degrees on the Y axis and seven degrees on X. Other fields use a subtle radial highlight on selected surfaces. The lights and illustration layers derive their position from the pointer relative to each field. The native cursor stays visible.

Movie Finder uses abstract poster shapes. The cursor diagram maps finger landmarks to a bounded virtual screen. Press Enter, Space or tap the illustration to toggle its simulated state. The diagrams have no webcam or service dependency. Static diagrams remain legible and status changes are available via aria-pressed. Technical domains use compact network, request and dependency diagrams.

Use transform and opacity for short transitions. The radial highlight can repaint, so it is scoped to each field. Reveal content is visible before JavaScript runs and receives one brief transition on intersection. Motion preferences suppress these transitions and pointer tracking. Touch users can use the simulation buttons without tracking.
