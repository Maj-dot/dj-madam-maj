import PerformanceGallery from "../components/PerformanceGallery"

const experiences = [
  {
    category: "Nightlife & Events",
    credits: [
      "SweetHeat",
      "R Wynwood",
      "4 West Lounge",
      "WuLou Lounge",
      "Boston Black Pride",
    ],
  },
  {
    category: "Culture & Community",
    credits: [
      "CareFreeBlackGirl",
      "Atlantic Antic",
      "Chinx Street Co-Naming",
      "Community Block Parties",
    ],
  },
  {
    category: "Brands & Private Events",
    credits: [
      "Sephora",
      "School Events & Proms",
      "Private Celebrations",
      "Independent Artist Showcases",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-paper text-ink">
      <div className="mx-auto max-w-360 px-6 py-20 lg:px-12 lg:py-28">

        <p className="mb-5 font-mono text-xs uppercase tracking-widest">
          Selected experience
        </p>

        <h2 className="font-display text-6xl font-extrabold leading-[0.85] md:text-8xl">
          FROM THE CLUB
          <br />
          TO THE CULTURE.
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">

          {experiences.map((experience) => (
            <article
              key={experience.category}
              className="border-t border-black/30 py-6"
            >
              <h3 className="mb-6 font-display text-3xl font-bold uppercase">
                {experience.category}
              </h3>

              <ul>
                {experience.credits.map((credit) => (
                  <li
                    key={credit}
                    className="border-b border-black/10 py-3 text-sm font-medium"
                  >
                    {credit}
                  </li>
                ))}
              </ul>
            </article>
          ))}

        </div>

        <PerformanceGallery />

        <div className="mt-10 border-t border-black/20 pt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-black/60">
            Press features
          </p>

          <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4 font-display text-3xl font-bold">
            <span>CanvasRebel</span>
            <span>Shoutout Miami</span>
            <span>VoyageATL</span>
          </div>
        </div>

      </div>
    </section>
  );
}