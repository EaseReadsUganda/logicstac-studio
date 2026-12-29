import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import {
  ProjectCaseStudy,
  SELECTED_PROJECTS,
} from '../data/logicstacData';

interface SelectedWorkSectionProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onExploreProject: (projectId: string) => void;
  onViewAllProjects: () => void;
}

const LaptopScreenArtwork: React.FC<{ project: ProjectCaseStudy }> = ({
  project,
}) => {
  if (project.screenTheme === 'alder') {
    return (
      <div
        className="relative w-full h-full overflow-hidden flex flex-col justify-between p-3.5 sm:p-6 md:p-7 text-white select-none"
        style={{
          background:
            'radial-gradient(ellipse at 65% 32%, #FFB347 0%, #EA580C 28%, #8C2D19 52%, #2B171D 78%, #16141A 100%)',
        }}
      >
        {/* Atmospheric misty clouds & glowing architectural doorway */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 26% 62%, rgba(226,232,240,0.42) 0%, rgba(148,163,184,0.16) 32%, transparent 62%), radial-gradient(circle at 74% 82%, rgba(251,146,60,0.34) 0%, transparent 55%)',
          }}
        />
        {/* Bottom legibility scrim inside laptop preview */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,12,10,0) 0%, rgba(16,10,9,0.68) 100%)',
          }}
        />
        <div className="absolute right-[24%] top-[12%] bottom-[18%] w-[24%] flex flex-col items-center justify-end pointer-events-none">
          <div
            className="w-full h-full opacity-85"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,244,214,0.95) 0%, rgba(253,186,116,0.72) 45%, rgba(234,88,12,0.12) 100%)',
              clipPath: 'polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)',
            }}
          />
          <svg
            viewBox="0 0 60 120"
            className="absolute bottom-[16%] w-6 sm:w-9 h-auto fill-[#24110B]/85"
            aria-hidden="true"
          >
            <circle cx="30" cy="24" r="6" />
            <path d="M22 36C22 33 25 31 30 31C35 31 38 33 38 36L40 66H34L33 102H27L26 66H20L22 36Z" />
          </svg>
        </div>

        {/* Top Mini Site Header inside Laptop */}
        <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[9px] tracking-[0.14em] uppercase text-white/90">
          <span className="font-display font-semibold">{project.screenEyebrow}</span>
          <div className="hidden sm:flex items-center gap-4 text-white/80">
            <span>Practice</span>
            <span>Residences</span>
            <span>Materials</span>
            <span>Contact</span>
          </div>
          <span className="text-white/80">Index</span>
        </div>

        {/* Bottom Editorial Typography inside Laptop */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-2 sm:gap-3 pt-4 sm:pt-10">
          <div className="col-span-7">
            <h4
              className="text-[16px] sm:text-[28px] md:text-[36px] leading-[1.02] tracking-[-0.02em] text-white font-normal"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Quiet spaces shaped
              <br />
              by natural light
            </h4>
          </div>
          <div className="col-span-5 flex flex-col items-end sm:items-start gap-2 pb-0.5 sm:pb-1">
            <p className="hidden sm:block text-[8.5px] leading-[1.4] text-white/90 line-clamp-3">
              {project.screenSubcopy}
            </p>
            <span className="inline-block bg-white text-[#1A120E] text-[8px] sm:text-[8.5px] font-medium px-2 sm:px-2.5 py-1 rounded-[1px] whitespace-nowrap">
              {project.screenCta}
            </span>
          </div>
        </div>
      </div>
    );
  }

  const themePalettes: Record<
    Exclude<ProjectCaseStudy['screenTheme'], 'alder'>,
    { bg: string; accent: string; text: string; muted: string }
  > = {
    kestrel: {
      bg: 'linear-gradient(135deg, #1E1A18 0%, #3D2E27 45%, #8E6E5D 100%)',
      accent: 'radial-gradient(circle at 72% 35%, rgba(246,225,204,0.34), transparent 55%)',
      text: 'text-[#FAF5F0]',
      muted: 'text-[#FAF5F0]/85',
    },
    northway: {
      bg: 'linear-gradient(135deg, #071921 0%, #0E3442 50%, #246D82 100%)',
      accent: 'radial-gradient(circle at 76% 30%, rgba(125,211,252,0.32), transparent 55%)',
      text: 'text-white',
      muted: 'text-white/85',
    },
    ledgerly: {
      bg: 'linear-gradient(135deg, #121B22 0%, #1F3442 52%, #476C80 100%)',
      accent: 'radial-gradient(circle at 68% 36%, rgba(186,230,253,0.28), transparent 52%)',
      text: 'text-[#F5F9FC]',
      muted: 'text-[#F5F9FC]/85',
    },
    clearpath: {
      bg: 'linear-gradient(135deg, #16241F 0%, #2A473E 52%, #668D7E 100%)',
      accent: 'radial-gradient(circle at 68% 36%, rgba(220,252,231,0.28), transparent 52%)',
      text: 'text-[#F4FAF7]',
      muted: 'text-[#F4FAF7]/85',
    },
    fieldnote: {
      bg: 'linear-gradient(135deg, #0B0D12 0%, #1E2430 50%, #4E5A6E 100%)',
      accent: 'radial-gradient(circle at 72% 38%, rgba(203,213,225,0.28), transparent 52%)',
      text: 'text-white',
      muted: 'text-white/85',
    },
  };

  const palette = themePalettes[project.screenTheme];

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-between p-3.5 sm:p-6 md:p-7 select-none ${palette.text}`}
      style={{ background: palette.bg }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: palette.accent }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.48) 100%)',
        }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[9px] tracking-[0.14em] uppercase opacity-90">
        <span className="font-display font-semibold">{project.screenEyebrow}</span>
        <span>{project.year}</span>
      </div>

      <div className="relative z-10 grid grid-cols-12 items-end gap-2 sm:gap-3 pt-4 sm:pt-10">
        <div className="col-span-7">
          <h4 className="font-display text-[15px] sm:text-[26px] md:text-[32px] leading-[1.08] tracking-[-0.03em] font-medium">
            {project.screenHeadline}
          </h4>
        </div>
        <div className="col-span-5 flex flex-col items-end sm:items-start gap-2 pb-0.5 sm:pb-1">
          <p className={`hidden sm:block text-[8.5px] leading-[1.4] line-clamp-3 ${palette.muted}`}>
            {project.screenSubcopy}
          </p>
          <span className="inline-block bg-white text-[#0D0D0D] text-[8px] sm:text-[8.5px] font-medium px-2 sm:px-2.5 py-1 rounded-[1px] whitespace-nowrap">
            {project.screenCta}
          </span>
        </div>
      </div>
    </div>
  );
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  activeIndex,
  onChangeIndex,
  onExploreProject,
  onViewAllProjects,
}) => {
  const total = SELECTED_PROJECTS.length;
  const project = SELECTED_PROJECTS[activeIndex] ?? SELECTED_PROJECTS[0];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % total);
  };

  return (
    <section id="work" className="relative w-full overflow-hidden">
      {/* Split Architectural Backdrop: Upper Off-White / Lower Pitch-Black */}
      <div className="relative bg-[#F4F4F2] text-[#0D0D0D] pt-14 sm:pt-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-4 pt-2 pb-2 lg:pb-24">
              <p className="text-[11.5px] font-medium tracking-[0.02em] text-[#404040] mb-4 flex items-center gap-1.5">
                <span aria-hidden="true" className="text-[9px]">
                  •
                </span>
                <span>Selected Work</span>
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.45] text-[#141414] max-w-[280px]">
                We design, develop and ship websites, apps, and brand systems built to earn trust from day one
              </p>
            </div>

            {/* Right Overlapping Hardware Laptop Showcase */}
            <div className="lg:col-span-8 flex justify-center lg:justify-end">
              <div className="w-full max-w-[740px] relative z-20 translate-y-6 sm:translate-y-10">
                <div
                  className="relative rounded-t-[14px] sm:rounded-t-[20px] bg-[#141416] p-[7px] sm:p-[11px] pb-[9px] sm:pb-[13px] shadow-[0_32px_80px_rgba(0,0,0,0.45)] border border-white/12 cursor-pointer group"
                  onClick={() => onExploreProject(project.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${project.title} case study`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onExploreProject(project.id);
                    }
                  }}
                >
                  <div className="absolute top-[5px] sm:top-[6px] left-1/2 -translate-x-1/2 w-10 sm:w-16 h-[4px] sm:h-[5px] bg-[#0B0B0C] rounded-b-md z-20" />
                  <div className="relative aspect-[16/10] w-full rounded-[6px] sm:rounded-[8px] overflow-hidden bg-[#101012]">
                    <LaptopScreenArtwork project={project} />
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.03] transition-colors pointer-events-none" />
                  </div>
                </div>

                {/* Safe width on 390px mobile to guarantee zero horizontal overflow */}
                <div className="relative mx-auto w-full sm:w-[104%] sm:-ml-[2%] h-[12px] sm:h-[18px] bg-gradient-to-b from-[#2E3035] via-[#1B1C1F] to-[#0B0B0D] rounded-b-[10px] shadow-[0_18px_36px_rgba(0,0,0,0.85)]">
                  <div className="mx-auto w-16 sm:w-28 h-[4px] bg-[#121214] rounded-b-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Pitch-Black Horizon Band */}
        <div className="bg-[#060606] text-white pt-16 sm:pt-20 pb-12 sm:pb-16 -mt-8 sm:-mt-12 relative z-10 border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            {/* Project Details + Quantified Outcomes Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pt-4 pb-12 sm:pb-16 border-b border-white/12">
              <div className="lg:col-span-6">
                <h3 className="font-display font-medium text-[26px] sm:text-[32px] tracking-[-0.03em] text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-[13.5px] text-white/70 max-w-[300px] leading-[1.45]">
                  {project.subtitle}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-6 sm:gap-12">
                <div>
                  <div className="font-display font-semibold text-[28px] sm:text-[34px] tracking-[-0.03em] text-white tabular-nums mb-1.5">
                    {project.metric1Value}
                  </div>
                  <p className="text-[12.5px] leading-[1.4] text-white/70 max-w-[160px]">
                    {project.metric1Label}
                  </p>
                </div>

                <div>
                  <div className="font-display font-semibold text-[28px] sm:text-[34px] tracking-[-0.03em] text-white tabular-nums mb-1.5">
                    {project.metric2Value}
                  </div>
                  <p className="text-[12.5px] leading-[1.4] text-white/70 max-w-[160px]">
                    {project.metric2Label}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Action + Carousel Controls Row */}
            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onExploreProject(project.id)}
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

              <div className="flex items-center justify-between sm:justify-end gap-8 sm:gap-16 lg:w-1/2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 sm:ml-0 text-[12.5px] text-white/75 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <div className="text-[12.5px] font-medium tabular-nums tracking-[0.04em] text-white select-none">
                  <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                  <span className="mx-2 text-white/45">•</span>
                  <span className="text-white/65">
                    {String(total).padStart(2, '0')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -mr-2 sm:mr-0 text-[12.5px] text-white/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Next</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
