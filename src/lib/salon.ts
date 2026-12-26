import { z } from "zod";

export const salonName = "SAINT HAIR POZNAŃ";
export const city = "Poznań";
export const district = "Stare Miasto";
export const phone = "DO_UZUPEŁNIENIA"; // wpisz numer telefonu salonu
export const phoneHref = "tel:+48500600700"; // podmień numer
export const email = "kontakt@sainthair.pl"; // podmień jeśli mają inny
export const address = "ul. Piekary 13B/28, 61-823 Poznań (Stare Miasto)";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=SAINT+HAIR+Piekary+13B+Pozna%C5%84";
export const booksyUrl = "https://booksy.com/pl-pl/"; // wklej dokładny link do profilu SAINT HAIR na Booksy
export const instagramUrl = "https://www.instagram.com/"; // wklej link do ich Instagrama
export const facebookUrl = "https://www.facebook.com/";

export const rating = { score: 5.0, count: 673, source: "Booksy" };

export const heroImage =
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1400&q=85"; // możesz podmienić na "/hero-hair.jpg" po wrzuceniu do public/

export const hero = {
  eyebrow: `Salon fryzjerski · ${district}, ${city}`,
  heading:
    "Twoja chwila, Twoje piękno i włosy, które zachwycają nawet po miesiącach.",
  subheading:
    "Kameralna przestrzeń w centrum Poznania. Łączymy precyzyjne techniki koloryzacji (Airtouch, Baleyage, Shatush), wiedzę trychologiczną i indywidualne doradztwo — bez pośpiechu i niespodzianek na rachunku.",
  ctaLabel: "Zarezerwuj termin na Booksy",
  fuds: [
    { icon: "shield", text: "Bezpieczna rezerwacja przez Booksy" },
    { icon: "calculator", text: "Darmowa konsultacja i jasny cennik" },
    { icon: "car", text: "Stare Miasto, ul. Piekary 13B/28" },
  ] as const,
};

export type Testimonial = {
  name: string;
  rating: number;
  text: string;
  source: string;
};
export const testimonials: Testimonial[] = [
  {
    name: "Paulina",
    rating: 5,
    text: "Zdecydowanie najlepszy fryzjer! Od lat wracam z ogromną przyjemnością i za każdym razem jestem zachwycona efektem. Blond zawsze wychodzi perfekcyjnie — piękny, naturalny odcień, dokładnie taki, jakiego oczekuję. Pełen profesjonalizm, dbałość o każdy szczegół i świetna atmosfera.",
    source: "Booksy",
  },
  {
    name: "Paula",
    rating: 5,
    text: "Wspaniała wizyta. Byłam pierwszy raz u pana Eryka, przy okazji wizyty w Poznaniu i byłam zachwycona. Bardzo dokładny wywiad, duża wiedza trychologiczna, doradztwo na wysokim poziomie. Dziękuję jeszcze raz za miłe doświadczenie w kameralnych warunkach.",
    source: "Booksy",
  },
  {
    name: "Ilona",
    rating: 5,
    text: "Salon bardzo przytulny, jest świetna atmosfera. Stylista bardzo konkretny i rzeczowy. W salonie łączymy przyjemne z pożytecznym — odpoczynek, komfort i piękny efekt koloryzacji.",
    source: "Booksy",
  },
  {
    name: "Natalia",
    rating: 5,
    text: "Jestem zachwycona efektem, który uzyskaliśmy na pierwszej wizycie. Przemiła atmosfera, profesjonalna wiedza i podejście. Polecam serdecznie i do zobaczenia!",
    source: "Booksy",
  },
  {
    name: "K. Helena",
    rating: 5,
    text: "Jak zawsze idealnie — zgodnie z oczekiwaniami. Każdy niuans został uwzględniony i finalny efekt jest dla mnie satysfakcjonujący. Atmosfera w salonie wspaniała.",
    source: "Booksy",
  },
  {
    name: "Kamila",
    rating: 5,
    text: "Bardzo polecam! Pięknie wykonana przemiana z ciemnego czekoladowego brązu na jasny z refleksami.",
    source: "Booksy",
  },
];

export const wallOfLove = {
  heading:
    "Dołącz do 673+ klientek z Poznania, które zaufały Saint Hair.",
  subheading: "Prawdziwe opinie z Booksy — średnia 5.0 bez filtrowania.",
};

