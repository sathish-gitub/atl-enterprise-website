"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type TrustItem = {
  text: string;
  author: string;
};

type HeroTrustCarouselProps = {
  items: ReadonlyArray<TrustItem>;
  avatars: ReadonlyArray<string>;
  heading: string;
};

export function HeroTrustCarousel({ items, avatars, heading }: HeroTrustCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (items.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [items.length]);

  const currentItem = items[activeIndex % items.length];

  return (
    <div className="w-full max-w-[320px] text-white">
      <div className="mb-2 min-h-[66px] rounded-xl bg-white/10 px-3 py-2 backdrop-blur-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={`trust-item-${activeIndex}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="text-sm font-medium leading-5 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
              {currentItem.text}
            </p>
            <p className="mt-1 text-xs text-white/80">{currentItem.author}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center justify-center">
        {avatars.map((avatar, index) => {
          const isActive = index === activeIndex % avatars.length;

          return (
            <motion.div
              key={avatar}
              animate={{ scale: isActive ? 1.22 : 0.9, y: isActive ? -3 : 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className={index > 0 ? "-ml-3" : ""}
            >
              <Image
                src={avatar}
                alt={`ATL customer ${index + 1}`}
                width={52}
                height={52}
                className={`h-[52px] w-[52px] rounded-full border-2 object-cover shadow-md ${
                  isActive ? "border-[var(--atl-orange)]" : "border-white"
                }`}
              />
            </motion.div>
          );
        })}
      </div>

      <p className="mt-3 text-center text-sm font-semibold uppercase tracking-wide [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
        {heading}
      </p>
    </div>
  );
}
