import { Facebook, Instagram, Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#27272C] bg-[#0B0B0C] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BrandMark variant="full" className="h-14 w-auto" />
            <div className="border-l border-[#27272C] pl-4">
              <p className="font-serif text-lg text-[#F4F1EA]">
                {SITE_INFO.photographerName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A3A098]">
                {SITE_INFO.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#A3A098]">
            <a href="#collections" className="hover:text-[#D4B483]">
              Collections
            </a>
            <a href="#portfolio" className="hover:text-[#D4B483]">
              Portfolio
            </a>
            <a href="#services" className="hover:text-[#D4B483]">
              Services
            </a>
            <a href="#about" className="hover:text-[#D4B483]">
              About
            </a>
            <a href="#contact" className="hover:text-[#D4B483]">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${SITE_INFO.email}`}
              aria-label={`Email ${SITE_INFO.email}`}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#27272C] text-[#A3A098] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={SITE_INFO.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#27272C] text-[#A3A098] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={SITE_INFO.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#27272C] text-[#A3A098] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#27272C]/70 pt-6 text-xs text-[#A3A098] sm:flex-row sm:items-center">
          <p>
            All content Copyright &copy; {SITE_INFO.copyrightYear}{' '}
            {SITE_INFO.brandName}.
          </p>
          <p className="font-serif italic text-[#D4B483]/85">
            {SITE_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
