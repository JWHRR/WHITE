"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/site";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: image drifts slower than the page; copy lifts and fades.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="/images/architecture.png"
          alt="The white house of White, perched above the sea in Sidi Bou Said"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-slow-zoom"
        />
        {/* Cinematic scrims for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/10 to-graphite/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-luxe flex flex-col items-center text-center text-white"
      >
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] uppercase tracking-luxe text-white/80"
        >
          Sidi Bou Said · Tunisia
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-script text-7xl leading-none drop-shadow-sm sm:text-8xl lg:text-[10rem]"
        >
          White
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl font-serif text-xl font-light text-white/90 sm:text-2xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#menu"
            className="group rounded-full bg-white px-9 py-3.5 text-[12px] uppercase tracking-wide2 font-medium text-ink transition-all duration-500 ease-luxe hover:bg-sand hover:shadow-lift"
          >
            View Menu
          </a>
          <a
            href="#location"
            className="rounded-full border border-white/60 px-9 py-3.5 text-[12px] uppercase tracking-wide2 font-medium text-white transition-all duration-500 ease-luxe hover:bg-white/10"
          >
            Visit Us
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-luxe">Scroll</span>
          <span className="block h-10 w-px animate-float bg-white/60" />
        </div>
      </motion.div>
    </section>
  );
}
