import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/great-vibes/latin-400.css";
import { coupleName, formatDate, wedding } from "@/data/wedding";
import "./globals.css";
import "./stationery.css";

const title = `${coupleName} · Wedding Invitation`;
const date = formatDate(wedding.arrival.startsAt, { dateStyle: "long" });
const description = `Join us for the wedding of ${coupleName} on ${date} in ${wedding.arrival.venue.city}.`;

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: "#46030b",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/art/velvet.webp" as="image" />
        <link rel="preload" href="/art/ribbon.webp" as="image" />
        <link rel="preload" href="/art/brooch.webp" as="image" />
        <link rel="preload" href="/art/blossoms.webp" as="image" />
        <link rel="preload" href="/art/navy.webp" as="image" />
      </head>
      <body>
        <noscript>
          <style>{`
            html, body { overflow: auto !important; }
            .cover, .sound, .foil, .countdown, .replay, .rsvp form, .rsvp small, .gallery button, .date-section button, .dress-button { display: none !important; }
            .invitation { visibility: visible !important; }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
