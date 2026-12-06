import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Luster Shining Text | React Animated Shimmer Text Component";
const description =
  "A minimalist React shining text component with a continuous specular gradient sweep built with Motion and Tailwind CSS for AI thinking states and loading indicators.";
const canonicalPath = "/components/luster-shining-text";
const previewImage =
  "https://raw.githubusercontent.com/Zuhaib-dev/Flourish-UI/main/luster-shining-text/public/Preview.png";
const repository =
  "https://github.com/Zuhaib-dev/Flourish-UI/tree/main/luster-shining-text";

export const metadata: Metadata = {
  metadataBase: new URL("https://flourish-ui.vercel.app"),
  title,
  description,
  keywords: [
    "Luster Shining Text",
    "ShiningText",
    "React shining text component",
    "text shimmer animation",
    "AI thinking indicator",
    "motion react text effect",
    "Flourish UI",
  ],
  authors: [{ name: "Zuhaib Rashid", url: "https://www.zuhaibrashid.com" }],
  creator: "Zuhaib Rashid",
  publisher: "Flourish UI",
  category: "Motion & Physics",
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
        alt: "Luster Shining Text rendering a specular gradient sweep across status text on a dark canvas",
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
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Luster Shining Text",
  description,
  programmingLanguage: "TypeScript, React",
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
