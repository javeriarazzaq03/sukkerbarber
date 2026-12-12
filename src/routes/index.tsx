import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  AtSign,
  Baby,
  CalendarCheck,
  Cat,
  Clock,
  DoorOpen,
  Ear,
  Flame,
  Languages,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
  Scissors,
  Slice,
  Smile,
  Sparkles,
  Star,
  Toilet,
  Users,
  Wallet,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import cutImg from "@/assets/sukker-cut.jpg.asset.json";
import interiorImg from "@/assets/sukker-interior.jpg.asset.json";
import mirrorImg from "@/assets/sukker-mirror.jpg.asset.json";
import storefrontImg from "@/assets/sukker-storefront.jpg.asset.json";
import teamImg from "@/assets/sukker-team.jpg.asset.json";
import { Reveal } from "@/components/Reveal";
import { ShopMap } from "@/components/ShopMap";
import { Button } from "@/components/ui/button";
import { BUSINESS, DIRECTIONS_URL, REVIEWS_URL, whatsappLink } from "@/lib/business";
import { formatTime, getOpenStatus, WEEK, type OpenStatus } from "@/lib/hours";
import { COPY, REVIEWS, SERVICE_GROUPS, type Lang, type ServiceId } from "@/lib/i18n";

const TITLE = "Sukker Barber — Precision Cuts & Shaves in Taksim, Open Until 2 AM";
const DESCRIPTION =
  "Best barber in Taksim, Istanbul: skin fades, scissor cuts and hot-towel shaves by master barber Yousef. Arabic, English and Turkish spoken. Open late until 2:00 AM.";

const DAY_CODES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const toClock = (m: number) => formatTime(m, false);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["BarberShop", "HairSalon"],
  name: BUSINESS.name,
  alternateName: [BUSINESS.nameAr, BUSINESS.nameTr],
  telephone: BUSINESS.phoneE164,
  sameAs: [BUSINESS.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Şehit Muhtar, Taksim Yağhanesi Sk. No:2",
    addressLocality: "Beyoğlu",
    addressRegion: "İstanbul",
    postalCode: "34421",
    addressCountry: "TR",
  },
  geo: { "@type": "GeoCoordinates", latitude: BUSINESS.lat, longitude: BUSINESS.lng },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating.toFixed(1),
    reviewCount: BUSINESS.reviewCount,
  },
  openingHoursSpecification: WEEK.map((d, i) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: DAY_CODES[i],
    opens: toClock(d.open),
    closes: toClock(d.close),
  })),
  knowsLanguage: ["en", "ar", "tr"],
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: "ar" | "tr" } => {
    const lang = search["lang"];
    return lang === "ar" || lang === "tr" ? { lang } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

// Hours rows as the shop lists them: [index into copy.days, representative weekday, weekdays covered]
const HOURS_ROWS: { label: number; day: number; covers: number[] }[] = [
  { label: 0, day: 1, covers: [1] },
  { label: 1, day: 2, covers: [2] },
  { label: 2, day: 3, covers: [3, 4] },
  { label: 3, day: 5, covers: [5, 6] },
  { label: 4, day: 0, covers: [0] },
];

const AMENITY_ICONS: LucideIcon[] = [DoorOpen, CalendarCheck, Accessibility, Toilet, Baby, Users];
const POINT_ICONS: LucideIcon[] = [Scissors, Languages, Wallet, Cat];
const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  fade: Scissors,
  scissor: Wind,
  kids: Smile,
  shave: Flame,
  beard: Slice,
  mask: Sparkles,
  wax: Ear,
};
// Services in menu order, each tagged with the group it belongs to.
const SERVICES = SERVICE_GROUPS.flatMap((g) => g.ids.map((id) => ({ id, group: g.key })));

const WRAP = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const CARD = "rounded-2xl border border-border bg-card p-6";

function Stars() {
  return (
    <span className="flex gap-0.5 text-primary" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-3.5 fill-current" />
      ))}
    </span>
  );
}

// Small gold label used above headings and inside cards. Letter-spacing is dropped
// for Arabic, where it breaks the joined script.
function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`text-xs font-semibold tracking-[0.2em] text-primary uppercase rtl:text-sm rtl:tracking-normal ${className ?? ""}`}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-[1.75rem] leading-tight font-bold tracking-tight text-balance sm:text-4xl rtl:leading-snug rtl:tracking-normal">
        {title}
      </h2>
      {intro && <p className="mt-4 leading-7 text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}

function Mirror({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`mirror-frame ${className ?? ""}`}>
      <img
        src={src}
        alt={alt}
        width={192}
        height={320}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className="aspect-[3/5] w-full rounded-[50%] object-cover"
      />
    </div>
  );
}

