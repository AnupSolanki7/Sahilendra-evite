// Demo copy from wedding-demo, with the events moved forward a year.
// Use ISO dates with the venue's UTC offset. Replace area links with confirmed pins.
export type Venue = {
  name: string;
  district: string;
  city: string;
  mapUrl: string;
  embedUrl?: string;
};

export type Celebration = {
  id: string;
  name: string;
  description: string;
  startsAt: string;
  durationMinutes: number;
  dressCode: string;
  venue: Venue;
};

const orchid: Venue = {
  name: "Royal Orchid Banquet & Lawns",
  district: "Baner",
  city: "Pune",
  mapUrl: "https://maps.google.com/?q=Baner,+Pune",
  embedUrl: "https://www.google.com/maps?q=Baner%2C%20Pune&output=embed",
};

const ceremony: Celebration = {
  id: "vaidik-vivah",
  name: "Vaidik Vivah",
  description: "Join us as we take seven steps together around the sacred fire.",
  startsAt: "2027-12-05T12:05:00+05:30",
  durationMinutes: 60,
  dressCode: "Maharashtrian Elegance",
  venue: orchid,
};

export const wedding = {
  couple: { bride: "Ananya", groom: "Rohan", brideParents: "", groomParents: "" },
  timeZone: "Asia/Kolkata",
  country: "India",
  // International number, digits only. An empty value opens the recipient picker.
  whatsapp: "",
  soundtrack: "/midnight.mp3",
  welcome: "With the blessings of our families, we invite you to our wedding. From the first splash of haldi to the last dance, we’d love to share every moment with you.",
  menu: "Come hungry for a wedding feast with our favourite Maharashtrian dishes and something sweet. Please tell us about any dietary needs in your RSVP.",
  travel: "The Haldi is in Lonavala and the wedding is in Pune. Please allow time to travel between the two cities.",
  stay: "For a short journey to the wedding, we suggest staying in Baner. Let us know if you’d like help choosing a place nearby.",
  gifts: "Your presence and blessings are the only gifts we wish for.",
  photos: [
    { src: "/art/aisle.webp", position: "50% 50%", alt: "An Indian bride and groom walking under a canopy of ivory flowers" },
    { src: "/art/portrait.webp", position: "50% 30%", alt: "The couple sharing a quiet moment beneath the palace arches" },
    { src: "/art/flowers.webp", position: "50% 50%", alt: "Wedding rings and rose garlands in the glow of a diya" },
  ],
  ceremony,
  events: [
    {
      id: "haldi",
      name: "Haldi Ceremony",
      description: "A little turmeric, a lot of laughter and a very good reason to wear yellow.",
      startsAt: "2027-12-04T18:30:00+05:30",
      durationMinutes: 60,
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
      description: "Gather close for the exchange of garlands and stay for dinner.",
      startsAt: "2027-12-05T18:00:00+05:30",
      durationMinutes: 60,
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

export const eventDate = (iso: string) => formatDate(iso, { dateStyle: "full" });
export const eventTime = (iso: string) =>
  formatDate(iso, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
