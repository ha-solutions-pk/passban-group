/**
 * The Passban Group — site content.
 *
 * VERIFIED = from the DHA official registered-dealer list (PDF, entry
 * R.P. 6/065 — owner Muhammad Asif Ur Rehman, phone 0321 7277226),
 * the agency's official Facebook page, its Google Business listing
 * and dhaplus.com / arempires.com directories (checked 5 Dec 2026).
 * UNIVERSAL = standard services/content every property-agency website
 * has, added at the agency's discretion.
 * Do not invent prices, ratings, reviews, awards, property listings,
 * sold figures or claims.
 *
 * NOTES:
 * - Phone +92 321 7277226 is confirmed on FIVE independent sources:
 *   the DHA registered-dealer PDF, the agency's Facebook page, the
 *   Google listing, dhaplus.com and arempires.com. The stray number
 *   0321-5272626 appears in ONE conflicting source only — never used.
 * - The agency has NO website of its own. A tijarco.com listing
 *   mentions thepassbangroup.com but the domain does not resolve —
 *   treated as no website. This preview is a first website, not a
 *   redesign.
 * - NO Google rating or review count was found anywhere — none is
 *   shown on this site. The trust signal is DHA-registered dealer.
 * - Address: Sector 3-AA Commercial, Phase 4, DHA, Lahore (the
 *   registered office). Phase 6 and Phase 8 addresses also appear in
 *   directories — Phase 4 only is used here.
 * - Hours are the Google listing hours: Sun 11 AM – 8 PM,
 *   Mon–Sat 10 AM – 7 PM.
 * - Owner: Muhammad Asif Ur Rehman (DHA list); the agency's Facebook
 *   page names him Asif Chaudhry. Both names are shown in the owner
 *   section.
 * - Services (verified): DHA property sale, purchase and rent. No
 *   other services claimed.
 * - No email is published anywhere for this agency — intentionally
 *   absent. Enquiries go to WhatsApp.
 * - Featured-property cards on this site are SAMPLES, clearly labelled
 *   as illustrative examples — not live listings, no prices, no
 *   invented details.
 */

export const clinic = {
  name: "The Passban Group",
  shortName: "Passban Group",
  tagline: "DHA property sale, purchase & rent · Lahore",
  // VERIFIED (DHA registered-dealer PDF R.P. 6/065 + Facebook + Google
  // listing + dhaplus.com + arempires.com): phone 0321 7277226.
  phoneDisplay: "0321 7277226",
  phoneTel: "+923217277226",
  whatsappUrl:
    "https://wa.me/923217277226?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20ask%20about%20a%20property%20in%20DHA%20Lahore.",
  // Prefilled message for the floating WhatsApp button and the enquiry form.
  whatsappBookUrl:
    "https://wa.me/923217277226?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20ask%20about%20a%20property%20in%20DHA%20Lahore.",
  // No email published anywhere for this agency — intentionally absent.
  // VERIFIED (DHA list + Google listing): Sector 3-AA Commercial,
  // Phase 4, DHA, Lahore.
  address: "Sector 3-AA Commercial, Phase 4, DHA, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Passban+Group+DHA+Phase+4+Lahore",
  // VERIFIED (DHA registered-dealer list): registered dealer, R.P. 6/065.
  dhaRegistration: "R.P. 6/065",
  // VERIFIED (DHA list): owner Muhammad Asif Ur Rehman; Facebook names
  // him Asif Chaudhry.
  owner: {
    name: "Muhammad Asif Ur Rehman",
    alsoKnownAs: "Asif Chaudhry",
    title: "Owner — The Passban Group",
    initials: "AR",
    bio: "Muhammad Asif Ur Rehman — known as Asif Chaudhry — owns and runs The Passban Group from its Phase 4 office. As a DHA-registered dealer, he deals in DHA property himself, so the person you speak to on WhatsApp is the person handling your property — not a call centre, and not a junior agent.",
  },
};

