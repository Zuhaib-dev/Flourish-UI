import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Etched Accretion WebGL2 Background | Flourish UI";
const description = "A procedural WebGL2 black-hole background for React hero sections, with an engraved crimson accretion disk, nebula clouds, pointer parallax, and reduced-motion support.";
const canonicalPath = "/components/etched-accretion";
const previewImage = "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/etched-accretion/public/Preview.png";
const repository = "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/etched-accretion";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Etched Accretion",
    "WebGL2 black hole background",
    "React hero background",
    "accretion disk shader",
    "procedural space background",
    "Flourish UI",
  ],
  authors: [{ name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" }],
  creator: "Zuhaib Rashid",
  publisher: "Flourish UI",
  category: "Backgrounds & WebGL",
  alternates: { canonical: canonicalPath },
  openGraph: {
    title,
    description,
    url: canonicalPath,
    siteName: "Flourish UI",
    locale: "en_US",
    type: "website",
    images: [{ url: previewImage, alt: "Etched Accretion showing a black hole surrounded by engraved crimson orbital streaks" }],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@xuhaib_x9", images: [previewImage] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#030307", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Etched Accretion",
  description,
  programmingLanguage: "TypeScript, WebGL2 GLSL",
  codeRepository: repository,
  image: previewImage,
  author: { "@type": "Person", name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
