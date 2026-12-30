import { artist } from "../data/artist";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-360 gap-8 px-6 py-10 lg:grid-cols-2 lg:px-12 lg:py-16"
    >
      {/* Artist introduction */}
      <div className="flex flex-col justify-center">

        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-gold">
          {artist.location}
        </p>

        <h1 className="font-display text-[clamp(5rem,13vw,11rem)] font-extrabold leading-[0.78] tracking-tight">
          <span className="mb-2 block text-4xl lg:text-5xl">
            DJ
          </span>

          <span className="block">MADAM</span>

          <span className="block">
            MAJ<span className="text-gold">.</span>
          </span>
        </h1>

        <div className="mt-8 max-w-md">
          <h2 className="text-xl font-semibold">
            Brooklyn energy. No genre boundaries.
          </h2>

          <p className="mt-3 leading-relaxed text-muted">
            Open-format DJ connecting music, people and culture.
            From nightlife to brand experiences and everything
            in between.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6">

          <a
            href="#booking"
            className="bg-gold px-6 py-4 text-sm font-semibold text-ink transition-colors hover:bg-paper"
          >
            Book DJ Madam Maj ↗
          </a>

          <a
            href="#music"
            className="text-sm font-medium hover:text-gold"
          >
            Explore the sound ↓
          </a>

        </div>
      </div>

      {/* Artist photography / graphic treatment */}
      <div className="relative flex min-h-87.5 items-center justify-center overflow-hidden border border-white/10 bg-graphite lg:min-h-140">

        {artist.heroImage ? (
          <img
            src={artist.heroImage}
            alt="DJ Madam Maj"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at center, transparent 0px, transparent 22px, rgba(196,163,115,0.16) 23px, transparent 24px)",
            }}
          >
            <span className="font-display text-[clamp(6rem,18vw,16rem)] font-extrabold text-gold">
              MAJ.
            </span>
          </div>
        )}

      </div>
    </section>
  );
}