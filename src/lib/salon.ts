import { z } from "zod";

export const salonName = "Salon J. Wujec";
export const city = "Poznań";
export const district = "Pasaż Rondo";
export const phone = "537 379 499";
export const phoneHref = "tel:+48537379499";
export const email = "kontakt@jwujec.pl";
export const address = "ul. Zamenhofa 133, Pasaż Rondo, 61-131 Poznań";
export const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Zamenhofa+133+Pozna%C5%84";
export const booksyUrl =
  "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan#ba_s=seo";
export const instagramUrl = "https://www.instagram.com/jwujec_barber";
export const facebookUrl = "https://www.facebook.com/J.Wujec";

export const rating = { score: 4.9, count: 2440, source: "Booksy" };

export const heroImage =
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1400&q=85";

export const hero = {
  eyebrow: `Salon fryzjerski · ${district}, ${city}`,
  heading:
    "Świetlisty blond i zdrowe, miękkie włosy, które wyglądają świetnie nawet po miesiącach.",
  subheading:
    "Łączymy precyzyjne techniki koloryzacji, profesjonalne kosmetyki Kevin.Murphy oraz konsultację przed każdym zabiegiem — dzięki temu wychodzisz z kolorem dopasowanym do Ciebie, a nie z poharatanymi włosami i niespodzianką na rachunku.",
  ctaLabel: "Zarezerwuj termin na Booksy",
  fuds: [
    { icon: "shield", text: "Bezpieczna rezerwacja przez Booksy" },
    { icon: "calculator", text: "Indywidualna wycena przed zabiegiem" },
    { icon: "car", text: "Wygodny parking i łatwy dojazd" },
  ] as const,
};

export type Testimonial = { name: string; rating: number; text: string; source: string };
export const testimonials: Testimonial[] = [
  {
    name: "Agnieszka",
    rating: 5,
    text: "Kolejna wizyta u Romy i kolejny raz pełne zadowolenie! ❤️ Jak zawsze pełen profesjonalizm, cudowna atmosfera i efekt, który zachwyca! Roma dba o każdy szczegół, a moje włosy wyglądają przepięknie. Po prostu trafiłam w najlepsze ręce! 😍 Romka, dziękuję 😘 Innym paniom z całego serca polecam! ✂️",
    source: "Booksy",
  },
  {
    name: "Marzena",
    rating: 5,
    text: "Salon J. Wujec to cudowne miejsce, fantastyczna atmosfera, bardzo miły i kulturalny personel do tego bardzo utalentowany. Pan Bartek tak mnie przemienił że znajomi mówią że moje włosy wyglądają najlepiej w moim życiu. Gorąco polecam. Jestem bardzo zadowolona",
    source: "Booksy",
  },
  {
    name: "Paulina",
    rating: 5,
    text: "Jak zawsze dokładnie, profesjonalnie i do tego z uśmiechem na ustach 👌🏼😊.",
    source: "Booksy",
  },
  {
    name: "Agata",
    rating: 5,
    text: "Jestem bardzo zadowolona z mojego blondu! ❤️ Kolor zawsze wychodzi pięknie, dokładnie tak, jak lubię, a do tego regularnie zbieram za niego komplementy. Pełen profesjonalizm, świetne wyczucie koloru i dbałość o każdy szczegół. Zdecydowanie polecam! ✨",
    source: "Booksy",
  },
  {
    name: "Marta",
    rating: 5,
    text: "Pierwsza wizyta u Pani Agnieszki i jestem bardzo zadowolona! Pani Agnieszka uważnie mnie wysłuchała i zrobiła dokładnie to, czego oczekiwałam. Profesjonalna, rzeczowa, a przy tym bardzo sympatyczna. Od razu umówiłam się na kolejną wizytę. Zdecydowanie polecam!",
    source: "Booksy",
  },
  {
    name: "Grazyna",
    rating: 5,
    text: "Pełen pakiet u Romy – dobór koloru, koloryzacja, cięcie i pielęgnacja – i wyszłam absolutnie zachwycona. Dobór koloru - zdałam się na Romę i był to strzał w dziesiątkę. Do tego masaż głowy przy pielęgnacji… ostrzegam, grozi natychmiastowym odpłynięciem i chwilową utratą poczucia czasu. Sama Roma to klasa sama w sobie – piękna, sympatyczna i, co u fryzjera jest na wagę złota, ze świetnym wyczuciem balansu. Miło pogada, a potem daje człowiekowi spokojnie pomilczeć i odetchnąć, bez żadnego small talku na siłę. Włosy wyglądają super, głowa zresetowana. Zdecydowanie polecam!",
    source: "Booksy",
  },
];

export const wallOfLove = {
  heading: "Dołącz do 2440+ klientek i klientów z Poznania, które zaufały naszym kolorystom.",
  subheading: "Prawdziwe opinie z Booksy — bez filtrowania i bez ukrywania.",
};

