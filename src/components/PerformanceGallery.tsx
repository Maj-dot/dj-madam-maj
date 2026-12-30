const photos = [
    {
        src: "/images/madam-maj-boston-pride-crowd.webp",
        alt: "Crowd dancing at Boston Black Pride",
        caption: "Boston Black Pride",
        position: "object-bottom",
    },
    {
        src: "/images/madam-maj-carefreeblackgirl.webp",
        alt: "DJ Madam Maj performing at CareFreeBlackGirl",
        caption: "CareFreeBlackGirl · Brooklyn",
        position: "object-center",
    },
    {
        src: "/images/madam-maj-chelsea-house.webp",
        alt: "DJ booth and guests at Chelsea House",
        caption: "Chelsea House",
        position: "object-center",
    },
    {
        src: "/images/madam-maj-school-giveaway.webp",
        alt: "DJ Madam Maj performing at a back-to-school giveaway",
        caption: "Community Events",
        position: "object-center",
    },
];

export default function PerformanceGallery() {
    return (
        <div className="mt-16">
            <h3 className="mb-6 font-display text-4xl font-extrabold uppercase">
                Selected Moments.
            </h3>

            <div className="grid gap-6 sm:grid-cols-2">
                {photos.map((photo) => (
                    <figure key={photo.src}>
                        <div className="overflow-hidden bg-graphite">
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                loading="lazy"
                                className={`aspect-3/2 w-full object-cover ${photo.position}`}
                            />
                        </div>

                        <figcaption className="mt-3 font-mono text-xs uppercase tracking-wide">
                            {photo.caption}
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    );
}