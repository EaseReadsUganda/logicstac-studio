import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DEPARTMENT_COUNTS,
  TEAM_MEMBERS,
  TeamDepartment,
  TeamMember,
} from '../data/logicstacData';

interface TeamSectionProps {
  onOpenCareers: () => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onOpenCareers }) => {
  const [activeDept, setActiveDept] = useState<TeamDepartment>('All Studio');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const visibleMembers = TEAM_MEMBERS.filter((member) =>
    member.departments.includes(activeDept)
  );

  return (
    <section
      id="team"
      className="w-full bg-white text-[#0D0D0D] py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-12 sm:mb-20 items-start">
          <div className="lg:col-span-3 pt-1">
            <p className="text-[11.5px] font-medium tracking-[0.02em] text-[#404040] flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[9px]">
                •
              </span>
              <span>Our team</span>
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-display font-medium text-[#0D0D0D] text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.16] tracking-[-0.03em] max-w-[520px] [text-wrap:balance]">
              We are a tight-knit independent studio with senior craft, honest timelines, and direct collaboration from day one
            </h2>
          </div>
        </div>

        {/* Main 12-Col Body: Left Department Filter Rail + Right Portrait Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch">
          {/* Left Filter Rail & Join CTA */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-10">
            <div
              role="tablist"
              aria-label="Filter team by specialty"
              className="flex flex-row lg:flex-col flex-wrap gap-x-5 gap-y-1"
            >
              {DEPARTMENT_COUNTS.map(({ key, count }) => {
                const isActive = activeDept === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveDept(key);
                      setSelectedMember(null);
                    }}
                    className={`min-h-[44px] inline-flex items-center text-left font-display text-[17px] sm:text-[18px] tracking-[-0.02em] transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                      isActive
                        ? 'text-[#0D0D0D] font-semibold'
                        : 'text-[#595959] hover:text-[#0D0D0D] font-normal'
                    }`}
                  >
                    {key} ({count})
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block">
              <button
                type="button"
                onClick={onOpenCareers}
                className="inline-flex items-center gap-1.5 min-h-[44px] bg-[#0D0D0D] text-white px-5 py-2.5 text-[12px] font-medium rounded-[2px] hover:bg-[#262626] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Join the studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 3-Column Portrait Grid */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8">
              {visibleMembers.map((member) => {
                const isSelected = selectedMember?.id === member.id;
                return (
                  <div key={member.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMember(isSelected ? null : member)
                      }
                      className="relative w-full aspect-[4/3] overflow-hidden bg-[#0E2A33] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]"
                      aria-expanded={isSelected}
                    >
                      <img
                        src={member.image}
                        alt={`${member.name}, ${member.role} at Logicstac Studio`}
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: member.objectPosition ?? 'center 20%',
                        }}
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                          member.imageClass ?? 'studio-portrait-cyan'
                        }`}
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(24,116,138,0.16) 0%, rgba(214,145,74,0.08) 55%, rgba(6,24,30,0.18) 100%)',
                        }}
                      />
                    </button>

                    {/* Clean Unboxed Metadata Row */}
                    <div className="pt-2.5 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display font-semibold text-[13px] text-[#0D0D0D] leading-[1.3]">
                          {member.name}
                        </p>
                        <p className="text-[12px] text-[#555555] leading-[1.35]">
                          {member.role}
                        </p>
                      </div>
                      <span className="text-[11.5px] text-[#595959] tabular-nums shrink-0 pt-0.5">
                        {member.year}
                      </span>
                    </div>

                    {/* Inline expandable member bio on click */}
                    {isSelected && (
                      <div className="mt-2.5 pt-2.5 border-t border-black/10 text-[12.5px] leading-[1.5] text-[#3D3D3D]">
                        <p className="mb-1 text-[#0D0D0D] font-medium">
                          {member.location}
                        </p>
                        <p>{member.bio}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Join CTA */}
            <div className="mt-10 lg:hidden">
              <button
                type="button"
                onClick={onOpenCareers}
                className="inline-flex items-center gap-1.5 min-h-[44px] bg-[#0D0D0D] text-white px-5 py-2.5 text-[12.5px] font-medium rounded-[2px] hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <span>Join the studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