function Index() {
  const { lang: searchLang } = Route.useSearch();
  const lang: Lang = searchLang ?? "en";
  const t = COPY[lang];
  const rtl = lang === "ar";
  const twelveHour = lang === "en";

  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [lang, rtl]);

  const bookUrl = whatsappLink(t.bookMessage);
  const statusLabel = status
    ? status.isOpen
      ? t.hero.openUntil(formatTime(status.closesAt, twelveHour))
      : t.hero.closedOpens(formatTime(status.opensAt, twelveHour))
    : t.hero.openLate;

  // The headline reads "<what we do> — <the hook>"; the hook gets its own gold line.
  const [headline, hook] = t.hero.title.split(" — ");

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#visit", label: t.nav.visit },
  ];

  const langs: { code: Lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "ar", label: "AR" },
    { code: "tr", label: "TR" },
  ];

  const gallery = [
    { src: mirrorImg.url, caption: t.gallery.captions.mirror },
    { src: cutImg.url, caption: t.gallery.captions.cut },
    { src: interiorImg.url, caption: t.gallery.captions.interior },
    { src: teamImg.url, caption: t.gallery.captions.team },
    { src: storefrontImg.url, caption: t.gallery.captions.storefront },
  ];

  return (
    <div
      dir={rtl ? "rtl" : "ltr"}
      lang={lang}
      className="min-h-screen bg-background text-foreground"
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div
          className={`${WRAP} grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3`}
        >
          <div className="flex min-w-0 items-center gap-10">
            <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
              <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
              <span
                className="truncate text-xs font-bold tracking-[0.1em] uppercase sm:text-[0.95rem] sm:tracking-[0.16em]"
                dir="ltr"
              >
                <span className="text-gold">Sukker</span> Barber
              </span>
            </a>
            <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              className="flex items-center rounded-full border border-border p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language"
            >
              {langs.map((l) => (
                <Link
                  key={l.code}
                  to="/"
                  search={l.code === "en" ? {} : { lang: l.code }}
                  resetScroll={false}
                  aria-current={l.code === lang ? "true" : undefined}
                  className={`rounded-full px-2 py-1.5 transition-colors sm:px-2.5 ${
                    l.code === lang
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <Button asChild className="h-9 rounded-full px-3 font-semibold sm:px-4">
              <a href={bookUrl} target="_blank" rel="noreferrer" aria-label={t.book}>
                <MessageCircle />
                <span className="hidden sm:inline">{t.book}</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero-glow">
          <div
            className={`${WRAP} grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16 lg:py-24`}
          >
            <div>
              <Eyebrow className="rise">{t.hero.eyebrow}</Eyebrow>
              <h1 className="rise mt-4 [--rise-delay:90ms] text-[2rem] leading-[1.15] font-bold tracking-tight text-balance sm:text-[2.75rem] lg:text-5xl rtl:leading-[1.4] rtl:tracking-normal">
                {headline}
                {hook && (
                  <span className="text-gold mt-3 block w-fit text-xl leading-snug font-semibold tracking-normal sm:text-2xl">
                    {hook}
                  </span>
                )}
              </h1>
              <p className="rise mt-5 max-w-xl leading-7 text-muted-foreground [--rise-delay:180ms] sm:text-lg sm:leading-8">
                {t.hero.sub}
              </p>

              <div className="rise mt-8 flex flex-col gap-3 [--rise-delay:270ms] sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full px-7 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-(--shadow-gold)"
                >
                  <a href={bookUrl} target="_blank" rel="noreferrer">
                    <MessageCircle />
                    {t.book}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full px-7 text-base font-semibold"
                >
                  <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                    <Navigation />
                    {t.directions}
                  </a>
                </Button>
              </div>

              <ul className="rise mt-8 flex flex-col gap-3 border-t [--rise-delay:360ms] border-border pt-6 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                <li>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-primary"
                  >
                    <span className="font-semibold text-primary">5.0</span>
                    <Stars />
                    <span className="text-muted-foreground">{t.hero.reviews}</span>
                  </a>
                </li>
                <li className="flex items-center gap-2 font-medium" data-testid="open-status">
                  <span className="relative flex size-2 shrink-0">
                    {(!status || status.isOpen) && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-success opacity-70 motion-reduce:hidden" />
                    )}
                    <span
                      className={`relative size-2 rounded-full ${
                        status && !status.isOpen ? "bg-destructive" : "bg-success"
                      }`}
                    />
                  </span>
                  {statusLabel}
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-primary" />
                  {t.hero.walk}
                </li>
              </ul>
            </div>

            {/* Mirrors */}
            <div
              className="mx-auto flex w-full max-w-sm items-center justify-center gap-4 lg:max-w-md lg:gap-5"
              dir="ltr"
            >
              <Mirror
                src={interiorImg.url}
                alt={t.gallery.captions.interior}
                className="mirror-drift w-[29%] [--rise-delay:320ms]"
              />
              <Mirror
                src={mirrorImg.url}
                alt={t.gallery.captions.mirror}
                className="mirror-drift w-[42%] [--rise-delay:200ms]"
                priority
              />
              <Mirror
                src={teamImg.url}
                alt={t.gallery.captions.team}
                className="mirror-drift w-[29%] [--rise-delay:440ms]"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-border bg-card/40">
          <div className={`${WRAP} py-16 lg:py-24`}>
            <SectionHeading
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              intro={t.services.intro}
            />

            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
              {SERVICES.map(({ id, group }, i) => {
                const item = t.services.items[id];
                const Icon = SERVICE_ICONS[id];
                const feature = i === 0;
                return (
                  <Reveal
                    as="li"
                    key={id}
                    delay={(i % 4) * 80}
                    className={feature ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3"}
                  >
                    <a
                      href={whatsappLink(t.serviceMessage(item.name))}
                      target="_blank"
                      rel="noreferrer"
                      className={`group relative flex h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-(--shadow-gold) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                        feature ? "flex-col sm:flex-row" : "flex-col"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="bg-gold absolute inset-x-0 top-0 z-10 h-0.5 origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                      />
                      <div className="relative flex min-w-0 flex-1 flex-col p-6">
                        <span
                          aria-hidden="true"
                          className="absolute end-5 top-4 text-5xl leading-none font-bold text-foreground/[0.06] tabular-nums transition-colors duration-300 group-hover:text-primary/25"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="bg-gold flex size-12 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow-(--shadow-gold) transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <Eyebrow className="mt-6 text-[0.68rem]">{t.services.groups[group]}</Eyebrow>
                        <h3
                          className={`mt-2 leading-snug font-semibold text-balance ${feature ? "text-xl sm:text-2xl" : "text-lg"}`}
                        >
                          {item.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                          {item.desc}
                        </p>
                        <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-semibold text-primary">
                          <span className="flex min-w-0 items-center gap-2">
                            <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                            {t.services.cta}
                          </span>
                          <ArrowRight
                            className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      {feature && (
                        <div className="relative order-first h-44 shrink-0 overflow-hidden sm:order-none sm:h-auto sm:w-[42%]">
                          <img
                            src={cutImg.url}
                            alt={t.gallery.captions.cut}
                            loading="lazy"
                            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-linear-to-t from-card via-card/20 to-transparent sm:bg-linear-to-r rtl:sm:bg-linear-to-l"
                          />
                        </div>
                      )}
                    </a>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-border">
          <div
            className={`${WRAP} grid gap-10 py-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16 lg:py-24`}
          >
            <Reveal className="mx-auto w-full max-w-[200px] lg:max-w-[240px]">
              <Mirror src={teamImg.url} alt={t.gallery.captions.team} />
            </Reveal>
            <div>
              <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
              <Reveal as="p" delay={80} className="mt-5 max-w-2xl leading-7 text-muted-foreground">
                {t.about.body}
              </Reveal>
              <ul className="mt-8 grid gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2">
                {t.about.points.map((p, i) => {
                  const Icon = POINT_ICONS[i] ?? Scissors;
                  return (
                    <Reveal as="li" key={p.title} delay={(i % 2) * 90} className="flex gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary">
                        <Icon className="size-[18px]" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold">{p.title}</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">{p.text}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Gallery & reviews */}
        <section id="gallery" className="border-t border-border bg-card/40">
          <div className={`${WRAP} py-16 lg:py-24`}>
            <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
            <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:scroll-px-8 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
              {gallery.map((g, i) => (
                <Reveal
                  as="li"
                  key={g.src}
                  delay={i * 70}
                  className="w-[46%] max-w-[210px] shrink-0 snap-start sm:w-[30%] lg:w-auto lg:max-w-none"
                >
                  <figure className="group">
                    <div className="overflow-hidden rounded-xl border border-border">
                      <img
                        src={g.src}
                        alt={g.caption}
                        loading="lazy"
                        className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm text-muted-foreground">
                      {g.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>

            <div className="mt-16 border-t border-border pt-12 sm:flex sm:items-end sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <h3 className="text-2xl font-bold tracking-tight rtl:tracking-normal">
                  {t.gallery.reviewsTitle}
                </h3>
                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">5.0</span>
                  <Stars />
                  <span>{t.hero.reviews}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t.gallery.reviewsNote}</p>
              </div>
              <a
                href={REVIEWS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block shrink-0 text-sm font-semibold text-primary underline underline-offset-4 sm:mt-0"
              >
                {t.gallery.reviewsCta}
              </a>
            </div>
            <ul className="mt-8 gap-5 md:columns-2 lg:columns-3">
              {REVIEWS.map((r, i) => (
                <Reveal
                  as="li"
                  key={r.name}
                  delay={(i % 3) * 80}
                  className={`${CARD} mb-5 break-inside-avoid`}
                >
                  <Quote className="size-5 text-primary" aria-hidden="true" />
                  <blockquote
                    dir="ltr"
                    lang="en"
                    className="mt-3 text-[0.95rem] leading-7 whitespace-pre-line"
                  >
                    {r.text}
                  </blockquote>
                  <p className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
                    <span className="min-w-0 truncate font-semibold" dir="ltr">
                      {r.name}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {t.gallery.googleReview}
                    </span>
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="border-t border-border">
          <div className={`${WRAP} py-16 lg:py-24`}>
            <SectionHeading eyebrow={t.visit.eyebrow} title={t.visit.title} />
            <Reveal className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div className="flex flex-col gap-6">
                <ShopMap fallbackLabel={t.visit.mapFallback} className="min-h-[320px] flex-1" />
                <div className={`${CARD} sm:flex sm:items-center sm:justify-between sm:gap-6`}>
                  <div className="min-w-0">
                    <Eyebrow>{t.visit.addressLabel}</Eyebrow>
                    <address className="mt-3 leading-6 font-semibold not-italic" dir="ltr">
                      {BUSINESS.address}
                    </address>
                    <p className="mt-1.5 text-sm text-muted-foreground">{t.visit.landmark}</p>
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-5 shrink-0 rounded-full font-semibold sm:mt-0"
                  >
                    <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                      <Navigation />
                      {t.directions}
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className={CARD}>
                  <Eyebrow className="flex items-center gap-2">
                    <Clock className="size-4" />
                    {t.visit.hoursLabel}
                  </Eyebrow>
                  <dl className="mt-3 divide-y divide-border text-sm">
                    {HOURS_ROWS.map((row) => {
                      const hours = WEEK[row.day] ?? WEEK[0];
                      const isToday = status ? row.covers.includes(status.day) : false;
                      return (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between gap-4 py-3 last:pb-0 ${isToday ? "font-semibold text-primary" : ""}`}
                        >
                          <dt className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            {t.visit.days[row.label]}
                            {isToday && (
                              <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] leading-4 text-primary-foreground uppercase">
                                {t.visit.today}
                              </span>
                            )}
                          </dt>
                          <dd dir="ltr" className="shrink-0 whitespace-nowrap tabular-nums">
                            {formatTime(hours.open, twelveHour)} –{" "}
                            {formatTime(hours.close, twelveHour)}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className={`${CARD} flex-1`}>
                  <Eyebrow>{t.visit.contactLabel}</Eyebrow>
                  <ul className="mt-4 space-y-3.5 text-sm font-medium">
                    <li>
                      <a
                        href={bookUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 hover:text-primary"
                      >
                        <MessageCircle className="size-4 shrink-0 text-primary" />
                        <span>
                          WhatsApp · <span dir="ltr">{BUSINESS.phoneDisplay}</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${BUSINESS.phoneE164}`}
                        className="flex items-center gap-3 hover:text-primary"
                      >
                        <Phone className="size-4 shrink-0 text-primary" />
                        <span dir="ltr">{BUSINESS.phoneLocal}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={BUSINESS.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 hover:text-primary"
                      >
                        <AtSign className="size-4 shrink-0 text-primary" />
                        <span dir="ltr">Instagram · {BUSINESS.instagramHandle}</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal className={`${CARD} mt-6`}>
              <Eyebrow>{t.visit.goodToKnow}</Eyebrow>
              <ul className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {t.visit.amenities.map((a, i) => {
                  const Icon = AMENITY_ICONS[i] ?? DoorOpen;
                  return (
                    <li key={a} className="flex items-start gap-3">
                      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="min-w-0">{a}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card/40">
        <div className={`${WRAP} py-10`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-bold tracking-[0.16em] uppercase" dir="ltr">
                <span className="text-gold">Sukker</span> Barber
              </p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                {t.footer.tagline}
              </p>
            </div>
            <div className="text-sm leading-6 text-muted-foreground md:max-w-sm md:text-end">
              <p dir="ltr">{BUSINESS.address}</p>
              <p className="mt-1">
                <a href={`tel:${BUSINESS.phoneE164}`} dir="ltr" className="hover:text-primary">
                  {BUSINESS.phoneDisplay}
                </a>
                {" · "}
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  dir="ltr"
                  className="hover:text-primary"
                >
                  {BUSINESS.instagramHandle}
                </a>
              </p>
            </div>
          </div>
          <p className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
            © {BUSINESS.name}. {t.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