export type PainPoint = { problem: string; solution: string };
export const painPoints: {
  heading: string;
  intro: string;
  items: PainPoint[];
} = {
  heading: "Znasz te obawy? W Saint Hair rozwiązujemy je na co dzień.",
  intro:
    "Koloryzacja nie musi oznaczać zniszczonych włosów, a wizyta w salonie — gwaru i niespodziewanego rachunku.",
  items: [
    {
      problem:
        "„Boję się, że kolor po rozjaśnianiu wyjdzie żółty albo zniszczy włosy”",
      solution:
        "Specjalizujemy się w zaawansowanych technikach (Airtouch, Shatush, Baleyage) oraz dekoloryzacji Black Off — z dokładnym wywiadem i doborem pigmentu pod Twój naturalny odcień.",
    },
    {
      problem: "„Nigdy nie wiem, ile zapłacę — cena na koniec to loteria”",
      solution:
        "Wszystkie widełki cenowe według długości włosów są jawne już na etapie rezerwacji. Przed rozpoczęciem zabiegu potwierdzamy plan i koszt podczas konsultacji.",
    },
    {
      problem:
        "„Mój problem ze skórą głowy i wypadaniem włosów jest ignorowany”",
      solution:
        "Łączymy fryzjerstwo z wiedzą trychologiczną. Możesz umówić się na pełną konsultację trychologiczną (1 godz.), aby dobrać pielęgnację i zabiegi do realnych potrzeb włosów.",
    },
  ],
};

export type ServiceCategory = {
  name: string;
  services: { name: string; duration: string; price: string; note?: string }[];
};
export const serviceCategories: ServiceCategory[] = [
  {
    name: "Koloryzacje",
    services: [
      {
        name: "Tonowanie / pigmentacja",
        duration: "1–1,5 godz.",
        price: "od 290 zł",
        note: "Krótkie 290 zł · Średnie 300 zł · Długie 310 zł · B. długie/gęste 320 zł",
      },
      {
        name: "Koloryzacja jednolita (bez rozjaśniania)",
        duration: "2–2,5 godz.",
        price: "od 300 zł",
        note: "Krótkie 300 zł · Średnie 330 zł · Długie 360 zł · B. długie 400 zł+",
      },
      {
        name: "Koloryzacja wielotonowa / Baleyage / Refleksy",
        duration: "3–4,5 godz.",
        price: "od 530 zł",
        note: "Krótkie 530 zł · Średnie 650 zł · Długie 690 zł · B. długie 750 zł",
      },
      {
        name: "Koloryzacja metodą Shatush",
        duration: "3–3,5 godz.",
        price: "od 550 zł",
        note: "Krótkie 550 zł · Średnie 610 zł · Długie 660 zł",
      },
      {
        name: "Refleksy metodą Airtouch",
        duration: "6 godz.",
        price: "850 zł",
      },
      {
        name: "Dekoloryzacja + koloryzacja",
        duration: "3–4 godz.",
        price: "od 520 zł",
        note: "Krótkie 520 zł · Średnie 580 zł · Długie 670 zł · B. długie 720 zł+",
      },
      {
        name: "Black Off (ściągnięcie farby + koloryzacja)",
        duration: "5–6,5 godz.",
        price: "od 800 zł+",
        note: "Jednolita od 800 zł+ · Airtouch od 1 450 zł+",
      },
      {
        name: "SOS dla włosów — naprawa nieudanej koloryzacji",
        duration: "5 godz.",
        price: "od 1 000 zł+",
      },
    ],
  },
  {
    name: "Strzyżenie i modelowanie",
    services: [
      {
        name: "Strzyżenie damskie + modelowanie (krótkie do ucha)",
        duration: "1 godz.",
        price: "180 zł",
      },
      {
        name: "Strzyżenie damskie + modelowanie (średnie i długie)",
        duration: "1 godz.",
        price: "200 zł",
      },
      {
        name: "Strzyżenie damskie + modelowanie (b. gęste / długie)",
        duration: "1 godz. 15 min",
        price: "240 zł",
      },
      {
        name: "Modelowanie",
        duration: "30–45 min",
        price: "od 90 zł",
        note: "Krótkie 90 zł · Średnie 100 zł · Długie 130 zł · B. długie/gęste 160 zł",
      },
    ],
  },
  {
    name: "Zabiegi na włosy",
    services: [
      {
        name: "Keratynowe prostowanie (średnie)",
        duration: "3 godz. 30 min",
        price: "od 340 zł+",
      },
      {
        name: "Keratynowe prostowanie (długie)",
        duration: "3 godz. 30 min",
        price: "od 370 zł+",
      },
      {
        name: "Keratynowe prostowanie (bardzo długie / gęste)",
        duration: "4 godz.",
        price: "od 420 zł+",
      },
      {
        name: "Zabieg nadający objętość",
        duration: "1 godz. 40 min",
        price: "600 zł",
      },
      {
        name: "Regeneracja włosów przedłużanych",
        duration: "1 godz. 30 min",
        price: "od 250 zł+",
      },
      {
        name: "Keratynowe przedłużanie włosów",
        duration: "4 godz. 30 min",
        price: "Wycena ind.",
      },
    ],
  },
  {
    name: "Konsultacje",
    services: [
      {
        name: "Konsultacja ze stylistą",
        duration: "15 min",
        price: "Darmowa",
        note: "Rekomendujemy umawianie telefoniczne",
      },
      {
        name: "Konsultacja trychologiczna",
        duration: "1 godz.",
        price: "150 zł",
      },
    ],
  },
];

