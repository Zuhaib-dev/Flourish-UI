"use client";

import { ChromagridShader } from "@/components/ui/chromagrid-shader";

export default function ChromagridDemo() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#071820] px-6 py-20 text-white sm:px-10">
      <ChromagridShader className="absolute inset-0 h-full w-full opacity-75" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_50%,transparent_0%,rgba(3,12,17,0.18)_48%,rgba(3,12,17,0.76)_100%)]" />
      <section className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.32em] text-cyan-100/75">WebGL / 01 — chromatic field</p>
        <h1 className="mt-6 max-w-3xl text-5xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-7xl md:text-8xl">Chromagrid <span className="text-cyan-100">Shader</span></h1>
        <p className="mt-4 text-lg font-medium tracking-tight text-cyan-50/90 sm:text-2xl">A quieter kind of motion.</p>
        <p className="mt-4 max-w-xl text-base leading-7 text-cyan-50/75 sm:text-lg">A field of soft dots for hero sections, cover panels, and full-screen moments.</p>
        <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-50/75">
          <span className="rounded-full border border-cyan-50/25 bg-slate-950/25 px-4 py-2">One WebGL canvas</span>
          <span className="rounded-full border border-cyan-50/25 bg-slate-950/25 px-4 py-2">GLSL / OKLab</span>
          <span className="rounded-full border border-cyan-50/25 bg-slate-950/25 px-4 py-2">Reduced-motion aware</span>
        </div>
      </section>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-8 right-8 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-50/55">Chromagrid Shader</span>
    </main>
  );
}
