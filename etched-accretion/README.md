# Etched Accretion

**SEO title:** Etched Accretion WebGL2 Background | Flourish UI  
**Description:** A procedural WebGL2 black-hole background for React hero sections, with an engraved crimson accretion disk, nebula clouds, pointer parallax, and reduced-motion support.  
**Keywords:** Etched Accretion, WebGL2 black hole background, React hero background, accretion disk shader, procedural space background.

Etched Accretion is a procedural black-hole scene designed to sit behind a hero section. Its tilted disk, photon crown, nebula contours, and stars are drawn in one WebGL2 fragment shader. Move the pointer for parallax and hold to feed the singularity.

This is a standalone component project. Its prepared canonical URL is `/components/etched-accretion`; the website catalog entry and route are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Etched Accretion preview showing a dark black hole surrounded by crimson orbital streaks" />
</div>

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the full-screen demo.

## Use the component

```tsx
import EtchedAccretion from "@/components/ui/etched-accretion";

export function Hero() {
  return (
    <EtchedAccretion preset="crimson" height="36rem">
      <div className="pointer-events-none flex h-full flex-col justify-end p-8 text-white">
        <h1 className="text-5xl font-light">Your headline</h1>
      </div>
    </EtchedAccretion>
  );
}
```

The component is self-contained and has no runtime package dependencies beyond React. It needs a parent with a definite height; the `height` prop defaults to `100svh`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `height` | `string` | `100svh` | Height of the section; use an explicit value when embedding it in a page. |
| `preset` | `AccretionPreset` | `crimson` | Named palette: `crimson`, `ember`, `glacier`, `ash`, or `orchid`. |
| `params` | `Partial<AccretionParams>` | — | Overrides any values from the selected preset. |
| `interactive` | `boolean` | `true` | Enables pointer parallax and hold-to-feed behavior. |
| `renderScale` | `number` | `1` | Additional drawing-buffer scale; values are clamped to a usable range. |
| `children` | `ReactNode` | — | Foreground content rendered over the scene. |
| `className` | `string` | — | Additional classes on the section. |
| `aria-label` | `string` | “A black hole wrapped in a crimson accretion disk” | Accessible name for the section. |

`AccretionParams` covers the palette, black-hole geometry, orbital motion, nebula, stars, film grain, vignette, and exposure. The component also exports `ACCRETION_DEFAULTS`, `ACCRETION_PRESETS`, and the `hexToRgb`, `approach`, `pointerToParallax`, `idleDrift`, and `sanitize` helpers.

## Runtime notes

- WebGL2 is used for the procedural scene. If it is unavailable or initialization fails, the section shows a still CSS approximation.
- The drawing buffer scales with device pixel ratio (capped at 1.5) and can reduce its resolution when frame times are consistently long.
- The component pauses when outside the viewport and draws a still frame when reduced motion is enabled.
- Pointer movement adds parallax; holding outside interactive controls feeds the singularity.
- No image assets, external shaders, or runtime packages are required beyond React.

## SEO and metadata

The standalone app defines a title, description, keywords, canonical path, Open Graph and X card metadata, and `SoftwareSourceCode` JSON-LD. Social cards are configured for `public/Preview.png`; the website catalog page remains pending by design.
