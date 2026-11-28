import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Tear-Off Calendar React Component | Flourish UI";
const description = "An interactive React wall calendar with a drag-to-tear month transition, date zoom, and color-coded handwritten sticky notes.";
const previewImage = "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/tear-off-calendar/public/Preview.png";
const canonicalPath = "/components/tear-off-calendar";
const repository = "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/tear-off-calendar";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "tear-off calendar",
    "React calendar component",
    "interactive monthly calendar",
    "calendar with sticky notes",
    "drag interaction",
    "TypeScript",
    "Flourish UI",
  ],
  authors: [{ name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" }],
  creator: "Zuhaib Rashid",
  publisher: "Flourish UI",
  category: "Interactive UI",
  alternates: { canonical: canonicalPath },
  openGraph: {
    title,
    description,
    url: canonicalPath,
    siteName: "Flourish UI",
    locale: "en_US",
    type: "website",
    images: [{ url: previewImage, alt: "Tear-Off Calendar showing its paper month sheet and pinned notes" }],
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
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f1ed",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Tear-Off Calendar",
  description,
  programmingLanguage: "TypeScript",
  codeRepository: repository,
  image: previewImage,
  author: {
    "@type": "Person",
    name: "Zuhaib Rashid",
    url: "https://www.zuhaibrashid.com",
  },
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
