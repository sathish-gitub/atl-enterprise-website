import Link from "next/link";
import { AlarmClock, CheckCircle2, Repeat, Truck, Zap } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesGallery } from "@/components/ServicesGallery";
import { siteData } from "@/lib/site-data";

const specialistIcons = {
  "zap": Zap,
  "alarm-clock": AlarmClock,
  "repeat": Repeat,
  "truck": Truck,
} as const;

export default function ServicesPage() {
  return (
    <div>
      <PageHeader title={siteData.services.heroHeading} highlight="Next Day">
        <ul className="space-y-3 text-slate-200">
          {siteData.services.heroBullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--atl-orange)]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <Link
          href={siteData.services.ctaHref}
          className="mt-10 inline-flex items-center rounded-full bg-[var(--atl-orange)] px-8 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-300/40"
        >
          {siteData.services.ctaLabel}
        </Link>
      </PageHeader>

      <section className="bg-white py-20">
        <div className="section-wrap">
          <SectionHeading
            text="Specialist Courier Services"
            highlight="Courier"
            align="left"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteData.services.specialistCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div
                    data-icon={card.icon}
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--atl-orange)]/15 text-[var(--atl-orange)]"
                  >
                    {(() => {
                      const Icon = specialistIcons[card.icon] ?? Truck;
                      return <Icon className="h-5 w-5" />;
                    })()}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{card.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-wrap">
          <SectionHeading text="Portfolio / Gallery" highlight="Gallery" align="left" />
          <ServicesGallery images={siteData.services.gallery} />
        </div>
      </section>
    </div>
  );
}
