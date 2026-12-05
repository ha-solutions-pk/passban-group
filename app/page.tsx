import {
  ShieldCheckIcon,
  UserIcon,
  MapPinIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  ClockIcon,
  HomeIcon,
  KeyIcon,
  BuildingOfficeIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import {
  clinic,
  hoursNote,
  serviceGroups,
  sampleProperties,
  faqs,
  heroImage,
  officeImage,
} from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";

const GROUP_ICONS = [HomeIcon, KeyIcon, BuildingOfficeIcon];

/** The keyline — the Passban motif. A single thin brass rule, like a
 * property boundary line, with a small square post at each end. */
function Keyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 12"
      fill="none"
      className={`keyline ${className ?? ""}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <line x1="8" y1="6" x2="1192" y2="6" stroke="currentColor" strokeWidth="2" />
      <rect x="0" y="0" width="12" height="12" fill="currentColor" />
      <rect x="1188" y="0" width="12" height="12" fill="currentColor" />
    </svg>
  );
}

function KeylineSmall() {
  return (
    <svg
      viewBox="0 0 56 4"
      className="keyline-small text-accent"
      aria-hidden="true"
    >
      <rect width="56" height="4" fill="currentColor" />
    </svg>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
      <KeylineSmall />
      <p
        className={`mt-4 text-sm font-bold uppercase tracking-widest ${
          dark ? "text-gold" : "text-accent-dark"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-2 text-balance font-display text-3xl font-bold tracking-tight md:text-4xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={`mt-3 max-w-2xl text-lg leading-relaxed ${
            dark ? "text-navy-100" : "text-muted"
          }`}
        >
          {lede}
        </p>
      ) : null}
    </Reveal>
  );
}

