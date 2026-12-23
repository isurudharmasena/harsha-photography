import { Expand } from 'lucide-react';
import { CATEGORIES, PORTFOLIO_PHOTOS, SITE_INFO } from '../data/portfolioData';

export function PortfolioGallery({
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
}) {
  const filteredPhotos =
    activeCategory === 'all'
      ? PORTFOLIO_PHOTOS
      : PORTFOLIO_PHOTOS.filter((p) => p.category === activeCategory);

  const getCategoryCount = (id) =>
    id === 'all'
      ? PORTFOLIO_PHOTOS.length
      : PORTFOLIO_PHOTOS.filter((p) => p.category === id).length;

  return (
    <section
      id="portfolio"
      className="border-t border-[#27272C]/70 bg-[#121215] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4B483]">
            Selected Works
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-[#F4F1EA] sm:text-5xl">
            My Portfolio
          </h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#A3A098] sm:text-base">
            {SITE_INFO.portfolioIntro}
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Filter portfolio by category"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-2 border px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                  isActive
                    ? 'border-[#D4B483] bg-[#D4B483] font-semibold text-[#0B0B0C]'
                    : 'border-[#27272C] bg-[#0B0B0C]/60 font-medium text-[#A3A098] hover:border-[#D4B483]/50 hover:text-[#F4F1EA]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? 'text-[#0B0B0C]/75' : 'text-[#A3A098]/70'
                  }`}
                >
                  {getCategoryCount(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => (
            <figure
              key={photo.id}
              onClick={() => onOpenLightbox(filteredPhotos, index)}
              className="group relative mb-5 break-inside-avoid cursor-pointer overflow-hidden border border-[#27272C]/80 bg-[#0B0B0C]"
            >
              <img
                src={photo.url}
                alt={`${photo.title} — ${photo.categoryLabel} photography by Harsha Photography`}
                loading="lazy"
                className="block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F1EA]/30 bg-[#0B0B0C]/60 text-[#F4F1EA] backdrop-blur-sm">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4B483]">
                    {photo.categoryLabel}
                  </span>
                  <p className="mt-1 font-serif text-xl text-[#F4F1EA]">
                    {photo.title}
                  </p>
                  <p className="text-[11px] text-[#A3A098]">{photo.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
