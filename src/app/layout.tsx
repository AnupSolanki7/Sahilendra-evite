import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/pinyon-script/latin-400.css";
import { coupleName, formatDate, wedding } from "@/data/wedding";
import "./globals.css";
import "./stationery.css";

const title = `${coupleName} · Wedding Invitation`;
const date = formatDate(wedding.ceremony.startsAt, { dateStyle: "long" });
const description = `Join us for the wedding of ${coupleName} on ${date} in ${wedding.ceremony.venue.city}.`;

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: "#d5c0d2",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/art/ginkgo.webp" as="image" />
        <link rel="preload" href="/art/seal.webp" as="image" />
      </head>
      <body>
        <noscript>
          <style>{`
            html, body { overflow: auto !important; }
            .scene { height: auto !important; }
            .cover, .ribbon, .liner, .replay { display: none !important; }
            .invitation, .wording, .details { visibility: visible !important; opacity: 1 !important; transform: none !important; }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
