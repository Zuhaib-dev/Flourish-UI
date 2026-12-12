"use client"

import { MusicPlayer } from "../../../../../ditherwave-music-player/components/ui/dither-music-player"

const tracks = [{ src: "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=", title: "Afterglow", artist: "Flourish Studio", artwork: "" }]

export default function DitherwaveMusicPlayerPreview() {
  return <main className="grid min-h-svh w-full place-items-center overflow-hidden bg-[#101010] p-4"><MusicPlayer tracks={tracks} color="#d5f48a" grain={2.5} /></main>
}
