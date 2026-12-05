import {
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
  CameraIcon,
  PencilSquareIcon,
  FaceSmileIcon,
} from "@heroicons/react/24/outline";
import {
  clinic,
  hoursNote,
  hoursRows,
  serviceGroups,
  faqs,
  heroImage,
  operatoryImage,
} from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";

const GROUP_ICONS = [
  PencilSquareIcon,
  SparklesIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  CheckCircleIcon,
];

/** The smile arc — the Ideal Smile motif. A single shallow curve, like a smile. */
function SmileArc({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 60"
      fill="none"
      className={`smile-arc ${className ?? ""}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M 0 8 Q 600 58 1200 8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <svg
        viewBox="0 0 44 14"
        fill="none"
        className="smile-arc-small mb-4 text-accent"
        aria-hidden="true"
      >
        <path
          d="M 2 3 Q 22 13 42 3"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);

  return (
    <div id="top">
      {/* ---------- HERO (photo-led, arch) ---------- */}
      <section
        className="relative overflow-hidden bg-ice"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-800 shadow-sm">
                <span className="text-gold" aria-hidden="true">
                  ★★★★★
                </span>
                {clinic.rating} out of 5 · {clinic.reviewCount} Google reviews
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                Your ideal smile, designed before we begin.
              </h1>
              <div className="mt-5 animate-hero-photo animate-hero-delay-2 md:hidden">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="arch-img h-auto w-full shadow-xl"
                />
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                Ideal Smile Dentistry in DHA Phase 4, Lahore — Digital Smile
                Design, smile makeovers, cosmetic dentistry and same-day
                full-arch implants from Dr. Aqib Mudassar, DDS (USA), with 15
                years of practice in the United States. Rated 4.8 out of 5 by{" "}
                {clinic.reviewCount} patients on Google.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-3 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900 hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to book
                </a>
                <a
                  href={`tel:${clinic.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-navy-800 px-7 py-3 font-bold text-navy-800 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  {clinic.reviewCount} Google reviews
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  DDS (USA) · California board-certified 2003
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Same-day full-arch implants
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="arch-img overflow-hidden shadow-2xl">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="flex items-center gap-1.5 text-lg font-extrabold text-ink">
                  <StarIcon className="h-5 w-5 fill-gold text-gold" aria-hidden="true" />
                  {clinic.rating} / 5
                </p>
                <p className="text-sm text-muted">
                  {clinic.reviewCount} patient reviews
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Smile-arc divider strip — the Ideal Smile motif, under the hero. */}
        <div className="text-accent">
          <div className="container-responsive pb-4">
            <SmileArc />
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- MEET THE DOCTOR ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="doctor-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Meet the doctor"
              intro="One doctor, one standard — American training, brought home to DHA. Dr. Aqib Mudassar earned his DDS in the United States and practised there for 15 years."
            />
          </Reveal>
          <div className="mt-10 max-w-3xl">
            <Reveal variant="left">
              <article className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-navy-800 font-display text-2xl font-semibold text-gold">
                  {clinic.doctors.lead.initials}
                </span>
                <h3 id="doctor-heading" className="mt-5 font-display text-2xl font-semibold text-ink">
                  {clinic.doctors.lead.name}
                </h3>
                <p className="mt-1 font-semibold text-navy-700">{clinic.doctors.lead.title}</p>
                <p className="mt-3 text-lg leading-relaxed text-muted">{clinic.doctors.lead.bio}</p>
                <p className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-ink">
                  <span className="rounded-full bg-navy-50 px-3 py-1.5">DDS (USA)</span>
                  <span className="rounded-full bg-navy-50 px-3 py-1.5">15 years in the US</span>
                  <span className="rounded-full bg-navy-50 px-3 py-1.5">California board-certified 2003</span>
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Smile design, implants, surgery — all in one clinic"
              intro="From a smile designed on screen to a full set of teeth fixed in a single day — the treatments patients here actually come in for, planned carefully and explained first."
            />
          </Reveal>

          {/* Featured services — photo-topped cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{group.blurb}</p>
                      <ul className="mt-4 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                            <CheckCircleIcon
                              className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={clinic.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                      >
                        WhatsApp to book
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 2) as 0 | 1}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- DIGITAL SMILE DESIGN (dark band, real sequence) ---------- */}
      <section id="smile-design" className="scroll-mt-24 bg-navy-900 py-16 md:py-24" aria-labelledby="dsd-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <div>
              <svg
                viewBox="0 0 44 14"
                fill="none"
                className="smile-arc-small mb-4 text-accent"
                aria-hidden="true"
              >
                <path
                  d="M 2 3 Q 22 13 42 3"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <h2 id="dsd-heading" className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                See your new smile before any work begins.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-100">
                Digital Smile Design is the clinic&apos;s signature — your
                smile is designed digitally around your face, so the shape,
                the proportions and the result are agreed before a single
                tooth is touched.
              </p>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-navy-900 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                Ask about Smile Design
              </a>
              <div className="mt-8 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={operatoryImage.src}
                  alt={operatoryImage.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <ol className="space-y-5">
            {[
              {
                icon: CameraIcon,
                title: "Consultation and photos",
                body: "You tell us what you want to change. We take photos and records of your teeth and your face — the starting point for the design.",
              },
              {
                icon: PencilSquareIcon,
                title: "Your smile, designed on screen",
                body: "The new smile is drawn digitally around your face — shape, size and proportions — and shown to you before anything is done.",
              },
              {
                icon: FaceSmileIcon,
                title: "Treatment, exactly as designed",
                body: "Whitening, veneers, shaping — whatever the design calls for — carried out to the plan you already approved. No surprises.",
              },
            ].map((step, i) => (
              <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2}>
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-white">
                      <span className="mr-2 font-display text-gold">{i + 1}.</span>
                      {step.title}
                    </p>
                    <p className="mt-1 leading-relaxed text-navy-100">{step.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section id="why" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="American training, DHA care"
                intro="Fifteen years of practice in the United States is not a slogan — it is how this clinic works: plan first, explain everything, do it properly."
              />
            </Reveal>
            <ul className="mt-8 space-y-5">
              {[
                {
                  title: "Planned before it is done",
                  body: "Smile makeovers are designed digitally first; implants and surgery are planned in advance. You approve the plan before treatment starts.",
                },
                {
                  title: "Explained in plain words",
                  body: "What it is, what it costs, how many visits it takes — told to you clearly before any work begins. No jargon, no surprises at the desk.",
                },
                {
                  title: "Rated 4.8 by 322 patients",
                  body: "The clinic holds 4.8 stars across 322 Google reviews — the patients' own verdict on the care they received.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2}>
                  <li className="flex gap-4">
                    <CheckCircleIcon
                      className="mt-1 h-6 w-6 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-ink">{item.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">Fees, explained plainly</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Every mouth is different, so there is no one price list that
                fits everyone. Call or WhatsApp us, tell us what you need, and
                we will give you a clear price before you book.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "What it will cost — in full, before we begin",
                  "How many visits it will take",
                  "What to expect during and after treatment",
                  "What you can do at home to keep it fixed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-800 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                Ask about fees — {clinic.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- NEW PATIENTS ---------- */}
      <section className="border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="new-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="New here? Your first visit, step by step"
                intro="Three simple steps — and you will know exactly what to expect before you walk in."
              />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — a cleaning, a toothache, an implant, or a whole new smile. We will offer you the nearest times.",
                },
                {
                  title: "We confirm your time",
                  body: "We call you back to confirm, and tell you what to bring and what it will cost.",
                },
                {
                  title: "First visit: exam, X-rays, plan",
                  body: "A cleaning and exam, X-rays if needed, and a plain-English plan for anything we find — explained before anything is done.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 font-display text-lg font-semibold text-gold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">What to bring</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Your photo ID",
                  "A list of medicines you take",
                  "Your last dental X-rays, if you have them",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                First time at the dentist in a while? Tell us when you book —
                the team is used to nervous patients, and takes it slowly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- BOOK ---------- */}
      <section id="book" className="scroll-mt-24 border-y border-navy-100 bg-navy-50 py-16 md:py-24" aria-labelledby="book-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Book a visit"
                  intro="Fill in the form and it lands directly in the clinic's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
                />
              </Reveal>
              <p className="mt-6 flex items-center gap-3 text-lg font-bold text-navy-800">
                <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
                <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold text-navy-800">
                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                <a href={`tel:${clinic.phoneTel}`} className="underline-offset-4 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {hoursNote}
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {clinic.address}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <BookForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Questions patients ask"
              intro="Answers from the practice's public information. Anything else — call or WhatsApp and ask."
            />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
                <details className="group border-t border-slate-200 py-5 last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Visit us"
                  intro="185-CCA, DD Phase IV, DHA, Lahore."
                />
              </Reveal>
              <dl className="mt-8 space-y-4">
                {hoursRows.map((row) => (
                  <div key={row.day} className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                    <dt className="font-bold text-ink">{row.day}</dt>
                    <dd className="text-right text-muted">{row.time}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Phone / WhatsApp</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.phoneDisplay}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl bg-navy-800 p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8">
              <h3 className="font-display text-xl font-semibold">Getting here</h3>
              <p className="mt-3 leading-relaxed text-navy-100">
                {clinic.address}. In DD Phase IV, DHA — call or WhatsApp us
                if you need directions, and we will guide you in.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-navy-900 transition-colors hover:bg-navy-50"
                >
                  <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-navy-100">
                <HeartIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay} — the fastest way to reach us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-navy-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <div className="text-accent">
          <div className="container-responsive pb-10">
            <SmileArc />
          </div>
        </div>
        <Reveal>
          <div className="container-responsive max-w-3xl text-center md:text-left">
            <h2 id="closing-heading" className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready for your ideal smile? WhatsApp us.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100 md:mx-0">
              WhatsApp us and we will find a time that suits you. Tell us what
              you need — a smile makeover, implants, or just a check-up — and
              we will take it from there.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-navy-900 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a
                href="#book"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Request an appointment
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
