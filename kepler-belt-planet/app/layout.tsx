import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Kepler Belt Planet | React 3D Stippled Asteroid Hero Component";
const description =
  "A monochrome stippled Three.js hero background featuring a cratered planet, Keplerian orbiting asteroids, belt shadows, drag-and-throw rock physics, and shatterable typography.";
const canonicalPath = "/components/kepler-belt-planet";
const previewImage =
  "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/kepler-belt-planet/public/Preview.png";
const repository =
  "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/kepler-belt-planet";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Kepler Belt Planet",
    "AsteroidBeltPlanet",
    "Three.js planet component",
    "WebGL asteroid belt",
    "stipple dither shader",
    "interactive hero background",
    "shatter text physics",
    "Flourish UI",
  ],
  authors: [{ name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" }],
  creator: "Zuhaib Rashid",
  publisher: "Flourish UI",
  category: "Shaders & WebGL",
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
        alt: "Kepler Belt Planet rendered in monochrome dithered stipple with a tilted orbiting asteroid ring",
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
  themeColor: "#000000",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Kepler Belt Planet",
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
