import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Lightbox({ photos, currentIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onNavigate]);

  if (currentIndex === null || !photos[currentIndex]) return null;

  const photo = photos[currentIndex];
  const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
  const nextIndex = (currentIndex + 1) % photos.length;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0C]/95 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing ${photo.title}`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-6 py-4 sm:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-widest text-[#D4B483]">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(photos.length).padStart(2, '0')}
          </span>
          <span className="hidden h-3 w-px bg-[#27272C] sm:inline-block" />
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[#A3A098] sm:inline">
            {photo.categoryLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#27272C] text-[#F4F1EA] transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-16">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(prevIndex);
          }}
          aria-label="Previous photo"
          className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#27272C] bg-[#0B0B0C]/80 text-[#F4F1EA] transition-all hover:border-[#D4B483] hover:text-[#D4B483] sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          src={photo.url}
          alt={photo.title}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[75vh] max-w-full border border-[#27272C]/70 object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(nextIndex);
          }}
          aria-label="Next photo"
          className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#27272C] bg-[#0B0B0C]/80 text-[#F4F1EA] transition-all hover:border-[#D4B483] hover:text-[#D4B483] sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Caption */}
      <div
        className="px-6 py-5 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-serif text-2xl text-[#F4F1EA]">{photo.title}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#A3A098]">
          {photo.categoryLabel} · {photo.location}
        </p>
      </div>
    </div>
  );
}
