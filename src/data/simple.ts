export type Locale = "pl" | "en";

type Localized = Record<Locale, string>;

export const CONTACT_EMAIL = "simple.barber.info@gmail.com";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/simple_barbershop_poznan/",
  facebook: "https://www.facebook.com/simplebarberpoz/",
  /** Booksy widget covering all three barbershops */
  booksy: "https://booksy.com/pl-pl/instant-experiences/widget/126679,204346,332928",
} as const;

export function mailtoHref(subject: string, body?: string) {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${query.join("&")}`;
}

/** Gift card amounts in PLN */
export const GIFT_AMOUNTS = [150, 250, 350, 500, 750, 1000] as const;

export type ServiceCategory = "haircuts" | "beard" | "combos" | "extras";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: Localized;
  note: Localized;
  duration: string;
  /** One number means the same price at every level */
  prices: number | Record<BarberLevel, number>;
}

export type BarberLevel = "barber" | "top" | "premium";

export interface ServiceTabMeta {
  id: ServiceCategory;
  index: string;
  title: Localized;
  image: string;
  imagePosition: string;
}

export interface BarberProfile {
  id: string;
  name: string;
  tier: "Premium Barber" | "Top Barber" | "Barber";
  branchId: "bukowska" | "marcelin" | "katowicka";
  branchName: string;
  specialty: Localized;
  image: string;
  imageAlt: Localized;
}

export interface LocationItem {
  id: "bukowska" | "marcelin" | "katowicka";
  index: string;
  name: string;
  district: string;
  address: string;
  phone: string;
  phoneHref: string;
  rating: Localized;
  hours: Localized;
  booksyUrl: string;
  mapsUrl: string;
  note: Localized;
  heroImage: string;
  heroImageAlt: Localized;
  loungeImage: string;
  loungeImageAlt: Localized;
  loungeNote: Localized;
  /** Position on poznan-map.svg, in percent of its width and height */
  mapCoord: { x: number; y: number; label: "right" | "below" };
}

export interface PromoItem {
  id: string;
  value: string;
  title: Localized;
  terms: Localized;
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
    image: "/assets/images/editorial/hero-craft.jpg",
    imagePosition: "36% 50%",
  },
  {
    id: "beard",
    index: "02",
    title: { pl: "Broda", en: "Beard" },
    image: "/assets/images/editorial/barber-3.jpg",
    imagePosition: "55% 30%",
  },
  {
    id: "combos",
    index: "03",
    title: { pl: "Pakiety", en: "Packages" },
    image: "/assets/images/editorial/gallery-interior.jpg",
    imagePosition: "60% 60%",
  },
  {
    id: "extras",
    index: "04",
    title: { pl: "Pielęgnacja", en: "Grooming" },
    image: "/assets/images/editorial/gallery-tools.jpg",
    imagePosition: "35% 50%",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "haircut",
    category: "haircuts",
    name: { pl: "Strzyżenie męskie", en: "Men's haircut" },
    note: {
      pl: "Konsultacja, mycie, cięcie dopasowane do kształtu głowy, stylizacja",
      en: "Consultation, wash, a cut shaped to your head, styling",
    },
    duration: "45 min",
    prices: { barber: 80, top: 100, premium: 120 },
  },
  {
    id: "boys-haircut",
    category: "haircuts",
    name: { pl: "Strzyżenie chłopca (4–11 lat)", en: "Boy's haircut (ages 4–11)" },
    note: {
      pl: "Spokojne, dokładne strzyżenie dla młodszych klientów",
      en: "A calm, careful cut for younger clients",
    },
    duration: "35 min",
    prices: { barber: 70, top: 80, premium: 90 },
  },
  {
    id: "clipper-cut",
    category: "haircuts",
    name: { pl: "Strzyżenie maszynką, 1 długość", en: "Clipper cut, one length" },
    note: {
      pl: "Jedna długość na całej głowie, równo wykończone kontury",
      en: "One length all over with a clean hairline",
    },
    duration: "25 min",
    prices: 60,
  },
  {
    id: "beard-trim",
    category: "beard",
    name: { pl: "Strzyżenie brody", en: "Beard trim" },
    note: {
      pl: "Modelowanie kształtu, kontur brzytwą, gorący ręcznik i pielęgnacja skóry",
      en: "Shaping, razor line-up, hot towel and skin care",
    },
    duration: "30 min",
    prices: 60,
  },
  {
    id: "beard-grey-blending",
    category: "beard",
    name: { pl: "Odsiwianie brody", en: "Beard grey blending" },
    note: {
      pl: "Wyrównanie koloru zarostu w chłodnym, naturalnym tonie",
      en: "Evens out the colour in a cool, natural tone",
    },
    duration: "20 min",
    prices: 60,
  },
  {
    id: "haircut-beard",
    category: "combos",
    name: { pl: "Strzyżenie + broda", en: "Haircut + beard" },
    note: {
      pl: "Strzyżenie włosów i brody, gorący ręcznik, kontur brzytwą",
      en: "Haircut, beard trim, hot towel and razor line-up",
    },
    duration: "75 min",
    prices: { barber: 120, top: 145, premium: 170 },
  },
  {
    id: "father-son",
    category: "combos",
    name: { pl: "Ojciec + syn", en: "Father + son" },
    note: {
      pl: "Dwa strzyżenia: równolegle lub jedno po drugim u wybranego barbera",
      en: "Two haircuts, side by side or one after the other with your chosen barber",
    },
    duration: "80 min",
    prices: { barber: 140, top: 170, premium: 200 },
  },
  {
    id: "hair-grey-blending",
    category: "extras",
    name: { pl: "Odsiwianie włosów", en: "Hair grey blending" },
    note: {
      pl: "Naturalne tonowanie siwizny bez efektu odrostu",
      en: "Subtle toning of grey hair that grows out without a visible line",
    },
    duration: "25 min",
    prices: 60,
  },
  {
    id: "black-mask",
    category: "extras",
    name: { pl: "Oczyszczanie twarzy, czarna maska", en: "Black mask facial" },
    note: {
      pl: "Głębokie oczyszczenie porów i odświeżenie skóry",
      en: "Deep pore cleansing that refreshes the skin",
    },
    duration: "25 min",
    prices: 60,
  },
  {
    id: "waxing",
    category: "extras",
    name: { pl: "Woskowanie, 1 strefa", en: "Waxing, one area" },
    note: { pl: "Nos, uszy lub brwi", en: "Nose, ears or brows" },
    duration: "10 min",
    prices: 20,
  },
  {
    id: "eye-patches",
    category: "extras",
    name: { pl: "Płatki pod oczy", en: "Under-eye patches" },
    note: {
      pl: "Chłodzące płatki, które nakładamy podczas strzyżenia",
      en: "Cooling patches applied during your haircut",
    },
    duration: "15 min",
    prices: 20,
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
      pl: "Strzyżenie nożyczkami, edukator SIMPLE Academy",
      en: "Scissor cuts, SIMPLE Academy educator",
    },
    image: "/assets/images/editorial/barber-1.jpg",
    imageAlt: {
      pl: "Tomasz Kowalczyk, Premium Barber w salonie Katowicka",
      en: "Tomasz Kowalczyk, Premium Barber at Katowicka",
    },
  },
  {
    id: "artem-melnyk",
    name: "Artem Melnyk",
    tier: "Top Barber",
    branchId: "bukowska",
    branchName: "Bukowska 78",
    specialty: {
      pl: "Klasyczne fryzury, średnie i długie włosy",
      en: "Classic cuts, medium and long hair",
    },
    image: "/assets/images/editorial/barber-2.jpg",
    imageAlt: {
      pl: "Artem Melnyk, Top Barber w salonie Bukowska",
      en: "Artem Melnyk, Top Barber at Bukowska",
    },
  },
  {
    id: "marek-zielinski",
    name: "Marek Zieliński",
    tier: "Premium Barber",
    branchId: "marcelin",
    branchName: "Marcelin, Świerzawska 4",
    specialty: {
      pl: "Modelowanie brody, kontur brzytwą",
      en: "Beard shaping, razor line-ups",
    },
    image: "/assets/images/editorial/barber-3.jpg",
    imageAlt: {
      pl: "Marek Zieliński, Premium Barber w salonie Marcelin",
      en: "Marek Zieliński, Premium Barber at Marcelin",
    },
  },
  {
    id: "dawid-nowak",
    name: "Dawid Nowak",
    tier: "Top Barber",
    branchId: "bukowska",
    branchName: "Bukowska 78",
    specialty: {
      pl: "Skin fade, krótkie nowoczesne fryzury",
      en: "Skin fades, short modern cuts",
    },
    image: "/assets/images/editorial/barber-4.jpg",
    imageAlt: {
      pl: "Dawid Nowak, Top Barber w salonie Bukowska",
      en: "Dawid Nowak, Top Barber at Bukowska",
    },
  },
];

export const LOCATIONS: LocationItem[] = [
  {
    id: "bukowska",
    index: "01",
    name: "Bukowska",
    district: "Grunwald / Jeżyce",
    address: "ul. Bukowska 78, 60-396 Poznań",
    phone: "786 677 659",
    phoneHref: "tel:+48786677659",
    rating: { pl: "5,0 ★ · 4 700+ opinii", en: "5.0 ★ · 4,700+ reviews" },
    hours: { pl: "codziennie 09:00–21:00", en: "daily 09:00–21:00" },
    booksyUrl: "https://simplebarber.booksy.com/",
    mapsUrl: "https://maps.google.com/?q=Bukowska+78,+Poznan",
    note: {
      pl: "Darmowy parking przy lokalu, 8 stanowisk",
      en: "Free parking on site, 8 chairs",
    },
    heroImage: "/assets/images/editorial/gallery-interior.jpg",
    heroImageAlt: {
      pl: "Wnętrze salonu: fotele barberskie przy betonowej ścianie",
      en: "Barbershop interior: barber chairs by a concrete wall",
    },
    loungeImage: "/assets/images/editorial/hero-craft.jpg",
    loungeImageAlt: {
      pl: "Barber strzyże klienta nożyczkami",
      en: "A barber cutting a client's hair with scissors",
    },
    loungeNote: {
      pl: "Przestronny salon z betonu i stali na Grunwaldzie. Dobre espresso, 8 stanowisk i wjazd na parking prosto z ulicy Bukowskiej.",
      en: "A spacious concrete and steel barbershop in Grunwald. Good espresso, 8 chairs and parking you enter straight from Bukowska Street.",
    },
    mapCoord: { x: 35.34, y: 45.61, label: "right" },
  },
  {
    id: "marcelin",
    index: "02",
    name: "Marcelin",
    district: "Marcelin",
    address: "ul. Świerzawska 4, 60-321 Poznań",
    phone: "512 184 961",
    phoneHref: "tel:+48512184961",
    rating: { pl: "5,0 ★ · 5 000+ opinii", en: "5.0 ★ · 5,000+ reviews" },
    hours: { pl: "codziennie 09:00–21:00", en: "daily 09:00–21:00" },
    booksyUrl: "https://simplebarber2.booksy.com/",
    mapsUrl: "https://maps.google.com/?q=Swierzawska+4,+Poznan",
    note: {
      pl: "Obok Business Garden, wygodny dojazd",
      en: "Next to Business Garden, easy to reach by car",
    },
    heroImage: "/assets/images/editorial/gallery-fade.jpg",
    heroImageAlt: {
      pl: "Barber wykańcza skin fade maszynką",
      en: "A barber finishing a skin fade with clippers",
    },
    loungeImage: "/assets/images/editorial/gallery-tools.jpg",
    loungeImageAlt: {
      pl: "Nożyczki, grzebień i brzytwa na kamiennym blacie",
      en: "Scissors, comb and razor on a stone counter",
    },
    loungeNote: {
      pl: "Wygodny przed pracą i po spotkaniach w Business Garden. Cisza, światło dzienne i łatwe parkowanie.",
      en: "Handy before work or after meetings at Business Garden. Quiet, full of daylight and easy to park at.",
    },
    mapCoord: { x: 19.98, y: 49.83, label: "below" },
  },
  {
    id: "katowicka",
    index: "03",
    name: "Katowicka",
    district: "Rataje / Malta",
    address: "ul. Katowicka 55B, 61-131 Poznań",
    phone: "789 659 655",
    phoneHref: "tel:+48789659655",
    rating: { pl: "5,0 ★ · 5 000+ opinii", en: "5.0 ★ · 5,000+ reviews" },
    hours: { pl: "codziennie 09:00–21:00", en: "daily 09:00–21:00" },
    booksyUrl: "https://simplebarber3.booksy.com/",
    mapsUrl: "https://maps.google.com/?q=Katowicka+55B,+Poznan",
    note: {
      pl: "Salon główny i sala szkoleniowa SIMPLE Academy",
      en: "Our main barbershop and the SIMPLE Academy classroom",
    },
    heroImage: "/assets/images/background.jpg",
    heroImageAlt: {
      pl: "Salon przy Katowickiej 55B wieczorem: podświetlony szyld i widok na stanowiska przez witrynę",
      en: "The barbershop at Katowicka 55B in the evening: a lit sign and the chairs seen through the window",
    },
    loungeImage: "/assets/images/editorial/academy-session.jpg",
    loungeImageAlt: {
      pl: "Szkolenie w SIMPLE Academy: instruktor pokazuje cięcie dwóm kursantom",
      en: "A SIMPLE Academy class: an instructor shows a cut to two students",
    },
    loungeNote: {
      pl: "Nasz największy adres nad Maltą i siedziba SIMPLE Academy. W jednym miejscu strzyżemy i uczymy barberów.",
      en: "Our main address near Lake Malta and the home of SIMPLE Academy. We cut hair and train barbers under one roof.",
    },
    mapCoord: { x: 80.01, y: 54.41, label: "below" },
  },
];

export const PROMOS: PromoItem[] = [
  {
    id: "first-cut",
    value: "−20%",
    title: { pl: "Pierwsza wizyta", en: "First visit" },
    terms: {
      pl: "Dla nowych gości, z kodem SIMPLE20",
      en: "For new guests, with code SIMPLE20",
    },
  },
  {
    id: "first-care",
    value: "−20%",
    title: { pl: "Pierwszy zabieg pielęgnacji twarzy", en: "First facial treatment" },
    terms: {
      pl: "Jako dodatek do strzyżenia włosów lub brody",
      en: "When added to a haircut or beard trim",
    },
  },
  {
    id: "birthday",
    value: "−15%",
    title: { pl: "Tydzień urodzin", en: "Birthday week" },
    terms: {
      pl: "3 dni przed urodzinami i 3 dni po, z dokumentem",
      en: "3 days before and after your birthday, with ID",
    },
  },
  {
    id: "student",
    value: "−15%",
    title: { pl: "Studenci", en: "Students" },
    terms: {
      pl: "Strzyżenie pn.–czw. 09:00–15:00, z ważną legitymacją",
      en: "Haircuts Mon–Thu 09:00–15:00, with a valid student ID",
    },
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
    duration: { pl: "4 tygodnie, 120 h", en: "4 weeks, 120 h" },
    price: 6500,
    title: { pl: "Barber od zera", en: "Barbering from scratch" },
    summary: {
      pl: "Kurs dla początkujących: praca nożyczkami, fade i podstawy modelowania brody. Ćwiczysz na żywych modelach.",
      en: "A beginner course: scissor work, fades and the basics of beard shaping. You practise on live models.",
    },
  },
  {
    id: "scissor-fade",
    index: "02",
    duration: { pl: "5 dni, 40 h", en: "5 days, 40 h" },
    price: 2900,
    title: { pl: "Forma i skin fade", en: "Shape and skin fade" },
    summary: {
      pl: "Szkolenie dla pracujących barberów: płynne przejścia bez widocznych linii i fryzury, które ładnie odrastają.",
      en: "For working barbers: smooth transitions with no visible lines, and cuts that grow out well.",
    },
  },
  {
    id: "beard-razor",
    index: "03",
    duration: { pl: "2 dni, 16 h", en: "2 days, 16 h" },
    price: 1600,
    title: { pl: "Broda i brzytwa", en: "Beard and straight razor" },
    summary: {
      pl: "Modelowanie zarostu pod kształt żuchwy, praca z gorącym ręcznikiem i bezpieczne golenie konturu brzytwą.",
      en: "Shaping a beard to the jawline, working with hot towels and safe razor line-ups.",
    },
  },
] as const;

export interface VacancyRole {
  id: "barber" | "administrator";
  title: Localized;
  pay: Localized;
  summary: Localized;
  image: string;
  imagePosition?: string;
  imageAlt: Localized;
  benefits: Record<Locale, string[]>;
  requirements: Record<Locale, string[]>;
}

export const VACANCY_ROLES: VacancyRole[] = [
  {
    id: "barber",
    title: { pl: "Barber", en: "Barber" },
    pay: { pl: "Stabilne zarobki od 5 000 PLN", en: "Stable pay from PLN 5,000" },
    summary: {
      pl: "Cotygodniowe wypłaty, regularne szkolenia i\u00a0wsparcie mentora.",
      en: "Weekly pay, regular training and a mentor by your side.",
    },
    image: "/assets/images/editorial/barber-1.jpg",
    imagePosition: "50% 20%",
    imageAlt: { pl: "Barber z zespołu SIMPLE", en: "A barber from the SIMPLE team" },
    benefits: {
      pl: [
        "Stabilne zarobki od 5 000 PLN",
        "Cotygodniowe wypłaty",
        "Życzliwe i\u00a0wyrozumiałe kierownictwo",
        "Rozwój zawodowy i\u00a0osobisty",
        "Regularne szkolenia i\u00a0wsparcie mentora",
        "Wesoły zespół bez snobizmu",
        "Integracje, imprezy firmowe i\u00a0silne środowisko zawodowe",
        "Pomoc w\u00a0legalizacji dla obcokrajowców",
      ],
      en: [
        "Stable pay from PLN 5,000",
        "Weekly pay",
        "Kind and understanding management",
        "Career and personal growth",
        "Regular training and mentoring",
        "A cheerful team without snobbery",
        "Team building, company events and a strong professional community",
        "Help with legalisation for foreigners",
      ],
    },
    requirements: {
      pl: [
        "Szanujesz i\u00a0doceniasz współpracowników",
        "Lubisz ludzi",
        "Bierzesz odpowiedzialność za swoją pracę",
        "Codziennie przekraczasz własne oczekiwania",
        "Stawiasz dyscyplinę na pierwszym miejscu",
        "Dbasz o\u00a0klientów",
        "Chcesz rozwijać się zawodowo",
      ],
      en: [
        "You respect and value your colleagues",
        "You like people",
        "You take responsibility for your work",
        "You exceed your own expectations every day",
        "You put discipline first",
        "You take care of clients",
        "You want to grow professionally",
      ],
    },
  },
  {
    id: "administrator",
    title: { pl: "Administrator", en: "Administrator" },
    pay: { pl: "Stabilne zarobki od 4 000 PLN", en: "Stable pay from PLN 4,000" },
    summary: {
      pl: "Regularne wypłaty, elastyczny grafik i\u00a0karta MultiSport.",
      en: "Regular pay, flexible hours and a MultiSport card.",
    },
    image: "/assets/images/editorial/gallery-interior.jpg",
    imageAlt: {
      pl: "Wnętrze salonu: fotele barberskie przy betonowej ścianie",
      en: "Barbershop interior: barber chairs by a concrete wall",
    },
    benefits: {
      pl: [
        "Stabilne zarobki od 4 000 PLN",
        "Regularne wypłaty",
        "Życzliwe i\u00a0wyrozumiałe kierownictwo",
        "Wesoły zespół bez snobizmu",
        "Integracje i\u00a0imprezy firmowe",
        "Pomoc w\u00a0legalizacji dla obcokrajowców",
        "Karta MultiSport",
        "Elastyczny grafik pracy",
      ],
      en: [
        "Stable pay from PLN 4,000",
        "Regular pay",
        "Kind and understanding management",
        "A cheerful team without snobbery",
        "Team building and company events",
        "Help with legalisation for foreigners",
        "MultiSport card",
        "Flexible working hours",
      ],
    },
    requirements: {
      pl: [
        "Lubisz ludzi",
        "Szanujesz i\u00a0doceniasz współpracowników",
        "Nie marudzisz z\u00a0byle powodu",
        "Bierzesz odpowiedzialność za swoją pracę",
        "Codziennie przekraczasz własne oczekiwania",
        "Stawiasz dyscyplinę na pierwszym miejscu",
        "Dbasz o\u00a0klientów",
        "Chcesz rozwijać się zawodowo",
      ],
      en: [
        "You like people",
        "You respect and value your colleagues",
        "You don't complain over little things",
        "You take responsibility for your work",
        "You exceed your own expectations every day",
        "You put discipline first",
        "You take care of clients",
        "You want to grow professionally",
      ],
    },
  },
];

export const COPY = {
  pl: {
    nav: {
      home: "SIMPLE Barbershop, strona główna",
      primary: "Menu główne",
      secondary: "Menu dodatkowe",
      branches: "salony",
      services: "usługi i ceny",
      certificates: "karty podarunkowe",
      academy: "akademia",
      vacancies: "kariera",
      about: "o nas",
      menuOpen: "menu",
      menuClose: "zamknij",
      switchLocale: "English version",
      quickAccess: "Szybki dostęp",
      quickBranches: "salony",
      quickBook: "rezerwuj",
    },
    book: "Zarezerwuj",
    hero: {
      title: "Męskie strzyżenie bez\u00a0zbędnych słów",
      imageAlt:
        "Salon SIMPLE przy Katowickiej 55B wieczorem: podświetlony szyld i widok na stanowiska przez witrynę",
      places: "Bukowska, Marcelin, Katowicka.",
      subtitle: "3 salony w\u00a0Poznaniu, codziennie",
      promoBefore: "Pierwsza wizyta",
      promoAfter: "z\u00a0kodem SIMPLE20",
    },
    services: {
      title: "Usługi i\u00a0ceny",
      levels: "Poziom barbera",
      priceHeader: "Cena w\u00a0PLN",
      levelNotes: {
        barber: "1–2 lata doświadczenia",
        top: "zaawansowane formy, modelowanie brody",
        premium: "edukator lub lider zespołu",
      },
    },
    gift: {
      title: "Karta podarunkowa",
      text: "Na dowolną usługę w\u00a0każdym z\u00a0trzech salonów. Cyfrowa lub fizyczna, ważna 12\u00a0miesięcy.",
      amounts: "Kwota karty w PLN",
      order: "Zamów e-mailem",
      design: "wybierz wygląd karty",
      subject: "Karta podarunkowa",
      visit: "albo kup w\u00a0salonie",
    },
    promos: { title: "Zniżki" },
    academy: {
      text: "Kursy barberskie przy Katowickiej 55B: barber od zera, skin fade, broda i\u00a0brzytwa. Praktyka na żywych modelach.",
      cta: "Zobacz kursy",
      imageAlt: "Szkolenie w SIMPLE Academy: instruktor pokazuje cięcie dwóm kursantom",
    },
    branches: {
      title: "Nasze salony",
      searchPlaceholder: "Wpisz dzielnicę lub ulicę",
      noResults: "Nie mamy salonu pod tym adresem.",
      showAll: "Pokaż wszystkie salony",
      cityLabel: "Poznań",
      view: "Widok salonów",
      list: "Lista",
      map: "Mapa",
      choose: "Wybierz salon",
      mapLabel: "Mapa salonów SIMPLE w Poznaniu",
      mapHint: "Kliknij punkt, aby wybrać salon",
      openBranch: "Strona salonu",
      directions: "Dojazd",
      phone: "Telefon",
      hours: "Godziny",
      rating: "Ocena",
    },
    footer: {
      contact: "Kontakt",
      hours: "codziennie 09:00–21:00",
      follow: "Obserwuj",
      terms: "regulamin",
      privacy: "polityka prywatności",
    },
    booking: {
      title: "Wybierz salon",
      subtitle: "Wolne terminy zobaczysz w\u00a0kalendarzu Booksy.",
      close: "zamknij",
      call: "Wolisz zadzwonić?",
    },
  },
  en: {
    nav: {
      home: "SIMPLE Barbershop, home page",
      primary: "Main menu",
      secondary: "Secondary menu",
      branches: "locations",
      services: "services & prices",
      certificates: "gift cards",
      academy: "academy",
      vacancies: "careers",
      about: "about us",
      menuOpen: "menu",
      menuClose: "close",
      switchLocale: "Wersja polska",
      quickAccess: "Quick access",
      quickBranches: "locations",
      quickBook: "book",
    },
    book: "Book now",
    hero: {
      title: "Men's haircuts without the\u00a0small talk",
      imageAlt:
        "The SIMPLE barbershop at Katowicka 55B in the evening: a lit sign and the chairs seen through the window",
      places: "Bukowska, Marcelin, Katowicka.",
      subtitle: "3 barbershops in Poznań, open daily",
      promoBefore: "First visit",
      promoAfter: "with code SIMPLE20",
    },
    services: {
      title: "Services and prices",
      levels: "Barber level",
      priceHeader: "Price in PLN",
      levelNotes: {
        barber: "1–2 years of experience",
        top: "advanced cuts, beard shaping",
        premium: "educator or team leader",
      },
    },
    gift: {
      title: "Gift card",
      text: "For any service at any of our three barbershops. Digital or physical, valid for 12\u00a0months.",
      amounts: "Gift card amount in PLN",
      order: "Order by email",
      design: "choose a card design",
      subject: "Gift card",
      visit: "or buy one in person",
    },
    promos: { title: "Discounts" },
    academy: {
      text: "Barber courses at Katowicka 55B: barbering from scratch, skin fades, beard and razor. Practice on live models.",
      cta: "See courses",
      imageAlt: "A SIMPLE Academy class: an instructor shows a cut to two students",
    },
    branches: {
      title: "Our barbershops",
      searchPlaceholder: "Enter a district or street",
      noResults: "We don't have a barbershop there.",
      showAll: "Show all barbershops",
      cityLabel: "Poznań",
      view: "Barbershop view",
      list: "List",
      map: "Map",
      choose: "Choose a barbershop",
      mapLabel: "Map of SIMPLE barbershops in Poznań",
      mapHint: "Click a point to choose a barbershop",
      openBranch: "More info",
      directions: "Directions",
      phone: "Phone",
      hours: "Hours",
      rating: "Rating",
    },
    footer: {
      contact: "Contact",
      hours: "daily 09:00–21:00",
      follow: "Follow us",
      terms: "terms",
      privacy: "privacy policy",
    },
    booking: {
      title: "Choose a barbershop",
      subtitle: "Free times are in the Booksy calendar.",
      close: "close",
      call: "Prefer to call?",
    },
  },
} as const;
