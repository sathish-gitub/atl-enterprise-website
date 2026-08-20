import Image from "next/image";
import Link from "next/link";
import {
  Boxes,
  Building2,
  CheckCircle2,
  Clock3,
  Headset,
  HeartPulse,
  Monitor,
  Package,
  ShieldCheck,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import { CountUpNumber } from "@/components/CountUpNumber";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { siteData } from "@/lib/site-data";

const featureIcons = {
  "Same-Day or Next-Day Deliveries": Zap,
  "ANY Size Packages": Package,
  "Computer Hardware Deliveries": Monitor,
  "Medical Supplies Transportation": HeartPulse,
  "Pallet Deliveries": Boxes,
} as const;

const statIcons = {
  "Parcels Delivered": Package,
  "Total Branches": Building2,
  "Satisfied Clients": Users,
  "Delivered Packages": CheckCircle2,
} as const;

const goodnessIcons = {
  "Trusted Franchise": ShieldCheck,
  "Customer Support": Headset,
  "Reliability & Punctuality": Timer,
} as const;

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title={siteData.about.yearsHeading}
        highlight="15 years"
        eyebrow={siteData.about.yearsLabel}
      />

      <section className="bg-white py-20">
        <div className="section-wrap grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative w-full max-w-[420px] pb-6 lg:mx-0">
              <div className="overflow-hidden rounded-3xl bg-[var(--atl-soft)] p-4 shadow-lg">
                <Image
                  src="/images/atl-courier-men.png"
                  alt="About ATL Enterprise Ltd"
                  width={560}
                  height={460}
                  className="h-auto w-full object-top"
                />
              </div>
              <div className="absolute bottom-0 left-8 inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-[var(--atl-navy)] shadow-lg shadow-slate-900/15">
                <Clock3 className="mr-2 h-4 w-4 text-[var(--atl-orange)]" />
                {siteData.about.yearsLabel}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow={siteData.about.title}
              text="ATL Enterprise Ltd"
              highlight="ATL Enterprise"
              align="left"
            />

            <div className="mt-6 space-y-4 text-slate-600">
              {siteData.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-8">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--atl-soft)] py-20">
        <div className="section-wrap">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteData.about.features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--atl-orange)]/15 text-[var(--atl-orange)]">
                    {(() => {
                      const FeatureIcon = featureIcons[feature.title as keyof typeof featureIcons] ?? Package;
                      return <FeatureIcon className="h-6 w-6" />;
                    })()}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--atl-orange)] py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="section-wrap relative z-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.about.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col items-center rounded-2xl border border-white/35 bg-white/95 p-6 text-center shadow-sm backdrop-blur-[1px] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--atl-orange)] shadow-sm">
                    {(() => {
                      const StatIcon = statIcons[stat.label as keyof typeof statIcons] ?? Package;
                      return <StatIcon className="h-6 w-6" />;
                    })()}
                  </div>
                  <CountUpNumber
                    value={stat.value}
                    duration={1.25}
                    className="text-3xl font-bold text-[var(--atl-navy)]"
                  />
                  <p className="mt-2 text-sm font-medium text-slate-600">{stat.label}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--atl-soft)] py-20">
        <div className="section-wrap">
          <Reveal>
            <SectionHeading
              eyebrow={siteData.about.whatWeDoHeading}
              text="Fast and Safe Delivery Services"
              highlight="Safe"
              align="left"
            />
            <p className="mt-6 leading-8 text-slate-600">{siteData.about.whatWeDoDescription}</p>
            <p className="mt-4 leading-8 text-slate-600">
              {siteData.about.motorsportMention}{" "}
              <Link href="/#motorsport" className="font-semibold text-[var(--atl-orange)] hover:underline">
                Learn more
              </Link>
              .
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {siteData.about.goodness.map((card, index) => (
                <Reveal key={card.title} delay={0.08 + index * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm shadow-slate-900/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--atl-orange)]/12 text-[var(--atl-orange)]">
                      {(() => {
                        const GoodnessIcon =
                          goodnessIcons[card.title as keyof typeof goodnessIcons] ?? ShieldCheck;
                        return <GoodnessIcon className="h-6 w-6" />;
                      })()}
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{card.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{card.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
