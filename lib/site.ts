// ---------------------------------------------------------------------------
// Single source of truth for all business details.
// Edit values here and they update everywhere on the site.
// ---------------------------------------------------------------------------

export const site = {
  name: "Mangalmurti Decorators",
  tagline: "Balloon & Event Decoration",
  // Short one-liner used in the hero + meta description.
  intro:
    "Balloon decorations that turn birthdays, baby showers, weddings and every celebration into a memory — designed and set up across Navi Mumbai.",

  phone: {
    display: "+91 79774 16722",
    // Digits only, with country code, for tel: and wa.me links.
    e164: "917977416722",
  },

  instagram: {
    handle: "mangalmurti_ballon_decorator",
    url: "https://instagram.com/mangalmurti_ballon_decorator",
  },

  address: {
    line1: "C3/006, Sector 7",
    line2: "Ghansoli",
    city: "Navi Mumbai",
    pincode: "400701",
    // Used for the "Get directions" link.
    mapsQuery: "Ghansoli Sector 7, Navi Mumbai 400701",
  },

  serviceArea:
    "Ghansoli, Airoli, Rabale, Kopar Khairane, Vashi & all of Navi Mumbai",
} as const;

export const waLink = (message?: string) =>
  `https://wa.me/${site.phone.e164}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const telLink = `tel:+${site.phone.e164}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.mapsQuery,
)}`;

// The default enquiry message pre-filled when someone taps WhatsApp.
export const defaultWaMessage =
  "Hi Mangalmurti Decorators! I'd like to enquire about decoration for my event.";

export type Service = {
  title: string;
  description: string;
  // Emoji kept only as a decorative gradient glyph inside placeholders,
  // never as a functional UI icon.
  accent: string; // tailwind gradient classes for the placeholder tile
};

export const services: Service[] = [
  {
    title: "Birthday Decorations",
    description:
      "Kids & adults — themed balloon arches, backdrops, cake tables and photo corners.",
    accent: "from-rose-400 to-pink-500",
  },
  {
    title: "Baby Shower & Welcome Baby",
    description:
      "Soft pastel setups, name banners and dreamy backdrops for the new arrival.",
    accent: "from-sky-400 to-indigo-400",
  },
  {
    title: "Anniversary & Romantic Setups",
    description:
      "Room decoration, candlelight corners and heart backdrops for the special day.",
    accent: "from-rose-500 to-red-400",
  },
  {
    title: "Wedding & Engagement",
    description:
      "Stage, entrance and mandap balloon décor to complement your big celebration.",
    accent: "from-amber-400 to-rose-400",
  },
  {
    title: "Corporate & Inaugurations",
    description:
      "Grand openings, launches and office parties with clean, branded setups.",
    accent: "from-teal-400 to-emerald-500",
  },
  {
    title: "Custom Themes",
    description:
      "Have a theme in mind? Share a photo on WhatsApp and we'll recreate it for you.",
    accent: "from-violet-400 to-fuchsia-500",
  },
];

export const highlights = [
  { stat: "500+", label: "Celebrations decorated" },
  { stat: "Same-day", label: "Setup available" },
  { stat: "5★", label: "Loved on Instagram" },
  { stat: "100%", label: "On-time, every time" },
];

export const steps = [
  {
    title: "Tell us your plan",
    description:
      "Call or WhatsApp with your date, venue and theme. Share a reference photo if you have one.",
  },
  {
    title: "Get a quick quote",
    description:
      "We suggest a setup that fits your space and budget, and confirm the details.",
  },
  {
    title: "We set it up",
    description:
      "Our team arrives on time, decorates the venue, and you walk into a picture-perfect celebration.",
  },
];

// Placeholder testimonials — replace with real reviews when ready.
export const testimonials = [
  {
    quote:
      "They transformed our hall for my daughter's first birthday. Guests couldn't stop taking photos!",
    author: "Priya S.",
    context: "1st Birthday, Ghansoli",
  },
  {
    quote:
      "Booked last minute for our anniversary and they still delivered a beautiful room setup. Highly recommend.",
    author: "Rahul & Neha",
    context: "Anniversary, Airoli",
  },
  {
    quote:
      "Professional, punctual and reasonably priced. Did our office inauguration perfectly.",
    author: "Mehta Enterprises",
    context: "Office Inauguration, Vashi",
  },
];
