export type Locale = "hu" | "ro";

export interface RoomCopy {
  id: "room-1" | "room-2" | "room-3";
  name: string;
  capacity: string;
  beds: string;
}

export interface AttractionCopy {
  name: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  alternateLocale: Locale;
  alternateLabel: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    rooms: string;
    prices: string;
    gallery: string;
    contact: string;
    enquire: string;
    skip: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  enquiry: {
    title: string;
    intro: string;
    name: string;
    contact: string;
    arrival: string;
    departure: string;
    guests: string;
    stayType: string;
    wholeHouse: string;
    room1: string;
    room2: string;
    room3: string;
    message: string;
    submit: string;
    formFallback: string;
    whatsapp: string;
    call: string;
    minNightsError: string;
    requiredError: string;
    seasonNote: string;
    mailSubject: string;
  };
  rooms: {
    title: string;
    intro: string;
    bathroom: string;
    enquire: string;
    items: RoomCopy[];
  };
  wholeHouse: {
    title: string;
    text: string;
    cta: string;
  };
  amenities: {
    title: string;
    items: string[];
  };
  pricing: {
    title: string;
    season: string;
    rateLabel: string;
    rate: string;
    minStay: string;
    discountsTitle: string;
    discounts: string[];
    timesTitle: string;
    times: string[];
    availability: string;
    calendarTitles: string[];
  };
  reviews: {
    title: string;
    intro: string;
    sourceLabel: string;
  };
  gallery: {
    title: string;
    intro: string;
  };
  attractions: {
    localTitle: string;
    localIntro: string;
    local: AttractionCopy[];
    nearbyTitle: string;
    nearbyIntro: string;
    nearby: AttractionCopy[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    addressLines: string[];
    phoneLabel: string;
    emailLabel: string;
    maps: string;
    call: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
  sticky: {
    label: string;
  };
}
