"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

const links = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-luxe ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-glass py-3"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="container-luxe flex items-center justify-between">
        {/* Wordmark */}
        <a href="#top" aria-label="White — home" className="relative z-10">
          <Image
            src="/images/logo.jpg"
            alt="White — Coffee House & Restaurant"
            width={132}
            height={48}
            priority
            className={`h-9 w-auto object-contain transition-opacity duration-500 ${
              scrolled || open ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* Light wordmark over the dark hero before scroll */}
          {!scrolled && !open && (
            <span className="absolute inset-0 flex items-center font-script text-3xl text-white drop-shadow">
              White
            </span>
          )}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`link-underline text-[13px] uppercase tracking-wide2 font-medium transition-colors ${
                scrolled ? "text-ink" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${site.social.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-6 py-2.5 text-[12px] uppercase tracking-wide2 font-medium transition-all duration-500 ease-luxe ${
              scrolled
                ? "bg-ink text-white hover:bg-sea"
                : "bg-white/90 text-ink hover:bg-white"
            }`}
          >
            Reserve
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="relative z-10 flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 block h-px w-6 transition-all duration-500 ease-luxe ${
                open
                  ? "top-2 rotate-45 bg-ink"
                  : `top-0 ${scrolled ? "bg-ink" : "bg-white"}`
              }`}
            />
            <span
              className={`absolute left-0 top-2 block h-px w-6 transition-all duration-300 ${
                open ? "opacity-0" : scrolled ? "bg-ink" : "bg-white"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-6 transition-all duration-500 ease-luxe ${
                open
                  ? "top-2 -rotate-45 bg-ink"
                  : `top-4 ${scrolled ? "bg-ink" : "bg-white"}`
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-0 flex flex-col items-center justify-center gap-8 bg-shell md:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="font-serif text-4xl font-light text-ink"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href={`https://wa.me/${site.social.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 rounded-full bg-ink px-8 py-3 text-sm uppercase tracking-wide2 text-white"
            >
              Reserve on WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