export default function Home() {
  return (
    <div id="top">
      {/* ---------- Hero ---------- */}
      <section
        className="relative overflow-hidden bg-navy-900 pb-14 pt-10 text-white md:pb-20 md:pt-16"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="animate-hero inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-4 py-1.5 text-sm font-semibold text-gold">
              <ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />
              DHA-registered dealer · {clinic.dhaRegistration}
            </p>
            <h1
              id="hero-heading"
              className="animate-hero animate-hero-delay-1 mt-5 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            >
              Find your place in DHA, Lahore.
            </h1>
            <p className="animate-hero animate-hero-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-navy-100">
              The Passban Group buys, sells and rents houses and plots in
              DHA — handled by the owner himself, from an office in Phase 4.
              One call, one person, no run-around.
            </p>
            <div className="animate-hero animate-hero-delay-3 mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp us — {clinic.phoneDisplay}
              </a>
              <a
                href={`tel:${clinic.phoneTel}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 font-bold text-white transition duration-300 hover:border-white hover:bg-white/10"
              >
                <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                Call {clinic.phoneDisplay}
              </a>
            </div>
            <ul className="animate-hero animate-hero-delay-4 mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] font-medium text-navy-100">
              <li className="flex items-center gap-1.5">
                <CheckCircleIcon className="h-5 w-5 text-gold" aria-hidden="true" />
                Owner-led, not a call centre
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircleIcon className="h-5 w-5 text-gold" aria-hidden="true" />
                Office in DHA Phase 4
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircleIcon className="h-5 w-5 text-gold" aria-hidden="true" />
                Buy · Sell · Rent
              </li>
            </ul>
          </div>
          <div className="animate-hero-photo relative">
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              width={1600}
              height={1067}
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl shadow-black/40"
            />
            <div className="absolute inset-x-4 -bottom-5 rounded-xl bg-white px-5 py-4 text-ink shadow-xl shadow-black/20 sm:inset-x-8">
              <p className="flex items-start gap-2 text-[0.95rem] font-semibold leading-snug">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {clinic.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <ClockIcon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {hoursNote}
              </p>
            </div>
          </div>
        </div>
        <div className="container-responsive mt-14 text-gold/60 md:mt-16">
          <Keyline />
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="border-b border-navy-100 bg-white py-8" aria-label="Why deal with us">
        <div className="container-responsive grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheckIcon,
              title: "DHA-registered dealer",
              text: `Registration ${clinic.dhaRegistration}`,
            },
            {
              icon: UserIcon,
              title: "Owner-led",
              text: "You deal with the owner directly",
            },
            {
              icon: MapPinIcon,
              title: "Based in DHA Phase 4",
              text: "The area we know best",
            },
            {
              icon: ChatBubbleLeftRightIcon,
              title: "WhatsApp-first",
              text: "Fast answers on 0321 7277226",
            },
          ].map((item) => (
            <Reveal key={item.title} delay={0}>
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent-dark">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold leading-snug text-ink">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section
        id="services"
        className="scroll-mt-24 py-16 md:py-24"
        aria-labelledby="services-heading"
      >
        <div className="container-responsive">
          <SectionHeading
            id="services-heading"
            eyebrow="What we do"
            title="Buy, sell or rent — in DHA"
            lede="Three things, done properly. Tell us which one you need and we take it from there."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {serviceGroups.map((group, i) => {
              const Icon = GROUP_ICONS[i % GROUP_ICONS.length];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    {group.image ? (
                      <div className="overflow-hidden">
                        <img
                          src={group.image}
                          alt={group.imageAlt ?? group.title}
                          width={1600}
                          height={1067}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-gold">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">
                        {group.blurb}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] font-medium text-ink">
                            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={clinic.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-accent-dark hover:text-accent"
                      >
                        Ask on WhatsApp
                        <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Why us ---------- */}
      <section
        id="why"
        className="scroll-mt-24 bg-navy-900 py-16 text-white md:py-24"
        aria-labelledby="why-heading"
      >
        <div className="container-responsive grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="left">
            <img
              src={officeImage.src}
              alt={officeImage.alt}
              width={1600}
              height={1067}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl shadow-black/40"
            />
          </Reveal>
          <div>
            <SectionHeading
              id="why-heading"
              eyebrow="Why The Passban Group"
              title="A dealer you can actually reach"
              lede="Property deals go wrong when nobody answers the phone. Here, the person who answers is the person who owns the agency."
              dark
            />
            <ul className="mt-8 space-y-5">
              {[
                {
                  title: "Registered with DHA",
                  text: `The Passban Group is a DHA-registered dealer (registration ${clinic.dhaRegistration}) — a proper, listed agency, not a roadside broker.`,
                },
                {
                  title: "You speak to the owner",
                  text: "Muhammad Asif Ur Rehman runs the agency himself. Your enquiry, your viewings and your negotiation are all handled by the same person.",
                },
                {
                  title: "We know Phase 4",
                  text: "Our office is in Sector 3-AA Commercial, Phase 4. We deal in the streets around us every day — so we know what things are actually worth here.",
                },
                {
                  title: "WhatsApp first, always",
                  text: "Message us on 0321 7277226 and you get an answer during office hours — no forms that go nowhere, no waiting for a callback that never comes.",
                },
              ].map((point) => (
                <Reveal key={point.title}>
                  <li className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-1 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">{point.title}</p>
                      <p className="mt-1 leading-relaxed text-navy-100">{point.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Owner ---------- */}
      <section
        id="owner"
        className="scroll-mt-24 py-16 md:py-24"
        aria-labelledby="owner-heading"
      >
        <div className="container-responsive">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
            <Reveal variant="scale" className="mx-auto lg:mx-0">
              <div className="flex h-44 w-44 items-center justify-center rounded-full bg-navy-800 font-display text-6xl font-bold text-gold shadow-xl shadow-navy-900/20">
                {clinic.owner.initials}
              </div>
            </Reveal>
            <div>
              <SectionHeading
                id="owner-heading"
                eyebrow="Meet the owner"
                title={clinic.owner.name}
                lede={clinic.owner.bio}
              />
              <Reveal delay={1}>
                <p className="mt-4 text-lg font-semibold text-ink">
                  {clinic.owner.title}
                </p>
                <p className="mt-1 text-muted">
                  Also known as {clinic.owner.alsoKnownAs} · DHA-registered
                  dealer, registration {clinic.dhaRegistration}
                </p>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  Message the owner on WhatsApp
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Featured properties (samples) ---------- */}
      <section
        id="featured"
        className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24"
        aria-labelledby="featured-heading"
      >
        <div className="container-responsive">
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured properties"
            title="The kind of property we deal in"
            lede="These are samples showing how the agency's real listings will look here — not live properties. Ask on WhatsApp and we will tell you what is actually available right now."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {sampleProperties.map((prop, i) => (
              <Reveal key={`${prop.type}-${i}`} delay={(i % 3) as 0 | 1 | 2}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={prop.image}
                      alt={prop.imageAlt}
                      width={1600}
                      height={1067}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold">
                      Sample listing
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {prop.type}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold text-muted">
                      <MapPinIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                      {prop.area}
                    </p>
                    <p className="mt-2 flex-1 leading-relaxed text-muted">{prop.note}</p>
                    <p className="mt-4 rounded-lg bg-accent-light px-3 py-2 text-sm font-medium text-accent-dark">
                      Illustrative example — not a live listing. Enquire on
                      WhatsApp for what is available now.
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="how-heading">
        <div className="container-responsive">
          <SectionHeading
            id="how-heading"
            eyebrow="How it works"
            title="Three steps to your property"
            lede="No portals, no endless scrolling — a conversation, a viewing, and a deal."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Tell us what you need",
                text: "Call or WhatsApp 0321 7277226 — buying, selling or renting, and what kind of property. Or fill in the enquiry form below.",
              },
              {
                step: "2",
                title: "See the options",
                text: "We show you the properties that actually fit, and arrange the viewings at times that suit you.",
              },
              {
                step: "3",
                title: "We handle the deal",
                text: "Negotiation through to completion, with the owner handling it himself — so nothing gets lost between people.",
              },
            ].map((item, i) => (
              <Reveal key={item.step} delay={(i % 3) as 0 | 1 | 2}>
                <li className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 font-display text-xl font-bold text-gold">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Enquiry form ---------- */}
      <section
        id="book"
        className="scroll-mt-24 border-y border-navy-100 bg-navy-50 py-16 md:py-24"
        aria-labelledby="book-heading"
      >
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              id="book-heading"
              eyebrow="Enquire now"
              title="Ask about a property"
              lede="Tell us what you are looking for and we will come back to you on WhatsApp during office hours. Nothing is stored on this website — your details open in WhatsApp."
            />
            <Reveal delay={1}>
              <p className="mt-6 font-semibold leading-relaxed text-ink">
                <PhoneIcon className="mr-1.5 inline h-5 w-5 align-[-3px] text-accent" aria-hidden="true" />
                Prefer to talk?{" "}
                <a href={`tel:${clinic.phoneTel}`} className="hover:text-accent-dark hover:underline">
                  Call
                </a>{" "}
                or{" "}
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent-dark hover:underline"
                >
                  WhatsApp {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 flex items-start gap-2 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {hoursNote}
              </p>
            </Reveal>
          </div>
          <Reveal variant="right">
            <BookForm />
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section
        id="faq"
        className="scroll-mt-24 py-16 md:py-24"
        aria-labelledby="faq-heading"
      >
        <div className="container-responsive max-w-4xl">
          <SectionHeading
            id="faq-heading"
            eyebrow="Questions"
            title="Frequently asked questions"
          />
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <Reveal key={faq.q}>
                <details className="group rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm open:border-navy-300">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-700">
                    {faq.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-xl font-bold text-navy-800 transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{faq.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Visit us ---------- */}
      <section
        id="visit"
        className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24"
        aria-labelledby="visit-heading"
      >
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              id="visit-heading"
              eyebrow="Visit us"
              title="Our office in DHA Phase 4"
              lede="Come and see us, or message first and we will expect you."
            />
            <Reveal delay={1}>
              <p className="mt-6 flex items-start gap-2 text-lg font-semibold leading-relaxed text-ink">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-2 hover:text-accent-dark hover:underline"
                >
                  {clinic.address}
                </a>
              </p>
              <p className="mt-4 flex items-center gap-2 font-semibold text-ink">
                <PhoneIcon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <a href={`tel:${clinic.phoneTel}`} className="hover:text-accent-dark hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy-800 px-6 py-3 font-bold text-navy-800 transition duration-300 hover:bg-navy-50"
              >
                <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                Get directions on Google Maps
              </a>
            </Reveal>
          </div>
          <Reveal variant="right">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left">
                <caption className="px-6 pt-6 text-left font-display text-xl font-bold text-ink">
                  Opening hours
                </caption>
                <tbody>
                  {[
                    ["Monday – Friday", "10:00 AM – 7:00 PM"],
                    ["Saturday", "10:00 AM – 7:00 PM"],
                    ["Sunday", "11:00 AM – 8:00 PM"],
                  ].map(([day, time]) => (
                    <tr key={day} className="border-t border-slate-100">
                      <th scope="row" className="px-6 py-4 font-semibold text-ink">
                        {day}
                      </th>
                      <td className="px-6 py-4 text-muted">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-slate-100 bg-navy-50 px-6 py-4 text-sm leading-relaxed text-muted">
                WhatsApp messages are answered during these hours. If you
                message outside them, we will reply when the office opens.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="bg-navy-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <div className="container-responsive text-center">
          <Reveal>
            <h2
              id="closing-heading"
              className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              Looking for a property in DHA? Start with a message.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100">
              One message on WhatsApp, and the owner himself will take it
              from there.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a
                href={`tel:${clinic.phoneTel}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/40 px-7 py-3 font-bold text-white transition duration-300 hover:border-white hover:bg-white/10"
              >
                <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                Call now
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
