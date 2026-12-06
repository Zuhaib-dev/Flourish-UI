# Luster Shining Text

**SEO title:** Luster Shining Text | React Animated Shimmer Text Component  
**Description:** A minimalist React shining text component with a continuous specular gradient sweep built with Motion and Tailwind CSS for AI thinking states and loading indicators.  
**Keywords:** Luster Shining Text, ShiningText, React shining text component, text shimmer animation, AI thinking indicator, motion react text effect, Flourish UI.

Luster Shining Text renders a single specular highlight sweeping across muted status text using `motion/react` and Tailwind CSS background clipping. It is suited for AI thinking states, inline progress status labels, and subtle hero indicators on dark surfaces.

This is a standalone component project. Its prepared canonical path is `/components/luster-shining-text`; the component website catalog and route (`apps/web`) are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Luster Shining Text rendering a specular gradient sweep across status text on a dark canvas" />
</div>

> Add your screenshot at `public/Preview.png` to display the preview embed.

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the demo (`"HextaAI is thinking..."`).

## Use the component

Copy `components/ui/shining-text.tsx` into your project's `/components/ui` directory (create `/components/ui` if your project uses another folder so `npx shadcn` registry items and `@/components/ui/*` imports resolve consistently) and install `motion`:

```bash
pnpm add motion
```

```tsx
import { ShiningText } from "@/components/ui/shining-text";

export function ThinkingStatus() {
  return <ShiningText text="HextaAI is thinking..." />;
}
```

### Integrating into a fresh app (shadcn, Tailwind CSS, TypeScript)

If your codebase does not have shadcn, Tailwind CSS, or TypeScript configured yet:

```bash
pnpm dlx shadcn@latest init
```

- **Default paths in this project:** components live under `components/ui` (`@/components/ui` via `tsconfig.json` and `components.json`) and global styles live in `app/globals.css`.
- **Why `/components/ui` matters:** shadcn CLI generators and demos import primitives from `@/components/ui/...`, keeping reusable UI primitives isolated from app routes and page-specific sections.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | Required | Text displayed inside the animated `motion.h1` shimmer element. |

## Runtime notes

- Uses `"use client"` and imports `motion` from `motion/react`.
- No external images, icon packs, or context providers are required.
- `app/globals.css` includes a `prefers-reduced-motion: reduce` rule and dark `#0a0a0a` canvas backdrop so the `#404040` / `#fff` gradient reads clearly.

## SEO and metadata

The standalone Next.js app defines a descriptive title, summary, keywords, canonical path (`/components/luster-shining-text`), Open Graph and X card metadata referencing `public/Preview.png`, and `SoftwareSourceCode` JSON-LD in `app/layout.tsx`. Website catalog registration in `apps/web` remains pending by design.
