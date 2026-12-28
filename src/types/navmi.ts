export type EventTypeOption =
  | "Remote-First Workation"
  | "Domestic Corporate Offsite"
  | "International Offsite"
  | "Leadership Retreat"
  | "Team Building & Culture"
  | "MICE & Annual Conference"
  | "Corporate Gifting";

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  title: string;
  location: string;
  participants: string;
  duration: string;
  eventType: EventTypeOption;
  summary: string;
  challenge: string;
  approach: string[];
  outcomes: { label: string; value: string }[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
  image: string;
  imageAlt: string;
}

export interface Glimpse {
  id: string;
  code: string;
  category: "Leadership" | "Culture" | "Coastal" | "Wilderness" | "International";
  title: string;
  location: string;
  durationLabel: string;
  company: string;
  mood: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  indexLabel: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  offsiteTitle: string;
  location: string;
  groupSize: string;
  fullStory: string[];
  takeaway: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  idealFor: string;
  eventType: EventTypeOption;
  iconName:
    | "Compass"
    | "Users"
    | "Crown"
    | "Presentation"
    | "Globe"
    | "Gift";
}

export interface FormatOption {
  id: string;
  label: string;
  title: string;
  duration: string;
  groupSize: string;
  eventType: EventTypeOption;
  description: string;
  highlights: string[];
  priceHint: string;
  image: string;
}

export interface PropertyPick {
  id: string;
  name: string;
  style: string;
  rooms: string;
  rateRange: string;
  bestFor: string;
  highlights: string[];
  image: string;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  picksCount: number;
  tagline: string;
  bestSeason: string;
  driveFrom: string;
  image: string;
  properties: PropertyPick[];
}

export interface BudgetPreset {
  id: string;
  chipLabel: string;
  title: string;
  eventType: EventTypeOption;
  groupSize: string;
  duration: string;
  tier: string;
  perPersonRange: string;
  totalRange: string;
  inclusions: string[];
  recommendedDestinations: string[];
  note: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  location: string;
  tag: string;
  image: string;
}
