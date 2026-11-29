# Chromagrid Shader

**SEO title:** Chromagrid Shader React Component | Flourish UI  
**Description:** An animated WebGL dot-grid background for React sections, with perceptual color blending, gentle domain warp, film grain, and reduced-motion support.  
**Keywords:** Chromagrid Shader, animated dot grid background, React WebGL background, GLSL shader component, generative background.

Chromagrid is a full-bleed dot-grid shader for hero sections, cover panels, and other content that needs a quiet animated field. It uses one WebGL canvas and a fixed cyan-toned shader recipe.

This is a standalone component project. Its prepared canonical URL is `/components/chromagrid-shader`; the website catalog entry and route are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Chromagrid Shader preview showing a cyan dot grid over a deep teal shader background" />
</div>

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the local demo.

## Use the component

```tsx
import { ChromagridShader } from "@/components/ui/chromagrid-shader";

export function Hero() {
  return (
    <section className="relative isolate h-[32rem] overflow-hidden bg-[#071820]">
      <ChromagridShader className="absolute inset-0" />
      <div className="relative z-10 p-12 text-white">Your content</div>
    </section>
  );
}
```

Give the parent a position and an explicit height; the canvas fills that box. The optional `className` is applied to the canvas.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | — | Classes applied to the canvas, commonly `absolute inset-0`. |

## Runtime notes

- The shader uses WebGL 1 and GLSL. If a WebGL context is unavailable, the canvas falls back to a deep teal fill.
- The drawing buffer caps device pixel ratio at 2 and total pixels at 2 million, pauses while offscreen or when the document is hidden, and releases its WebGL resources on cleanup.
- The color field is animated by default. The reduced-motion preference holds the shader at a still frame.
- Pointer effects are disabled in this preset.
- The component has no additional runtime dependencies or bundled image assets.

## SEO and metadata

The standalone app defines a title, description, keywords, canonical path, Open Graph and X card metadata, and `SoftwareSourceCode` JSON-LD. Social cards are configured for `public/Preview.png`; the website catalog page remains pending by design.

## Source attribution and license

This shader is based on the “Dot Grid” output from the 21st.dev Shader Builder and Paper Shaders' [Dot Grid](https://shaders.paper.design/dot-grid), identified by the supplied source as Apache-2.0. This version adds reduced-motion handling, a canvas fallback, and resource cleanup. See [`NOTICE.md`](./NOTICE.md) and the included [`LICENSE-APACHE-2.0.txt`](./LICENSE-APACHE-2.0.txt).
