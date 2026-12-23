import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES, SITE_INFO } from '../data/portfolioData';

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[94vh] w-full items-end overflow-hidden bg-[#0B0B0C] pb-16 pt-32 sm:pb-24"
    >
      {/* Cross-fading full-bleed photography */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.url}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={idx !== activeIndex}
        >
          <img
            src={slide.url}
            alt={slide.alt}
            className="animate-hero-zoom h-full w-full object-cover object-center"
          />
        </div>
      ))}

      {/* Refined obsidian editorial gradient overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/55 to-[#0B0B0C]/45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/85 via-[#0B0B0C]/35 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4B483]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4B483]">
              {SITE_INFO.location} · Portrait &amp; Event Photography
            </p>
          </div>

          <h1 className="font-serif text-5xl font-light leading-[1.06] tracking-tight text-[#F4F1EA] sm:text-6xl lg:text-7xl">
            Creating lasting memories,{' '}
            <span className="italic text-[#E8D4B0]">one frame at a time.</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-[#F4F1EA]/80 sm:text-base">
            {SITE_INFO.heroSubtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2.5 bg-[#D4B483] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0B0C] transition-all duration-300 hover:bg-[#E8D4B0]"
            >
              Explore Portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#F4F1EA]/30 bg-[#0B0B0C]/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1EA] backdrop-blur-sm transition-all duration-300 hover:border-[#D4B483] hover:text-[#E8D4B0]"
            >
              Inquire Now
            </a>
          </div>
        </div>

        {/* Bottom bar: slide indicators + scroll cue */}
        <div className="mt-16 flex items-center justify-between border-t border-[#F4F1EA]/15 pt-6">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.url}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide ${idx + 1}: ${slide.category}`}
                className="group flex items-center gap-2 py-1 focus:outline-none"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    idx === activeIndex
                      ? 'w-10 bg-[#D4B483]'
                      : 'w-4 bg-[#F4F1EA]/30 group-hover:bg-[#F4F1EA]/60'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 hidden text-[11px] uppercase tracking-[0.2em] text-[#A3A098] sm:inline">
              Featured · {HERO_SLIDES[activeIndex].category}
            </span>
          </div>

          <a
            href="#collections"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#A3A098] transition-colors hover:text-[#D4B483]"
          >
            Scroll
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
