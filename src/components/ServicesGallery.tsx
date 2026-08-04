"use client";

import Image from "next/image";
import { useState } from "react";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { Reveal } from "@/components/Reveal";

type ServicesGalleryItem = {
  src: string;
  alt: string;
};

type ServicesGalleryProps = {
  images: readonly ServicesGalleryItem[];
};

export function ServicesGallery({ images }: ServicesGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((item, index) => (
          <Reveal key={item.src} delay={index * 0.08} className="h-full">
            <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-[var(--atl-soft)] shadow-sm">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open gallery image ${index + 1}`}
                className="relative block aspect-[4/3] w-full overflow-hidden"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/12 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      <GalleryLightbox
        images={images}
        initialIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
      />
    </>
  );
}