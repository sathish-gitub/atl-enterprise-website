"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type TrustPhotoSectionProps = {
  headingLineOne: string;
  headingAccent: string;
  headingLineTwoEnd: string;
  description: string;
  backgroundSrc: string;
  courierSrc: string;
};

export function TrustPhotoSection({
  headingLineOne,
  headingAccent,
  headingLineTwoEnd,
  description,
  backgroundSrc,
  courierSrc,
}: TrustPhotoSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-visible py-20 lg:h-[600px] lg:py-0">
      <Image
        src={backgroundSrc}
        alt=""
        fill
        aria-hidden="true"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b33]/12 via-[#0b1b33]/55 to-[#0b1b33]/85" />

      <div className="pointer-events-none absolute inset-y-0 left-0 w-[42%]">
        <div className="absolute -left-12 top-10 h-28 w-36 rounded-[58%_42%_60%_40%/52%_44%_56%_48%] bg-[var(--atl-navy)]/18 sm:h-36 sm:w-44 lg:-left-12 lg:top-14 lg:h-52 lg:w-68" />
        <div className="absolute left-6 top-28 h-20 w-28 rounded-[44%_56%_38%_62%/58%_42%_64%_36%] bg-[var(--atl-orange)]/22 sm:h-24 sm:w-36 lg:left-10 lg:top-40 lg:h-36 lg:w-52" />
        <div className="absolute -left-8 bottom-8 h-24 w-36 rounded-[62%_38%_54%_46%/46%_56%_44%_54%] bg-[var(--atl-navy)]/16 sm:h-32 sm:w-44 lg:-left-8 lg:bottom-10 lg:h-44 lg:w-60" />
      </div>

      <div className="section-wrap relative z-10 min-h-[560px] sm:min-h-[620px] lg:h-[600px] lg:min-h-0">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative mx-auto mb-8 h-[360px] w-[240px] sm:h-[460px] sm:w-[310px] lg:absolute lg:bottom-0 lg:left-0 lg:mb-0 lg:h-[720px] lg:w-[460px] xl:h-[760px] xl:w-[500px]"
        >
          <Image
            src={courierSrc}
            alt="ATL delivery person"
            fill
            sizes="(min-width: 1280px) 500px, (min-width: 1024px) 460px, 310px"
            className="object-contain object-bottom"
          />
        </motion.div>

        <Reveal className="mx-auto max-w-2xl text-left text-white lg:ml-auto lg:mr-0 lg:flex lg:h-full lg:max-w-[55%] lg:flex-col lg:justify-center lg:pl-8">
          <SectionHeading
            text={`${headingLineOne} ${headingAccent} ${headingLineTwoEnd}`}
            highlight={headingAccent}
            tone="light"
            align="left"
            className="text-left"
            headingClassName="lg:text-[2.8rem] xl:text-[3.35rem]"
          />
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-7 lg:text-[1.05rem] lg:leading-8">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
