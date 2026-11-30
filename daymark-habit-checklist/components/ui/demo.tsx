"use client";

import HabitChecklist from "@/components/ui/habit-checklist";

export default function DaymarkDemo() {
  return (
    <main className="min-h-screen bg-[#f4f3f0] px-5 py-12 text-zinc-900 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-violet-700">Daymark / Daily practice</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Daymark Habit Checklist</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">Small promises, made visible. Check off a habit, track a daily target, and let finished tasks settle into place.</p>
        </header>
        <div className="mt-10 grid items-center gap-8 rounded-[2rem] border border-zinc-200/80 bg-white/70 p-5 shadow-[0_24px_80px_-48px_rgba(39,25,80,0.35)] sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
          <section className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">One day at a time</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">A little progress adds up.</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-600">Complete every item to close out the day. Counted habits have their own stepper, so you can record progress without leaving the list.</p>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-600">
              <span className="rounded-full border border-zinc-200 bg-white px-3 py-2">Daily checklist</span>
              <span className="rounded-full border border-zinc-200 bg-white px-3 py-2">Counted goals</span>
              <span className="rounded-full border border-zinc-200 bg-white px-3 py-2">Streak feedback</span>
            </div>
          </section>
          <div className="flex justify-center">
            <HabitChecklist title="Today" streak={12} />
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-zinc-500">Your checklist state lives in this page session. Pass an initial habit list to shape the routine.</p>
      </div>
    </main>
  );
}
