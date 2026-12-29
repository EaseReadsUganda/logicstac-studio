import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { CLIENT_PROOFS } from '../data/logicstacData';
import { ClientLogo } from './LogicstacMark';

interface ProofClientsSectionProps {
  onSelectProject: (projectId: string) => void;
}

export const ProofClientsSection: React.FC<ProofClientsSectionProps> = ({
  onSelectProject,
}) => {
  return (
    <section
      id="clients"
      className="w-full bg-[#F2F2F0] text-[#0D0D0D] py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Intro */}
        <div className="max-w-[540px] mb-10 sm:mb-14">
          <p className="font-display font-medium text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.2] tracking-[-0.025em] text-[#0D0D0D] [text-wrap:balance]">
            We&apos;ve partnered with ambitious founders, local businesses, and early-stage teams across diverse fields. Here are a few of them
          </p>
        </div>

        {/* Believable Small-Studio Proof Metric */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 sm:pb-20 border-b border-black/10">
          <div className="font-display font-bold text-[#0D0D0D] text-[clamp(5rem,13vw,11rem)] leading-[0.86] tracking-[-0.055em] tabular-nums select-none">
            48+
          </div>
          <div className="max-w-[300px] md:pb-3">
            <p className="text-[11px] font-medium text-[#555555] mb-1.5 flex items-center gap-1.5">
              <span aria-hidden="true">•</span>
              <span>Studio Track Record</span>
            </p>
            <p className="text-[13.5px] leading-[1.45] text-[#404040]">
              Websites, mobile apps, and brand identities shipped for startups and growing businesses since 2021.
            </p>
          </div>
        </div>

        {/* Client Brand Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 lg:gap-x-10 pt-10 sm:pt-12">
          {CLIENT_PROOFS.map((client) => (
            <button
              key={client.id}
              type="button"
              onClick={() => onSelectProject(client.projectId)}
              className="group text-left py-6 sm:py-2 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
            >
              <div>
                {/* Small editorial category label */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] text-[#555555] flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-[9px]">
                      •
                    </span>
                    <span>{client.industry}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0D0D0D]/0 group-hover:text-[#0D0D0D]/70 transition-all duration-150 -translate-x-1 group-hover:translate-x-0" />
                </div>

                {/* Monochrome brand mark */}
                <div className="h-10 flex items-center text-[#0D0D0D] mb-8">
                  <ClientLogo brandKey={client.brandKey} />
                </div>
              </div>

              <div>
                {/* Star rating */}
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0D0D0D] tabular-nums mb-2">
                  <Star className="w-3 h-3 fill-[#0D0D0D] text-[#0D0D0D]" />
                  <span>{client.rating}</span>
                </div>

                {/* Factual outcome summary */}
                <p className="text-[12.5px] leading-[1.48] text-[#4A4A4A] group-hover:text-[#0D0D0D] transition-colors">
                  {client.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
