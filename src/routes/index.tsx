import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { AnimatePresence, motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Scissors,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Menu,
  X,
  Check,
  ChevronDown,
  ShieldCheck,
  Calculator,
  Car,
  Star,
  FlaskConical,
  ClipboardList,
  GraduationCap,
  Clock,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  team,
  heroImage,
  heroImages,
  hero,
  rating,
  testimonials,
  wallOfLove,
  painPoints,
  serviceCategories,
  valueProps,
  firstVisitSteps,
  faq,
  finalRecap,
  booksyUrl,
  phone,
  phoneHref,
  email,
  address,
  mapsUrl,
  instagramUrl,
  facebookUrl,
  city,
} from "@/lib/salon";
import MobileStickyBar from "@/components/MobileStickyBar";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { Reveal, StaggerGroup, StaggerItem, EASE } from "@/components/Reveal";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/")({
head: () => ({
    meta: [
      { title: "SAINT HAIR Poznań — Fryzjerstwo, Blond & AirTouch | Stare Miasto" },
      {
        name: "description",
        content:
          "Świetlisty blond, AirTouch, Shatush i zdrowe włosy bez kompromisów. Salon fryzjerski w Pasażu Rondo (ul. Piekary 13B/28, Poznań). 5.0/5.0 (673 opinie na Booksy).",
      },
      { property: "og:title", content: "SAINT HAIR Poznań — Fryzjerstwo, Blond & AirTouch" },
      {
        property: "og:description",
        content:
          "Fryzjerstwo, barbering i kosmetologia w Pasażu Rondo w Poznaniu. Ocena 5.0/5.0 na Booksy. Umów wizytę online.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SAINT HAIR Poznań — Fryzjerstwo & Kosmetologia" },
      {
        name: "twitter:description",
        content:
          "Świetlisty blond, AirTouch i zdrowe włosy bez kompromisów. Pasaż Rondo, Poznań. 5.0/5.0 na Booksy.",
      },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: SalonPage,
});

const fudIcons = { shield: ShieldCheck, calculator: Calculator, car: Car } as const;
const valueIcons = {
  flask: FlaskConical,
  clipboard: ClipboardList,
  graduation: GraduationCap,
  map: MapPin,
} as const;

function Stars({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`stars ${className}`} aria-label={`${rating.score} na 5 gwiazdek`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(rating.score) ? "star-full" : "star-empty"}
        />
      ))}
    </span>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="SAINT HAIR Poznań — strona główna"
    >
      <span>
      SAINT HAIR Poznań<span className="brand-dot">.</span>
      </span>
      <small>SALON · POZNAŃ</small>
    </a>
  );
}

const navItems = [
  ["Efekty", "efekty"],
  ["Usługi", "uslugi"],
  ["Opinie", "opinie"],
  ["Twój stylista", "zespol"],
  ["FAQ", "faq"],
] as const;

const heroEntry = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE, delay },
});

function SalonPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [specialist, setSpecialist] = useState("Eryk");
  const [activeTab, setActiveTab] = useState(serviceCategories[0].name);
  const save = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: save });
  useEffect(() => setReady(true), []);
