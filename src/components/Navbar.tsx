import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Music", href: "#music" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-12">

        <a
          href="#home"
          className="font-display text-3xl font-extrabold tracking-tight"
          aria-label="DJ Madam Maj home"
        >
          MADAM MAJ<span className="text-gold">.</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          className="hidden border border-gold px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink md:inline-flex"
        >
          Book Maj ↗
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="font-mono text-sm uppercase md:hidden"
        >
          {menuOpen ? "Close −" : "Menu +"}
        </button>

      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`${menuOpen ? "flex" : "hidden"} flex-col px-6 pb-6 md:hidden`}
      >
        {[...navLinks, { label: "Booking", href: "#booking" }].map(
          (link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-t border-white/10 py-4 font-display text-2xl uppercase hover:text-gold"
            >
              {link.label}
            </a>
          )
        )}
      </nav>
    </header>
  );
}