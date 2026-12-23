import { useEffect, useState } from 'react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-[#0B0B0C]/90 backdrop-blur-md border-b border-[#27272C]/70 py-3.5'
          : 'bg-gradient-to-b from-[#0B0B0C]/80 to-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-[#F4F1EA] focus:outline-none"
        >
          <BrandMark className="h-9 w-9 text-[#F4F1EA] transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-none">
            <span className="block font-serif text-xl font-medium tracking-wide text-[#F4F1EA] sm:text-2xl">
              {SITE_INFO.brandName}
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4B483]">
              Winnipeg
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1EA]/80 transition-colors hover:text-[#D4B483]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href={SITE_INFO.socials.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-[#A3A098] transition-colors hover:text-[#D4B483]"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={SITE_INFO.socials.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="text-[#A3A098] transition-colors hover:text-[#D4B483]"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="ml-2 border border-[#D4B483]/60 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8D4B0] transition-all duration-300 hover:border-[#D4B483] hover:bg-[#D4B483] hover:text-[#0B0B0C]"
          >
            Book a Session
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-2 text-[#F4F1EA] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#27272C]/70 bg-[#0B0B0C]/95 px-6 pb-8 pt-6 md:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.22em] text-[#F4F1EA]/90 transition-colors hover:text-[#D4B483]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-7 flex items-center justify-between border-t border-[#27272C] pt-6">
            <div className="flex items-center gap-5">
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-[#A3A098] hover:text-[#D4B483]"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-[#A3A098] hover:text-[#D4B483]"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="border border-[#D4B483] bg-[#D4B483] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0B0C]"
            >
              Book a Session
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
