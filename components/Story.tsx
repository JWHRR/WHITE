import Image from "next/image";
import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="relative bg-white py-28 sm:py-36">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Editorial copy */}
        <div className="order-2 lg:order-1">
          <Reveal>
            <span className="eyebrow">The House</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-6 text-4xl text-graphite sm:text-5xl lg:text-6xl">
              Where the village
              <br />
              meets the sky.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-8 space-y-6 font-serif text-lg font-light leading-relaxed text-graphite/80">
              <p>
                Between the cobalt doors and lime-washed walls of Sidi Bou Said,
                White is a pause in the day — a terrace of sunlight, the scent of
                coffee, the slow blue of the Mediterranean below.
              </p>
              <p>
                We built it for the unhurried hour: long brunches that drift into
                afternoon, conversations that lose track of time, plates that look
                as considered as the view. Everything here is white, so the light,
                the sea and the people can be the colour.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center gap-8">
              <div className="hairline w-16 shrink-0" />
              <p className="font-script text-2xl text-ink">
                Slow luxury, by the sea.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Layered image composition */}
        <div className="order-1 lg:order-2">
          <Reveal y={40} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src="/images/moment.jpg"
                alt="A guest capturing the table at White, Sidi Bou Said"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-luxe hover:scale-105"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-8 -left-6 hidden w-44 overflow-hidden rounded-2xl shadow-lift sm:block">
              <div className="relative aspect-square">
                <Image
                  src="/images/eggs-benedict.jpg"
                  alt="Eggs Benedict on waffles"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Soft sand panel behind */}
            <div className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-3xl bg-sand/60" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
