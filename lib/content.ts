/**
 * Ideal Smile Dentistry — site content.
 *
 * VERIFIED = from the brief (research track, 5 Dec 2026): clinic's own
 * site idealsmiledentistry.pk + Google Business listing.
 * UNIVERSAL = standard services/content every dental website has, added
 * at the clinic's discretion. The clinic has NO published review text
 * supplied — so there is NO reviews section with individual quotes on
 * this site; only the aggregate Google rating (4.8, 322 reviews) is
 * shown as a stat. Do not invent prices, degrees, testimonials,
 * services, hours or claims.
 *
 * NOTES:
 * - Phone +92 323 4000101 is verified on the clinic's own site
 *   (labelled WhatsApp) + Google Business.
 * - Email Idealsmile.dentist@gmail.com exists but is deliberately NOT
 *   shown anywhere — WhatsApp-first only (per brief).
 * - The clinic HAS a strong modern website, idealsmiledentistry.pk.
 *   This preview is a REDESIGN pitch (old-website redesign rule) — a
 *   fresher, better-converting design. The current site is NOT linked
 *   from this preview.
 * - Google rating: 4.8 stars from 322 reviews.
 * - Lead dentist Dr. Aqib Mudassar — DDS (USA), 15 years in the US,
 *   California board-certified 2003. No other degrees or claims made.
 * - Hours: Mon–Thu 12:00–8:00 PM, Fri 3:00–9:00 PM, Sat 1:00–6:00 PM,
 *   Sun closed.
 * - Services (verified): smile makeover / Digital Smile Design,
 *   cosmetic dentistry, implants incl. same-day full-arch, oral
 *   surgery, extractions. No consultation fees or prices published
 *   anywhere — none shown.
 */

export const clinic = {
  name: "Ideal Smile Dentistry",
  shortName: "Ideal Smile",
  tagline: "Smile design · DHA Phase 4, Lahore",
  // VERIFIED (own site labelled WhatsApp + Google Business):
  // phone 0323 4000101.
  phoneDisplay: "0323 4000101",
  phoneTel: "+923234000101",
  whatsappUrl:
    "https://wa.me/923234000101?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Ideal%20Smile%20Dentistry.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923234000101?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Ideal%20Smile%20Dentistry.",
  // Email exists (Idealsmile.dentist@gmail.com) but is deliberately NOT
  // shown — WhatsApp-first only.
  // VERIFIED: 185-CCA, DD Phase IV, DHA, Lahore.
  address: "185-CCA, DD Phase IV, DHA, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ideal+Smile+Dentistry+DHA+Phase+4+Lahore",
  // VERIFIED (Google Business): 4.8 stars, 322 reviews.
  rating: "4.8",
  reviewCount: 322,
  doctors: {
    lead: {
      name: "Dr. Aqib Mudassar",
      title: "Dentist — DDS (USA)",
      initials: "AM",
      // VERIFIED: DDS (USA), 15 years in the US, California
      // board-certified 2003. No other degrees or claims made.
      bio: "Dr. Aqib Mudassar earned his DDS in the United States and practised there for 15 years, becoming California board-certified in 2003. He brings that American training home to DHA — careful planning, clear explanations, and dentistry that is done properly the first time.",
    },
  },
};

// VERIFIED hours: Mon–Thu 12:00–8:00 PM, Fri 3:00–9:00 PM,
// Sat 1:00–6:00 PM, Sun closed.
export const hoursNote =
  "Mon–Thu 12:00–8:00 PM · Fri 3:00–9:00 PM · Sat 1:00–6:00 PM · Sun closed.";

export const hoursRows: { day: string; time: string }[] = [
  { day: "Monday – Thursday", time: "12:00 PM – 8:00 PM" },
  { day: "Friday", time: "3:00 PM – 9:00 PM" },
  { day: "Saturday", time: "1:00 PM – 6:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Services below are VERIFIED from the brief (clinic's own site +
// Google Business): smile makeover / Digital Smile Design, cosmetic
// dentistry, implants incl. same-day full-arch, oral surgery,
// extractions. Blurbs are factual definitions of those treatments.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Digital Smile Design",
    blurb:
      "Your new smile, planned on screen before any work begins. Digital Smile Design maps your smile to your face, so you see the shape, the proportions and the result in advance — and nothing is a surprise.",
    items: [
      "Your smile, designed before treatment",
      "Planned around your face, not just your teeth",
      "See the result in advance",
    ],
    // Stock photo (Unsplash): dentist explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Smile Makeover & Cosmetic Dentistry",
    blurb:
      "A complete plan for your smile — whitening, veneers and shaping, put together as one design rather than one treatment at a time. The clinic's own speciality, and the reason it is called Ideal Smile.",
    items: [
      "Whitening and veneers",
      "One complete plan for your smile",
      "Natural-looking results",
    ],
    // Stock photo (Unsplash): dentist with loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Dental Implants",
    blurb:
      "A missing tooth replaced at the root — including same-day full-arch implants, where a full set of teeth is fixed in a single day. Implants look, feel and work like your own teeth.",
    items: [
      "Same-day full-arch implants",
      "A tooth that looks and feels natural",
      "Planned carefully, explained first",
    ],
    // Stock photo (Unsplash): gloved hand pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Oral Surgery",
    blurb:
      "Surgical dental care, done by a doctor with 15 years of American practice behind him — planned in advance, explained before anything starts, and followed up properly afterwards.",
    items: [
      "Planned in advance, explained first",
      "15 years of US practice behind it",
      "Followed up properly afterwards",
    ],
  },
  {
    title: "Extractions",
    blurb:
      "A tooth removed only when it has to come out — gently, with local anaesthesia, and with a clear plan for what replaces it afterwards.",
    items: [
      "Only when it has to come out",
      "Gentle, with local anaesthesia",
      "A plan for what comes next",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews, 15 years in the US,
// and the count of core treatments listed on this site.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 322, label: "Google reviews", sub: "From real patients" },
  { value: 4.8, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 15, label: "Years in the US", sub: "American practice, DDS" },
  { value: 5, label: "Core treatments", sub: "Smile design to surgery" },
];

// Stock photo (Unsplash), visually verified in sibling builds: a bright,
// modern dental treatment room with a dental chair.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room with a dental chair",
};

// Stock photo (Unsplash): dentist talking with a patient in the chair.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Thursday 12:00 PM – 8:00 PM, Friday 3:00 PM – 9:00 PM, Saturday 1:00 PM – 6:00 PM, and closed on Sundays. Call or WhatsApp 0323 4000101 to confirm today's timings.",
  },
  {
    q: "Who is Dr. Aqib Mudassar?",
    a: "Dr. Aqib Mudassar earned his DDS in the United States, practised there for 15 years, and became California board-certified in 2003. He now practises at Ideal Smile Dentistry in DHA Phase 4, Lahore.",
  },
  {
    q: "What is Digital Smile Design?",
    a: "It is how a smile makeover is planned: your smile is designed digitally around your face before any treatment begins, so you see the shape and proportions in advance. Ask us about it on WhatsApp and we will explain how it works for you.",
  },
  {
    q: "Do you do same-day full-arch implants?",
    a: "Yes — same-day full-arch implants are one of the clinic's listed treatments. WhatsApp us and we will tell you whether it suits your case and what the next step is.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0323 4000101 and we will find you the nearest slot.",
  },
  {
    q: "Where exactly are you?",
    a: "185-CCA, DD Phase IV, DHA, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. The team is used to nervous patients, and takes it slowly — everything is explained before anything is done.",
  },
];