const [activeSlide, setActiveSlide] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setActiveSlide((prev) => (prev + 1) % heroImages.length);
  }, 4000);
  return () => clearInterval(timer);
}, []);
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.65]);

  const activeCategory =
    serviceCategories.find((cat) => cat.name === activeTab) ?? serviceCategories[0];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({
      data: {
        name: String(form.get("name") ?? ""),
        phone: String(form.get("phone") ?? ""),
        specialist,
        message: String(form.get("message") ?? ""),
        trap: String(form.get("website") ?? ""),
      },
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" data-testid={ready ? "salon-ready" : "salon-loading"}>
        <header className="site-header">
          <div className="wrap header-inner">
            <Brand />
            <nav aria-label="Nawigacja główna" className="desktop-nav">
              {navItems.map(([label, id]) => (
                <a key={id} href={"#" + id}>
                  {label}
                </a>
              ))}
            </nav>
            <a
              className="button button-dark header-book"
              href={booksyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Umów wizytę na Booksy <ArrowUpRight size={16} />
            </a>
            <button
              className="mobile-toggle"
              aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
          {menuOpen && (
            <nav className="mobile-nav" aria-label="Menu mobilne">
              {navItems.map(([label, id]) => (
               <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)}>
                  {label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
              <a href={booksyUrl} target="_blank" rel="noopener noreferrer">
                Umów wizytę na Booksy <Phone size={16} />
              </a>
            </nav>
          )}
        </header>

        <main>
          {/* 1. HERO */}
          <section className="hero" id="hero" ref={heroRef}>
            <div className="wrap hero-grid">
              <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
                <motion.div {...heroEntry(0)}>
                  <div className="eyebrow location-badge">
                    <span className="tiny-dot" /> {hero.eyebrow.toUpperCase()}
                  </div>
                </motion.div>
                <motion.h1 {...heroEntry(0.1)}>{hero.heading}</motion.h1>
                <motion.p {...heroEntry(0.2)}>{hero.subheading}</motion.p>
                <motion.div className="hero-actions" {...heroEntry(0.3)}>
                  <a
                    className="button button-dark"
                    href={booksyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {hero.ctaLabel} <ArrowUpRight size={17} />
                  </a>
                </motion.div>
                <motion.ul
                  className="hero-fuds"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                >
                  {hero.fuds.map((fud) => {
                    const Icon = fudIcons[fud.icon];
                    return (
                      <li key={fud.text}>
                        <Icon size={15} /> {fud.text}
                      </li>
                    );
                  })}
                </motion.ul>
                <motion.div
                  className="hero-social-proof"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.55 }}
                >
                  <Stars />
                  <strong>{rating.score.toFixed(1).replace(".", ",")}</strong>
                  <span>
                    · {rating.count} opinii na {rating.source}
                  </span>
                </motion.div>
              </motion.div>
              <div className="hero-visual">
                <motion.div
                  className="hero-media"
                  style={{ y: photoY, scale: photoScale }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <div className="hero-photo relative overflow-hidden">
  {heroImages.map((src, index) => (
    <img
      key={src}
      src={src}
      alt={"Efekt koloryzacji Saint Hair Poznań " + (index + 1)}
    fetchPriority={index === 0 ? "high" : "auto"}
    className={
      "absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out " +
      (index === activeSlide
        ? "opacity-100 scale-100"
        : "opacity-0 scale-105")
    }
    />
  ))}
</div>
                </motion.div>
                <div className="photo-card">
                  <span className="photo-card-icon">
                    <Scissors size={25} />
                  </span>
                  <div>
                    <strong>Twój styl.</strong>
                    <span>Nasza pasja.</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap hero-bottom">
              <span>
                <MapPin size={14} /> {address}
              </span>
              <a href="#efekty">
                ZOBACZ EFEKTY <ChevronDown size={15} />
              </a>
            </div>
          </section>
{/* PŁYNĄCY PASEK (MARQUEE) */}
          <div className="marquee-bar" aria-hidden="true">
            <div className="marquee-track">
              <span>
                5.0 · 673 OPINIE NA BOOKSY <i>·</i> AIRTOUCH <i>·</i> SHATUSH <i>·</i>{" "}
                BALEYAGE <i>·</i> DEKOLORYZACJA BLACK OFF <i>·</i>{" "}
                KONSULTACJA TRYCHOLOGICZNA <i>·</i> KERATYNOWE PROSTOWANIE <i>·</i>{" "}
                STARE MIASTO, UL. PIEKARY 13B/28, POZNAŃ <i>·</i>{" "}
              </span>
              <span>
                5.0 · 673 OPINIE NA BOOKSY <i>·</i> AIRTOUCH <i>·</i> SHATUSH <i>·</i>{" "}
                BALEYAGE <i>·</i> DEKOLORYZACJA BLACK OFF <i>·</i>{" "}
                KONSULTACJA TRYCHOLOGICZNA <i>·</i> KERATYNOWE PROSTOWANIE <i>·</i>{" "}
                STARE MIASTO, UL. PIEKARY 13B/28, POZNAŃ <i>·</i>{" "}
              </span>
            </div>
          </div>
          {/* 2. WALL OF LOVE */}
          <section className="section love-section" id="opinie">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">OPINIE KLIENTEK</span>
                  <Reveal as="h2">{wallOfLove.heading}</Reveal>
                </div>
                <p>{wallOfLove.subheading}</p>
              </div>
              <StaggerGroup className="love-grid">
                {testimonials.map((t) => (
                  <StaggerItem key={t.name} className="love-card">
                    <div className="love-top">
                      <Stars size={13} />
                      <span className="love-source">{t.source}</span>
                    </div>
                    <p>„{t.text}”</p>
                    <span className="love-name">{t.name}</span>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>

          {/* 3. PAIN POINTS */}
          <section className="section pain-section">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">DLACZEGO TO MY?</span>
                  <Reveal as="h2">{painPoints.heading}</Reveal>
                </div>
                <p>{painPoints.intro}</p>
              </div>
              <StaggerGroup className="pain-grid">
                {painPoints.items.map((item) => (
                  <StaggerItem key={item.problem} className="pain-card">
                    <p className="pain-problem">
                      <X size={16} /> {item.problem}
                    </p>
                    <p className="pain-solution">
                      <Check size={16} /> {item.solution}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>

          {/* 4. USŁUGI I CENNIK */}
          <section className="section services-section" id="uslugi">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">USŁUGI I CENNIK</span>
                  <Reveal as="h2">
                    Jasne ceny, <em>zero niespodzianek</em>
                  </Reveal>
                </div>
                <p>
                  Każda wycena potwierdzana przed zabiegiem.
                  <br />
                  Wybierz kategorię i sprawdź szczegóły.
                </p>
              </div>
              <Reveal>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="services-tabs">
                  <TabsList className="services-tablist">
                    {serviceCategories.map((cat) => (
                      <TabsTrigger key={cat.name} value={cat.name} className="services-tab">
                        {cat.name === activeTab && (
                          <motion.span
                            layoutId="services-tab-pill"
                            className="tab-pill"
                            transition={{ duration: 0.45, ease: EASE }}
                          />
                        )}
                        <span className="tab-label">{cat.name}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  <TabsContent value={activeTab} forceMount className="services-table-wrap">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <table className="services-table">
                          <tbody>
                            {activeCategory.services.map((s) => (
                              <tr key={s.name}>
                                <td>
                                  <span className="service-name">{s.name}</span>
                                  {s.note && <span className="service-note">{s.note}</span>}
                                </td>
                                <td className="service-duration">
                                  <Clock size={13} /> {s.duration}
                                </td>
                                <td className="service-price">{s.price}</td>
                                <td className="service-cta">
                                  <a
                                    className="button button-dark service-book"
                                    href={booksyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Umów <ArrowUpRight size={14} />
                                  </a>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </motion.div>
                    </AnimatePresence>
                  </TabsContent>
                </Tabs>
              </Reveal>
              <p className="price-disclaimer">
                Podane ceny są cenami „od” — dokładna wycena następuje po konsultacji, przed
                rozpoczęciem zabiegu.
              </p>
            </div>
          </section>

          {/* 5. VALUE PROPS + METAMORFOZY */}
          <section className="section value-section" id="efekty">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EFEKTY I METAMORFOZY</span>
                  <Reveal as="h2">
                    Zobacz, <em>co możemy zrobić</em> dla Twoich włosów
                  </Reveal>
                </div>
              </div>
              <StaggerGroup className="value-grid">
                {valueProps.map((v) => {
                  const Icon = valueIcons[v.icon];
                  return (
                    <StaggerItem key={v.title} className="value-tile">
                      <span className="value-icon">
                        <Icon size={22} />
                      </span>
                      <h3>{v.title}</h3>
                      <p>
                        <ArrowRight size={13} className="value-arrow" /> {v.benefit}
                      </p>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </div>
          </section>

          {/* 6. PIERWSZA WIZYTA */}
          <section className="section steps-section">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">JAK TO DZIAŁA</span>
                  <Reveal as="h2">
                    Jak wygląda <em>pierwsza wizyta?</em>
                  </Reveal>
                </div>
              </div>
              <StaggerGroup className="steps-grid">
                {firstVisitSteps.map((step) => (
                  <StaggerItem key={step.number} className="step-card">
                    <span className="step-number">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>

          {/* 7. ZESPÓŁ */}
          <section className="section team-section" id="zespol">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">TWÓJ STYLISTA</span>
              <Reveal as="h2">
                Poznaj <em>Eryka</em>
              </Reveal>
            </div>
            <p>
              Indywidualne podejście i pełne skupienie na Twoich włosach.
              <br />
              Zarezerwuj wizytę bezpośrednio u Eryka.
            </p>
              </div>
              <StaggerGroup className="team-grid">
                {team.map((person, index) => (
                  <StaggerItem key={person.name} className="team-card">
                    <div className="portrait">
                      <img
                        src={"https://images.unsplash.com/photo-" + person.photo + "?auto=format&fit=crop&w=600&q=80"}
alt={"Portret poglądowy – " + person.name}
                        loading="lazy"
                      />
                      <span className="portrait-index">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <span className="team-role">{person.role}</span>
                    <h3>{person.name}</h3>
                    <p>{person.description}</p>
                    <a
                      href={person.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="team-book"
                     aria-label={"Umów wizytę – " + person.name}
                    >
                      Umów wizytę <ArrowUpRight size={17} />
                    </a>
                  </StaggerItem>
                ))}
              </StaggerGroup>
              <p className="photo-disclaimer">
                Portrety są zdjęciami poglądowymi. Poznaj mnie osobiście w salonie.
              </p>
            </div>
          </section>

          {/* 8. FAQ */}
          <section className="section faq-section" id="faq">
            <div className="wrap faq-wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">MASZ PYTANIA?</span>
                  <Reveal as="h2">
                    Najczęstsze <em>pytania</em>
                  </Reveal>
                </div>
                <p>Nie znalazłeś odpowiedzi? Zadzwoń: {phone}.</p>
              </div>
              <Reveal>
                <Accordion type="single" collapsible className="faq-accordion">
                  {faq.map((item) => (
                    <AccordionItem key={item.question} value={item.question}>
                      <AccordionTrigger className="faq-trigger">{item.question}</AccordionTrigger>
                      <AccordionContent className="faq-content">{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>
          </section>

          {/* KONTAKT */}
          <section className="contact-section section" id="kontakt">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">ZACZNIJMY OD ROZMOWY</span>
                  <Reveal as="h2">
                    Twój nowy styl
                    <br />
                    <em>zaczyna się tutaj.</em>
                  </Reveal>
                </div>
              </div>
              <div className="contact-grid">
                <div className="contact-details">
                  <p className="contact-intro">
                    Odwiedź nas w Pasażu Rondo.
                    <br />Z przyjemnością znajdziemy czas dla Ciebie.
                  </p>
                  <div className="contact-item">
                    <MapPin />
                    <div>
                      <span>ODWIEDŹ NAS</span>
                      <p>
                        {address.split(",")[0]}, {city}
                        <br />
                        61-823 {city}
                      </p>
                      <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">
                        Wyznacz trasę <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Phone />
                    <div>
                      <span>ZADZWOŃ</span>
                      <a className="contact-value" href={phoneHref}>
                        {phone}
                      </a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Mail />
                    <div>
                      <span>NAPISZ</span>
                     <a className="contact-value" href={"mailto:" + email}>
  {email}
</a> 
                    </div>
                  </div>
                  <div className="social-area">
                    <span>BĄDŹ BLISKO NAS</span>
                    <div className="socials">
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <Instagram size={19} />
                      </a>
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                      >
                        <Facebook size={19} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="form-card">
                  <h3>Zapytaj o wizytę</h3>
                  <p>Zostaw kontakt i powiedz nam, czego potrzebujesz.</p>
                  {mutation.isSuccess && mutation.data.ok ? (
                    <div className="form-success" role="status">
                      <Check size={32} />
                      <h3>Dziękujemy za zapytanie.</h3>
                      <p>
                        Twoje zgłoszenie zostało zapisane. To zapytanie, nie potwierdzona rezerwacja
                        wizyty.
                      </p>
                      <button className="text-link" onClick={() => mutation.reset()}>
                        Wyślij kolejne zapytanie <ArrowRight size={16} />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit}>
                      <div className="form-row">
                        <label htmlFor="name">
                          Imię
                          <input
                            id="name"
                            name="name"
                            placeholder="Twoje imię"
                            required
                            minLength={2}
                            maxLength={100}
                            autoComplete="given-name"
                          />
                        </label>
                        <label htmlFor="phone">
                          Telefon
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="Twój numer telefonu"
                            required
                            pattern="[+0-9 \(\)\-]{7,25}"
                            maxLength={25}
                            autoComplete="tel"
                          />
                        </label>
                      </div>
                      <label htmlFor="specialist">Wybór specjalisty</label>
                      <Select value={specialist} onValueChange={setSpecialist}>
                        <SelectTrigger id="specialist" className="salon-select">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Dowolny specjalista">Dowolny specjalista</SelectItem>
                          {team.map((person) => (
                            <SelectItem key={person.name} value={person.name}>
                              {person.name} — {person.role}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <label htmlFor="message">
                        Wiadomość
                        <textarea
                          id="message"
                          name="message"
                          placeholder="Jaka usługa Cię interesuje?"
                          rows={4}
                          maxLength={3000}
                        />
                      </label>
                      <div className="honeypot" aria-hidden="true">
                        <label>
                          Strona internetowa
                          <input name="website" tabIndex={-1} autoComplete="off" />
                        </label>
                      </div>
                      {(mutation.isError || (mutation.isSuccess && !mutation.data.ok)) && (
                        <p role="alert" className="form-error">
                          Nie udało się zapisać zapytania. Spróbuj ponownie lub zadzwoń: {phone}.
                        </p>
                      )}
                      <button
                        className="button button-dark submit-button"
                        type="submit"
                        disabled={mutation.isPending}
                      >
                        {mutation.isPending ? "Zapisywanie…" : "Wyślij zapytanie"}
                        <ArrowUpRight size={18} />
                      </button>
                      <p className="form-note">
                        Dane wykorzystamy wyłącznie do kontaktu w sprawie Twojego zapytania.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 9. FINAL RECAP */}
          <section className="final-recap">
            <div className="wrap final-wrap">
              <Reveal as="h2">{finalRecap.heading}</Reveal>
              <Reveal as="p" delay={0.1}>
                {finalRecap.subheading}
              </Reveal>
              <Reveal delay={0.2} className="final-actions">
                <a
                  className="button button-light"
                  href={booksyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {finalRecap.ctaLabel} <ArrowUpRight size={17} />
                </a>
                <a className="final-phone" href={phoneHref}>
                  <Phone size={16} /> {phone}
                </a>
              </Reveal>
              <Reveal delay={0.3}>
                <ul className="final-fuds">
                  {finalRecap.fuds.map((fud) => (
                    <li key={fud}>
                      <ShieldCheck size={14} /> {fud}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        </main>

        <footer>
          <div className="wrap footer-main">
            <Brand footer />
            <p>Twój styl. Nasza pasja.</p>
            <a href="#top" className="back-top">
              Wróć na górę <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="wrap footer-bottom">
            <span>© 2026 SAINT HAIR Poznań, {city}</span>
            <span>FRYZJERSTWO Z CHARAKTEREM.</span>
          </div>
        </footer>

        <MobileStickyBar />
      </div>
    </MotionConfig>
  );
}
