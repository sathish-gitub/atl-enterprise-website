import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type PageHeaderProps = {
  title: string;
  highlight?: string;
  eyebrow?: string;
  description?: string;
  children?: ReactNode;
};

export function PageHeader({ title, highlight, eyebrow, description, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--atl-navy)] py-20 text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/atl-about-banner.png"
          alt=""
          fill
          priority
          className="object-cover object-[center_18%]"
        />
        <div className="absolute inset-0 bg-[#0b1b33]/72" />
      </div>

      <div className="relative z-10">
        <div className="section-wrap">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              text={title}
              highlight={highlight}
              align="left"
              tone="light"
              as="h1"
              headingClassName="text-4xl sm:text-5xl"
              className="max-w-4xl"
            />
            {description ? <p className="mt-4 max-w-2xl text-slate-200">{description}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}