import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export function ServicesSection({ onInquireService }) {
  const handleInquire = (sessionType) => {
    onInquireService(sessionType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="border-t border-[#27272C]/70 bg-[#0B0B0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4B483]">
              Services &amp; Sessions
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F4F1EA] sm:text-5xl">
              Tailored Photography Experiences
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#A3A098]">
            Every session in Winnipeg and surrounding Manitoba is thoughtfully
            planned around natural light, relaxed direction, and images built to
            last a lifetime.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between border border-[#27272C] bg-[#121215] p-8 transition-colors duration-300 hover:border-[#D4B483]/50 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-light text-[#D4B483]">
                    {service.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#A3A098]">
                    {service.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl font-normal text-[#F4F1EA]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm font-light leading-relaxed text-[#A3A098]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#27272C]/80 pt-6">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-xs text-[#F4F1EA]/85"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#D4B483]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => handleInquire(service.sessionType)}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#E8D4B0] transition-colors hover:text-[#D4B483]"
                >
                  Inquire about this session
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
