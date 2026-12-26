import { z } from "zod";

export const city = "Poznań";
export const address = "ul. Piekary 13B/28, 61-823 Poznań (Stare Miasto)";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=SAINT+HAIR+Piekary+13B+Poznań";
export const phone = "535358307"; 
export const phoneHref = "tel:+48535358307"; 
export const email = "kontakt@sainthair.pl"; 
export const booksyUrl = "http://sainthairpoznan.booksy.com/a/"; 
export const instagramUrl = "https://www.instagram.com/saint_hairpoznan"; 
export const facebookUrl = "https://www.facebook.com/";

export const heroImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"; 

export const hero = {
  eyebrow: "SALON FRYZJERSKI · STARE MIASTO, POZNAŃ",
  headline:
    "Twoja chwila, Twoje piękno i włosy, które zachwycają nawet po miesiącach.",
  subheadline:
    "Kameralna przestrzeń w centrum Poznania. Łączymy precyzyjne techniki koloryzacji (Airtouch, Baleyage, Shatush), wiedzę trychologiczną i indywidualne doradztwo — bez pośpiechu i niespodzianek na rachunku.",
  cta: "Umów wizytę na Booksy",
  fuds: [
    "Darmowa konsultacja ze stylistą przed zabiegiem",
    "Kameralne warunki i indywidualne podejście",
    "Wiedza trychologiczna i jasny cennik",
  ],
};

export const rating = {
  score: 5.0,
  count: 673,
  source: "Booksy",
};

export const wallOfLove = [
  {
    name: "Paulina",
    source: "Booksy",
    text: "Zdecydowanie najlepszy fryzjer! Od lat wracam z ogromną przyjemnością i za każdym razem jestem zachwycona efektem. Blond zawsze wychodzi perfekcyjnie — piękny, naturalny odcień, dokładnie taki, jakiego oczekuję. Pełen profesjonalizm, dbałość o każdy szczegół i świetna atmosfera.",
  },
  {
    name: "Paula",
    source: "Booksy",
    text: "Wspaniała wizyta. Byłam pierwszy raz u pana Eryka, przy okazji wizyty w Poznaniu i byłam zachwycona. Bardzo dokładny wywiad, duża wiedza trychologiczna, doradztwo na wysokim poziomie. Dziękuję jeszcze raz za miłe doświadczenie w kameralnych warunkach.",
  },
  {
    name: "Ilona",
    source: "Booksy",
    text: "Salon bardzo przytulny, jest świetna atmosfera. Stylista bardzo konkretny i rzeczowy. W salonie łączymy przyjemne z pożytecznym — odpoczynek, komfort i piękny efekt koloryzacji.",
  },
  {
    name: "Natalia",
    source: "Booksy",
    text: "Jestem zachwycona efektem, który uzyskaliśmy na pierwszej wizycie. Przemiła atmosfera, profesjonalna wiedza i podejście. Polecam serdecznie i do zobaczenia!",
  },
  {
    name: "K. Helena",
    source: "Booksy",
    text: "Jak zawsze idealnie — zgodnie z oczekiwaniami. Każdy niuans został uwzględniony i finalny efekt jest dla mnie satysfakcjonujący. Atmosfera w salonie wspaniała.",
  },
  {
    name: "Kamila",
    source: "Booksy",
    text: "Bardzo polecam! Pięknie wykonana przemiana z ciemnego czekoladowego brązu na jasny z refleksami.",
  },
];

export const testimonials = wallOfLove;

export const painPoints = {
  heading: "Wiesz, czego się obawiasz przed wizytą u fryzjera. My też.",
  intro:
    "Dlatego w Saint Hair stawiamy na dokładny wywiad, wiedzę trychologiczną i jasną wycenę jeszcze przed startem zabiegu.",
  items: [
    {
      problem:
        "„Boję się, że kolor po rozjaśnianiu wyjdzie żółty albo zniszczy włosy”",
      solution:
        "Specjalizujemy się w zaawansowanych technikach (Airtouch, Shatush, Baleyage) oraz dekoloryzacji Black Off — z dokładnym wywiadem i doborem pigmentu pod Twój naturalny odcień.",
    },
    {
      problem:
        "„Nie wiem, ile dokładnie zapłacę — ceny na koniec bywają loterią”",
      solution:
        "Wszystkie widełki cenowe według długości włosów są jawne już na etapie rezerwacji. Przed rozpoczęciem zabiegu potwierdzamy plan i koszt podczas konsultacji.",
    },
    {
      problem:
        "„Mój problem ze skórą głowy i wypadaniem włosów jest ignorowany”",
      solution:
        "Łączymy fryzjerstwo z wiedzą trychologiczną. Możesz umówić się na pełną konsultację trychologiczną (1 godz.), aby dobrać pielęgnację i zabiegi do realnych potrzeb włosów.",
    },
    {
      problem: "„Nie lubię gwaru i pośpiechu w dużych salonach”",
      solution:
        "Saint Hair to kameralna przestrzeń w centrum Poznania. Skupiamy się w 100% na Tobie, żeby wizyta była chwilą wytchnienia od codzienności.",
    },
  ],
};

