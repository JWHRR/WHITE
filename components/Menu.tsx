"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { menu } from "@/lib/menu";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="relative bg-shell py-28 sm:py-36">
      <div className="container-luxe">
        <div className="text-center">
          <Reveal>
            <span className="eyebrow">À la carte</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-5 text-4xl text-graphite sm:text-5xl lg:text-6xl">
              The Menu
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-md font-serif text-lg font-light text-graphite/70">
              Mediterranean plates, slow brunch and signature pours — composed
              with the same restraint as the room.
            </p>
          </Reveal>
        </div>

        {/* Category switcher */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {menu.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`relative rounded-full px-5 py-2.5 text-[12px] uppercase tracking-wide2 transition-colors duration-500 ${
                  active === cat.id
                    ? "text-white"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {active === cat.id && (
                  <motion.span
                    layoutId="menu-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Active category */}
        <div className="mx-auto mt-14 max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {current.kicker && (
                <p className="mb-8 text-center font-script text-2xl text-ink">
                  {current.kicker}
                </p>
              )}

              <ul className="grid gap-x-14 gap-y-8 sm:grid-cols-2">
                {current.items.map((item) => (
                  <li key={item.name} className="group">
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-xl font-medium text-graphite transition-colors duration-300 group-hover:text-ink">
                        {item.name}
                      </h3>
                      <span className="h-px flex-1 translate-y-[-2px] bg-graphite/15 transition-colors duration-300 group-hover:bg-ink/30" />
                      {!item.variants && (
                        <span className="font-serif text-lg text-ink">
                          {item.price}
                          <span className="ml-1 text-xs text-ink/50">
                            {site.currency}
                          </span>
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="mt-1.5 max-w-sm text-sm font-light leading-relaxed text-graphite/60">
                        {item.description}
                      </p>
                    )}
                    {item.variants && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.variants.map((v) => (
                          <span
                            key={v.label}
                            className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/80"
                          >
                            {v.label} ·{" "}
                            <span className="font-medium">{v.price}</span>{" "}
                            {site.currency}
                          </span>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Visual accent strip */}
        <Reveal delay={0.1}>
          <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { src: "/images/burrata.jpg", alt: "Burrata, peach and basil" },
              {
                src: "/images/french-toast.jpg",
                alt: "Berry French toast",
              },
              { src: "/images/milkshake.jpg", alt: "Signature freakshake" },
              { src: "/images/cocktails.jpg", alt: "Terrace cocktails" },
            ].map((img) => (
              <div
                key={img.src}
                className="relative aspect-square overflow-hidden rounded-2xl shadow-glass"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-[1.2s] ease-luxe hover:scale-110"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
