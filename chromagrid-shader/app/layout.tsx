import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Chromagrid Shader React Component | Flourish UI";
const description = "An animated WebGL dot-grid background for React sections, with perceptual color blending, gentle domain warp, film grain, and reduced-motion support.";
const canonicalPath = "/components/chromagrid-shader";
const previewImage = "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/chromagrid-shader/public/Preview.png";
const repository = "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/chromagrid-shader";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Chromagrid Shader",
    "animated dot grid background",
    "React WebGL background",
    "GLSL shader component",
    "generative background",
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
    images: [{ url: previewImage, alt: "Chromagrid Shader showing an animated cyan dot field over a deep teal background" }],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@xuhaib_x9", images: [previewImage] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#071820", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Chromagrid Shader",
  description,
  programmingLanguage: "GLSL / TypeScript",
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