export const serviceCategories = [
  {
    id: "koloryzacja",
    label: "Koloryzacje",
    items: [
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
    id: "strzyzenie",
    label: "Strzyżenie i modelowanie",
    items: [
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
    id: "zabiegi",
    label: "Zabiegi na włosy",
    items: [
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
    id: "konsultacje",
    label: "Konsultacje",
    items: [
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

export const valueProps = [
  {
    icon: "sparkles",
    title: "Zaawansowane techniki koloryzacji",
    description:
      "Airtouch, Shatush, Baleyage, dekoloryzacje Black Off oraz naprawy nieudanych koloryzacji (SOS).",
  },
  {
    icon: "shield",
    title: "Ocena 5.0 z 673 opinii",
    description:
      "Setki potwierdzonych wizyt na Booksy — klientki wracają za naturalne blondy i dbałość o detale.",
  },
  {
    icon: "award",
    title: "Wiedza trychologiczna",
    description:
      "Dokładny wywiad przed zabiegiem i możliwość pełnej konsultacji trychologicznej na miejscu.",
  },
  {
    icon: "map",
    title: "Kameralnie w sercu Poznania",
    description:
      "Przytulna przestrzeń przy ul. Piekary 13B/28 (Stare Miasto) stworzona z myślą o Twoim komforcie.",
  },
];

export const firstVisitSteps = [
  {
    step: "01",
    title: "Konsultacja i wywiad",
    description:
      "Rozmawiamy o Twoich oczekiwaniach, historii koloryzacji i kondycji włosów — bez pośpiechu.",
  },
  {
    step: "02",
    title: "Plan i jasna wycena",
    description:
      "Dobieramy technikę (np. Airtouch, Shatush lub tonowanie) i potwierdzamy dokładny koszt przed startem.",
  },
  {
    step: "03",
    title: "Zabieg w kameralnej atmosferze",
    description:
      "Relaksujesz się, podczas gdy my dbamy o każdy szczegół koloru, strzyżenia i stylizacji.",
  },
];

export const team = [
  {
    name: "Eryk",
    role: "Główny Stylista & Kolorysta",
    description:
      "Specjalista od naturalnych blondów, wielotonowych koloryzacji (Airtouch, Shatush, Baleyage) oraz dekoloryzacji. Łączy fryzjerstwo z wiedzą trychologiczną.",
    photo: "1506794778202-cad84cf45f1d", // podmień na prawdziwe zdjęcie z IG/Booksy jeśli jest
    bookingUrl: booksyUrl,
  },
];

export const faq = [
  {
    q: "Czy przed pierwszą koloryzacją potrzebna jest konsultacja?",
    a: "W przypadku większych zmian (np. dekoloryzacja, Black Off, naprawa koloru) rekomendujemy darmową 15-minutową konsultację ze stylistą, najlepiej umówioną telefonicznie.",
  },
  {
    q: "Czy wykonujecie konsultacje trychologiczne?",
    a: "Tak — oferujemy pełną, godzinną konsultację trychologiczną w cenie 150 zł.",
  },
  {
    q: "Jak odwołać lub przesunąć termin wizyty?",
    a: "Termin możesz wygodnie zmienić lub odwołać bezpośrednio przez aplikację Booksy zgodnie z zasadami anulowania rezerwacji.",
  },
  {
    q: "Gdzie znajduje się salon?",
    a: "Znajdziesz nas w samym centrum Poznania (Stare Miasto), przy ul. Piekary 13B/28.",
  },
];

export const finalRecap = {
  headline: "Gotowa na włosy, z których w końcu będziesz w 100% zadowolona?",
  subheadline:
    "Umów darmową konsultację lub od razu zarezerwuj termin na Booksy — resztę dopasujemy w kameralnej atmosferze.",
  cta: "Zarezerwuj wizytę na Booksy",
  fuds: [
    "5.0 · 673 opinie na Booksy",
    "Darmowa konsultacja ze stylistą",
    "Stare Miasto, ul. Piekary 13B/28",
  ],
};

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