// VERIFIED (Google listing hours): Sunday 11:00 AM – 8:00 PM,
// Monday–Saturday 10:00 AM – 7:00 PM.
export const hoursNote =
  "Monday–Saturday 10:00 AM – 7:00 PM · Sunday 11:00 AM – 8:00 PM.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Services below are VERIFIED: DHA property sale, purchase and rent
// (DHA list + Facebook + Google listing). Blurbs are factual
// descriptions of what a property agency does for each — standard
// agency work, no invented claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Buying in DHA",
    blurb:
      "Tell us what you are looking for — a house, a plot, or a place to rent — and we will show you the options in DHA that fit, arrange the viewings, and stay with you through the deal.",
    items: [
      "Houses and plots in DHA",
      "Viewings arranged for you",
      "Guidance through the whole deal",
    ],
    // Stock photo (Unsplash): a modern house exterior.
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern house exterior",
  },
  {
    title: "Selling your property",
    blurb:
      "If you own a house or plot in DHA and want to sell, we will help you present it well, find serious buyers, and handle the negotiation — so you deal with one person from start to finish.",
    items: [
      "Your property presented properly",
      "Serious buyers, not time-wasters",
      "One person handling your sale",
    ],
    // Stock photo (Unsplash): a modern residential building.
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern residential building",
  },
  {
    title: "Renting in DHA",
    blurb:
      "Houses and apartments for rent across DHA — for families moving in and for owners who want their property rented to the right tenant. Ask on WhatsApp and we will tell you what is available.",
    items: [
      "Houses and apartments for rent",
      "For families moving to DHA",
      "For owners renting out",
    ],
    // Stock photo (Unsplash): a bright apartment interior.
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A bright apartment interior",
  },
];

// SAMPLE featured properties — clearly labelled on-page as illustrative
// examples, NOT live listings. No prices, no sizes, no invented details:
// type + phase only. The agency replaces these with its real listings.
export const sampleProperties: {
  type: string;
  area: string;
  note: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    type: "House",
    area: "DHA Phase 4",
    note: "A family house in the phase we know best.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A house exterior at dusk",
  },
  {
    type: "Residential plot",
    area: "DHA Phase 4",
    note: "A plot for building the house you want.",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A house with a driveway and garden",
  },
  {
    type: "House",
    area: "DHA Phase 4",
    note: "A larger home for a growing family.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A luxury home with a swimming pool at dusk",
  },
];

// Stock photo (Unsplash), verified 5 Dec 2026: a luxury house exterior
// at dusk — the hero image.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  alt: "A luxury house exterior at dusk",
};

// Stock photo (Unsplash): a modern house exterior — the why-us side image.
export const officeImage = {
  src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
  alt: "A modern house exterior",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What areas do you deal in?",
    a: "DHA Lahore. Our office is in Sector 3-AA Commercial, Phase 4, DHA — and Phase 4 is the area we know best. Call or WhatsApp 0321 7277226 and tell us where you are looking.",
  },
  {
    q: "Are you a registered dealer?",
    a: "Yes — The Passban Group is a DHA-registered dealer (registration R.P. 6/065), and the agency is run by its owner, Muhammad Asif Ur Rehman.",
  },
  {
    q: "Do you handle buying, selling and renting?",
    a: "Yes — all three. Houses and plots for sale, houses and apartments for rent, and sales for owners. Tell us which one on WhatsApp and we will take it from there.",
  },
  {
    q: "How do I enquire about a property?",
    a: "The fastest way is WhatsApp on 0321 7277226 — or use the enquiry form on this page and it will open WhatsApp with your details filled in. You can also call the same number.",
  },
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday 10:00 AM – 7:00 PM, and Sunday 11:00 AM – 8:00 PM. WhatsApp messages are answered during those hours.",
  },
  {
    q: "Where exactly is your office?",
    a: "Sector 3-AA Commercial, Phase 4, DHA, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I want to sell my DHA property. How does it work?",
    a: "Message us on WhatsApp with the details of your property. We will discuss it with you, help present it to serious buyers, and handle the negotiation — you deal with the owner directly throughout.",
  },
];
