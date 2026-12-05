"use client";

import { useState } from "react";
import { OrbitPromptDock } from "./orbit-prompt-dock";

export default function Demo() {
  const [sent, setSent] = useState("");

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#e5b8da] px-4 py-8 text-white sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#b9c9e8_0%,#d4bedf_38%,#e9acd1_66%,#fa6b12_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-[radial-gradient(ellipse_at_50%_110%,rgba(255,117,10,.88),rgba(255,117,10,0)_75%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[500px]">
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
          onVoiceInput={() => setSent("Connect a speech-to-text handler through the onVoiceInput prop.")}
        />
      </div>
    </main>
  );
}
