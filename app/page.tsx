import { Header } from "./components/Header";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Placeholder } from "./components/Placeholder";
import {
  ArrowRightIcon,
  CheckIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  WhatsAppIcon,
} from "./components/icons";
import {
  site,
  services,
  highlights,
  steps,
  testimonials,
  telLink,
  waLink,
  mapsLink,
  defaultWaMessage,
} from "@/lib/site";

// Gallery placeholders — labelled by celebration type, swapped for real photos later.
const gallery = [
  { label: "Birthday Balloon Arch", gradient: "from-rose-400 to-pink-500" },
  { label: "Baby Shower Setup", gradient: "from-sky-400 to-indigo-400" },
  { label: "Anniversary Room Décor", gradient: "from-rose-500 to-red-400" },
  { label: "Welcome Baby Backdrop", gradient: "from-amber-400 to-orange-400" },
  { label: "Kids Theme Party", gradient: "from-violet-400 to-fuchsia-500" },
  { label: "Grand Inauguration", gradient: "from-teal-400 to-emerald-500" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <Highlights />
        <Services />
        <Gallery />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

/* ------------------------------- Hero ---------------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* warm decorative wash */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "radial-gradient(60% 55% at 85% 10%, #fde8c8 0%, transparent 60%), radial-gradient(55% 50% at 10% 20%, #fcd6e5 0%, transparent 55%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary">
            <MapPinIcon width={14} height={14} />
            Navi Mumbai · Ghansoli
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl md:text-6xl">
            We make your{" "}
            <span className="text-primary">celebrations</span> unforgettable
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/70">
            {site.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-hover"
            >
              <WhatsAppIcon width={20} height={20} />
              Enquire on WhatsApp
            </a>
            <a
              href={telLink}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <PhoneIcon width={18} height={18} />
              {site.phone.display}
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-foreground/60">
            <span className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} width={16} height={16} />
              ))}
            </span>
            Trusted for 500+ happy celebrations
          </div>
        </div>

        {/* Hero collage of placeholders */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="animate-float space-y-3 sm:space-y-4">
              <Placeholder
                label="Birthday Décor"
                gradient="from-rose-400 to-pink-500"
                ratio="aspect-[3/4]"
              />
              <Placeholder
                label="Baby Shower"
                gradient="from-sky-400 to-indigo-400"
                ratio="aspect-square"
              />
            </div>
            <div
              className="animate-float space-y-3 pt-8 sm:space-y-4"
              style={{ animationDelay: "1.5s" }}
            >
              <Placeholder
                label="Anniversary"
                gradient="from-amber-400 to-rose-400"
                ratio="aspect-square"
              />
              <Placeholder
                label="Theme Party"
                gradient="from-violet-400 to-fuchsia-500"
                ratio="aspect-[3/4]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Highlights ------------------------------- */
function Highlights() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 md:py-10">
        {highlights.map((h) => (
          <div key={h.label} className="text-center">
            <div className="font-display text-3xl font-bold text-primary sm:text-4xl">
              {h.stat}
            </div>
            <div className="mt-1 text-sm text-foreground/60">{h.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Services -------------------------------- */
function Services() {
  return (
    <Section id="services" eyebrow="What we do" title="Decoration for every occasion">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.title}
            className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg hover:shadow-black/5"
          >
            <span
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.accent} text-white shadow-sm`}
              aria-hidden
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3c3 0 5 2.4 5 5.5S14.5 15 12 15s-5-3-5-6.5S9 3 12 3z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
              {s.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/65">
              {s.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ Gallery -------------------------------- */
function Gallery() {
  return (
    <Section
      id="work"
      eyebrow="Our work"
      title="A peek at the celebrations we've styled"
      muted
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {gallery.map((g) => (
          <Placeholder key={g.label} label={g.label} gradient={g.gradient} />
        ))}
      </div>
      <div className="mt-8 text-center">
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <InstagramIcon width={18} height={18} />
          See more on Instagram
          <ArrowRightIcon width={16} height={16} />
        </a>
      </div>
    </Section>
  );
}

/* --------------------------- How It Works ------------------------------ */
function HowItWorks() {
  return (
    <Section id="how" eyebrow="Simple & stress-free" title="How it works">
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="relative rounded-2xl border border-border bg-surface p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-on-primary">
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/65">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------- Why Us -------------------------------- */
function WhyUs() {
  const reasons = [
    "On-time setup, every single time",
    "Custom themes to match your idea & budget",
    "Fresh, high-quality balloons & materials",
    "Friendly team that handles everything",
    "Same-day & last-minute bookings welcome",
    "Serving all of Navi Mumbai",
  ];
  return (
    <Section eyebrow="Why families choose us" title="Celebrate without the stress" muted>
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <ul className="grid gap-3 sm:grid-cols-2">
          {reasons.map((r) => (
            <li
              key={r}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <CheckIcon width={15} height={15} />
              </span>
              <span className="text-sm font-medium text-foreground/80">{r}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl bg-gradient-to-br from-primary to-accent p-8 text-white shadow-lg">
          <h3 className="font-display text-2xl font-bold">
            Planning a celebration?
          </h3>
          <p className="mt-2 text-white/90">
            Tell us your date and theme — we&apos;ll take care of the rest. Get a
            quick quote today, no obligation.
          </p>
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary transition-transform hover:scale-[1.02]"
          >
            <WhatsAppIcon width={18} height={18} />
            Get a free quote
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------- Testimonials ----------------------------- */
function Testimonials() {
  return (
    <Section eyebrow="Kind words" title="What our customers say">
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.author}
            className="flex flex-col rounded-2xl border border-border bg-surface p-6"
          >
            <span className="flex text-accent" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} width={16} height={16} />
              ))}
            </span>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/75">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 border-t border-border pt-4">
              <div className="font-semibold text-foreground">{t.author}</div>
              <div className="text-xs text-foreground/55">{t.context}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------------- Contact CTA ----------------------------- */
function ContactCTA() {
  return (
    <section id="contact" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Get in touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Let&apos;s plan your celebration
            </h2>
            <p className="mt-3 max-w-md text-foreground/65">
              Call or message us with your date and idea. We reply quickly and
              love a good celebration.
            </p>

            <div className="mt-8 space-y-3">
              <ContactRow
                icon={<PhoneIcon width={20} height={20} />}
                label="Call us"
                value={site.phone.display}
                href={telLink}
              />
              <ContactRow
                icon={<WhatsAppIcon width={20} height={20} />}
                label="WhatsApp"
                value={site.phone.display}
                href={waLink(defaultWaMessage)}
                external
              />
              <ContactRow
                icon={<InstagramIcon width={20} height={20} />}
                label="Instagram"
                value={`@${site.instagram.handle}`}
                href={site.instagram.url}
                external
              />
              <ContactRow
                icon={<MapPinIcon width={20} height={20} />}
                label="Visit / Service area"
                value={`${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.pincode}`}
                href={mapsLink}
                external
              />
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title={`Map to ${site.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                site.address.mapsQuery,
              )}&output=embed`}
              className="h-full min-h-[320px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex items-start gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
        {icon}
      </span>
      <span className="min-w-0 flex-1 pt-0.5">
        <span className="block text-xs font-medium uppercase tracking-wider text-foreground/50">
          {label}
        </span>
        <span className="block break-words font-semibold leading-snug text-foreground">
          {value}
        </span>
      </span>
    </a>
  );
}

/* ------------------------------- Footer -------------------------------- */
function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6">
        <div className="font-display text-lg font-bold text-foreground">
          {site.name}
        </div>
        <p className="max-w-md text-sm text-foreground/55">
          {site.tagline} · Serving {site.serviceArea}
        </p>
        <div className="flex items-center gap-3">
          <a
            href={telLink}
            aria-label="Call us"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <PhoneIcon width={18} height={18} />
          </a>
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp us"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <WhatsAppIcon width={18} height={18} />
          </a>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <InstagramIcon width={18} height={18} />
          </a>
        </div>
        <p className="text-xs text-foreground/40">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* --------------------------- Section wrapper --------------------------- */
function Section({
  id,
  eyebrow,
  title,
  children,
  muted,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 ${muted ? "bg-muted/40" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
