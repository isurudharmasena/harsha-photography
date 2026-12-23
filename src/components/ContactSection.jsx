import { useEffect, useState } from 'react';
import { CheckCircle2, Facebook, Instagram, MapPin, Send } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';

const SESSION_OPTIONS = ['Graduation', 'Birthday', 'Casual', 'Other'];
const REFERRAL_OPTIONS = [
  'Facebook Ads',
  'Google search',
  'From a friend',
  'Instagram',
  'Other',
];

export function ContactSection({ preselectedSession }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sessionType: preselectedSession || 'Graduation',
    referral: '',
    preferredDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedSession) {
      setFormData((prev) => ({ ...prev, sessionType: preselectedSession }));
      setSubmitted(false);
    }
  }, [preselectedSession]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#27272C]/70 bg-[#0B0B0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Intro & Direct Socials */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4B483]">
              Inquire &amp; Book
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F4F1EA] sm:text-5xl">
              {SITE_INFO.contactHeading}
            </h2>
            <p className="mt-5 text-sm font-light leading-relaxed text-[#A3A098] sm:text-base">
              {SITE_INFO.contactIntro}
            </p>

            <div className="mt-10 space-y-5 border-t border-[#27272C] pt-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#27272C] bg-[#121215] text-[#D4B483]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1EA]">
                    Based In
                  </p>
                  <p className="mt-1 text-sm font-light text-[#A3A098]">
                    {SITE_INFO.location}, Canada
                  </p>
                </div>
              </div>

              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#27272C] bg-[#121215] text-[#D4B483] transition-colors group-hover:border-[#D4B483]">
                  <Instagram className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1EA] group-hover:text-[#D4B483]">
                    Instagram
                  </p>
                  <p className="mt-1 text-sm font-light text-[#A3A098]">
                    {SITE_INFO.socials.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#27272C] bg-[#121215] text-[#D4B483] transition-colors group-hover:border-[#D4B483]">
                  <Facebook className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1EA] group-hover:text-[#D4B483]">
                    Facebook
                  </p>
                  <p className="mt-1 text-sm font-light text-[#A3A098]">
                    facebook.com/harshaphotogram
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Polished Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#27272C] bg-[#121215] p-7 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#D4B483]" />
                  <h3 className="mt-5 font-serif text-3xl font-light text-[#F4F1EA]">
                    Thank you, {formData.name || 'friend'}.
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#A3A098]">
                    Your inquiry for a{' '}
                    <span className="text-[#E8D4B0]">
                      {formData.sessionType}
                    </span>{' '}
                    session has been prepared. You can also message me directly
                    on Instagram ({SITE_INFO.socials.instagramHandle}) for the
                    fastest reply.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        sessionType: 'Graduation',
                        referral: '',
                        preferredDate: '',
                        message: '',
                      });
                    }}
                    className="mt-8 border border-[#D4B483]/60 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#E8D4B0] transition-colors hover:bg-[#D4B483] hover:text-[#0B0B0C]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A3A098]"
                      >
                        Your name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className="mt-2 w-full border border-[#27272C] bg-[#0B0B0C] px-4 py-3 text-sm text-[#F4F1EA] placeholder-[#A3A098]/40 focus:border-[#D4B483] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A3A098]"
                      >
                        Email address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-2 w-full border border-[#27272C] bg-[#0B0B0C] px-4 py-3 text-sm text-[#F4F1EA] placeholder-[#A3A098]/40 focus:border-[#D4B483] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Session Type Radio Pills */}
                  <div>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A3A098]">
                      What type of session are you looking for?
                    </span>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {SESSION_OPTIONS.map((option) => {
                        const selected = formData.sessionType === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                sessionType: option,
                              }))
                            }
                            className={`border px-3 py-2.5 text-xs uppercase tracking-[0.16em] transition-all ${
                              selected
                                ? 'border-[#D4B483] bg-[#D4B483]/15 font-medium text-[#E8D4B0]'
                                : 'border-[#27272C] bg-[#0B0B0C] text-[#A3A098] hover:border-[#D4B483]/40 hover:text-[#F4F1EA]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A3A098]"
                      >
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="contact-date"
                        name="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="mt-2 w-full border border-[#27272C] bg-[#0B0B0C] px-4 py-3 text-sm text-[#F4F1EA] [color-scheme:dark] focus:border-[#D4B483] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-referral"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A3A098]"
                      >
                        How did you hear about me?
                      </label>
                      <select
                        id="contact-referral"
                        name="referral"
                        value={formData.referral}
                        onChange={handleChange}
                        className="mt-2 w-full border border-[#27272C] bg-[#0B0B0C] px-4 py-3 text-sm text-[#F4F1EA] focus:border-[#D4B483] focus:outline-none"
                      >
                        <option value="">Select option</option>
                        {REFERRAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A3A098]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your occasion, preferred location in Winnipeg, and any ideas you have in mind..."
                      className="mt-2 w-full resize-none border border-[#27272C] bg-[#0B0B0C] px-4 py-3 text-sm text-[#F4F1EA] placeholder-[#A3A098]/40 focus:border-[#D4B483] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 bg-[#D4B483] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0C] transition-colors hover:bg-[#E8D4B0] sm:w-auto"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
