# Daymark Habit Checklist

**SEO title:** Daymark Habit Checklist React Component | Flourish UI  
**Description:** A React habit checklist with completion sorting, counted goals, daily progress, streak feedback, and a reduced-motion-aware celebration.  
**Keywords:** Daymark Habit Checklist, React habit checklist, daily habit tracker component, habit progress list, counted habit goals.

A daily routine card that keeps unfinished items near the top, tracks count-based goals, and celebrates a complete checklist. The included demo gives the component a small routine to try; the reusable component accepts an initial habit list.

This is a standalone component project. Its prepared canonical URL is `/components/daymark-habit-checklist`; the website catalog entry and route are intentionally not added yet.

## Preview

The preview image is pending. Save it as `public/Preview.png` when ready; the app metadata is configured to use that path for social cards.

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to try the checklist.

## Use the component

```tsx
import { BookOpen, GlassWater } from "lucide-react";
import HabitChecklist, { type Habit } from "@/components/ui/habit-checklist";

const routine: Habit[] = [
  { id: "water", label: "Drink water", meta: "Glasses", icon: GlassWater, tone: "sky", target: 8, count: 3 },
  { id: "read", label: "Read", meta: "20 minutes", icon: BookOpen, tone: "rose" },
];

export function DailyRoutine() {
  return <HabitChecklist title="Today" habits={routine} streak={6} />;
}
```

`habits` initializes the component's local state; it is not a controlled prop. Each habit needs a unique `id`, label, supporting `meta`, Lucide icon, and tone. Add `target` and optional `count` for an increment/decrement goal. Toggling a counted habit completes its target; adjusting the count updates completion automatically.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `Today` | Heading inside the checklist card. |
| `dateLabel` | `string` | Current local date | Small date label above the title. |
| `habits` | `Habit[]` | Five sample habits | Initial routine entries. |
| `streak` | `number` | `12` | Starting streak shown in the card; completing all habits adds one for that view. |
| `className` | `string` | — | Additional classes on the card root. |

`Habit` supports `id`, `label`, `meta`, `icon`, `tone`, and optional `target`, `count`, and `done`. Tones are `violet`, `sky`, `amber`, `rose`, and `emerald`.

## Runtime notes

- Runtime packages: `framer-motion` and `lucide-react`, in addition to React.
- Checkboxes, count buttons, keyboard focus, and disabled states use native button behavior and accessible labels.
- Framer Motion follows the user's reduced-motion preference; the completion burst is omitted when reduced motion is enabled.
- The component uses no external image assets.

## SEO and metadata

The standalone app defines a title, description, keywords, canonical path, Open Graph and X card metadata, and `SoftwareSourceCode` JSON-LD. Social cards are configured for `public/Preview.png`; the website catalog page remains pending by design.
