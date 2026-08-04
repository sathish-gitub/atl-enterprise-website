"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type CountUpNumberProps = {
  value: string;
  duration?: number;
  className?: string;
};

type ParsedValue = {
  target: number;
  suffix: string;
  padWidth: number;
};

function parseValue(value: string): ParsedValue {
  const sanitizedValue = value.replace(/,/g, "");
  const match = sanitizedValue.match(/(\d+)([^\d]*)$/);
  const numericPart = match?.[1] ?? "0";
  const suffix = match?.[2] ?? "";
  const target = Number.parseInt(numericPart || "0", 10);
  const padWidth = /^0\d+/.test(numericPart) ? numericPart.length : 0;

  return { target, suffix, padWidth };
}

function formatValue(value: number, parsed: ParsedValue): string {
  const base =
    parsed.padWidth > 0
      ? value.toString().padStart(parsed.padWidth, "0")
      : new Intl.NumberFormat("en-GB").format(value);

  return `${base}${parsed.suffix}`;
}

export function CountUpNumber({ value, duration = 1.2, className }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const controlsRef = useRef<{ stop: () => void } | null>(null);
  const parsed = parseValue(value);
  const [displayValue, setDisplayValue] = useState(0);
  const reduceMotion = useReducedMotion();

  const startAnimation = useCallback(() => {
    if (hasAnimatedRef.current) {
      return;
    }

    hasAnimatedRef.current = true;
    controlsRef.current?.stop();
    controlsRef.current = animate(0, parsed.target, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      onComplete: () => setDisplayValue(parsed.target),
    });
  }, [duration, parsed.target]);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayValue(parsed.target);
      return;
    }

    setDisplayValue(0);
    hasAnimatedRef.current = false;
  }, [parsed.target, reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !ref.current) {
      return;
    }

    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) {
          return;
        }

        startAnimation();

        observer.unobserve(currentRef);
      },
      {
        threshold: 0,
        rootMargin: "0px",
      },
    );

    observer.observe(currentRef);
    const fallbackTimer = window.setTimeout(() => {
      startAnimation();
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [reduceMotion, startAnimation]);

  useEffect(() => {
    return () => {
      controlsRef.current?.stop();
    };
  }, []);

  return (
    <span
      ref={ref}
      className={className}
    >
      {formatValue(reduceMotion ? parsed.target : displayValue, parsed)}
    </span>
  );
}