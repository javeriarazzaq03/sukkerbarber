import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  Baby,
  CalendarCheck,
  Cat,
  Clock,
  DoorOpen,
  Languages,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
  Scissors,
  Star,
  Toilet,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import cutImg from "@/assets/sukker-cut.jpg.asset.json";
import interiorImg from "@/assets/sukker-interior.jpg.asset.json";
import mirrorImg from "@/assets/sukker-mirror.jpg.asset.json";
import storefrontImg from "@/assets/sukker-storefront.jpg.asset.json";
import teamImg from "@/assets/sukker-team.jpg.asset.json";
import { ShopMap } from "@/components/ShopMap";
import { Button } from "@/components/ui/button";
import { BUSINESS, DIRECTIONS_URL, REVIEWS_URL, whatsappLink } from "@/lib/business";
import { formatTime, getOpenStatus, WEEK, type OpenStatus } from "@/lib/hours";
import { COPY, REVIEWS, SERVICE_GROUPS, type Lang } from "@/lib/i18n";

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

function Stars() {
  return (
    <span className="flex gap-0.5 text-primary" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
    </span>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight font-extrabold text-balance sm:text-4xl">
        {title}
      </h2>
    </div>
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
    { src: mirrorImg.url, caption: t.gallery.captions.mirror, ratio: "aspect-[3/5]" },
    { src: cutImg.url, caption: t.gallery.captions.cut, ratio: "aspect-[4/5]" },
    { src: interiorImg.url, caption: t.gallery.captions.interior, ratio: "aspect-[3/5]" },
    { src: teamImg.url, caption: t.gallery.captions.team, ratio: "aspect-[3/5]" },
    { src: storefrontImg.url, caption: t.gallery.captions.storefront, ratio: "aspect-[4/5]" },
  ];

  return (
    <div
      dir={rtl ? "rtl" : "ltr"}
      lang={lang}
      className="min-h-screen bg-background text-foreground"
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-8">
            <a href="#top" className="flex min-w-0 items-center gap-2.5">
              <img src="/favicon.svg" alt="" width={32} height={32} className="size-8 shrink-0" />
              <span className="truncate text-base font-extrabold tracking-[0.18em] uppercase">
                <span className="text-gold">Sukker</span> Barber
              </span>
            </a>
            <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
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
                  className={`rounded-full px-2.5 py-1.5 transition-colors ${
                    l.code === lang
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <Button asChild className="rounded-full font-bold">
              <a href={bookUrl} target="_blank" rel="noreferrer">
                <MessageCircle />
                <span className="sm:hidden">{t.bookShort}</span>
                <span className="hidden sm:inline">{t.book}</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 end-[-10%] size-[520px] rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:py-24">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                {t.hero.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl leading-[1.12] font-extrabold text-balance sm:text-5xl lg:text-[3.4rem]">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t.hero.sub}
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <a
                  href={REVIEWS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-primary/40 bg-card px-4 py-2 font-semibold"
                >
                  <span className="text-primary">5.0</span>
                  <Stars />
                  <span className="text-muted-foreground">({t.hero.reviews})</span>
                </a>
                <span
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 font-semibold"
                  data-testid="open-status"
                >
                  <span
                    className={`size-2 rounded-full ${
                      status && !status.isOpen ? "bg-destructive" : "bg-success"
                    }`}
                  />
                  {statusLabel}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-13 rounded-full px-8 text-base font-bold">
                  <a href={bookUrl} target="_blank" rel="noreferrer">
                    <MessageCircle />
                    {t.book}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-13 rounded-full px-8 text-base font-bold"
                >
                  <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                    <Navigation />
                    {t.directions}
                  </a>
                </Button>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-primary" />
                {t.hero.walk}
              </p>
            </div>

            {/* Mirrors */}
            <div
              className="mx-auto flex w-full max-w-md items-center justify-center gap-4 sm:gap-5"
              dir="ltr"
            >
              <Mirror
                src={interiorImg.url}
                alt={t.gallery.captions.interior}
                className="w-[30%] translate-y-8"
              />
              <Mirror
                src={mirrorImg.url}
                alt={t.gallery.captions.mirror}
                className="w-[40%]"
                priority
              />
              <Mirror
                src={teamImg.url}
                alt={t.gallery.captions.team}
                className="w-[30%] -translate-y-8"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-border bg-card/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />
            <p className="mt-4 max-w-2xl text-muted-foreground">{t.services.intro}</p>

            <div className="mt-12 space-y-12">
              {SERVICE_GROUPS.map((group) => (
                <div key={group.key}>
                  <h3 className="flex items-center gap-4 text-sm font-bold tracking-[0.2em] text-primary uppercase">
                    {t.services.groups[group.key]}
                    <span className="h-px flex-1 bg-border" />
                  </h3>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.ids.map((id) => {
                      const item = t.services.items[id];
                      return (
                        <article
                          key={id}
                          className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
                        >
                          <h4 className="text-lg font-bold">{item.name}</h4>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                            {item.desc}
                          </p>
                          <Button
                            asChild
                            variant="outline"
                            className="mt-5 rounded-full border-primary/50 font-semibold text-primary hover:text-primary"
                          >
                            <a
                              href={whatsappLink(t.serviceMessage(item.name))}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${t.services.cta}: ${item.name}`}
                            >
                              <MessageCircle />
                              {t.services.cta}
                            </a>
                          </Button>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:py-24">
            <div className="mx-auto w-full max-w-[230px]">
              <Mirror src={teamImg.url} alt={t.gallery.captions.team} />
            </div>
            <div>
              <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
              <p className="mt-6 leading-relaxed text-muted-foreground">{t.about.body}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {t.about.points.map((p, i) => {
                  const Icon = POINT_ICONS[i] ?? Scissors;
                  return (
                    <li
                      key={p.title}
                      className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                    >
                      <span className="bg-gold flex size-10 shrink-0 items-center justify-center rounded-full text-primary-foreground">
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold">{p.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Gallery & reviews */}
        <section id="gallery" className="border-t border-border bg-card/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
            <ul className="mt-10 grid grid-cols-2 items-end gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {gallery.map((g) => (
                <li key={g.src} className="mx-auto w-full max-w-[200px]">
                  <figure className="rounded-2xl border border-primary/30 bg-card p-2">
                    <img
                      src={g.src}
                      alt={g.caption}
                      loading="lazy"
                      className={`${g.ratio} w-full rounded-xl object-cover`}
                    />
                    <figcaption className="px-1 pt-2.5 pb-1 text-center text-xs font-medium text-muted-foreground">
                      {g.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>

            <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-extrabold">{t.gallery.reviewsTitle}</h3>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-bold text-primary">5.0</span>
                  <Stars />
                  <span>
                    ({t.hero.reviews}) · {t.gallery.reviewsNote}
                  </span>
                </p>
              </div>
              <a
                href={REVIEWS_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-primary underline underline-offset-4"
              >
                {t.gallery.reviewsCta}
              </a>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {REVIEWS.map((r) => (
                <li
                  key={r.name}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <Quote className="size-6 text-primary" aria-hidden="true" />
                  <blockquote dir="ltr" lang="en" className="mt-3 flex-1 text-sm leading-relaxed whitespace-pre-line">
                    {r.text}
                  </blockquote>
                  <p className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
                    <span className="min-w-0 truncate font-bold" dir="ltr">
                      {r.name}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {t.gallery.googleReview}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <SectionHeading eyebrow={t.visit.eyebrow} title={t.visit.title} />
            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div className="space-y-6">
                <ShopMap fallbackLabel={t.visit.mapFallback} />
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    {t.visit.addressLabel}
                  </p>
                  <address className="mt-3 font-semibold not-italic" dir="ltr">
                    {BUSINESS.address}
                  </address>
                  <p className="mt-2 text-sm text-muted-foreground">{t.visit.landmark}</p>
                  <Button asChild variant="outline" className="mt-5 rounded-full font-semibold">
                    <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
                      <Navigation />
                      {t.directions}
                    </a>
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    <Clock className="size-4" />
                    {t.visit.hoursLabel}
                  </p>
                  <dl className="mt-4 divide-y divide-border text-sm">
                    {HOURS_ROWS.map((row) => {
                      const hours = WEEK[row.day] ?? WEEK[0];
                      const isToday = status ? row.covers.includes(status.day) : false;
                      return (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between gap-4 py-3 ${isToday ? "font-bold text-primary" : ""}`}
                        >
                          <dt className="flex items-center gap-2">
                            {t.visit.days[row.label]}
                            {isToday && (
                              <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground uppercase">
                                {t.visit.today}
                              </span>
                            )}
                          </dt>
                          <dd dir="ltr" className="shrink-0 tabular-nums">
                            {formatTime(hours.open, twelveHour)} –{" "}
                            {formatTime(hours.close, twelveHour)}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    {t.visit.contactLabel}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm font-semibold">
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
                        <span className="w-4 shrink-0 text-center text-primary">@</span>
                        <span dir="ltr">Instagram · {BUSINESS.instagramHandle}</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    {t.visit.goodToKnow}
                  </p>
                  <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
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
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-extrabold tracking-[0.18em] uppercase">
              <span className="text-gold">Sukker</span> Barber
            </p>
            <p className="mt-1 text-sm text-muted-foreground" dir="auto">
              {BUSINESS.nameAr} · {BUSINESS.nameTr}
            </p>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>
          <div className="text-sm text-muted-foreground md:text-end">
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
            <p className="mt-3 text-xs">
              © {BUSINESS.name}. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
