"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Brain,
  Check,
  FileImage,
  FolderCode,
  Globe2,
  ImagePlus,
  LoaderCircle,
  Mic,
  Paperclip,
  Square,
  X,
} from "lucide-react";
import * as React from "react";

type PromptMode = "search" | "think" | "canvas";

type ImageAttachment = {
  id: string;
  file: File;
  previewUrl: string;
};

export type OrbitPromptDockProps = {
  onSend: (message: string, files: File[], mode: PromptMode | null) => void;
  isLoading?: boolean;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  onCancel?: () => void;
  onVoiceInput?: () => void;
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const MODES: Array<{
  id: PromptMode;
  label: string;
  icon: typeof Globe2;
  activeClass: string;
}> = [
  { id: "search", label: "Search", icon: Globe2, activeClass: "border-sky-300/35 bg-sky-300/10 text-sky-100" },
  { id: "think", label: "Think", icon: Brain, activeClass: "border-violet-300/35 bg-violet-300/10 text-violet-100" },
  { id: "canvas", label: "Canvas", icon: FolderCode, activeClass: "border-amber-200/35 bg-amber-200/10 text-amber-100" },
];

export function OrbitPromptDock({
  onSend,
  isLoading = false,
  disabled = false,
  placeholder = "Ask anything, or drop in an image…",
  className,
  onCancel,
  onVoiceInput,
}: OrbitPromptDockProps) {
  const [value, setValue] = React.useState("");
  const [mode, setMode] = React.useState<PromptMode | null>(null);
  const [attachments, setAttachments] = React.useState<ImageAttachment[]>([]);
  const [preview, setPreview] = React.useState<ImageAttachment | null>(null);
  const [error, setError] = React.useState("");
  const [dragging, setDragging] = React.useState(false);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const uploadRef = React.useRef<HTMLInputElement>(null);
  const attachmentUrls = React.useRef(new Set<string>());
  const busy = disabled || isLoading;

  React.useEffect(() => () => {
    attachmentUrls.current.forEach((url) => URL.revokeObjectURL(url));
    attachmentUrls.current.clear();
  }, []);

  React.useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "0px";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 192)}px`;
  }, [value]);

  const addFiles = React.useCallback((incoming: FileList | File[]) => {
    const candidates = Array.from(incoming);
    const accepted = candidates.filter((file) => file.type.startsWith("image/"));
    const tooLarge = accepted.some((file) => file.size > MAX_FILE_SIZE);
    const invalid = accepted.length !== candidates.length;

    if (invalid) setError("Only image files can be attached.");
    else if (tooLarge) setError("Images must be 10 MB or smaller.");
    else setError("");

    const available = Math.max(0, 4 - attachments.length);
    const additions = accepted
      .filter((file) => file.size <= MAX_FILE_SIZE)
      .slice(0, available)
      .map((file) => {
        const previewUrl = URL.createObjectURL(file);
        attachmentUrls.current.add(previewUrl);
        return {
          id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
          file,
          previewUrl,
        };
      });

    if (accepted.length > available) setError("You can attach up to four images.");
    if (additions.length) setAttachments((current) => [...current, ...additions]);
  }, [attachments.length]);

  const removeAttachment = (id: string) => {
    setAttachments((current) => {
      const removed = current.find((item) => item.id === id);
      if (removed) {
        URL.revokeObjectURL(removed.previewUrl);
        attachmentUrls.current.delete(removed.previewUrl);
      }
      return current.filter((item) => item.id !== id);
    });
    if (preview?.id === id) setPreview(null);
  };

  const submit = (event?: React.FormEvent) => {
    event?.preventDefault();
    if (busy || (!value.trim() && attachments.length === 0)) return;
    onSend(value.trim(), attachments.map(({ file }) => file), mode);
    setValue("");
    setMode(null);
    setError("");
    attachments.forEach(({ previewUrl }) => {
      URL.revokeObjectURL(previewUrl);
      attachmentUrls.current.delete(previewUrl);
    });
    setAttachments([]);
  };

  const hasContent = value.trim().length > 0 || attachments.length > 0;

  return (
    <form
      className={cn("w-full", className)}
      onSubmit={submit}
      onDragEnter={(event) => {
        event.preventDefault();
        if (!busy) setDragging(true);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        if (!busy && event.dataTransfer.files.length) addFiles(event.dataTransfer.files);
      }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[26px] border bg-[#17191e]/95 p-2 shadow-[0_24px_90px_rgba(0,0,0,.45)] backdrop-blur-2xl transition-colors",
          dragging ? "border-violet-300/70" : "border-white/[0.12]",
          isLoading && "border-violet-300/30",
        )}
      >
        <AnimatePresence>
          {dragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-20 grid place-items-center rounded-[26px] border-2 border-dashed border-violet-200/60 bg-[#17191e]/90 text-sm font-medium text-violet-100"
            >
              Drop images to attach
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-3 pt-2">
          <textarea
            ref={textareaRef}
            value={value}
            rows={1}
            disabled={busy}
            placeholder={placeholder}
            aria-label="Message"
            className="block max-h-48 min-h-12 w-full resize-none overflow-y-auto bg-transparent px-1 py-2 text-[15px] leading-6 text-white outline-none placeholder:text-white/35 disabled:cursor-not-allowed disabled:opacity-50 [scrollbar-color:#555_transparent] [scrollbar-width:thin]"
            onChange={(event) => setValue(event.target.value)}
            onPaste={(event) => {
              const pastedImages = Array.from(event.clipboardData.items)
                .filter((item) => item.type.startsWith("image/"))
                .map((item) => item.getAsFile())
                .filter((file): file is File => file !== null);
              if (pastedImages.length) addFiles(pastedImages);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                submit();
              }
            }}
          />
        </div>

        <AnimatePresence initial={false}>
          {attachments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -4 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -4 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 px-3 pb-2 pt-1" aria-label="Attached images">
                {attachments.map((attachment) => (
                  <div key={attachment.id} className="group relative h-[68px] w-[68px] overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <button
                      type="button"
                      onClick={() => setPreview(attachment)}
                      aria-label={`Preview ${attachment.file.name}`}
                      className="h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-200"
                    >
                      {/* Local object URLs are intentionally used for user-selected files. */}
                      <img src={attachment.previewUrl} alt={attachment.file.name} className="h-full w-full object-cover" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAttachment(attachment.id)}
                      aria-label={`Remove ${attachment.file.name}`}
                      className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/75 text-white opacity-100 transition hover:bg-black sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-200"
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && <p role="alert" className="px-4 pb-2 text-xs text-rose-300">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-1">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            <input
              ref={uploadRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              tabIndex={-1}
              aria-label="Choose images to attach"
              onChange={(event) => {
                if (event.target.files) addFiles(event.target.files);
                event.currentTarget.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => uploadRef.current?.click()}
              disabled={busy || attachments.length >= 4}
              title="Attach images"
              aria-label="Attach images"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/55 transition hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-200 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Paperclip size={17} aria-hidden="true" />
            </button>

            <span className="mx-0.5 hidden h-5 w-px bg-white/10 sm:block" aria-hidden="true" />
            <div role="group" aria-label="Prompt mode" className="flex flex-wrap items-center gap-1">
              {MODES.map(({ id, label, icon: Icon, activeClass }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    disabled={busy}
                    onClick={() => setMode(active ? null : id)}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-full border border-transparent px-2.5 text-xs font-medium text-white/55 transition hover:bg-white/[0.07] hover:text-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-200 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3",
                      active && activeClass,
                    )}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{label}</span>
                    {active && <Check size={12} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1">
            {onVoiceInput && (
              <button
                type="button"
                onClick={onVoiceInput}
                disabled={busy}
                title="Voice input"
                aria-label="Start voice input"
                className="grid h-9 w-9 place-items-center rounded-full text-white/55 transition hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-200 disabled:opacity-35"
              >
                <Mic size={17} aria-hidden="true" />
              </button>
            )}
            {isLoading && onCancel ? (
              <button
                type="button"
                onClick={onCancel}
                aria-label="Stop generation"
                title="Stop generation"
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#17191e] transition hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-200"
              >
                <Square size={13} fill="currentColor" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={busy || !hasContent}
                aria-label={isLoading ? "Sending message" : "Send message"}
                title={isLoading ? "Sending message" : "Send message"}
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#17191e] transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-200 disabled:cursor-not-allowed disabled:bg-white/[0.09] disabled:text-white/25"
              >
                {isLoading ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : <ArrowUp size={18} strokeWidth={2.4} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-2 pt-2 text-[10px] text-white/35 sm:text-[11px]">
        <span>Shift + Enter for a new line</span>
        <span className="inline-flex items-center gap-1.5"><FileImage size={12} aria-hidden="true" /> Up to 4 images · 10 MB each</span>
      </div>

      <Dialog.Root open={preview !== null} onOpenChange={(open) => !open && setPreview(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-[#17191e] p-3 shadow-2xl focus:outline-none">
            <Dialog.Title className="sr-only">Image attachment preview</Dialog.Title>
            {preview && <img src={preview.previewUrl} alt={preview.file.name} className="mx-auto max-h-[78vh] max-w-full rounded-xl object-contain" />}
            <Dialog.Close aria-label="Close image preview" className="absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#24262c] text-white shadow-lg transition hover:bg-[#32343b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-200">
              <X size={17} aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </form>
  );
}
