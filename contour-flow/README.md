# Contour Flow

**SEO title:** Contour Flow React Background | Flourish UI  
**Description:** An interactive topographic background for React sections, with animated contour lines, pointer-driven hills and ripples, and reduced-motion support.  
**Keywords:** Contour Flow, topographic background React, animated contour lines, interactive React background, canvas topography effect.

Contour Flow is an interactive topographic background for hero sections, banners, and other full-bleed React surfaces. The pointer raises a soft hill, and clicking sends a ripple through the contour field.

This is a standalone component project. Its prepared canonical URL is `/components/contour-flow`; the website catalog entry and route are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Contour Flow preview showing dark animated topographic contour lines" />
</div>

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the full-screen background demo.

## Use the component

```tsx
import { TopographyBackground } from "@/components/ui/backgrounds-topography";

export function Hero() {
  return (
    <section className="relative isolate h-[32rem] overflow-hidden bg-neutral-950 text-neutral-400">
      <TopographyBackground className="absolute inset-0" />
      <div className="relative z-10 p-12 text-white">Your content</div>
    </section>
  );
}
```

Give the parent a position and an explicit height; the canvas fills that box. Children render above the canvas and can hold your section content.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lineColor` | `string` | Inherited text color | Contour line color; accepts CSS color values. |
| `levels` | `number` | `16` | Number of contour intervals. |
| `speed` | `number` | `1` | Rate of topographic field animation. |
| `scale` | `number` | `1` | Spatial scale of the contour pattern. |
| `peak` | `number` | `1` | Strength of the pointer-driven hill. |
| `interactive` | `boolean` | `true` | Enables pointer hills and click ripples. |
| `transition` | `SpringOptions` | `{ stiffness: 120, damping: 20 }` | Spring settings for pointer movement. |
| `className` | `string` | — | Additional classes on the background container. |
| `children` | `ReactNode` | — | Foreground content rendered above the canvas. |

Standard `div` attributes, including pointer event handlers, are also supported.

## Runtime notes

- Runtime packages: `motion`, `@animate-ui/react`, `clsx`, and `tailwind-merge`, in addition to React.
- The component prefers WebGL and includes a Canvas 2D contour renderer when WebGL is unavailable.
- The animation pauses when the component is outside the viewport, the page is hidden, or reduced motion is enabled.
- Pointer movement gently raises the contour field; pointer down adds a ripple. Pointer effects are disabled when reduced motion is requested.
- Rendering caps device pixel ratio at 2.
- The component uses no external image assets.

## SEO and metadata

The standalone app defines a title, description, keywords, canonical path, Open Graph and X card metadata, and `SoftwareSourceCode` JSON-LD. Social cards are configured for `public/Preview.png`; the website catalog page remains pending by design.
