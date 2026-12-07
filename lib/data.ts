export type SpeedOption = "Same-day" | "Next-day" | "Express";

export const SPEED_OPTIONS: readonly SpeedOption[] = [
  "Same-day",
  "Next-day",
  "Express",
];

export const LOAD_OPTIONS: readonly string[] = [
  "Envelope / document",
  "Small parcel",
  "Large parcel",
  "Multiple parcels",
  "Pallet / freight",
  "Other",
];

export const HERO_CHIPS: readonly string[] = [
  "Same-day",
  "Next-day",
  "Express",
  "Pallet freight",
  "Multi-drop",
];

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly isCta?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Ship now", href: "#quote", isCta: true },
];

export interface StatItem {
  readonly value: string;
  readonly label: string;
}

export const STATS: readonly StatItem[] = [
  { value: "5,000+", label: "Deliveries completed" },
  { value: "99%", label: "Delivered on time" },
  { value: "250+", label: "Business accounts" },
  { value: "UK-wide", label: "Coverage across Britain" },
  { value: "4", label: "Core service levels" },
];

export interface TrustItem {
  readonly title: string;
  readonly subtitle: string;
}

export const TRUST_ITEMS: readonly TrustItem[] = [
  { title: "Fixed price first", subtitle: "Quoted before every booking" },
  { title: "Driver ETA", subtitle: "Sent to you by message" },
  { title: "Proof of delivery", subtitle: "Sent straight away" },
  { title: "Drivers call ahead", subtitle: "Your customers notice" },
];

export type ServiceTone = "light" | "dark";
export type ServiceIconColor = "red" | "light" | "slate";

export interface ServiceItem {
  readonly title: string;
  readonly description: string;
  readonly tone: ServiceTone;
  readonly iconColor: ServiceIconColor;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    title: "Same-day delivery",
    description:
      "Booked in the morning, delivered by evening. Door-to-door across Greater London.",
    tone: "light",
    iconColor: "red",
  },
  {
    title: "Next-day delivery",
    description:
      "Scheduled collection with guaranteed next-working-day delivery anywhere in the UK.",
    tone: "dark",
    iconColor: "light",
  },
  {
    title: "Express direct",
    description:
      "One driver, one job. Your item travels alone and goes straight to the recipient.",
    tone: "light",
    iconColor: "red",
  },
  {
    title: "Pallet and freight",
    description:
      "Palletised and bulky loads moved by van or larger vehicle with tail-lift where needed.",
    tone: "light",
    iconColor: "slate",
  },
  {
    title: "Business accounts",
    description:
      "Regular runs for shops, offices, clinics and agencies, with a single monthly invoice.",
    tone: "dark",
    iconColor: "light",
  },
  {
    title: "Multi-drop routes",
    description:
      "Several stops in one run, planned for the shortest route across the city.",
    tone: "light",
    iconColor: "slate",
  },
];

export interface StepItem {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
}

export const STEPS: readonly StepItem[] = [
  {
    badge: "Step 1",
    title: "Request a quote",
    description:
      "Send us the two postcodes and what you are moving. You get a fixed price, not an estimate.",
  },
  {
    badge: "Step 2",
    title: "We collect",
    description:
      "A driver is assigned and heads to you. You receive their ETA by message.",
  },
  {
    badge: "Step 3",
    title: "It’s delivered",
    description:
      "Delivery is confirmed with a signature or photo, sent straight to your inbox.",
  },
];

export interface ReviewItem {
  readonly quote: string;
  readonly author: string;
  readonly context: string;
}

export const REVIEWS: readonly ReviewItem[] = [
  {
    quote:
      "Same-day parcel collected within the hour and delivered before lunch. Exactly as quoted.",
    author: "Store owner",
    context: "Retail, Camden",
  },
  {
    quote:
      "Reliable for our urgent documents. We send something with them nearly every week.",
    author: "Practice manager",
    context: "Clinic, Marylebone",
  },
  {
    quote:
      "Easy to book, and the driver kept us updated throughout. No chasing needed.",
    author: "Finance assistant",
    context: "Recruitment agency, City of London",
  },
  {
    quote:
      "Clear price up front and proof of delivery sent straight away. Exactly what our office needed.",
    author: "Office manager",
    context: "Finance firm, Canary Wharf",
  },
  {
    quote:
      "The multi-drop service saved us a fortune compared to sending several separate couriers.",
    author: "Founder",
    context: "Online florist, Hackney",
  },
  {
    quote:
      "Friendly drivers who actually call ahead. Our customers notice the difference.",
    author: "Owner",
    context: "Furniture showroom, Wembley",
  },
  {
    quote:
      "Moved three pallets to Manchester overnight without a single problem. Very professional team.",
    author: "Warehouse supervisor",
    context: "Wholesaler, Park Royal",
  },
  {
    quote:
      "Quick to quote, quick to collect. I just message them and it’s sorted.",
    author: "Event coordinator",
    context: "Events company, Shoreditch",
  },
  {
    quote:
      "Urgent parts delivered across London the same afternoon. Kept our production line running.",
    author: "Procurement lead",
    context: "Engineering firm, Croydon",
  },
];

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
  readonly defaultOpen?: boolean;
}

export const FAQS: readonly FaqItem[] = [
  {
    question: "How fast is same-day delivery?",
    answer:
      "Most London jobs are collected within the hour and delivered the same day. Your quote confirms the exact pickup time.",
    defaultOpen: true,
  },
  {
    question: "Do you deliver outside London?",
    answer:
      "Yes. We cover the whole of the UK with next-day delivery, and same-day for longer routes by arrangement.",
    defaultOpen: true,
  },
  {
    question: "What can I send?",
    answer:
      "Documents, parcels, boxed goods and palletised freight. Tell us the size and weight in your quote request and we’ll match the right vehicle.",
  },
  {
    question: "How do I pay?",
    answer:
      "Pay by card or bank transfer once your price is agreed. Business accounts receive a single monthly invoice.",
  },
];