export type PainPoint = { problem: string; solution: string };
export const painPoints: { heading: string; intro: string; items: PainPoint[] } = {
  heading: "Znasz te obawy? My rozwiązujemy je na co dzień.",
  intro:
    "Rozjaśnianie nie musi oznaczać zniszczonych włosów, a wizyta w salonie — niespodziewanego rachunku.",
  items: [
    {
      problem: "„Boję się, że włosy po rozjaśnianiu będą zniszczone”",
      solution:
        "Dochowujemy kondycji włosa: dobrana technika (airtouch, balayage), zabiegi pielęgnacyjne w trakcie koloryzacji i produkty Davines, które chronią strukturę włosa.",
    },
    {
      problem: "„Nigdy nie wiem, ile zapłacę — cena na koniec to loteria”",
      solution:
        "Po konsultacji dostajesz konkretną, wiążącą wycenę przed zabiegiem. Bez gwiazdek w cenniku i bez dopłat, o których dowiadujesz się przy kasie.",
    },
    {
      problem: "„Stylista nie słucha, czego ja naprawdę chcę”",
      solution:
        "Zaczynamy od rozmowy i pokazania realnych efektów na zdjęciach — decyzję podejmujesz razem ze stylistą, zanim zaczniemy zabieg.",
    },
  ],
};

export type ServiceCategory = {
  name: string;
  services: { name: string; duration: string; price: string; note?: string }[];
};
export const serviceCategories: ServiceCategory[] = [
  {
    name: "Koloryzacja",
    services: [
      { name: "Farbowanie odrostów", duration: "2 godz.", price: "od 300 zł" },
      { name: "farbowanie odrosów + strzyżenie lub model", duration: "2 godz.", price: "od 375 zł" },
      { name: "Farbowanie odrostów + zabieg na włosy + model", duration: "2 godz.", price: "od 450 zł" },
      { name: "odrosty+strzyżenie+modelowanie+zabieg na włosy", duration: "2.5 godz.", price: "od 550 zł" },
    ],
  },
  {
    name: "Strzyżenie i stylizacja",
    services: [
      { name: "Strzyżenie damskie ", duration: "1 godz.", price: "od 125 zł" },
      { name: "Strzyżenie męskie", duration: "30 min", price: "od 110 zł" },
      { name: "Modelowanie", duration: "30 min", price: "od 100 zł" },
      { name: "Strzyżenie + modelowanie damskie", duration: "1 godz.", price: "od 200 zł" },
    ],
  },
  {
    name: "Pielęgnacja i zabiegi",
    services: [
      { name: "Zabieg pielęgnacyjny OLAPLEX", duration: "1,5 godz.", price: "od 200 zł" },
    ],
  },
  {
    name: "Trwałe prostowanie/zabieg na włosy",
    services: [
      { name: "Zabieg GK Best - Keratynowe Prostowanie", duration: "3 godz.", price: "od 600 zł" },
      { name: "Nanoplastia innowacyjny zabieg prostujacy włosy", duration: "3,5 godz.", price: "od 750 zł" },
      { name: "DECIBEL - zabieg zwiększający objętość włosów", duration: "1,5 godz", price: "od 375 zł" },
    ],
  },
];

export type ValueProp = { icon: string; title: string; benefit: string };
export const valueProps: ValueProp[] = [
  {
    icon: "flask",
    title: "Kosmetyki Kevin.Murphy",
    benefit: "Trwały kolor i blask bez przesuszania włosa — nawet po kilku rozjaśnieniach.",
  },
  {
    icon: "clipboard",
    title: "Wycena przed zabiegiem",
    benefit: "Znasz cenę, zanim zasiądziesz na fotelu. Zero niespodzianek przy kasie.",
  },
  {
    icon: "map",
    title: "Pasaż Rondo — łatwy dojazd i parking",
    benefit: "Wizyta w centrum Poznania bez krążenia w poszukiwaniu miejsca parkingowego.",
  },
];
export const firstVisitSteps = [
  {
    number: "01",
    title: "Szybka rezerwacja na Booksy",
    text: "Wybierz usługę, stylistę i dogodny termin online. Jeśli wahasz się między usługami, wybierz darmową konsultację.",
  },
  {
    number: "02",
    title: "Indywidualny dobór koloru i zabiegu",
    text: "Na miejscu omawiamy Twoje oczekiwania, sprawdzamy kondycję włosa i prezentujemy wiążącą wycenę przed pierwszym cięciem.",
  },
  {
    number: "03",
    title: "Efekt na długo + plan pielęgnacji do domu",
    text: "Wychodzisz z kolorem i fryzurą utrzymującą formę, a do tego z listą produktów, które przedłużą efekt między wizytami.",
  },
];

