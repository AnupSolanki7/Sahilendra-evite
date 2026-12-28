// Sample content from wedding-demo. All start times include the venue's UTC offset.
// Replace the sample map links with confirmed venue pins before sending to guests.
export type Venue = {
  name: string;
  district: string;
  city: string;
  mapUrl: string;
};

export type Celebration = {
  id: string;
  name: string;
  motif: "haldi" | "fire" | "garlands";
  startsAt: string;
  dressCode: string;
  venue: Venue;
};

const orchid: Venue = {
  name: "Royal Orchid Banquet & Lawns",
  district: "Baner",
  city: "Pune",
  mapUrl: "https://maps.google.com/?q=Baner,+Pune",
};

const ceremony: Celebration = {
  id: "vaidik-vivah",
  name: "Vaidik Vivah",
  motif: "fire",
  startsAt: "2026-12-05T12:05:00+05:30",
  dressCode: "Maharashtrian Elegance",
  venue: orchid,
};

export const wedding = {
  couple: { bride: "Ananya", groom: "Rohan" },
  timeZone: "Asia/Kolkata",
  country: "India",
  portrait: {
    src: "/art/portrait.webp",
    position: "50% 45%",
    alt: "A bride and groom sharing a quiet moment under the palace arches",
  },
  venueIllustration: "/art/palace.webp",
  ceremony,
  events: [
    {
      id: "haldi",
      name: "Haldi Ceremony",
      motif: "haldi",
      startsAt: "2026-12-04T18:30:00+05:30",
      dressCode: "Traditional Yellow",
      venue: {
        name: "Sunrise Meadows Resort",
        district: "Lakeview Road",
        city: "Lonavala",
        mapUrl: "https://maps.google.com/?q=Lonavala",
      },
    },
    ceremony,
    {
      id: "varmala",
      name: "Varmala Ceremony",
      motif: "garlands",
      startsAt: "2026-12-05T18:00:00+05:30",
      dressCode: "Festive Glamour",
      venue: orchid,
    },
  ] satisfies Celebration[],
};

const { bride, groom } = wedding.couple;
export const coupleName = `${bride} & ${groom}`;
export const initials = [bride.trim()[0], groom.trim()[0]];

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", {
    ...options,
    timeZone: wedding.timeZone,
  }).format(new Date(iso));
}
