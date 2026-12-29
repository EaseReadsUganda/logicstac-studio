import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  SERVICE_ACCORDIONS,
  SERVICE_DISCIPLINES,
} from '../data/logicstacData';

interface ServicesSectionProps {
  activeServiceId: string;
  onActiveServiceChange: (id: string) => void;
  onExploreProject: (projectId: string) => void;
  onViewAllProjects: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  activeServiceId,
  onActiveServiceChange,
  onExploreProject,
  onViewAllProjects,
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('websites');
  const [hoveredProject, setHoveredProject] = useState<string>('kestrel-roasters');

  useEffect(() => {
    const matched = SERVICE_ACCORDIONS.find((item) => item.id === activeServiceId);
    if (matched) {
      setSelectedDiscipline(matched.discipline);
    }
  }, [activeServiceId]);

  const currentDiscipline =
    SERVICE_DISCIPLINES.find((d) => d.id === selectedDiscipline) ??
    SERVICE_DISCIPLINES[0];

  const handleDisciplineClick = (disciplineId: string) => {
    setSelectedDiscipline(disciplineId);
    const firstMatching = SERVICE_ACCORDIONS.find(
      (item) => item.discipline === disciplineId
    );
    if (firstMatching) {
      onActiveServiceChange(firstMatching.id);
    }
  };

  return (
    <section
      id="services"
      className="w-full bg-[#080808] text-white py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Row: Left Discipline Tabs + Right Section Kicker */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 sm:pb-14">
          <div className="flex items-center gap-6 overflow-x-auto">
            {SERVICE_DISCIPLINES.map((discipline) => {
              const isActive = discipline.id === selectedDiscipline;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  onClick={() => handleDisciplineClick(discipline.id)}
                  className={`min-h-[44px] py-2 font-display text-[17px] sm:text-[19px] tracking-[-0.02em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-white/55 hover:text-white/85 font-normal'
                  }`}
                >
                  {discipline.label}
                </button>
              );
            })}
          </div>

          <p className="text-[11.5px] font-medium tracking-[0.02em] text-white/80 flex items-center gap-1.5 shrink-0">
            <span aria-hidden="true" className="text-[9px]">
              •
            </span>
            <span>Our Services</span>
          </p>
        </div>

        {/* Main 12-Col Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-4 lg:pr-8">
            <p className="text-[14px] leading-[1.55] text-white/70 max-w-[300px]">
              {currentDiscipline.description}
            </p>
          </div>

          {/* Right Interactive Accordion Stack (3 Core Services with Deliverables) */}
          <div className="lg:col-span-8 border-t border-white/15">
            {SERVICE_ACCORDIONS.map((service) => {
              const isOpen = activeServiceId === service.id;
              return (
                <div
                  key={service.id}
                  className="border-b border-white/15 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onActiveServiceChange(isOpen ? '' : service.id)
                    }
                    aria-expanded={isOpen}
                    className="w-full min-h-[60px] py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span
                      className={`font-display text-[19px] sm:text-[22px] tracking-[-0.02em] transition-colors ${
                        isOpen
                          ? 'text-white font-medium'
                          : 'text-white/85 group-hover:text-white font-normal'
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="text-white/70 group-hover:text-white transition-colors shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[1.75]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[1.75]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-8 sm:pb-10">
                      <p className="text-[13.5px] text-white/68 leading-[1.55] max-w-[540px] mb-6">
                        {service.summary}
                      </p>

                      {/* Crisp Deliverables List */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 pb-6 text-[13px] text-white/85">
                        {service.deliverables.map((item) => (
                          <div key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="text-white/50 select-none"
                            >
                              —
                            </span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Linked Case Study Rows */}
                      <div className="border-t border-white/12 divide-y divide-white/10 mb-7">
                        {service.projects.map((proj) => {
                          const isHighlighted = hoveredProject === proj.projectId;
                          return (
                            <button
                              key={`${service.id}-${proj.name}`}
                              type="button"
                              onMouseEnter={() => setHoveredProject(proj.projectId)}
                              onFocus={() => setHoveredProject(proj.projectId)}
                              onClick={() => onExploreProject(proj.projectId)}
                              className={`w-full min-h-[48px] py-3 flex items-center justify-between text-left text-[13.5px] transition-colors cursor-pointer ${
                                isHighlighted
                                  ? 'text-white font-medium'
                                  : 'text-white/62 hover:text-white'
                              }`}
                            >
                              <span>{proj.name}</span>
                              <ArrowUpRight
                                className={`w-3.5 h-3.5 transition-all duration-150 shrink-0 ${
                                  isHighlighted
                                    ? 'opacity-100 translate-x-0 text-white'
                                    : 'opacity-45 -translate-x-1'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Inline Action Pair */}
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            onExploreProject(
                              service.projects[0]?.projectId ?? 'alder-architecture'
                            )
                          }
                          className="inline-flex items-center gap-1.5 min-h-[44px] bg-white text-[#0D0D0D] px-4 py-2.5 text-[12px] font-medium rounded-[2px] hover:bg-[#E5E5E3] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Explore</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={onViewAllProjects}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 py-2.5 text-[12.5px] text-white/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>View All</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
