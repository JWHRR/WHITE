"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { gallery } from "@/lib/gallery";
import Reveal from "./Reveal";

const spanClass: Record<string, string> = {
  tall: "row-span-2",
  wide: "sm:col-span-2",
  square: "",
};

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % gallery.length)),
    []
  );
  const prev = useCallback(
    () =>
      setIndex((i) =>
        i === null ? i : (i - 1 + gallery.length) % gallery.length
      ),
    []
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, next, prev]);

  return (
    <section id="gallery" className="relative bg-white py-28 sm:py-36">
      <div className="container-luxe">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="eyebrow">The Exhibition</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-5 text-4xl text-graphite sm:text-5xl lg:text-6xl">
              Moments at White
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md font-serif text-lg font-light text-graphite/70">
              A curated reel of light, plates and the coast — the way the village
              feels at White.
            </p>
          </Reveal>
        </div>

        {/* Editorial grid */}
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[230px] sm:grid-cols-3 lg:grid-cols-4">
          {gallery.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 0.06}
              className={`group relative overflow-hidden rounded-2xl shadow-glass ${spanClass[img.span]}`}
            >
              <button
                onClick={() => setIndex(i)}
                className="absolute inset-0 h-full w-full"
                aria-label={`Open ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-[1.3s] ease-luxe group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
                <span className="absolute bottom-3 left-3 translate-y-2 text-[11px] uppercase tracking-wide2 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  View
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 text-center text-sm text-graphite/50">
            Follow the daily reel on{" "}
            <a
              href="https://www.instagram.com/white.sidibousaid"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-ink"
            >
              Instagram
            </a>
            .
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-graphite/95 backdrop-blur-sm"
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-6 top-6 text-3xl font-light text-white/80 transition hover:text-white"
            >
              ×
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full text-2xl text-white/70 transition hover:bg-white/10 hover:text-white sm:left-8"
            >
              ‹
            </button>

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-16 max-h-[82vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative mx-auto aspect-[4/3] max-h-[82vh] w-full">
                <Image
                  src={gallery[index].src}
                  alt={gallery[index].alt}
                  fill
                  sizes="90vw"
                  className="rounded-xl object-contain"
                />
              </div>
              <p className="mt-4 text-center text-sm font-light tracking-wide text-white/70">
                {gallery[index].alt}
              </p>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full text-2xl text-white/70 transition hover:bg-white/10 hover:text-white sm:right-8"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
