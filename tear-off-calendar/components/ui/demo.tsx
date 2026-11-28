"use client";

import * as React from "react";
import { TearOffCalendar, type CalendarNotes } from "@/components/ui/tear-off-calendar";

function sampleNotes(): CalendarNotes {
  const now = new Date();
  const key = (day: number) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const today = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const free = [4, 9, 13, 19, 23, 26].filter((day) => day <= daysInMonth && day !== today);
  return {
    [key(free[0])]: { text: "Gym 7am!", color: "mint" },
    [key(free[2])]: { text: "Call mom", color: "yellow" },
    [key(free[4])]: { text: "Flight 09:40", color: "sky" },
  };
}

export default function DemoDefault() {
  const [notes] = React.useState(sampleNotes);
  return (
    <main className="min-h-screen bg-[#f3f1ed] px-4 py-10 text-[#25231f] sm:px-8 sm:py-14">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center gap-7">
        <header className="max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#77736b]">Interactive calendar</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Tear-Off Calendar</h1>
          <p className="mt-3 text-sm leading-6 text-[#68655e] sm:text-base">Pull a paper month from the pad, open any date, and pin a handwritten note.</p>
        </header>
        <TearOffCalendar defaultNotes={notes} />
        <p className="max-w-[560px] text-center text-[13px] leading-relaxed text-[#68655e]">
          Grab the sheet anywhere and pull to tear it along the perforation. Select a day to zoom in, then pin and write a sticky note.
        </p>
      </div>
    </main>
  );
}
