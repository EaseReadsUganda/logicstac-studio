import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/logicstacData';

export const HeroSection: React.FC = () => {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#081A20] text-white"
    >
      {/* Full-bleed motion-blur teal/cyan atmospheric photograph */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Logicstac Studio editorial motion-blur portrait bathed in cyan mist and warm amber rim light"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured top & bottom contrast scrims ensuring >7:1 legibility over light teal/amber glow on mobile and desktop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,14,19,0.74) 0%, rgba(7,20,27,0.34) 22%, rgba(8,24,32,0.16) 44%, rgba(5,13,18,0.76) 70%, rgba(4,10,14,0.94) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(8,26,34,0.08) 0%, rgba(4,12,16,0.48) 80%)',
          }}
        />
      </div>

      {/* Bottom Editorial Statement Grid */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-12 lg:pb-14 pt-32 sm:pt-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-6 items-end">
          {/* Bottom-left intro column */}
          <div className="lg:col-span-4 min-w-0 w-full sm:max-w-[300px]">
            <p className="text-[11.5px] font-medium tracking-[0.02em] text-white/90 mb-3 flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[9px] leading-none shrink-0">
                •
              </span>
              <span>Logicstac Studio</span>
            </p>
            <p className="text-[14px] leading-[1.5] text-white/90 font-normal">
              From first launch to steady growth — your hands-on partner in websites, app development, and branding
            </p>
          </div>

          {/* Bottom-right editorial headline + scroll cue */}
          <div className="lg:col-span-8 min-w-0 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
            <h1 className="font-display font-medium text-white text-[clamp(1.65rem,5.4vw,2.75rem)] leading-[1.14] tracking-[-0.03em] max-w-[660px] break-words [text-wrap:balance]">
              Thoughtful design and dependable code. Built directly with the people crafting your product
            </h1>

            <button
              type="button"
              onClick={scrollToAbout}
              className="inline-flex items-center gap-1.5 min-h-[44px] py-2 pr-2 text-[12.5px] text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Scroll</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
