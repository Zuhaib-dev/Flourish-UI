import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Ditherwave Music Player | React WebGL Dither Audio Player";
const description =
  "An interactive React music player featuring an 8x8 Bayer-dithered WebGL artwork backdrop, live 24-band spectrum equalizer dots, morphing play/pause controls, and squircle framing.";
const canonicalPath = "/components/ditherwave-music-player";
const previewImage =
  "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/ditherwave-music-player/public/Preview.png";
const repository =
  "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/ditherwave-music-player";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Ditherwave Music Player",
    "MusicPlayer",
    "React audio player component",
    "WebGL dither shader",
    "Bayer matrix music player",
    "spectrum dot visualizer",
    "Flourish UI",
  ],
  authors: [{ name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" }],
  creator: "Zuhaib Rashid",
  publisher: "Flourish UI",
  category: "Skeuomorphic & 3D",
  alternates: { canonical: canonicalPath },
  openGraph: {
    title,
    description,
    url: canonicalPath,
    siteName: "Flourish UI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: previewImage,
        alt: "Ditherwave Music Player card with Bayer-dithered artwork backdrop and dot spectrum progress bar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@xuhaib_x9",
    images: [previewImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#080809",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Ditherwave Music Player",
  description,
  programmingLanguage: "TypeScript, React, GLSL",
  codeRepository: repository,
  image: previewImage,
  author: {
    "@type": "Person",
    name: "Zuhaib Rashid",
    url: "https://www.zuhaibrashid.com",
    sameAs: [
      "https://github.com/Zuhaib-dev",
      "https://www.linkedin.com/in/zuhaib-rashid-661345318/",
      "https://x.com/xuhaib_x9",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
