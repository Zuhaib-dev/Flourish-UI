import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Contour Flow React Background | Flourish UI";
const description = "An interactive topographic background for React sections, with animated contour lines, pointer-driven hills and ripples, and reduced-motion support.";
const canonicalPath = "/components/contour-flow";
const previewImage = "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/contour-flow/public/Preview.png";
const repository = "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/contour-flow";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Contour Flow",
    "topographic background React",
    "animated contour lines",
    "interactive React background",
    "canvas topography effect",
    "Flourish UI",
  ],
  authors: [{ name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" }],
  creator: "Zuhaib Rashid",
  publisher: "Flourish UI",
  category: "Backgrounds & Effects",
  alternates: { canonical: canonicalPath },
  openGraph: {
    title,
    description,
    url: canonicalPath,
    siteName: "Flourish UI",
    locale: "en_US",
    type: "website",
    images: [{ url: previewImage, alt: "Contour Flow animated topographic background with interactive contour lines" }],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@xuhaib_x9", images: [previewImage] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Contour Flow",
  description,
  programmingLanguage: "TypeScript",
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
