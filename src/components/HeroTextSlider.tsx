"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type HeroTextSliderProps = {
  phrases: ReadonlyArray<string>;
  intervalMs?: number;
  className?: string;
};

export function HeroTextSlider({
  phrases,
  intervalMs = 2800,
  className,
}: HeroTextSliderProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const safePhrases = useMemo(() => (phrases.length > 0 ? [...phrases] : [""]), [phrases]);
  const longestPhrase = useMemo(
    () => safePhrases.reduce((longest, phrase) => (phrase.length > longest.length ? phrase : longest), safePhrases[0]),
    [safePhrases],
  );

  useEffect(() => {
    if (reduceMotion || safePhrases.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safePhrases.length);
    }, intervalMs);

    return () => window.clearInterval(intervalId);
  }, [intervalMs, reduceMotion, safePhrases.length]);

  if (reduceMotion) {
    return <span className={className}>{safePhrases[0]}</span>;
  }

  return (
    <span className={`relative inline-flex items-center justify-center align-baseline ${className ?? ""}`}>
      {/* Reserve width to prevent layout shifting between phrases of different lengths. */}
      <span className="invisible whitespace-nowrap">{longestPhrase}</span>
      <span className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`hero-phrase-${activeIndex}`}
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            className="flex h-full items-center justify-center whitespace-nowrap"
          >
            {safePhrases[activeIndex]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
