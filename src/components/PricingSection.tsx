import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRICING_TIERS, PricingTier } from '../data/logicstacData';

interface PricingSectionProps {
  onSelectTier: (tier: PricingTier) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectTier,
}) => {
  return (
    <section
      id="pricing"
      className="w-full bg-[#080808] text-white py-16 sm:py-24 lg:py-28 border-y border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Header Row matching Team / Proof editorial structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-12 sm:pb-16 border-b border-white/15 items-end">
          <div className="lg:col-span-4">
            <p className="text-[11.5px] font-medium tracking-[0.02em] text-white/80 mb-4 flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[9px]">
                •
              </span>
              <span>Pricing</span>
            </p>
            <p className="text-[14px] leading-[1.5] text-white/70 max-w-[290px]">
              Clear fixed-scope packages built for startups, founders, and small businesses — no hidden retainers.
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display font-medium text-white text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.16] tracking-[-0.03em] max-w-[560px] [text-wrap:balance]">
              Honest small-studio tiers designed to get your website, app, or brand launched without agency bloat
            </h2>
          </div>
        </div>

        {/* 3-Column Editorial Tier Grid separated by Hairline Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              className={`py-10 lg:py-12 flex flex-col justify-between gap-10 ${
                idx === 0
                  ? 'lg:pr-10'
                  : idx === 1
                    ? 'lg:px-10'
                    : 'lg:pl-10'
              }`}
            >
              <div>
                {/* Tier Index + Timeline */}
                <div className="flex items-center justify-between gap-4 text-[12px] text-white/70 mb-8">
                  <span className="tabular-nums">
                    0{idx + 1} · {tier.name}
                  </span>
                  <span>{tier.timeline}</span>
                </div>

                {/* Primary Price Display */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-display font-bold text-white text-[clamp(2.75rem,4.2vw,3.75rem)] leading-[0.95] tracking-[-0.045em] tabular-nums">
                    {tier.price}
                  </span>
                  <span className="text-[12.5px] text-white/65">
                    {tier.cadence}
                  </span>
                </div>

                <p className="text-[14px] leading-[1.5] text-white/75 max-w-[330px] pb-8 border-b border-white/12">
                  {tier.tagline}
                </p>

                {/* Deliverables List */}
                <ul className="pt-7 space-y-3 text-[13.5px] leading-[1.48] text-white/88">
                  {tier.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-white/50 select-none"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectTier(tier)}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 text-[12.5px] font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    tier.featured
                      ? 'bg-white text-[#0D0D0D] hover:bg-[#E5E5E3]'
                      : 'border border-white/30 text-white hover:bg-white hover:text-[#0D0D0D]'
                  }`}
                >
                  <span>Start with {tier.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
