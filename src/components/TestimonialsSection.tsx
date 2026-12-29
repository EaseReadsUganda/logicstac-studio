import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Star } from 'lucide-react';
import { TESTIMONIALS, TestimonialItem } from '../data/logicstacData';
import { ClientLogo } from './LogicstacMark';

interface TestimonialsSectionProps {
  onPlayVideo: (testimonial: TestimonialItem) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onPlayVideo,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const item = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      className="w-full bg-white text-[#0D0D0D] py-16 sm:py-24 lg:py-28 border-b border-black/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left Column: Kicker, Video Card, Author & Client Review Proof */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <p className="text-[11.5px] font-medium tracking-[0.02em] text-[#404040] mb-10 sm:mb-14 flex items-center gap-1.5">
                <span aria-hidden="true" className="text-[9px]">
                  •
                </span>
                <span>Testimonials</span>
              </p>

              {/* Video Interview Frame */}
              <div className="max-w-[360px]">
                <button
                  type="button"
                  onClick={() => onPlayVideo(item)}
                  className="relative block w-full aspect-[16/10] overflow-hidden bg-[#E5E5E2] group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
                  aria-label={`Play video testimonial from ${item.author}`}
                >
                  <img
                    src={item.thumbnail}
                    alt={`${item.author}, ${item.role}, speaking in studio interview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 min-h-[44px] inline-flex items-center bg-white text-[#0D0D0D] text-[12px] font-medium px-4 py-2 rounded-[2px] shadow-md group-hover:bg-[#0D0D0D] group-hover:text-white transition-colors whitespace-nowrap">
                    Play video
                  </span>
                </button>

                <div className="mt-3.5">
                  <p className="font-display font-semibold text-[13.5px] text-[#0D0D0D]">
                    {item.author}
                  </p>
                  <p className="text-[12px] text-[#555555]">{item.role}</p>
                </div>
              </div>
            </div>

            {/* Bottom Verified Reviews Proof Anchor */}
            <div className="max-w-[250px] pt-4">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D0D0D] tabular-nums mb-1.5">
                <Star className="w-3.5 h-3.5 fill-[#0D0D0D] text-[#0D0D0D]" />
                <span>4.9</span>
              </div>
              <p className="text-[12px] leading-[1.45] text-[#555555] mb-3">
                Average rating across 34+ verified client reviews from founders and growing businesses
              </p>
              <div className="font-display font-bold text-[15px] tracking-[-0.03em] text-[#0D0D0D]">
                Verified Clients
              </div>
            </div>
          </div>

          {/* Right Column: Oversized Quote, Brand Logo & Carousel Controls */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12 lg:pl-8">
            <div>
              <div
                aria-hidden="true"
                className="font-display font-extrabold text-[64px] sm:text-[78px] leading-[0.72] text-[#0D0D0D] select-none mb-6"
              >
                &ldquo;
              </div>

              <blockquote className="font-display font-normal text-[clamp(1.25rem,2.1vw,1.72rem)] leading-[1.34] tracking-[-0.02em] text-[#141414] max-w-[640px] mb-10">
                {item.quote}
              </blockquote>

              <div className="text-[#0D0D0D]">
                <ClientLogo brandKey={item.brandKey} />
              </div>
            </div>

            {/* Bottom Pagination */}
            <div className="flex items-center justify-between pt-5 border-t border-black/10">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 text-[12.5px] text-[#555555] hover:text-[#0D0D0D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <div className="text-[12.5px] font-medium tabular-nums tracking-[0.04em] text-[#0D0D0D] select-none">
                <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                <span className="mx-2 text-black/40">•</span>
                <span className="text-[#555555]">
                  {String(total).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -mr-2 text-[12.5px] text-[#0D0D0D] hover:text-black/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
