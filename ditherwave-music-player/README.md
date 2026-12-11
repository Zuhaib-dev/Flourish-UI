# Ditherwave Music Player

**SEO title:** Ditherwave Music Player | React WebGL Dither Audio Player  
**Description:** An interactive React music player featuring an 8x8 Bayer-dithered WebGL artwork backdrop, live 24-band spectrum equalizer dots, morphing play/pause controls, and squircle framing.  
**Keywords:** Ditherwave Music Player, MusicPlayer, React audio player component, WebGL dither shader, Bayer matrix music player, spectrum dot visualizer, Flourish UI.

Ditherwave Music Player renders a squircle-framed audio player with an ordered 8×8 Bayer-dithered WebGL artwork backdrop, radial dissolve transitions, shockwave play pulses, a 24-band Web Audio spectrum dot scrubber, and particle-morphing transport controls.

This is a standalone component project. Its prepared canonical path is `/components/ditherwave-music-player`; the component website catalog and route (`apps/web`) are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Ditherwave Music Player card with Bayer-dithered artwork backdrop and dot spectrum progress bar" />
</div>

> Add your screenshot at `public/Preview.png` to display the preview embed.

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the interactive demo.

## Use the component

Copy `components/ui/dither-music-player.tsx` into your project's `/components/ui` directory (create `/components/ui` if your project uses another folder so shadcn CLI generators and `@/components/ui/*` imports resolve consistently) and install `motion`:

```bash
pnpm add motion
```

```tsx
import { MusicPlayer, type MusicTrack } from "@/components/ui/dither-music-player";

const tracks: MusicTrack[] = [
  {
    src: "/audio/track.mp3",
    title: "Track Title",
    artist: "Artist Name",
    artwork: "/images/cover.webp",
  },
];

export function Player() {
  return <MusicPlayer tracks={tracks} />;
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
| `tracks` | `MusicTrack[]` | Required | Playlist items (`src`, `title`, `artist`, `artwork`). |
| `color` | `string` | `"#ffffff"` | Accent color for spectrum dots and primary transport dots. |
| `grain` | `number` | `2.5` | Dither cell size in CSS px. |
| `autoPlay` | `boolean` | `false` | Attempts automatic playback on mount or track change. |
| `defaultTrackIndex` | `number` | `0` | Initial active track index. |
| `volume` | `number` | `1` | Playback volume (`0` to `1`). |
| `muted` | `boolean` | `false` | Mutes audio output. |
| `onTrackChange` | `(index: number, track: MusicTrack) => void` | — | Callback fired when the active track changes. |
| `className` | `string` | — | Additional classes on the outer `<motion.section>`. |
| `style` | `React.CSSProperties` | — | Inline styles merged onto the outer `<motion.section>`. |

## Runtime notes

- Uses WebGL (with WebGL2 preferred and WebGL1 fallback) for the 8×8 Bayer dither pass, falling back cleanly if WebGL is unavailable.
- Connects `AudioContext` + `AnalyserNode` for live 24-band spectrum analysis and falls back to a smooth synthetic spectrum if CORS blocks audio analysis.
- Integrates with `navigator.mediaSession`, keyboard shortcuts (`Space` / `K`, `M`, `ArrowUp` / `ArrowDown`, and slider `ArrowLeft` / `ArrowRight` / `Home` / `End`), `IntersectionObserver`, `visibilitychange`, and `prefers-reduced-motion`.

## SEO and metadata

The standalone Next.js app defines a descriptive title, summary, keywords, canonical path (`/components/ditherwave-music-player`), Open Graph and X card metadata referencing `public/Preview.png`, and `SoftwareSourceCode` JSON-LD in `app/layout.tsx`. Website catalog registration in `apps/web` remains pending by design.
