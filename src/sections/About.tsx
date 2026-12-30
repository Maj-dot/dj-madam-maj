const genres = [
  "Hip-Hop",
  "R&B",
  "House",
  "Afrobeats",
  "Soca",
  "Dancehall",
  "Reggaeton",
  "Perreo",
  "Salsa",
  "Bachata",
  "Pop",
  "Ballroom / Club",
];

export default function About() {
  return (
    <section id="about" className="bg-paper text-ink">
      <div className="mx-auto grid max-w-360 gap-10 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-28">

        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-widest">
            About the artist
          </p>

          <h2 className="font-display text-6xl font-extrabold leading-[0.85] md:text-8xl">
            IT'S ALWAYS
            <br />
            ABOUT THE
            <br />
            MUSIC.
          </h2>
          <img
            src="/images/madam-maj-portrait-editorial.jpg"
            alt="DJ Madam Maj smiling in a green bucket hat"
            loading="lazy"
            className="mt-8 aspect-4/5 w-full max-w-80 object-cover object-top"
          />
        </div>

        <div className="max-w-xl">
          <p className="text-2xl font-semibold leading-relaxed tracking-tight">
            I'm Maj, a Brooklyn-based open-format DJ with a love
            for music, a good blend and connecting with people
            through sound.
          </p>

          <p className="mt-6 leading-relaxed text-black/70">
            I don't like being boxed into one genre. My sets move
            across different sounds, cultures and eras, bringing
            together familiar records and unexpected transitions.
          </p>

          <p className="mt-4 leading-relaxed text-black/70">
            From nightlife and community events to brand experiences,
            radio and livestreams, I approach every set with the same
            intention: good music and genuine energy.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {genres.map((genre) => (
              <span
                key={genre}
                className="border border-black/20 px-3 py-2 font-mono text-xs"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}