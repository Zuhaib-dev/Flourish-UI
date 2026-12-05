"use client";

import { useState } from "react";
import { OrbitPromptDock } from "./orbit-prompt-dock";

export default function Demo() {
  const [sent, setSent] = useState("");

  return (
    <main className="relative flex min-h-svh items-end overflow-hidden bg-[#101116] px-4 pb-[max(2rem,8vh)] pt-20 text-white sm:px-8 sm:pb-[max(3rem,12vh)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_112%,rgba(126,83,190,.46),transparent_48%),radial-gradient(ellipse_at_12%_10%,rgba(26,119,151,.21),transparent_35%),linear-gradient(180deg,#111219_0%,#111116_56%,#17151d_100%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_72%)]" />
        <div className="absolute left-1/2 top-[28%] h-64 w-64 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[100px] sm:h-96 sm:w-96" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,.9)]" />
            Your next thought, in orbit
          </div>
          <h1 className="text-4xl font-medium tracking-[-0.055em] text-white sm:text-6xl">A space for <span className="text-violet-200">good questions.</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/50 sm:text-base">Bring a thought, an image, or a direction. Shape it before you send it into orbit.</p>
        </div>

        {sent && (
          <div role="status" className="mb-4 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/65">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-violet-200/65">Sent</span>{sent}
          </div>
        )}

        <OrbitPromptDock
          onSend={(message, files, mode) => {
            const attachmentText = files.length ? ` · ${files.length} image${files.length === 1 ? "" : "s"}` : "";
            const modeText = mode ? ` · ${mode}` : "";
            setSent(`${message || "Image attached"}${attachmentText}${modeText}`);
          }}
        />
      </div>
      <span aria-hidden="true" className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25 sm:right-8 sm:top-8">Orbit / 01</span>
    </main>
  );
}
