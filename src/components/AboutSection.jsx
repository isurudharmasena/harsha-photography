import { MapPin, Camera, Sparkles } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#27272C]/70 bg-[#121215] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Subtle champagne editorial frame accent */}
              <div className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-[#D4B483]/35 sm:block" />
              <div className="relative overflow-hidden border border-[#27272C] bg-[#0B0B0C]">
                <img
                  src={SITE_INFO.portraitUrl}
                  alt={`${SITE_INFO.photographerName}, photographer at ${SITE_INFO.brandName}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-left"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/30 to-transparent p-6">
                  <p className="font-serif text-xl text-[#F4F1EA]">
                    {SITE_INFO.photographerName}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4B483]">
                    Founder &amp; Lead Photographer
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-col items-start gap-4">
              <BrandMark variant="full" className="h-20 w-auto" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4B483]">
                Behind the Lens
              </span>
            </div>

            <h2 className="mt-5 font-serif text-4xl font-light text-[#F4F1EA] sm:text-5xl">
              {SITE_INFO.aboutHeading}
            </h2>

            <div className="mt-6 space-y-5 text-sm font-light leading-relaxed text-[#F4F1EA]/80 sm:text-base">
              {SITE_INFO.aboutBio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            {/* Editorial Highlights */}
            <div className="mt-10 grid gap-6 border-y border-[#27272C] py-7 sm:grid-cols-3">
              <div>
                <MapPin className="h-4 w-4 text-[#D4B483]" />
                <p className="mt-3 font-serif text-xl text-[#F4F1EA]">
                  Winnipeg &amp; Beyond
                </p>
                <p className="mt-1 text-xs font-light text-[#A3A098]">
                  Available across Winnipeg and scenic Manitoba destinations.
                </p>
              </div>
              <div>
                <Camera className="h-4 w-4 text-[#D4B483]" />
                <p className="mt-3 font-serif text-xl text-[#F4F1EA]">
                  Authentic Direction
                </p>
                <p className="mt-1 text-xs font-light text-[#A3A098]">
                  Relaxed guidance so even camera-shy moments feel natural.
                </p>
              </div>
              <div>
                <Sparkles className="h-4 w-4 text-[#D4B483]" />
                <p className="mt-3 font-serif text-xl text-[#F4F1EA]">
                  Timeless Color
                </p>
                <p className="mt-1 text-xs font-light text-[#A3A098]">
                  Rich, warm tones crafted to stay classic for decades.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#D4B483] bg-[#D4B483] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0B0C] transition-colors hover:bg-[#E8D4B0]"
              >
                Let&apos;s Discuss Your Session
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
