import Image from "next/image";
import Link from "next/link";
import {
  AlarmClock,
  CircleCheckBig,
  Clock3,
  Globe,
  Headset,
  Leaf,
  Package,
  Phone,
  Repeat,
  ShieldCheck,
  Star,
  Timer,
  Truck,
  Zap,
} from "lucide-react";
import { HeroTextSlider } from "@/components/HeroTextSlider";
import { HeroTrustCarousel } from "@/components/HeroTrustCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TrustPhotoSection } from "@/components/TrustPhotoSection";
import { siteData } from "@/lib/site-data";

const specialistIcons = {
  "zap": Zap,
  "alarm-clock": AlarmClock,
  "repeat": Repeat,
  "truck": Truck,
} as const;

const GOOGLE_REVIEWS_URL = "https://share.google/eD9zOBZO4CQ5gczIK";

function RatingStars({ rating }: { rating: number }) {
  const boundedRating = Math.max(0, Math.min(5, rating));
  const fullStars = Math.floor(boundedRating);
  const fractionalFill = boundedRating - fullStars;

  return (
    <div className="flex items-center gap-1 text-[#facc15] [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
      {Array.from({ length: fullStars }).map((_, index) => (
        <Star key={`full-star-${index}`} className="h-4 w-4 fill-current" />
      ))}

      {fractionalFill > 0 ? (
        <span className="relative inline-flex h-4 w-4 items-center justify-center">
          <Star className="h-4 w-4 text-[#facc15]/60" />
          <span
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${fractionalFill * 100}%` }}
          >
            <Star className="h-4 w-4 fill-current text-[#facc15]" />
          </span>
        </span>
      ) : null}

      {Array.from({ length: Math.max(0, 5 - fullStars - (fractionalFill > 0 ? 1 : 0)) }).map(
        (_, index) => <Star key={`empty-star-${index}`} className="h-4 w-4 text-[#facc15]/60" />,
      )}
    </div>
  );
}

function ClientRatingLink() {
  const clientRating = Number.parseFloat(siteData.home.hero.clientRatingValue);

  return (
    <a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-4 inline-flex flex-col items-start transition-opacity duration-200 hover:opacity-90"
    >
      <RatingStars rating={Number.isNaN(clientRating) ? 0 : clientRating} />
      <p className="mt-2 text-sm font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] group-hover:underline decoration-white/80 underline-offset-2">
        {siteData.home.hero.clientRatingValue} {siteData.home.hero.clientRatingLabel}
      </p>
    </a>
  );
}

export default function Home() {
  return (
    <div className="-mt-20 pb-10">
      <section className="relative h-screen overflow-hidden">
        <Image
          src={siteData.assets.heroBanner}
          alt="ATL Enterprise courier services"
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-sky-50/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />

        <div className="relative z-20 section-wrap flex h-full flex-col justify-center py-24 md:justify-start md:py-36">
          <Reveal delay={0.05} className="mx-auto max-w-4xl text-center md:-translate-y-8">
            <h1 className="text-4xl font-bold leading-[1.08] text-[var(--atl-navy)] sm:text-5xl md:text-6xl">
              <span>{siteData.home.hero.titleStatic}</span>
              <br />
              <HeroTextSlider
                phrases={siteData.home.hero.rotatingPhrases}
                className="min-h-[1.1em] text-[var(--atl-orange)]"
              />
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[var(--atl-navy)] sm:text-lg sm:leading-7">
              {siteData.home.hero.description}
            </p>
            <Link
              href={siteData.home.hero.ctaHref}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-black px-6 py-2.5 text-base font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/35"
            >
              <span className="text-white">{siteData.home.hero.ctaLabel}</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[var(--atl-orange)]">
                <Phone className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>

          <Reveal
            delay={0.3}
            className="absolute bottom-10 left-8 hidden p-5 md:block"
          >
            <div className="flex items-center gap-1">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[var(--atl-navy)]">
                <Truck className="h-5 w-5" />
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[var(--atl-navy)]">
                <Globe className="h-5 w-5" />
              </span>
            </div>
            <ClientRatingLink />
          </Reveal>

          <Reveal delay={0.4} className="absolute bottom-10 right-8 hidden text-white md:block">
            <HeroTrustCarousel
              items={siteData.home.hero.trustTestimonials}
              heading={siteData.home.hero.trustLine}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:hidden">
            <Reveal delay={0.3} className="p-5">
              <div className="flex items-center gap-1">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[var(--atl-navy)]">
                  <Truck className="h-5 w-5" />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[var(--atl-navy)]">
                  <Globe className="h-5 w-5" />
                </span>
              </div>
              <ClientRatingLink />
            </Reveal>

            <Reveal delay={0.4} className="text-white">
              <HeroTrustCarousel
                items={siteData.home.hero.trustTestimonials}
                heading={siteData.home.hero.trustLine}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-wrap relative overflow-hidden">
          <Image
            src="/images/map-1.png"
            alt=""
            fill
            aria-hidden="true"
            className="pointer-events-none object-contain opacity-7"
          />

          <Reveal className="relative z-10 text-left">
            <SectionHeading
              eyebrow={siteData.home.whyChooseUsTitle}
              text={siteData.home.whyChooseUsHeading}
              highlight="Next Day"
              align="left"
            />
          </Reveal>

          <div className="relative z-10 mt-10 grid gap-6 md:grid-cols-3 md:items-end">
            {siteData.home.whyChooseUsCards.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    index === 1
                      ? "md:-translate-y-5 shadow-2xl shadow-slate-900/15"
                      : "shadow-md shadow-slate-900/6"
                  }`}
                >
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[var(--atl-orange)]/35 bg-white text-[var(--atl-orange)]">
                    {index === 0 ? (
                      <span className="relative inline-flex items-center justify-center">
                        <Truck className="h-6 w-6" />
                        <CircleCheckBig className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-white" />
                      </span>
                    ) : index === 1 ? (
                      <ShieldCheck className="h-6 w-6" />
                    ) : (
                      <Globe className="h-6 w-6" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--atl-soft)] py-20">
        <div className="section-wrap grid items-center gap-10 lg:grid-cols-2">
          <Reveal delay={0.08} className="order-1">
            <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-3">
              <div className="relative min-h-[380px] overflow-hidden rounded-2xl md:min-h-[460px]">
                <Image src="/images/ab1.png" alt="ATL operations" fill className="object-cover" />
              </div>
              <div className="grid gap-3">
                <div className="relative min-h-[184px] overflow-hidden rounded-2xl md:min-h-[224px]">
                  <Image src="/images/ab2.png" alt="ATL service team" fill className="object-cover" />
                </div>
                <div className="relative min-h-[184px] overflow-hidden rounded-2xl md:min-h-[224px]">
                  <Image src="/images/ab3.png" alt="ATL delivery fleet" fill className="object-cover" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-2">
            <SectionHeading
              eyebrow={siteData.home.fastrans.title}
              text={siteData.home.fastrans.heading}
              highlight="satisfied"
              align="left"
            />
            <p className="mt-6 text-base leading-8 text-slate-600">
              {siteData.home.fastrans.description}
            </p>
            <div className="mt-7 h-px w-full bg-slate-300/70" />

            <div className="mt-6 flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--atl-navy)] text-white">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-slate-500">{siteData.home.fastrans.contactLabel}</p>
                <a
                  href={siteData.company.phones.secondaryHref}
                  className="text-lg font-semibold text-[var(--atl-navy)] transition-colors duration-300 hover:text-[var(--atl-orange)]"
                >
                  {siteData.company.phones.secondaryDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-wrap">
          <Reveal>
            <SectionHeading
              eyebrow={siteData.home.specialistTitle}
              text={siteData.home.specialistHeading}
              highlight="Courier"
              align="left"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteData.home.specialistServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div
                    data-icon={service.icon}
                    className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--atl-navy)] text-white"
                  >
                    {(() => {
                      const Icon = specialistIcons[service.icon] ?? Truck;
                      return <Icon className="h-5 w-5" />;
                    })()}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TrustPhotoSection
        headingLineOne={siteData.home.trustSection.headingLineOne}
        headingAccent={siteData.home.trustSection.headingAccent}
        headingLineTwoEnd={siteData.home.trustSection.headingLineTwoEnd}
        description={siteData.home.trustSection.description}
        backgroundSrc={siteData.assets.trustBackground}
        courierSrc={siteData.assets.trustCourier}
      />

      <section className="bg-[var(--atl-soft)] py-20">
        <div className="section-wrap">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              text={siteData.home.whyChooseUsSecondary.heading}
              highlight="Choose Us"
              align="center"
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {siteData.home.whyChooseUsSecondary.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm shadow-slate-900/8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--atl-orange)]/12 text-[var(--atl-orange)]">
                    {index === 0 ? (
                      <ShieldCheck className="h-6 w-6" />
                    ) : index === 1 ? (
                      <Clock3 className="h-6 w-6" />
                    ) : index === 2 ? (
                      <Headset className="h-6 w-6" />
                    ) : (
                      <Leaf className="h-6 w-6" />
                    )}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id={siteData.home.motorsport.id}
        className="relative overflow-hidden text-white"
      >
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
          {siteData.home.motorsport.backgrounds.map((background, index) => (
            <div key={background} className="relative min-h-[240px] md:min-h-[520px]">
              <Image
                src={background}
                alt=""
                fill
                aria-hidden="true"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[var(--atl-navy)]/60" />
              {index === 0 ? (
                <div className="pointer-events-none absolute -left-16 top-8 h-48 w-48 rounded-full bg-white/8 blur-3xl" />
              ) : (
                <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[var(--atl-orange)]/16 blur-3xl" />
              )}
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1b33]/40 via-[#0b1b33]/35 to-[#0b1b33]/40" />

        <div className="section-wrap relative z-10 flex min-h-[480px] items-center justify-center py-16 md:min-h-[520px] md:py-20">
          <Reveal className="mx-auto max-w-4xl text-center">
            <SectionHeading
              text={siteData.home.motorsport.heading}
              highlight="motorsport"
              align="center"
              tone="light"
              headingClassName="md:text-5xl"
            />
            <p className="mx-auto mt-4 max-w-4xl text-base leading-8 text-white/80">
              {siteData.home.motorsport.description}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="section-wrap">
          <Reveal>
            <article className="rounded-3xl bg-[var(--atl-orange)] px-8 py-10 text-white shadow-xl sm:flex sm:items-center sm:justify-between sm:px-12">
              <h2 className="max-w-2xl text-3xl font-bold leading-tight text-[var(--atl-navy)] sm:text-4xl">
                {siteData.home.closingCta.heading}
              </h2>
              <Link
                href={siteData.home.closingCta.href}
                className="mt-6 inline-flex items-center rounded-full border border-[var(--atl-navy)] bg-[var(--atl-navy)] px-7 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#132948] hover:shadow-md sm:mt-0"
              >
                {siteData.home.closingCta.button}
              </Link>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