export type Faq = { question: string; answer: string };
export const faq: Faq[] = [
  {
    question: "Czy przed pierwszą koloryzacją potrzebna jest konsultacja?",
    answer:
      "Tak — i jest ona wliczana w cenę zabiegu. Podczas konsultacji sprawdzamy kondycję włosa, ustalamy docelowy odcień i podajemy dokładną wycenę. Konsultację można umówić osobno przez Booksy lub zrobić ją na miejscu przed zabiegiem.",
  },
  {
    question: "Jak przygotować się do wizyty?",
    answer:
      "Przyjdź z suchymi, nieprzemoczonymi włosami (2–3 dni po myciu to optymalnie). Warto przynieść zdjęcia efektu, który chcesz osiągnąć — dzięki temu rozmowa o kolorze jest konkretna od pierwszej minuty.",
  },
  {
    question: "Czy można płacić kartą?",
    answer:
      "Tak, w salonie przyjmujemy płatności kartą, BLIK-iem i gotówką. Nie musisz mieć przy sobie gotówki.",
  },
  {
    question: "Jak odwołać lub przesunąć termin?",
    answer:
      "Najprościej przez link w potwierdzeniu Booksy lub telefonicznie pod numerem 537 379 499. Prosimy o odwołanie najpóźniej 24 godziny przed wizytą — wtedy inna osoba zdoła zarezerwować ten termin.",
  },
  {
    question: "Gdzie zaparkować w pobliżu salonu?",
    answer:
      "Jesteśmy w Pasażu Rondo (ul. Zamenhofa 133) — bezpośrednio pod galerią znajduje się parking podziemny, a salon leży 3 minuty od przystanków Rondo Kaponiera.",
  },
];

export const finalRecap = {
  heading: "Gotowa na włosy, z których w końcu będziesz w 100% zadowolona?",
  subheading:
    "Umów konsultację lub od razu zarezerwuj termin na Booksy — resztę dopasujemy na miejscu.",
  ctaLabel: "Zarezerwuj wizytę na Booksy",
  fuds: ["Bezpieczna rezerwacja Booksy", "Wycena przed zabiegiem", "Łatwy dojazd i parking"],
};

export const team = [
  {
    name: "Jakub Wujec",
    role: "Mistrz Fryzjerstwa",
    description:
      "Nowoczesne techniki strzyżeń i koloryzacji. Pasja, doświadczenie i dbałość o każdy detal.",
    photo: "1560250097-0b93528c311a",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/2994#ba_s=seo",
  },
  {
    name: "Anna Wujec",
    role: "Kosmetolog",
    description:
      "Wizaż, makijaż ślubny i wieczorowy. Pielęgnacja urody i zdrowia w najlepszych rękach.",
    photo: "1580489944761-15a19d654956",
    bookingUrl: "Zadzwon aby zapisac sie do Ani",
  },
  {
    name: "Patrycja Księżopolska",
    role: "Barber",
    description:
      "Klasyka, prostota i elegancja w męskim fryzjerstwie. Styl, który nigdy nie przemija.",
    photo: "1534528741775-53994a69daeb",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/17231#ba_s=seo",
  },
  {
    name: "Bartosz Grzyb",
    role: "Stylista Fryzur",
    description: "Szkolony m.in. w akademii Vidal Sassoon. Zmiana wizerunku i stylu z charakterem.",
    photo: "1500648767791-00dcc994a43e",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/3008#ba_s=seo",
  },
  {
    name: "Filip Ratajczak",
    role: "Barber",
    description: "Praktyczne fryzury z lekkim pazurem oraz precyzyjna pielęgnacja brody.",
    photo: "1519085360753-af0119f7cbe7",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/77500#ba_s=seo",
  },
  {
    name: "Paulina Ogińska",
    role: "Stylista Fryzur",
    description: "Koloryzacje i pielęgnacja. Inspiracje z pokazów mody i najnowszych trendów.",
    photo: "1524504388940-b1c1722653e1",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/7826#ba_s=seo",
  },
  {
    name: "Olivier Łuszczewski",
    role: "Barber",
    description: "Zadbana fryzura i broda w relaksującej atmosferze. Chwila tylko dla Ciebie.",
    photo: "1506794778202-cad84cf45f1d",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/115343#ba_s=seo",
  },
  {
    name: "Magda Ziętkiewicz",
    role: "Stylista Fryzur",
    description: "Koloryzacje i pielęgnacja włosów. Piękno podkreślone indywidualnym podejściem.",
    photo: "1544005313-94ddf0286df2",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/22832#ba_s=seo",
  },
  {
    name: "Oliwier Wachowiak",
    role: "Barber",
    description:
      "Połączenie funkcjonalności z elegancją. Fryzura dopasowana do Twojego rytmu dnia.",
    photo: "1535713875002-d1d0cf377fde",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/472686#ba_s=seo",
  },
  {
    name: "Kamil Księżopolski",
    role: "Stylista Fryzur",
    description: "Koloryzacja, stylizacja i makijaż okolicznościowy. Kreatywność bez kompromisów.",
    photo: "1506794778202-cad84cf45f1d",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/111427#ba_s=seo",
  },
  {
    name: "Laura Żychlińska",
    role: "Stylista Fryzur",
    description:
      "Koloryzacja, pielęgnacja i indywidualne podejście. Wydobywanie naturalnego piękna.",
    photo: "1524250502761-1ac6f2e30d43",
    bookingUrl:
      "https://booksy.com/pl-pl/1444_salon-j-wujec_fryzjer_15608_poznan/staffer/442380#ba_s=seo",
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
      (value) => value === "Dowolny specjalista" || team.some((person) => person.name === value),
    ),
  message: z.string().trim().max(3000),
  trap: z.string().max(200).default(""),
});
