# Kepler Belt Planet

**SEO title:** Kepler Belt Planet | React 3D Stippled Asteroid Hero Component  
**Description:** A monochrome stippled Three.js hero background featuring a cratered planet, Keplerian orbiting asteroids, belt shadows, drag-and-throw rock physics, and shatterable typography.  
**Keywords:** Kepler Belt Planet, AsteroidBeltPlanet, Three.js planet component, WebGL asteroid belt, stipple dither shader, interactive hero background, shatter text physics, Flourish UI.

Kepler Belt Planet renders a cratered planet and thousands of chipped, tumbling asteroids orbiting in a Three.js scene, post-processed into monochrome dither or halftone stipple. Grab and throw belt rocks, drag empty space to fling the ring, and mark overlay text with `data-shatter` so thrown rocks break glyphs into grains that drift back into orbit.

This is a standalone component project. Its prepared canonical path is `/components/kepler-belt-planet`; the component website catalog and route (`apps/web`) are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Kepler Belt Planet rendered in monochrome dithered stipple with a tilted orbiting asteroid ring" />
</div>

> Add your screenshot at `public/Preview.png` to display the preview embed.

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the interactive demo.

## Use the component

Copy `components/ui/asteroid-belt-planet.tsx` into your project's `/components/ui` folder (create `/components/ui` if your project uses another folder so shadcn CLI generators and `@/components/ui/*` imports resolve consistently) and install `three` (plus `@types/three` for TypeScript):

```bash
pnpm add three
pnpm add -D @types/three
```

```tsx
import AsteroidBeltPlanet from "@/components/ui/asteroid-belt-planet";

export function Hero() {
  return (
    <AsteroidBeltPlanet height="min(100svh, 900px)">
      <div className="pointer-events-none absolute bottom-0 left-0 p-6 sm:p-10">
        <h1 data-shatter className="font-mono text-4xl font-light tracking-tight">
          Interfaces with their own gravity.
        </h1>
      </div>
    </AsteroidBeltPlanet>
  );
}
```

### Integrating into a fresh app (shadcn, Tailwind CSS, TypeScript)

If your codebase does not have shadcn, Tailwind CSS, or TypeScript configured yet:

```bash
pnpm dlx shadcn@latest init
```

- **Default paths in this project:** components live under `components/ui` (`@/components/ui` via `tsconfig.json` and `components.json`) and global styles live in `app/globals.css`.
- **Why `/components/ui` matters:** shadcn CLI generators and demos import reusable UI primitives from `@/components/ui/...`, keeping them cleanly separated from app routes and page layouts.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `height` | `number \| string` | `"100svh"` | Explicit container length so the WebGL canvas fills a definite box. |
| `params` | `Partial<BeltPlanetParams>` | `BELT_PLANET_DEFAULTS` | Overrides palette, framing, craters, belt geometry, stipple mode, stars, grain, and seed. |
| `interactive` | `boolean` | `true` | Enables pointer parallax tilt, rock grab-and-throw, and ring fling gestures. |
| `shatter` | `boolean` | `true` | Breaks `data-shatter` children into particles when hit by a thrown rock. |
| `reform` | `number` | `9000` | Milliseconds before shattered text fades back in (`0` keeps it hidden). |
| `time` | `number` | — | Locks scene time in seconds for deterministic still captures. |
| `renderScale` | `number` | `1` | Buffer scale multiplier above `devicePixelRatio`; adapts downward on slow frames. |
| `children` | `React.ReactNode` | — | Overlay content rendered above the canvas. |
| `className` | `string` | `""` | Additional classes on the outer `<section>`. |
| `aria-label` | `string` | `"A cratered planet with a belt of asteroids revolving around it"` | Accessible section label. |

## Runtime notes

- Requires WebGL (`THREE.WebGLRenderer`); renders a radial gradient CSS sketch fallback when WebGL initialization fails.
- Pauses animation off-screen (`IntersectionObserver`), when the tab is hidden (`visibilitychange`), and draws a single still frame under `prefers-reduced-motion: reduce`.
- Cleans up all Three.js geometries, materials, render targets, DOM listeners, and animation frames on unmount.
- No external images, icon packs, or context providers are required.

## SEO and metadata

The standalone Next.js app defines a descriptive title, summary, keywords, canonical path (`/components/kepler-belt-planet`), Open Graph and X card metadata referencing `public/Preview.png`, and `SoftwareSourceCode` JSON-LD in `app/layout.tsx`. Website catalog registration in `apps/web` remains pending by design.
