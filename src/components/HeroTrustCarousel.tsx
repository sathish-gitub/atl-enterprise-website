"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type TrustItem = {
  name: string;
  initials: string;
  text: string;
};

type HeroTrustCarouselProps = {
  items: ReadonlyArray<TrustItem>;
  heading: string;
};

export function HeroTrustCarousel({ items, heading }: HeroTrustCarouselProps) {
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
    <div className="w-full max-w-[370px] text-white">
      <div className="mb-2 min-h-[178px] rounded-xl bg-white/10 px-3 py-2 backdrop-blur-sm">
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
            <p className="mt-2 text-xs font-semibold text-white/85">- {currentItem.name}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-2 flex items-center justify-center">
        {items.map((item, index) => {
          const isActive = index === activeIndex % items.length;

          return (
            <motion.button
              key={`${item.initials}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              animate={isActive ? { scale: 1.22, y: -2 } : { scale: 0.92, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold tracking-wide shadow-sm transition-colors duration-200 ${
                isActive
                  ? "z-10 border-white bg-[var(--atl-orange)] text-white"
                  : "border-white/70 bg-[var(--atl-navy)] text-white/90 hover:bg-[var(--atl-navy)]/85"
              }`}
              style={{ marginLeft: index > 0 ? "-4px" : "0" }}
              aria-label={`Show review for ${item.initials}`}
              aria-current={isActive ? "true" : undefined}
            >
              {item.initials}
            </motion.button>
          );
        })}
      </div>

      <p className="mt-2 text-center text-sm font-semibold uppercase tracking-wide [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
        {heading}
      </p>
    </div>
  );
}
