"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryLightboxImage = {
  src: string;
  alt: string;
};

type GalleryLightboxProps = {
  images: readonly GalleryLightboxImage[];
  initialIndex: number | null;
  onClose?: () => void;
};

const SWIPE_THRESHOLD = 50;

export function GalleryLightbox({ images, initialIndex, onClose }: GalleryLightboxProps) {
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = images.length;

  useEffect(() => {
    if (initialIndex === null || total === 0) {
      return;
    }

    setCurrentIndex(initialIndex % total);
    setDirection(0);
    setIsOpen(true);
  }, [initialIndex, total]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [isOpen]);

  const close = useCallback(() => {
    setIsOpen(false);
    onClose?.();
  }, [onClose]);

  const navigate = useCallback(
    (delta: number) => {
      if (total === 0) {
        return;
      }

      setDirection(delta);
      setCurrentIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key === "ArrowRight") {
        navigate(1);
        return;
      }

      if (event.key === "ArrowLeft") {
        navigate(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [close, isOpen, navigate]);

  if (!isOpen || total === 0) {
    return null;
  }

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        key="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0.12 : 0.2 }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            close();
          }
        }}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close gallery"
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="absolute right-18 top-6 rounded-full bg-white/12 px-3 py-1 text-sm font-medium text-white">
          {currentIndex + 1} / {total}
        </p>

        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Previous image"
          className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div
          className="relative mx-auto flex h-full w-full max-w-6xl items-center justify-center"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) {
              return;
            }

            const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;

            if (Math.abs(delta) < SWIPE_THRESHOLD) {
              return;
            }

            if (delta < 0) {
              navigate(1);
            } else {
              navigate(-1);
            }
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentImage.src}
              className="relative h-full max-h-[85vh] w-full"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction >= 0 ? 40 : -40, scale: 0.98 }
              }
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? -40 : 40, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.28, ease: "easeOut" }}
            >
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => navigate(1)}
          aria-label="Next image"
          className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}