import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronRight, FileText, Mail, MapPin, Package, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { siteData } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact"
        description="Tell us about your delivery requirements and we will get back to you as soon as possible."
      />

      <section className="bg-white py-20">
        <div className="section-wrap relative overflow-hidden">
          <Image
            src="/images/map-1.png"
            alt=""
            fill
            aria-hidden="true"
            className="pointer-events-none object-contain opacity-7"
          />

          <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow={siteData.contact.howItWork.eyebrow}
              text={siteData.contact.howItWork.heading}
              highlight="1, 2, 3"
              align="center"
            />
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
              {siteData.contact.howItWork.description}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              {siteData.contact.howItWork.placeholderNote}
            </p>
          </Reveal>

          <div className="relative z-10 mt-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 220"
              className="pointer-events-none absolute left-0 top-9 hidden h-24 w-full text-[var(--atl-orange)] lg:block"
            >
              <path
                d="M220 120 C320 30, 420 30, 520 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <path
                d="M680 120 C780 30, 880 30, 980 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
            </svg>

            <div className="grid gap-10 md:grid-cols-3 md:gap-6">
              {siteData.contact.howItWork.steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.12} className="h-full">
                  <article className="flex h-full flex-col items-center text-center">
                    <div className="inline-flex h-[84px] w-[84px] items-center justify-center rounded-full border-2 border-[var(--atl-orange)] bg-white text-[var(--atl-orange)] shadow-sm shadow-orange-100/60">
                      <div className="text-[var(--atl-orange)]">
                        {index === 0 ? (
                          <Package className="h-9 w-9" />
                        ) : index === 1 ? (
                          <FileText className="h-9 w-9" />
                        ) : (
                          <CheckCircle2 className="h-9 w-9" />
                        )}
                      </div>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-[var(--atl-navy)]">{step.title}</h3>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--atl-soft)] py-20">
        <div className="section-wrap space-y-8">
          <div className="grid items-stretch gap-8 xl:grid-cols-[1.4fr_0.8fr]">
            <Reveal className="h-full">
              <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                <div className="bg-[var(--atl-navy)] px-8 py-4 sm:px-10">
                  <h2 className="text-xl font-semibold text-white sm:text-2xl">
                    {siteData.contact.quoteHeading}
                  </h2>
                </div>
                <div className="p-8 sm:p-10">
                  <p className="text-sm leading-7 text-slate-600">{siteData.contact.quoteDescription}</p>
                  <div className="mt-6">
                    <ContactForm />
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <article className="relative h-full overflow-hidden rounded-3xl border border-slate-800/40 text-white shadow-lg">
                <Image
                  src={siteData.assets.trustBackground}
                  alt="ATL logistics operations"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[var(--atl-navy)]/86" />
                <div className="relative z-10 flex h-full flex-col p-8 sm:p-10">
                  <SectionHeading
                    text={siteData.home.fastrans.heading}
                    highlight="satisfied"
                    align="left"
                    tone="light"
                    headingClassName="text-2xl sm:text-3xl"
                  />
                  <p className="mt-5 text-sm leading-7 text-slate-200">
                    {siteData.home.fastrans.description}
                  </p>
                  <div className="mt-auto pt-8">
                    <Link
                      href="/contact"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--atl-orange)] text-white transition duration-300 hover:scale-105"
                      aria-label="Contact ATL"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <article className="rounded-3xl bg-[var(--atl-navy)] px-7 py-8 text-white shadow-lg sm:px-10 sm:py-10">
              <h3 className="text-center text-2xl font-bold">{siteData.contact.globalInfoHeading}</h3>

              <div className="mt-7 grid gap-7 md:grid-cols-3 md:gap-0">
                <div className="space-y-4 md:pr-7">
                  <h4 className="text-lg font-semibold">ATL Enterprise Ltd Couriers</h4>
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--atl-orange)]/18 text-[var(--atl-orange)]">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <p className="text-sm leading-7 text-slate-200">{siteData.company.address}</p>
                  </div>
                </div>

                <div className="space-y-4 md:border-l md:border-r md:border-white/20 md:px-7">
                  <h4 className="text-lg font-semibold">Email</h4>
                  <div className="space-y-3">
                    {siteData.company.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="flex items-center gap-3 text-sm text-slate-200 transition duration-300 hover:text-[var(--atl-orange)]"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--atl-orange)]/18 text-[var(--atl-orange)]">
                          <Mail className="h-4.5 w-4.5" />
                        </span>
                        <span>{email}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 md:pl-7">
                  <h4 className="text-lg font-semibold">Phone</h4>
                  <div className="space-y-3">
                    <a
                      href={siteData.company.phones.primaryHref}
                      className="flex items-center gap-3 text-sm text-slate-200 transition duration-300 hover:text-[var(--atl-orange)]"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--atl-orange)]/18 text-[var(--atl-orange)]">
                        <PhoneCall className="h-4.5 w-4.5" />
                      </span>
                      <span>{siteData.company.phones.primaryDisplay}</span>
                    </a>
                    <a
                      href={siteData.company.phones.secondaryHref}
                      className="flex items-center gap-3 text-sm text-slate-200 transition duration-300 hover:text-[var(--atl-orange)]"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--atl-orange)]/18 text-[var(--atl-orange)]">
                        <PhoneCall className="h-4.5 w-4.5" />
                      </span>
                      <span>{siteData.company.phones.secondaryDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
