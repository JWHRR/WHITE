import { site } from "@/lib/site";
import Reveal from "./Reveal";

const steps = [
  {
    title: "From Tunis",
    text: "Twenty minutes along the coast by car or the TGM train to the Sidi Bou Said stop, then a gentle climb through the village.",
  },
  {
    title: "Through the village",
    text: "Follow the main cobbled lane past the blue doors and bougainvillea until the houses open toward the sea.",
  },
  {
    title: "Arrive at White",
    text: "The white house with the cobalt shutters, a palm at the gate and the marina far below.",
  },
];

const landmarks = [
  { name: "Café des Délices", note: "The famed terrace over the bay" },
  { name: "Dar El Annabi", note: "A traditional house museum" },
  { name: "The Marina", note: "Sidi Bou Said port, just below" },
  { name: "Ennejma Ezzahra", note: "Baron d'Erlanger's palace" },
];

export default function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.location.mapsQuery
  )}&output=embed`;

  return (
    <section id="location" className="relative bg-shell py-28 sm:py-36">
      <div className="container-luxe">
        <div className="text-center">
          <Reveal>
            <span className="eyebrow">The Pilgrimage</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-5 text-4xl text-graphite sm:text-5xl lg:text-6xl">
              How to arrive
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-lg font-serif text-lg font-light text-graphite/70">
              Getting here is part of the day. A short journey from Tunis into the
              most beautiful village on the Mediterranean.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Directions as a journey */}
          <div>
            <ol className="space-y-10">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.08} as="li">
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/30 font-serif text-lg text-ink">
                        {i + 1}
                      </span>
                      {i < steps.length - 1 && (
                        <span className="mt-2 h-full w-px flex-1 bg-ink/15" />
                      )}
                    </div>
                    <div className="pb-2">
                      <h3 className="font-serif text-2xl font-light text-graphite">
                        {step.title}
                      </h3>
                      <p className="mt-2 font-light leading-relaxed text-graphite/70">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            {/* Nearby landmarks — travel guide */}
            <Reveal delay={0.1}>
              <div className="mt-12 rounded-3xl bg-white p-7 shadow-glass">
                <p className="eyebrow">Nearby & worth the wander</p>
                <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {landmarks.map((l) => (
                    <li key={l.name}>
                      <p className="font-serif text-lg text-ink">{l.name}</p>
                      <p className="text-sm font-light text-graphite/60">
                        {l.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal y={40}>
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <iframe
                title="White — Sidi Bou Said location map"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full border-0 grayscale-[0.2] lg:h-full lg:min-h-[560px]"
                allowFullScreen
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg text-graphite">
                  {site.location.village}, {site.location.country}
                </p>
                <p className="text-sm font-light text-graphite/60">
                  Open daily · {site.hours[0].time}
                </p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  site.location.mapsQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink/30 px-6 py-2.5 text-[12px] uppercase tracking-wide2 text-ink transition-all duration-500 ease-luxe hover:bg-ink hover:text-white"
              >
                Open in Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
