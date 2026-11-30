import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Daymark Habit Checklist React Component | Flourish UI";
const description = "A React habit checklist with completion sorting, counted goals, daily progress, streak feedback, and a reduced-motion-aware celebration.";
const canonicalPath = "/components/daymark-habit-checklist";
const previewImage = "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/daymark-habit-checklist/public/Preview.png";
const repository = "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/daymark-habit-checklist";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Daymark Habit Checklist",
    "React habit checklist",
    "daily habit tracker component",
    "habit progress list",
    "counted habit goals",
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
    images: [{ url: previewImage, alt: "Daymark Habit Checklist showing daily habits, progress, and a counted water goal" }],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@xuhaib_x9", images: [previewImage] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#f4f3f0", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Daymark Habit Checklist",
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
