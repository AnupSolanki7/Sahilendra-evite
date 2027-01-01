export type Venue = {
  name: string;
  city: string;
  address: string;
  mapUrl: string;
  embedUrl?: string;
};

export type Celebration = {
  id: string;
  name: string;
  description: string;
  // An ISO date alone means that no exact time has been announced.
  startsAt: string;
  endsAt?: string;
  timeLabel?: string;
  locationLabel?: string;
  onwards?: boolean;
  venue?: Venue;
};

const venue: Venue = {
  name: "Lakshmi Garden",
  city: "Mira Road (East)",
  address: "Near Rasaj Building, Seven Square School and MBMC Garden, Mira Road (East), Thane, Maharashtra – 401107, India.",
  mapUrl: "https://share.google/AuZGVv18fJtNC07fu",
  embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.7296434361974!2d72.8649926!3d19.2941198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b1912c95832b%3A0xcf1f290f005b0d93!2sMaa%20Laxmi%20Garden!5e0!3m2!1sen!2sin!4v1798692928037!5m2!1sen!2sin",
};

const varmalaTime = "2027-01-25T19:00:00+05:30";

// The invitation, countdown and Save the Date all start at guest arrival.
const arrival = {
  id: "guest-welcome",
  name: "Guest Welcome",
  description: "Join us as we begin our wedding celebrations.",
  startsAt: "2027-01-25T18:00:00+05:30",
  endsAt: varmalaTime,
  onwards: true,
  venue,
} satisfies Celebration;

const events: Celebration[] = [
  arrival,
  {
    id: "varmala",
    name: "Varmala Ceremony",
    description: "Witness the exchange of garlands as we begin our journey together.",
    startsAt: varmalaTime,
    venue,
  },
  {
    id: "vaidik-vivah",
    name: "Vaidik Vivah",
    description: "Join us for the sacred rituals and seven steps around the holy fire.",
    startsAt: "2027-01-26T00:00:00+05:30",
    onwards: true,
    venue,
  },
  {
    id: "vidai",
    name: "Vidai",
    description: "A heartfelt farewell and the beginning of a beautiful new chapter.",
    startsAt: "2027-01-26",
    timeLabel: "Morning",
    venue,
  },
];

function homeCelebration(side: "Bride" | "Groom", date: string) {
  return { side, startsAt: `${date}T18:00:00+05:30`, locationLabel: "At home" };
}

export const wedding = {
  couple: {
    groom: {
      name: "Shailendra",
      fullName: "Shailendra Kumar Gupta",
      parents: "Son of Mr. Anil Kumar Gupta & Mrs. Sangeeta Gupta",
      hometown: "Singhapur, Saripur, Bhadohi",
      blessing: "May Lord Vishnu, bearer of the Garuda emblem, the lotus-eyed Lord Hari, bestow auspiciousness upon us.",
    },
    bride: {
      name: "Shweta",
      fullName: "Shweta Gupta",
      parents: "Daughter of Mr. Mukesh Gupta & Mrs. Reena Gupta",
      hometown: "Kalichabad, Azamgarh",
      blessing: "Salutations to Goddess Narayani, the embodiment of auspiciousness, fulfiller of all purposes, protector and divine Mother Gauri.",
    },
  },
  timeZone: "Asia/Kolkata",
  // International number, digits only. An empty value opens the recipient picker.
  whatsapp: "917039788051",
  soundtrack: "/audio/rabba-intro.mp3",
  invocation: "Shri Ganeshaya Namah",
  welcome: "With the divine blessings of Maa Vindhyavasini, Baba Vishwanath Ji and Maa Annapurna Ji, and the love of our families, we invite you to celebrate our wedding. From the first splash of Haldi to the sacred seven steps, we would love to share every moment with you.",
  menu: "Join us for a delightful multi-cuisine wedding feast and sweet treats.",
  closing: "Two hearts, two families, one beautiful beginning. Thank you for being part of our special day.",
  families: "the Gupta families",
  photos: [
    { src: "/photos/sunset.webp", position: "50% 92%", alt: "Shweta and Shailendra leaning close in the setting sun" },
    { src: "/photos/golden-hour.webp", position: "54% 50%", alt: "The couple walking hand in hand through sunlit grass" },
    { src: "/photos/retriever.webp", position: "50% 40%", alt: "Shailendra and Shweta laughing together with a golden retriever" },
    { src: "/photos/picnic.webp", position: "50% 50%", alt: "Shailendra photographing Shweta at a lakeside picnic" },
    { src: "/photos/lakeside.webp", position: "50% 92%", alt: "Shweta holding a bouquet and leading Shailendra by the hand beside the lake" },
    { src: "/photos/meadow.webp", position: "50% 88%", alt: "The couple lying together in tall meadow grass" },
  ],
  arrival,
  events,
  preWedding: [
    {
      id: "haldi",
      name: "Haldi",
      description: "A little turmeric, a lot of laughter and a beautiful celebration in pastels.",
      theme: "A Celebration in Pastels",
      dressCode: "Pastel yellow, pastel orange, pastel pink and white.",
      colours: [
        { name: "Pastel yellow", hex: "#F9E28C" },
        { name: "Pastel orange", hex: "#F8BD91" },
        { name: "Pastel pink", hex: "#F3B9CF" },
        { name: "White", hex: "#FFFDF5" },
      ],
      dates: [
        homeCelebration("Bride", "2027-01-23"),
        homeCelebration("Groom", "2027-01-24"),
      ],
    },
    {
      id: "mehendi",
      name: "Mehendi",
      description: "Let the colours of the peacock and the artistry of henna bring our celebrations to life.",
      theme: "Shades of the Peacock",
      dressCode: "Suggested shades include royal blue, emerald green, teal, turquoise and purple.",
      colours: [
        { name: "Royal blue", hex: "#2449A4" },
        { name: "Emerald green", hex: "#087B50" },
        { name: "Teal", hex: "#007F83" },
        { name: "Turquoise", hex: "#42C9C7" },
        { name: "Purple", hex: "#75449B" },
      ],
      dates: [
        homeCelebration("Bride", "2027-01-24"),
        homeCelebration("Groom", "2027-01-24"),
      ],
    },
  ],
};

const { groom, bride } = wedding.couple;
export const coupleName = `${groom.name} & ${bride.name}`;
export const initials = [groom.name[0], bride.name[0]];

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", {
    ...options,
    timeZone: wedding.timeZone,
  }).format(new Date(iso));
}

export const eventDate = (iso: string) => formatDate(iso, { dateStyle: "full" });
export const eventTime = (iso: string) =>
  formatDate(iso, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
export const preWeddingTime = (iso: string) => `${eventTime(iso)} onwards`;

// Keep a separate reminder for each family, even when the times coincide.
export const calendarEvents: Celebration[] = [
  ...wedding.preWedding.flatMap(event => event.dates.map(({ side, startsAt, locationLabel }) => ({
    id: event.id + "-" + side.toLowerCase(),
    name: `${event.name} · ${side}’s Side`,
    startsAt,
    locationLabel,
    description: `${preWeddingTime(startsAt)}\n${event.description}\n${event.theme} — ${event.dressCode}`,
  }))),
  ...wedding.events,
];
