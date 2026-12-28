import { ArrowUpRight } from 'lucide-react';
import { FEATURED_COLLECTIONS, PORTFOLIO_PHOTOS } from '../data/portfolioData';

export function FeaturedCollections({ onSelectCategory }) {
  const handleSelect = (categoryId) => {
    onSelectCategory(categoryId);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="collections" className="bg-[#0B0B0C] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4B483]">
              Curated Series
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F4F1EA] sm:text-5xl">
              Featured Collections
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#A3A098]">
            Select any collection to jump directly into its curated gallery—from
            proud graduation portraits and joyous birthdays to seasonal family
            sessions and live events.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {FEATURED_COLLECTIONS.map((col) => {
            const liveCount = PORTFOLIO_PHOTOS.filter(
              (p) => p.category === col.id
            ).length;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => handleSelect(col.id)}
                className="group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden border border-[#27272C] bg-[#121215] text-left focus:outline-none focus:ring-2 focus:ring-[#D4B483] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <img
                  src={col.coverUrl}
                  alt={`${col.title} photography collection`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/75 to-[#0B0B0C]/15 transition-opacity duration-500 group-hover:via-[#0B0B0C]/80" />

                <span className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F1EA]/30 bg-[#0B0B0C]/65 text-[#F4F1EA] backdrop-blur-sm transition-all duration-300 group-hover:border-[#D4B483] group-hover:bg-[#D4B483] group-hover:text-[#0B0B0C]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>

                <div className="relative z-10 p-6">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E8D4B0]">
                    {col.subtitle}
                  </span>

                  <h3 className="mt-2 font-serif text-3xl font-normal text-[#F4F1EA]">
                    {col.title}
                  </h3>

                  <p className="mt-2 text-xs font-light leading-relaxed text-[#F4F1EA]/85">
                    {col.description}
                  </p>

                  <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-[#D4B483]/90">
                    {liveCount} Selected Frames
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
