export type Locale = "pl" | "en";

type Localized = Record<Locale, string>;

export const CONTACT_EMAIL = "simple.barber.info@gmail.com";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/simple_barbershop_poznan/",
  facebook: "https://www.facebook.com/simplebarberpoz/",
  /** Booksy widget covering all three barbershops */
  booksy: "https://booksy.com/pl-pl/instant-experiences/widget/126679,204346,332928",
} as const;

/** The academy has its own site with the sign-up form */
export const ACADEMY_URL = "https://simpleacademy.pl/";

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

export interface TeamMember {
  id: string;
  name: string;
  role: Localized;
  bio: Localized;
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
  heroPosition?: string;
  loungeImage: string;
  loungeImageAlt: Localized;
  loungePosition?: string;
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

export const SERVICE_TABS: ServiceTabMeta[] = [
  {
    id: "haircuts",
    index: "01",
    title: { pl: "Strzyżenia", en: "Haircuts" },
    image: "/assets/images/photos/cut-curly-fade.jpg",
    imagePosition: "50% 40%",
  },
  {
    id: "beard",
    index: "02",
    title: { pl: "Broda", en: "Beard" },
    image: "/assets/images/photos/beard-lineup.jpg",
    imagePosition: "50% 45%",
  },
  {
    id: "combos",
    index: "03",
    title: { pl: "Pakiety", en: "Packages" },
    image: "/assets/images/photos/cut-beard-fade.jpg",
    imagePosition: "60% 40%",
  },
  {
    id: "extras",
    index: "04",
    title: { pl: "Pielęgnacja", en: "Grooming" },
    image: "/assets/images/photos/hot-towel.jpg",
    imagePosition: "70% 90%",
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
    prices: 70,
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

export const TEAM: TeamMember[] = [
  {
    id: "anton",
    name: "Anton",
    role: { pl: "Barber i\u00a0edukator od 2016 roku", en: "Barber and educator since 2016" },
    bio: {
      pl: "Jeden z\u00a0pierwszych barberów w\u00a0Mińsku na Białorusi.",
      en: "One of the first barbers in Minsk, Belarus.",
    },
    image: "/assets/images/photos/team-anton.jpg",
    imageAlt: { pl: "Portret Antona", en: "Portrait of Anton" },
  },
  {
    id: "wladek",
    name: "Władek",
    role: {
      pl: "Barber i\u00a0edukator, ponad 5 lat doświadczenia",
      en: "Barber and educator, over 5 years of experience",
    },
    bio: {
      pl: "Pracuje w\u00a0SIMPLE Barbershop. Śledzi trendy i\u00a0stale rozwija warsztat.",
      en: "Works at SIMPLE Barbershop. Follows the trends and keeps refining his craft.",
    },
    image: "/assets/images/photos/team-wladek.jpg",
    imageAlt: { pl: "Portret Władka", en: "Portrait of Władek" },
  },
  {
    id: "zenia",
    name: "Żenia",
    role: {
      pl: "Barber i\u00a0edukator, ponad 5 lat doświadczenia",
      en: "Barber and educator, over 5 years of experience",
    },
    bio: {
      pl: "Uczy wszystkiego, czego sam nauczył się przez lata pracy.",
      en: "Teaches everything he has learned over years of work.",
    },
    image: "/assets/images/photos/team-zenia.jpg",
    imageAlt: { pl: "Portret Żeni", en: "Portrait of Żenia" },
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
    note: { pl: "Bezpłatny parking dla klientów", en: "Free parking for clients" },
    heroImage: "/assets/images/photos/cut-textured.jpg",
    heroImageAlt: {
      pl: "Klient po strzyżeniu: krótka fryzura z\u00a0teksturą, widok z\u00a0profilu",
      en: "A client after a haircut: a short textured cut seen in profile",
    },
    heroPosition: "50% 40%",
    loungeImage: "/assets/images/photos/cut-long-top.jpg",
    loungeImageAlt: {
      pl: "Klient po strzyżeniu: dłuższa góra i\u00a0krótkie boki",
      en: "A client after a haircut: longer on top with short sides",
    },
    loungePosition: "50% 0%",
    loungeNote: {
      pl: "Zanim usiądziesz na fotelu, zaproponujemy kawę lub herbatę. Na miejscu masz szybkie Wi-Fi, a\u00a0samochód zostawisz na bezpłatnym parkingu.",
      en: "Before you take a seat we will offer you coffee or tea. There is fast Wi-Fi inside and free parking for your car.",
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
    note: { pl: "Bezpłatny parking dla klientów", en: "Free parking for clients" },
    heroImage: "/assets/images/photos/cut-pompadour.jpg",
    heroImageAlt: {
      pl: "Klient po strzyżeniu: wysoka góra i\u00a0skin fade po bokach",
      en: "A client after a haircut: volume on top and a skin fade at the sides",
    },
    heroPosition: "50% 0%",
    loungeImage: "/assets/images/photos/cut-long-back.jpg",
    loungeImageAlt: {
      pl: "Klient po strzyżeniu: dłuższe włosy zaczesane do tyłu",
      en: "A client after a haircut: longer hair brushed back",
    },
    loungePosition: "50% 0%",
    loungeNote: {
      pl: "Dobierzemy fryzurę do Ciebie, doradzimy stylizację i\u00a0pokażemy, jak ułożyć włosy w\u00a0domu. Kawa, herbata, Wi-Fi i\u00a0parking są bezpłatne.",
      en: "We will find a cut that suits you, advise on styling and show you how to do it at home. Coffee, tea, Wi-Fi and parking are free.",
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
    note: { pl: "Salon i\u00a0SIMPLE Academy", en: "Barbershop and SIMPLE Academy" },
    heroImage: "/assets/images/background.jpg",
    heroImageAlt: {
      pl: "Salon przy Katowickiej 55B wieczorem: podświetlony szyld i widok na stanowiska przez witrynę",
      en: "The barbershop at Katowicka 55B in the evening: a lit sign and the chairs seen through the window",
    },
    loungeImage: "/assets/images/photos/academy-class.jpg",
    loungeImageAlt: {
      pl: "Zajęcia w SIMPLE Academy: barber pokazuje kursantowi strzyżenie maszynką",
      en: "A SIMPLE Academy class: a barber shows a student how to cut with clippers",
    },
    loungePosition: "50% 35%",
    loungeNote: {
      pl: "Pod jednym adresem strzyżemy i\u00a0uczymy barberów. Dla gości mamy kawę, herbatę, szybkie Wi-Fi i\u00a0bezpłatny parking.",
      en: "We cut hair and train barbers under one roof. Guests get coffee, tea, fast Wi-Fi and free parking.",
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

export const ACADEMY_COURSES = [
  {
    id: "from-scratch",
    index: "01",
    duration: { pl: "75 h w\u00a030 dni", en: "75 h in 30 days" },
    group: { pl: "do 3 osób", en: "up to 3 people" },
    price: 4500,
    title: { pl: "Barber od zera", en: "Barbering from scratch" },
    summary: {
      pl: "Dla początkujących i\u00a0tych, którzy chcą uporządkować podstawy. Zajęcia we wtorki, czwartki i\u00a0niedziele, 90% to praktyka.",
      en: "For beginners and anyone who wants to put the basics in order. Classes on Tuesdays, Thursdays and Sundays, 90% practice.",
    },
  },
  {
    id: "from-scratch-individual",
    index: "02",
    duration: { pl: "75 h", en: "75 h" },
    group: { pl: "indywidualnie", en: "one to one" },
    price: 7000,
    title: { pl: "Barber od zera, indywidualnie", en: "Barbering from scratch, one to one" },
    summary: {
      pl: "Ten sam zakres godzin, ale program i\u00a0harmonogram układamy pod Ciebie. 90% zajęć to praktyka.",
      en: "The same number of hours, with a programme and schedule built around you. 90% of it is practice.",
    },
  },
  {
    id: "level-up",
    index: "03",
    duration: { pl: "12 h", en: "12 h" },
    group: { pl: "indywidualnie", en: "one to one" },
    price: 3000,
    title: { pl: "Level up", en: "Level up" },
    summary: {
      pl: "Dla pracujących barberów. Sam wybierasz tematy: fade, dłuższe fryzury, serwis, broda i\u00a0inne.",
      en: "For working barbers. You choose the topics: fades, longer cuts, service, beards and more.",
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
    image: "/assets/images/photos/academy-class.jpg",
    imagePosition: "60% 30%",
    imageAlt: {
      pl: "Dwóch barberów przy pracy: jeden strzyże maszynką, drugi się przygląda",
      en: "Two barbers at work: one is cutting with clippers while the other watches",
    },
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
    image: "/assets/images/photos/neon-sign.jpg",
    imagePosition: "50% 12%",
    imageAlt: {
      pl: "Neon SIMPLE nad zieloną ścianą w\u00a0salonie",
      en: "The SIMPLE neon sign above a green wall in the barbershop",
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
      visit: "Kartę kupisz też od ręki w\u00a0każdym salonie.",
    },
    promos: { title: "Zniżki" },
    academy: {
      text: "Kursy barberskie przy Katowickiej 55B: od zera i\u00a0dla pracujących barberów. 90% zajęć to praktyka, grupy do 3 osób.",
      cta: "Zobacz kursy",
      imageAlt: "Zajęcia w SIMPLE Academy: barber pokazuje kursantowi strzyżenie maszynką",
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
      visit: "You can also buy a card at any of our barbershops.",
    },
    promos: { title: "Discounts" },
    academy: {
      text: "Barber courses at Katowicka 55B, for beginners and working barbers. 90% practice, groups of up to 3.",
      cta: "See courses",
      imageAlt: "A SIMPLE Academy class: a barber shows a student how to cut with clippers",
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
    },
    booking: {
      title: "Choose a barbershop",
      subtitle: "Free times are in the Booksy calendar.",
      close: "close",
      call: "Prefer to call?",
    },
  },
} as const;
