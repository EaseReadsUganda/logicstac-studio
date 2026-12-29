import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/logicstacData';
import { LogicstacMark } from './LogicstacMark';

interface StudioAboutSectionProps {
  onOpenAbout: () => void;
}

export const StudioAboutSection: React.FC<StudioAboutSectionProps> = ({
  onOpenAbout,
}) => {
  const portraitPanels = [
    {
      src: IMAGES.portraitWoman,
      alt: 'Logicstac Studio designer portrait bathed in cool cyan studio light with subtle amber highlight',
      imgClass: 'studio-portrait-cyan object-[center_20%]',
      overlay: 'linear-gradient(135deg, rgba(16,86,104,0.14) 0%, rgba(215,148,74,0.08) 100%)',
    },
    {
      src: IMAGES.portraitMan,
      alt: 'Logicstac Studio engineer in side profile looking toward warm golden light against teal mist',
      imgClass: 'studio-portrait-cyan object-[center_22%]',
      overlay: 'linear-gradient(180deg, rgba(12,48,60,0.08) 0%, rgba(6,22,28,0.22) 100%)',
    },
    {
      src: IMAGES.portraitSilhouette,
      alt: 'Backlit editorial silhouette framed by glowing aqua-cyan atmospheric light',
      imgClass: 'studio-portrait-deep-teal object-[center_24%]',
      overlay: 'linear-gradient(180deg, rgba(22,120,142,0.12) 0%, rgba(4,16,22,0.25) 100%)',
    },
    {
      src: IMAGES.portraitMotion,
      alt: 'Long-exposure motion-blur studio portrait in cyan and warm amber tones',
      imgClass: 'studio-portrait-motion-tint object-[center_18%]',
      overlay: 'linear-gradient(135deg, rgba(44,142,164,0.34) 0%, rgba(196,138,78,0.14) 55%, rgba(28,108,128,0.28) 100%)',
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-[#F6F6F5] text-[#0D0D0D] border-b border-black/8"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-between min-h-[540px] lg:min-h-[760px]">
          {/* Top Mission Statement */}
          <h2 className="font-display font-medium text-[#0D0D0D] text-[clamp(1.4rem,2.2vw,2.05rem)] leading-[1.18] tracking-[-0.03em] max-w-[540px] [text-wrap:balance]">
            Logicstac Studio is an independent small studio built for founders who value clarity, speed, and honest craft. We work closely in lean sprints so every website, app, and identity ships clean and ready to grow
          </h2>

          {/* Center Logicstac Geometric L Emblem */}
          <div className="my-12 lg:my-0 flex items-center justify-center">
            <LogicstacMark className="w-10 h-10 sm:w-11 sm:h-11 text-[#0D0D0D]" />
          </div>

          {/* Bottom Value Proposition + CTA */}
          <div className="flex flex-col items-center text-center">
            <p className="text-[13px] sm:text-[13.5px] leading-[1.45] text-[#333333] max-w-[300px] mb-5">
              We bring web engineering, mobile apps, and brand design under one focused roof with transparent pricing
            </p>
            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex items-center gap-1.5 min-h-[44px] bg-[#0D0D0D] text-white px-5 py-2.5 text-[12px] font-medium rounded-[2px] hover:bg-[#262626] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>About studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right 2x2 Seamless Edge-to-Edge Portrait Grid */}
        <div className="lg:col-span-6 grid grid-cols-2 grid-rows-2 bg-[#0A2028]">
          {portraitPanels.map((panel, index) => (
            <div
              key={index}
              className="relative aspect-[4/4.3] lg:aspect-auto lg:h-full overflow-hidden group"
            >
              <img
                src={panel.src}
                alt={panel.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${panel.imgClass}`}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: panel.overlay }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
