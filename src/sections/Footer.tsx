import { artist } from "../data/artist";

const socials = [
  { name: "Instagram", url: artist.socialLinks.instagram },
  { name: "TikTok", url: artist.socialLinks.tiktok },
  { name: "SoundCloud", url: artist.socialLinks.soundcloud },
  { name: "YouTube", url: artist.socialLinks.youtube },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/15">
      <div className="mx-auto max-w-360 px-6 py-10 lg:px-12">

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-5xl font-extrabold"
            >
              MADAM MAJ<span className="text-gold">.</span>
            </a>

            <p className="mt-2 text-sm text-muted">
              Open-format DJ · Brooklyn, New York
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors hover:text-gold"
              >
                {social.name} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {artist.business}.
            All rights reserved.
          </p>

          <a href="#home" className="hover:text-gold">
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}