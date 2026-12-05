# Orbit Prompt Dock

**SEO title:** Orbit Prompt Dock | React AI Chat Composer  
**Description:** A responsive React prompt composer with image attachments, search, reasoning and canvas modes, keyboard submission, and accessible image previews.  
**Keywords:** Orbit Prompt Dock, React AI chat composer, prompt input component, image attachments, chat input UI.

Orbit Prompt Dock is a flexible message composer for AI chat interfaces. It combines a growing prompt field with optional Search, Think, and Canvas modes, image attachments, drag-and-drop, paste support, and a larger image preview.

This is a standalone component project. Its prepared canonical path is `/components/orbit-prompt-dock`; the component website catalog and route are intentionally not added yet.

## Preview

<div align="center">
  <img src="./public/Preview.png" width="100%" style="border-radius: 12px; margin-top: 8px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);" alt="Orbit Prompt Dock centered on a soft pastel gradient with image attachment and prompt mode actions" />
</div>

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to view the interactive demo.

## Use the component

```tsx
import { OrbitPromptDock } from "@/components/ui/orbit-prompt-dock";

export function ChatComposer() {
  return (
    <OrbitPromptDock
      onSend={(message, files, mode) => {
        // Send the prompt, selected images, and optional mode to your chat flow.
        console.log({ message, files, mode });
      }}
      placeholder="Ask a question or attach an image…"
    />
  );
}
```

`onSend` receives the trimmed message, selected `File[]`, and one of `"search"`, `"think"`, `"canvas"`, or `null`. File-only messages are supported. The component handles local image previews and does not upload files on its own.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSend` | `(message: string, files: File[], mode: OrbitPromptMode \| null) => void` | Required | Called when a non-empty prompt or attachment set is submitted. |
| `isLoading` | `boolean` | `false` | Shows a sending state and prevents editing while a response is being prepared. |
| `disabled` | `boolean` | `false` | Disables editing and prompt actions. |
| `placeholder` | `string` | `Ask anything, or drop in an image…` | Prompt field placeholder. |
| `className` | `string` | — | Class names applied to the outer form. |
| `onCancel` | `() => void` | — | Shows a stop button while `isLoading` is true. |
| `onVoiceInput` | `() => void` | — | Adds an optional voice-input action connected to your own speech workflow. |

`OrbitPromptMode` is exported from the component module. Images can be attached with the file picker, dropped onto the composer, or pasted into the prompt field. The component accepts up to four images, each no larger than 10 MB.

## Runtime notes

- Image preview URLs are local browser object URLs and are released when an attachment is removed, submitted, or the component unmounts.
- Press Enter to submit and Shift + Enter to add a line. IME composition is preserved.
- The mode controls are mutually exclusive, keyboard-operable buttons with visible focus states.
- `onVoiceInput` delegates to the consuming application; the component does not pretend to record audio or send messages to a service.
- Runtime dependencies are React, Framer Motion, Lucide React, and Radix UI Dialog.

## SEO and metadata

The standalone Next.js app defines a descriptive title, summary, keywords, canonical path, Open Graph and X card metadata, and `SoftwareSourceCode` JSON-LD. The social cards reference `public/Preview.png`. Website catalog metadata remains pending by design.