export type ValueProp = { icon: string; title: string; benefit: string };
export const valueProps: ValueProp[] = [
  {
    icon: "flask",
    title: "Wiedza trychologiczna",
    benefit:
      "Dokładny wywiad przed zabiegiem i możliwość pełnej konsultacji trychologicznej na miejscu.",
  },
  {
    icon: "clipboard",
    title: "Jasny cennik i wycena",
    benefit:
      "Przejrzyste widełki według długości włosów. Znasz koszt, zanim zasiądziesz na fotelu.",
  },
  {
    icon: "map",
    title: "Kameralnie w sercu Poznania",
    benefit:
      "Przytulna przestrzeń przy ul. Piekary 13B/28 (Stare Miasto) — chwila wytchnienia od codzienności.",
  },
];

export const firstVisitSteps = [
  {
    number: "01",
    title: "Szybka rezerwacja na Booksy",
    text: "Wybierz usługę i dogodny termin online. Przy większej zmianie koloru rekomendujemy darmową konsultację.",
  },
  {
    number: "02",
    title: "Konsultacja i jasna wycena",
    text: "Na miejscu omawiamy Twoje oczekiwania, historię koloryzacji i kondycję włosów, a następnie potwierdzamy koszt przed startem.",
  },
  {
    number: "03",
    title: "Zabieg w kameralnej atmosferze",
    text: "Relaksujesz się, podczas gdy my dbamy o każdy szczegół koloru, strzyżenia i stylizacji.",
  },
];

export type Faq = { question: string; answer: string };
export const faq: Faq[] = [
  {
    question: "Czy przed pierwszą koloryzacją potrzebna jest konsultacja?",
    answer:
      "W przypadku większych zmian (np. dekoloryzacja, Black Off, naprawa koloru) rekomendujemy darmową 15-minutową konsultację ze stylistą, najlepiej umówioną telefonicznie.",
  },
  {
    question: "Czy wykonujecie konsultacje trychologiczne?",
    answer:
      "Tak — oferujemy pełną, godzinną konsultację trychologiczną w cenie 150 zł.",
  },
  {
    question: "Jak odwołać lub przesunąć termin?",
    answer:
      "Termin możesz wygodnie zmienić lub odwołać bezpośrednio przez aplikację Booksy zgodnie z zasadami anulowania rezerwacji.",
  },
  {
    question: "Gdzie znajduje się salon?",
    answer:
      "Znajdziesz nas w samym centrum Poznania (Stare Miasto), przy ul. Piekary 13B/28.",
  },
];

export const finalRecap = {
  heading: "Gotowa na włosy, z których w końcu będziesz w 100% zadowolona?",
  subheading:
    "Umów darmową konsultację lub od razu zarezerwuj termin na Booksy — resztę dopasujemy w kameralnej atmosferze.",
  ctaLabel: "Zarezerwuj wizytę na Booksy",
  fuds: [
    "5.0 · 673 opinie na Booksy",
    "Darmowa konsultacja ze stylistą",
    "Stare Miasto, ul. Piekary 13B/28",
  ],
};

export const team = [
  {
    name: "Eryk",
    role: "Główny Stylista & Kolorysta",
    description:
      "Specjalista od naturalnych blondów, wielotonowych koloryzacji (Airtouch, Shatush, Baleyage) oraz dekoloryzacji. Łączy fryzjerstwo z wiedzą trychologiczną.",
    photo: "1506794778202-cad84cf45f1d",
    bookingUrl: booksyUrl,
  },
];

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,25}$/),
  specialist: z
    .string()
    .refine(
      (value) =>
        value === "Dowolny specjalista" ||
        team.some((person) => person.name === value),
    ),
  message: z.string().trim().max(3000),
  trap: z.string().max(200).default(""),
});
