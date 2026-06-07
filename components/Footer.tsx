import { site } from "@/lib/site";

const nav = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#location" },
];

export default function Footer() {
  return (
    <footer className="bg-white py-16">
      <div className="container-luxe">
        <div className="hairline mb-12" />
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-script text-4xl text-ink">White</p>
            <p className="mt-2 text-[11px] uppercase tracking-luxe text-graphite/50">
              Coffee House · Restaurant · Sidi Bou Said
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-underline text-[12px] uppercase tracking-wide2 text-graphite/70"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] uppercase tracking-wide2 text-ink link-underline"
            >
              Instagram
            </a>
            <a
              href={`https://wa.me/${site.social.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] uppercase tracking-wide2 text-ink link-underline"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <p className="mt-12 text-center text-xs font-light text-graphite/40">
          © {new Date().getFullYear()} {site.fullName}. All rights reserved. ·
          Designed with the quiet of the coast.
        </p>
      </div>
    </footer>
  );
}
