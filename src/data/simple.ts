export type Locale = "pl" | "en";

export const CONTACT_EMAIL = "simple.barber.info@gmail.com";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/simple_barbershop_poznan/",
  facebook: "https://www.facebook.com/simplebarberpoz/",
  /** Booksy widget covering all three studios */
  booksy: "https://booksy.com/pl-pl/instant-experiences/widget/126679,204346,332928",
} as const;

export function mailtoHref(subject: string, body?: string) {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${query.join("&")}`;
}

export type ServiceCategory = "haircuts" | "beard" | "combos" | "extras";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: Record<Locale, string>;
  note: Record<Locale, string>;
  duration: string;
  prices: {
    barber?: number;
    top?: number;
    premium?: number;
    flat?: number;
  };
}

export interface ServiceTabMeta {
  id: ServiceCategory;
  index: string;
  title: Record<Locale, string>;
  image: string;
}

export interface BarberProfile {
  id: string;
  name: string;
  tier: "Premium Barber" | "Top Barber" | "Barber";
  branchId: "bukowska" | "marcelin" | "katowicka";
  branchName: string;
  specialty: Record<Locale, string>;
  image: string;
  imageAlt: Record<Locale, string>;
}

export interface LocationItem {
  id: "bukowska" | "marcelin" | "katowicka";
  index: string;
  name: Record<Locale, string>;
  district: string;
  address: string;
  phone: string;
  phoneHref: string;
  rating: string;
  reviewsCount: Record<Locale, string>;
  hours: Record<Locale, string>;
  booksyUrl: string;
  mapsUrl: string;
  note: Record<Locale, string>;
  heroImage: string;
  loungeImage: string;
  loungeNote: Record<Locale, string>;
  mapCoord: { x: number; y: number };
}

export interface PromoItem {
  id: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  code?: string;
  badge: Record<Locale, string>;
}

export interface AppSlideItem {
  id: string;
  index: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  screenTag: string;
  screenMetric: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  branch: string;
  date: Record<Locale, string>;
  quote: Record<Locale, string>;
}

export const SERVICE_TABS: ServiceTabMeta[] = [
  {
    id: "haircuts",
    index: "01",
    title: { pl: "Strzyżenia", en: "Haircuts" },
    image: "/assets/images/editorial/gallery-fade.jpg",
  },
  {
    id: "beard",
    index: "02",
    title: { pl: "Broda i golenie", en: "Beard & Shave" },
    image: "/assets/images/editorial/barber-3.jpg",
  },
  {
    id: "combos",
    index: "03",
    title: { pl: "Kompleksy", en: "Combos" },
    image: "/assets/images/editorial/gallery-interior.jpg",
  },
  {
    id: "extras",
    index: "04",
    title: { pl: "Pielęgnacja", en: "Grooming" },
    image: "/assets/images/editorial/gallery-tools.jpg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "haircut",
    category: "haircuts",
    name: { pl: "Strzyżenie męskie", en: "Men's Haircut" },
    note: {
      pl: "Konsultacja, mycie, cięcie dopasowane do kształtu głowy, stylizacja",
      en: "Consultation, wash, tailored scissor & clipper cut, practical styling",
    },
    duration: "45 min",
    prices: { barber: 80, top: 100, premium: 120 },
  },
  {
    id: "boys-haircut",
    category: "haircuts",
    name: { pl: "Strzyżenie chłopca (4–11 lat)", en: "Boy's Haircut (4–11 y.o.)" },
    note: {
      pl: "Spokojne, dokładne cięcie dla młodszych klientów",
      en: "Patient, clean cut tailored for younger clients",
    },
    duration: "35 min",
    prices: { barber: 70, top: 80, premium: 90 },
  },
  {
    id: "clipper-cut",
    category: "haircuts",
    name: { pl: "Strzyżenie maszynką (1 długość)", en: "Clipper Cut (1 guard)" },
    note: {
      pl: "Jedna długość na całej głowie, precyzyjne wykończenie konturów",
      en: "Uniform single-guard cut with clean hairline detailing",
    },
    duration: "25 min",
    prices: { flat: 60 },
  },
  {
    id: "beard-trim",
    category: "beard",
    name: { pl: "Strzyżenie brody", en: "Beard Trim" },
    note: {
      pl: "Modelowanie kształtu, kontur brzytwą, gorący ręcznik i pielęgnacja skóry",
      en: "Shape & proportion work, razor edge finish, hot towel & skin care",
    },
    duration: "30 min",
    prices: { flat: 60 },
  },
  {
    id: "beard-grey-blending",
    category: "beard",
    name: { pl: "Odsiwianie brody", en: "Beard Grey Blending" },
    note: {
      pl: "Wyrównanie koloru zarostu w chłodnym, naturalnym tonie",
      en: "Even, natural-toned pigment balance for facial hair",
    },
    duration: "20 min",
    prices: { flat: 60 },
  },
  {
    id: "haircut-beard",
    category: "combos",
    name: { pl: "Strzyżenie + broda", en: "Haircut + Beard" },
    note: {
      pl: "Pełny pakiet: włosy, geometria brody, gorący ręcznik, kontur brzytwą",
      en: "Complete session: haircut, beard geometry, hot towel, straight-razor line-up",
    },
    duration: "75 min",
    prices: { barber: 120, top: 145, premium: 170 },
  },
  {
    id: "father-son",
    category: "combos",
    name: { pl: "Ojciec + Syn", en: "Father + Son" },
    note: {
      pl: "Dwie równoległe wizyty lub jedna sesja z wybranym barberem",
      en: "Two back-to-back or parallel cuts with your chosen barber",
    },
    duration: "80 min",
    prices: { barber: 140, top: 170, premium: 200 },
  },
  {
    id: "hair-grey-blending",
    category: "extras",
    name: { pl: "Odsiwianie włosów", en: "Hair Grey Blending" },
    note: {
      pl: "Naturalne tonowanie siwizny bez efektu odrostu",
      en: "Subtle tonal blending with a natural grow-out",
    },
    duration: "25 min",
    prices: { flat: 60 },
  },
  {
    id: "black-mask",
    category: "extras",
    name: {
      pl: "Oczyszczanie twarzy — czarna maska",
      en: "Facial Cleansing — Black Mask",
    },
    note: {
      pl: "Głębokie oczyszczenie porów i odświeżenie skóry twarzy",
      en: "Deep pore cleansing and matte skin refresh",
    },
    duration: "25 min",
    prices: { flat: 60 },
  },
  {
    id: "waxing",
    category: "extras",
    name: { pl: "Woskowanie — 1 strefa", en: "Waxing — 1 zone" },
    note: {
      pl: "Nos, uszy lub brwi — szybki i precyzyjny zabieg",
      en: "Nose, ears, or brows — quick, clean removal",
    },
    duration: "10 min",
    prices: { flat: 20 },
  },
  {
    id: "eye-patches",
    category: "extras",
    name: { pl: "Płatki pod oczy", en: "Under-Eye Patches" },
    note: {
      pl: "Chłodzące płatki redukujące zmęczenie podczas strzyżenia",
      en: "Cooling hydro-patches applied during your cut",
    },
    duration: "15 min",
    prices: { flat: 20 },
  },
];

export const BARBERS: BarberProfile[] = [
  {
    id: "tomasz-kowalczyk",
    name: "Tomasz Kowalczyk",
    tier: "Premium Barber",
    branchId: "katowicka",
    branchName: "Katowicka 55B",
    specialty: {
      pl: "Cięcia nożyczkowe · Edukator SIMPLE Academy",
      en: "Scissor architecture · SIMPLE Academy Lead",
    },
    image: "/assets/images/editorial/barber-1.jpg",
    imageAlt: {
      pl: "Tomasz Kowalczyk — Premium Barber w SIMPLE Katowicka",
      en: "Tomasz Kowalczyk — Premium Barber at SIMPLE Katowicka",
    },
  },
  {
    id: "artem-melnyk",
    name: "Artem Melnyk",
    tier: "Top Barber",
    branchId: "bukowska",
    branchName: "Bukowska 78",
    specialty: {
      pl: "Klasyczne formy · Średnie i długie włosy",
      en: "Classic structure · Medium & longer hair",
    },
    image: "/assets/images/editorial/barber-2.jpg",
    imageAlt: {
      pl: "Artem Melnyk — Top Barber w SIMPLE Bukowska",
      en: "Artem Melnyk — Top Barber at SIMPLE Bukowska",
    },
  },
  {
    id: "marek-zielinski",
    name: "Marek Zieliński",
    tier: "Premium Barber",
    branchId: "marcelin",
    branchName: "Marcelin · Świerzawska 4",
    specialty: {
      pl: "Geometria brody · Kontur brzytwą",
      en: "Beard geometry · Straight-razor detailing",
    },
    image: "/assets/images/editorial/barber-3.jpg",
    imageAlt: {
      pl: "Marek Zieliński — Premium Barber w SIMPLE Marcelin",
      en: "Marek Zieliński — Premium Barber at SIMPLE Marcelin",
    },
  },
  {
    id: "dawid-nowak",
    name: "Dawid Nowak",
    tier: "Top Barber",
    branchId: "bukowska",
    branchName: "Bukowska 78",
    specialty: {
      pl: "Skin fade · Nowoczesne krótkie formy",
      en: "Skin fades · Sharp short silhouettes",
    },
    image: "/assets/images/editorial/barber-4.jpg",
    imageAlt: {
      pl: "Dawid Nowak — Top Barber w SIMPLE Bukowska",
      en: "Dawid Nowak — Top Barber at SIMPLE Bukowska",
    },
  },
];

export const LOCATIONS: LocationItem[] = [
  {
    id: "bukowska",
    index: "01",
    name: { pl: "Bukowska", en: "Bukowska" },
    district: "Grunwald / Jeżyce",
    address: "ul. Bukowska 78, 60-396 Poznań",
    phone: "+48 786 677 659",
    phoneHref: "tel:+48786677659",
    rating: "5.0 ★",
    reviewsCount: { pl: "4 700+ opinii", en: "4,700+ reviews" },
    hours: { pl: "Pon–Nd 09:00–21:00", en: "Mon–Sun 09:00–21:00" },
    booksyUrl: "https://simplebarber.booksy.com/",
    mapsUrl: "https://maps.google.com/?q=Bukowska+78,+Poznan",
    note: {
      pl: "Darmowy parking przy lokalu · 8 stanowisk",
      en: "Free on-site parking · 8 chairs",
    },
    heroImage: "/assets/images/editorial/gallery-interior.jpg",
    loungeImage: "/assets/images/editorial/hero-craft.jpg",
    loungeNote: {
      pl: "Przestronna strefa betonowo-stalowa na Grunwaldzie. Espresso speciality, 8 stanowisk i szybki wjazd z ulicy Bukowskiej.",
      en: "Spacious concrete-and-steel studio in Grunwald. Speciality espresso, 8 stations, and direct access from Bukowska.",
    },
    mapCoord: { x: 34, y: 45 },
  },
  {
    id: "marcelin",
    index: "02",
    name: { pl: "Marcelin", en: "Marcelin" },
    district: "Marcelin",
    address: "ul. Świerzawska 4, 60-321 Poznań",
    phone: "+48 512 184 961",
    phoneHref: "tel:+48512184961",
    rating: "5.0 ★",
    reviewsCount: { pl: "5 000+ opinii", en: "5,000+ reviews" },
    hours: { pl: "Pon–Nd 09:00–21:00", en: "Mon–Sun 09:00–21:00" },
    booksyUrl: "https://simplebarber2.booksy.com/",
    mapsUrl: "https://maps.google.com/?q=Swierzawska+4,+Poznan",
    note: {
      pl: "Strefa biurowa Business Garden · Wygodny dojazd",
      en: "Next to Business Garden · Easy parking access",
    },
    heroImage: "/assets/images/editorial/gallery-fade.jpg",
    loungeImage: "/assets/images/editorial/gallery-tools.jpg",
    loungeNote: {
      pl: "Salon zaprojektowany pod szybkie wizyty przed pracą lub po spotkaniach w Business Garden. Cisza, światło dzienne i bezproblemowy parking.",
      en: "Designed for punctual sessions before work or between meetings at Business Garden. Natural daylight and effortless parking.",
    },
    mapCoord: { x: 20, y: 54 },
  },
  {
    id: "katowicka",
    index: "03",
    name: {
      pl: "Katowicka (Barbershop & Academy)",
      en: "Katowicka (Barbershop & Academy)",
    },
    district: "Rataje / Malta",
    address: "ul. Katowicka 55B, 61-131 Poznań",
    phone: "+48 789 659 655",
    phoneHref: "tel:+48789659655",
    rating: "5.0 ★",
    reviewsCount: { pl: "5 000+ opinii", en: "5,000+ reviews" },
    hours: { pl: "Pon–Nd 09:00–21:00", en: "Mon–Sun 09:00–21:00" },
    booksyUrl: "https://simplebarber3.booksy.com/",
    mapsUrl: "https://maps.google.com/?q=Katowicka+55B,+Poznan",
    note: {
      pl: "Salon główny + sala szkoleniowa SIMPLE Academy",
      en: "Flagship barbershop + SIMPLE Academy training studio",
    },
    heroImage: "/assets/images/editorial/academy-session.jpg",
    loungeImage: "/assets/images/editorial/gallery-interior.jpg",
    loungeNote: {
      pl: "Nasz flagowy salon nad Maltą oraz siedziba SIMPLE Academy. Miejsce, gdzie powstają autorskie techniki cięcia nożyczkowego.",
      en: "Our flagship studio near Malta Lake and home to SIMPLE Academy, where our signature scissor techniques are taught.",
    },
    mapCoord: { x: 74, y: 56 },
  },
];

export const PROMOS: PromoItem[] = [
  {
    id: "first-cut",
    title: {
      pl: "-20% na pierwszą wizytę",
      en: "-20% on your first haircut",
    },
    subtitle: {
      pl: "Dla nowych gości w dowolnym z trzech salonów SIMPLE w Poznaniu.",
      en: "For first-time guests across all three SIMPLE studios in Poznań.",
    },
    code: "SIMPLE20",
    badge: { pl: "Nowy klient", en: "New guest" },
  },
  {
    id: "first-care",
    title: {
      pl: "-20% na pierwszy zabieg pielęgnacji twarzy",
      en: "-20% on first facial grooming",
    },
    subtitle: {
      pl: "Czarna maska i gorący ręcznik jako dodatek do strzyżenia lub brody.",
      en: "Black mask & hot towel ritual paired with any haircut or beard trim.",
    },
    badge: { pl: "Pielęgnacja", en: "Grooming" },
  },
  {
    id: "birthday",
    title: {
      pl: "-15% zniżki w tygodniu urodzinowym",
      en: "-15% birthday week privilege",
    },
    subtitle: {
      pl: "Ważne 3 dni przed i 3 dni po dacie urodzin po okazaniu dokumentu.",
      en: "Valid 3 days before and after your birthday with a valid ID.",
    },
    badge: { pl: "Urodziny", en: "Birthday" },
  },
  {
    id: "student",
    title: {
      pl: "Strefa studencka -15% pn–czw",
      en: "Student rate -15% Mon–Thu",
    },
    subtitle: {
      pl: "Strzyżenie w godzinach 09:00–15:00 z ważną legitymacją studencką.",
      en: "Haircuts between 09:00–15:00 with a valid student ID card.",
    },
    badge: { pl: "Student", en: "Student" },
  },
  {
    id: "review-gift",
    title: {
      pl: "Prezent za opinię na Google Maps",
      en: "Gift for a Google Maps review",
    },
    subtitle: {
      pl: "Pokaż opinię w recepcji i odbierz darmowe woskowanie lub płatki pod oczy.",
      en: "Show your review at the front desk for complimentary waxing or eye patches.",
    },
    badge: { pl: "Opinia", en: "Review" },
  },
];

export const APP_SLIDES: AppSlideItem[] = [
  {
    id: "all-branches",
    index: "01",
    title: { pl: "Wszystkie salony w jednym miejscu", en: "All 3 studios in one place" },
    subtitle: {
      pl: "Bukowska, Marcelin i Katowicka — sprawdzaj wolne terminy na żywo.",
      en: "Bukowska, Marcelin & Katowicka — live chair availability.",
    },
    screenTag: "3 STUDIOS · POZNAŃ",
    screenMetric: "09:00 – 21:00",
  },
  {
    id: "fast-booking",
    index: "02",
    title: { pl: "Szybka rezerwacja w 20 sekund", en: "20-second online booking" },
    subtitle: {
      pl: "Wybierz poziom barbera, usługę i godzinę bez telefonów.",
      en: "Pick your barber tier, service, and slot without calling.",
    },
    screenTag: "BOOKSY SYNC",
    screenMetric: "3 CLICKS",
  },
  {
    id: "loyalty",
    index: "03",
    title: { pl: "Zniżki i promocje dla stałych gości", en: "Member-only promos & perks" },
    subtitle: {
      pl: "Powiadomienia o wolnych okienkach i sezonowych pakietach.",
      en: "Instant alerts for last-minute slots and seasonal bundles.",
    },
    screenTag: "SIMPLE CLUB",
    screenMetric: "-20% FIRST",
  },
  {
    id: "gift-balance",
    index: "04",
    title: { pl: "Karty podarunkowe pod ręką", en: "Digital gift card wallet" },
    subtitle: {
      pl: "Przechowuj elektroniczne vouchery i sprawdzaj saldo wizyt.",
      en: "Store digital gift cards and check remaining balance anytime.",
    },
    screenTag: "GIFT BALANCE",
    screenMetric: "250 PLN",
  },
  {
    id: "reminders",
    index: "05",
    title: { pl: "Inteligentne przypomnienia", en: "Smart visit reminders" },
    subtitle: {
      pl: "Automatyczne przypomnienie o wizycie i rekomendacja kolejnego cięcia.",
      en: "Timely visit alerts and suggested 3-week maintenance cadence.",
    },
    screenTag: "CALENDAR",
    screenMetric: "5.0 ★ RATED",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Michał S.",
    branch: "Bukowska 78",
    date: { pl: "Booksy · Zweryfikowana wizyta", en: "Booksy · Verified visit" },
    quote: {
      pl: "Wchodzę, mówię dwa zdania i za 45 minut wychodzę z fryzurą, która układa się sama przez kolejne cztery tygodnie. Zero zbędnej gadki, pełen konkret.",
      en: "Walk in, say two sentences, and 45 minutes later walk out with a cut that holds its shape for a month. No small-talk pressure, just precision.",
    },
  },
  {
    id: "r2",
    author: "Jakub W.",
    branch: "Katowicka 55B",
    date: { pl: "Booksy · Zweryfikowana wizyta", en: "Booksy · Verified visit" },
    quote: {
      pl: "Najbardziej powtarzalny poziom w Poznaniu. Niezależnie od tego, czy siadam u Top Barbera czy Premium — linia brody i przejście są zawsze równe co do milimetra.",
      en: "The most consistent barbershop in Poznań. Whether I book Top or Premium, the fade transition and beard line are razor-even every single time.",
    },
  },
  {
    id: "r3",
    author: "Daniel K.",
    branch: "Marcelin · Świerzawska 4",
    date: { pl: "Google · Zweryfikowana opinia", en: "Google · Verified review" },
    quote: {
      pl: "Świetna organizacja, punktualność, darmowy parking pod drzwiami i otwarte w niedziele. Dobra kawa w cenie i czysta, spokojna przestrzeń.",
      en: "Punctual, organized, free parking outside, and open on Sundays. Good espresso included and a calm, clean room.",
    },
  },
];

export const ACADEMY_COURSES = [
  {
    id: "foundation",
    index: "01",
    duration: { pl: "4 tygodnie · 120h", en: "4 weeks · 120h" },
    price: "6 500 PLN",
    title: { pl: "Barber od zera", en: "Foundation Barbering" },
    summary: {
      pl: "Kompleksowy kurs startowy na prawdziwych modelach: anatomia głowy, praca nożyczkami, fade oraz podstawy geometrii brody.",
      en: "Complete beginner intensive on live models: cranial anatomy, scissor work, fades, and beard geometry fundamentals.",
    },
  },
  {
    id: "scissor-fade",
    index: "02",
    duration: { pl: "5 dni · 40h", en: "5 days · 40h" },
    price: "2 900 PLN",
    title: { pl: "Geometria & Skin Fade", en: "Geometry & Skin Fade" },
    summary: {
      pl: "Zaawansowane szkolenie dla praktykujących barberów: płynne przejścia bez widocznych linii i naturalne odrastanie formy.",
      en: "Advanced workshop for working barbers: seamless transitions and cuts engineered to grow out cleanly.",
    },
  },
  {
    id: "beard-razor",
    index: "03",
    duration: { pl: "2 dni · 16h", en: "2 days · 16h" },
    price: "1 600 PLN",
    title: { pl: "Broda, rytuał & brzytwa", en: "Beard & Straight Razor" },
    summary: {
      pl: "Precyzyjne modelowanie zarostu pod kształt żuchwy, praca z gorącym ręcznikiem oraz bezpieczne golenie konturu brzytwą.",
      en: "Precision beard architecture matched to jawline structure, hot-towel rituals, and straight-razor detailing.",
    },
  },
];

export const VACANCY_ROLES = [
  {
    id: "barber",
    slug: "/vacancies/barber",
    index: "01",
    title: { pl: "Barber / Top Barber", en: "Barber / Top Barber" },
    branch: { pl: "Bukowska · Marcelin · Katowicka", en: "Bukowska · Marcelin · Katowicka" },
    comp: { pl: "50% + napiwki", en: "50% + tips" },
    summary: {
      pl: "Szukamy osób z minimum rocznym doświadczeniem za fotelem lub absolwentów SIMPLE Academy gotowych na pełne obłożenie.",
      en: "For barbers with 1+ year behind the chair or SIMPLE Academy graduates ready for a full book.",
    },
  },
  {
    id: "administrator",
    slug: null,
    index: "02",
    title: { pl: "Administrator Salonu", en: "Studio Administrator" },
    branch: { pl: "Bukowska 78 / Katowicka 55B", en: "Bukowska 78 / Katowicka 55B" },
    comp: { pl: "5 200 – 6 400 PLN netto", en: "5,200 – 6,400 PLN net" },
    summary: {
      pl: "Zarządzanie kalendarzem Booksy, powitanie gości, kawa speciality oraz dbanie o rytm i estetykę studia.",
      en: "Managing the Booksy schedule, welcoming guests, speciality coffee service, and keeping studio standards sharp.",
    },
  },
  {
    id: "manager",
    slug: null,
    index: "03",
    title: { pl: "Dyrektor / Manager", en: "Studio Manager" },
    branch: { pl: "Poznań · Sieć SIMPLE", en: "Poznań · SIMPLE Network" },
    comp: { pl: "Podstawa + % od obrotu", en: "Base + % of revenue" },
    summary: {
      pl: "Prowadzenie zespołu 8–12 osób, kontrola jakości usług, rekrutacja oraz wyniki operacyjne punktu.",
      en: "Leading a team of 8–12 specialists, quality assurance, hiring, and studio P&L performance.",
    },
  },
];

export const FRANCHISE_TIERS = [
  {
    id: "poznan",
    label: { pl: "Poznań / Aglomeracja", en: "Poznań / Metro" },
    investment: "180 000 PLN",
    royalty: "5%",
    payback: "14–18",
    chairs: "6–8",
  },
  {
    id: "regional",
    label: { pl: "Miasta 200k+", en: "Cities 200k+" },
    investment: "220 000 PLN",
    royalty: "5%",
    payback: "16–22",
    chairs: "8–10",
  },
];

export const COPY = {
  pl: {
    nav: {
      branches: "salony",
      certificates: "karty podarunkowe",
      franchise: "franczyza",
      academy: "akademia",
      vacancies: "kariera",
      about: "o nas",
      bookOnline: "Zarezerwuj",
      menuOpen: "Menu",
      menuClose: "Zamknij",
    },
    hero: {
      title: "MĘSKIE STRZYŻENIE BEZ ZBĘDNYCH SŁÓW",
      subtitle: "w Poznaniu · 3 lokalizacje · 5.0 ★",
      promoLine: "pierwsze strzyżenie -20% dla nowych gości",
      cta: "Zarezerwuj",
    },
    services: {
      title: "USŁUGI",
      regionActive: "POZNAŃ",
      regionSecond: "3 STUDIA",
      tierBarber: "Barber",
      tierTop: "Top Barber",
      tierPremium: "Premium Barber",
      tierFlat: "Stała cena",
      tooltipBarber: "Precyzyjne cięcie według standardu SIMPLE, 1–2 lata doświadczenia.",
      tooltipTop: "Doświadczony specjalista, zaawansowane formy i geometria brody.",
      tooltipPremium: "Edukator lub lider zespołu, najbardziej złożone fryzury.",
    },
    certificates: {
      title: "KARTY PODARUNKOWE",
      subtitle: "Elegancki prezent bez zgadywania — wersja cyfrowa w 2 minuty lub fizyczna w salonie.",
      cta: "Wybierz kartę",
    },
    app: {
      title: "POBIERZ NASZĄ\nAPLIKACJĘ",
      appStore: "App Store",
      googlePlay: "Google Play",
    },
    promos: {
      title: "WŁĄCZ ZNIŻKĘ",
      copyCode: "Kod:",
    },
    academyStrip: {
      kicker: "SIMPLE ACADEMY · KATOWICKA 55B",
      title: "SIMPLE ACADEMY",
      cta: "Zobacz kursy",
    },
    branches: {
      title: "SALONY W POBLIŻU",
      searchPlaceholder: "Wpisz dzielnicę lub ulicę",
      noResults: "Brak salonów pasujących do wyszukiwania.",
      cityLabel: "POZNAŃ",
      listToggle: "LISTA",
      mapToggle: "MAPA",
      openBranch: "Zobacz salon",
      book: "Zarezerwuj",
      directions: "Dojazd",
      river: "WARTA",
      mapHint: "Kliknij punkt, aby wybrać salon",
    },
    footer: {
      topFranchise: "FRANCZYZA",
      topCertificates: "KARTY PODARUNKOWE",
      topFeedback: "KONTAKT",
      topVacancies: "KARIERA",
      hours: "codziennie 09:00 – 21:00",
      writeOwner: "napisz do właściciela",
      qualityControl: "kontrola jakości",
      offer: "regulamin",
      privacy: "polityka prywatności",
      credit: "SIMPLE Barbershop Poznań",
    },
    booking: {
      title: "Rezerwacja online",
      subtitle: "Wybierz salon w Poznaniu, aby przejść bezpośrednio do kalendarza Booksy.",
      close: "Zamknij",
      forBarber: "Wybrany specjalista:",
      chooseBranch: "Wybierz lokalizację",
      goToBooksy: "Otwórz kalendarz Booksy",
      callPrefix: "Lub zadzwoń:",
    },
  },
  en: {
    nav: {
      branches: "locations",
      certificates: "gift cards",
      franchise: "franchise",
      academy: "academy",
      vacancies: "careers",
      about: "about",
      bookOnline: "Book now",
      menuOpen: "Menu",
      menuClose: "Close",
    },
    hero: {
      title: "MEN'S GROOMING WITHOUT SMALL TALK",
      subtitle: "in Poznań · 3 studios · 5.0 ★",
      promoLine: "first haircut -20% for new guests",
      cta: "Book now",
    },
    services: {
      title: "SERVICES",
      regionActive: "POZNAŃ",
      regionSecond: "3 STUDIOS",
      tierBarber: "Barber",
      tierTop: "Top Barber",
      tierPremium: "Premium Barber",
      tierFlat: "Flat rate",
      tooltipBarber: "Clean execution to SIMPLE standards, 1–2 years behind the chair.",
      tooltipTop: "Senior specialist for tailored silhouettes and beard geometry.",
      tooltipPremium: "Lead educator or senior master for complex scissor architecture.",
    },
    certificates: {
      title: "GIFT CERTIFICATES",
      subtitle: "A sharp gift with zero guesswork — digital delivery in 2 minutes or physical card in-studio.",
      cta: "Choose certificate",
    },
    app: {
      title: "DOWNLOAD OUR\nMOBILE APP",
      appStore: "App Store",
      googlePlay: "Google Play",
    },
    promos: {
      title: "ACTIVATE DISCOUNT",
      copyCode: "Code:",
    },
    academyStrip: {
      kicker: "SIMPLE ACADEMY · KATOWICKA 55B",
      title: "SIMPLE ACADEMY",
      cta: "Explore courses",
    },
    branches: {
      title: "STUDIOS NEARBY",
      searchPlaceholder: "Search district or street",
      noResults: "No studios match your search.",
      cityLabel: "POZNAŃ",
      listToggle: "LIST",
      mapToggle: "MAP",
      openBranch: "View studio",
      book: "Book now",
      directions: "Directions",
      river: "WARTA",
      mapHint: "Select a pin to inspect studio",
    },
    footer: {
      topFranchise: "FRANCHISE",
      topCertificates: "GIFT CARDS",
      topFeedback: "CONTACT",
      topVacancies: "CAREERS",
      hours: "daily 09:00 – 21:00",
      writeOwner: "message the owner",
      qualityControl: "quality control",
      offer: "terms",
      privacy: "privacy policy",
      credit: "SIMPLE Barbershop Poznań",
    },
    booking: {
      title: "Online Booking",
      subtitle: "Choose a Poznań studio to open live Booksy availability.",
      close: "Close",
      forBarber: "Selected specialist:",
      chooseBranch: "Select studio",
      goToBooksy: "Open Booksy calendar",
      callPrefix: "Or call:",
    },
  },
} as const;
