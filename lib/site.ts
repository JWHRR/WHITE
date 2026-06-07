// Central brand / contact configuration.
// Update these values to match the live business details.

export const site = {
  name: "White",
  fullName: "White — Coffee House & Restaurant",
  tagline: "A quiet place above the sea of Sidi Bou Said",
  description:
    "White is a luxury aesthetic café in Sidi Bou Said, Tunisia — white walls, Mediterranean blue and the slow warmth of the coast. Coffee house, brunch and restaurant.",
  location: {
    village: "Sidi Bou Said",
    city: "Tunis",
    country: "Tunisia",
    // Replace with the exact address when available.
    address: "Sidi Bou Said, Tunis, Tunisia",
    mapsQuery: "White Coffee House Sidi Bou Said Tunisia",
  },
  hours: [
    { day: "Monday — Thursday", time: "08:00 — 23:00" },
    { day: "Friday — Saturday", time: "08:00 — 00:00" },
    { day: "Sunday", time: "08:00 — 23:00" },
  ],
  // Replace placeholders with the real handles / numbers.
  social: {
    instagram: "https://www.instagram.com/white.sidibousaid",
    instagramHandle: "@white.sidibousaid",
    // International format without + or spaces, e.g. 216XXXXXXXX
    whatsapp: "21600000000",
    whatsappDisplay: "+216 00 000 000",
    email: "hello@white-sidibousaid.com",
  },
  currency: "TND",
} as const;
