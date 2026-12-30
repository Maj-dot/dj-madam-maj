import { artist } from "../data/artist";

export default function Music() {
  return (
    <section
      id="music"
      className="mx-auto max-w-360 px-6 py-20 lg:px-12 lg:py-28"
    >
      <p className="mb-5 font-mono text-xs uppercase tracking-widest text-gold">
        Music & Mixes
      </p>

      <h2 className="font-display text-6xl font-extrabold leading-[0.85] md:text-8xl">
        TAP INTO
        <br />
        THE SOUND<span className="text-gold">.</span>
      </h2>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">

        {/* Radio show */}
        <article className="flex flex-col justify-between bg-gold p-8 text-ink md:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest">
              On the air
            </p>

            <div className="my-8 font-display text-[clamp(6rem,12vw,11rem)] font-extrabold leading-none">
              102.3
            </div>

            <h3 className="font-display text-4xl font-bold">
              The Majur Mix Alert
            </h3>

            <p className="mt-2 text-sm">
              Vibing 102.3 MMR
            </p>

            <div className="mt-6 space-y-3 border-t border-black/20 pt-5 text-sm">
              <p>Saturday · 1–2 PM</p>
              <p>Wednesday Lunch Mix Recap · 12–1 PM</p>
            </div>

            <img
              src="/images/madam-maj-radio-promo.jpeg"
              alt="The Majur Mix Alert radio show promotional artwork"
              loading="lazy"
              className="mt-6 w-36 border border-ink/20"
            />
          </div>

          <a
            href="https://www.vibing1023mmr.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 self-start border border-ink px-5 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            Visit the station ↗
          </a>
        </article>

        {/* Recorded mixes */}
        <article className="flex flex-col justify-between border border-white/15 bg-graphite p-8 md:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gold">
              Recorded mixes
            </p>

            <h3 className="my-8 font-display text-6xl font-extrabold leading-none md:text-7xl">
              PRESS
              <br />
              PLAY.
            </h3>

            <p className="max-w-sm leading-relaxed text-muted">
              Explore my open-format mixes, radio sessions
              and different sides of my sound.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={artist.socialLinks.soundcloud}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper"
            >
              SoundCloud ↗
            </a>

            <a
              href={artist.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 px-5 py-3 text-sm font-semibold hover:border-gold"
            >
              YouTube ↗
            </a>
          </div>
        </article>

      </div>
    </section>
  );
}