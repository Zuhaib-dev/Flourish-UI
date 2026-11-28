# Tear-Off Calendar

**SEO title:** Tear-Off Calendar React Component | Flourish UI  
**Description:** An interactive React wall calendar with a drag-to-tear month transition, date zoom, and color-coded handwritten sticky notes.  
**Keywords:** tear-off calendar, React calendar component, interactive monthly calendar, sticky note calendar, drag interaction, TypeScript.

A paper-style monthly calendar with a perforated binding, draggable tear interaction, and pinned notes. Select a date to zoom into its cell and write or edit a color-coded sticky note.

This is a standalone component project. Its prepared canonical URL is `/components/tear-off-calendar`; the website catalog entry and route are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Tear-Off Calendar preview showing the November 2026 page, pinned sticky notes, and red calendar controls" />
</div>

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to try the calendar.

## Use the component

```tsx
import TearOffCalendar from "@/components/ui/tear-off-calendar";

export function CalendarPanel() {
  return <TearOffCalendar weekStartsOn={1} locale="en-GB" />;
}
```

The calendar defaults to the current month and Sunday-first weeks. Drag a sheet to tear it off, use the binding controls to move between months, or select a date to open its note editor. `defaultNotes` initializes local notes; pass `notes` and `onNotesChange` to control note state from the parent.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth` | `Date` | Current month | Month shown on the first sheet. |
| `today` | `Date` | Current date | Override the date highlighted as today. |
| `notes` | `CalendarNotes` | — | Controlled notes, keyed by `YYYY-MM-DD`. |
| `defaultNotes` | `CalendarNotes` | `{}` | Initial notes for uncontrolled use. |
| `onNotesChange` | `(notes: CalendarNotes) => void` | — | Called when a note is saved or removed. |
| `onMonthChange` | `(month: Date) => void` | — | Called with the first day of the newly visible month. |
| `onTear` | `(month: Date) => void` | — | Called with the month that was torn off. |
| `accent` | `string` | `#ff3d4a` | Binding and selected-day accent color. |
| `locale` | `string` | `en-US` | Locale for month and weekday names. |
| `weekStartsOn` | `0 \| 1` | `0` | Start the week on Sunday (`0`) or Monday (`1`). |
| `fontFamily` | `string` | System font stack | Main calendar font. |
| `noteFontFamily` | `string` | Caveat with handwriting fallbacks | Font stack for note text. |
| `loadNoteFont` | `boolean` | `true` | Load Caveat from Google Fonts for handwritten notes. Disable if the host provides it. |
| `className`, `style` | React HTML attributes | — | Standard root element class and style props. |

## SEO and metadata

The standalone app defines a title, description, keywords, canonical path, Open Graph and X card metadata, and `SoftwareSourceCode` JSON-LD. The preview image path is configured for `public/Preview.png` and will resolve after the image is added. The website catalog page remains pending by design.

## Dependencies and assets

- Runtime: Next.js, React, and `@phosphor-icons/react`.
- Tailwind CSS v4 styles the demo; the component also includes its own interaction styles.
- The note font is loaded from Google Fonts by default. Set `loadNoteFont={false}` to avoid that request and use the fallback font stack.
- No bundled images are required.
