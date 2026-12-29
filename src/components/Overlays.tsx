import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Pause, Play, X } from 'lucide-react';
import {
  OPEN_ROLES,
  ProjectCaseStudy,
  SELECTED_PROJECTS,
  TestimonialItem,
} from '../data/logicstacData';
import { LogicstacMark } from './LogicstacMark';

interface ModalShellProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  dark?: boolean;
}

const ModalShell: React.FC<ModalShellProps> = ({
  onClose,
  title,
  children,
  dark = true,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[80] flex items-center justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-2xl h-full overflow-y-auto p-6 sm:p-10 flex flex-col justify-between ${
          dark
            ? 'bg-[#0A0A0A] text-white border-l border-white/15'
            : 'bg-[#F6F6F5] text-[#0D0D0D] border-l border-black/10'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-5 mb-8 border-b border-current/12">
            <span className="text-[11.5px] font-medium tracking-[0.03em] opacity-80 flex items-center gap-1.5">
              <span aria-hidden="true">•</span>
              <span>{title}</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="w-11 h-11 inline-flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export const CaseStudyDrawer: React.FC<{
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onStartProject: () => void;
}> = ({ project, onClose, onStartProject }) => {
  if (!project) return null;

  return (
    <ModalShell onClose={onClose} title={`Case Study · ${project.index} / 06`}>
      <div className="space-y-8">
        <div>
          <p className="text-[12px] text-white/50 mb-2">
            {project.category} · {project.year}
          </p>
          <h3 className="font-display font-medium text-3xl sm:text-4xl tracking-[-0.03em] text-white mb-2">
            {project.title}
          </h3>
          <p className="text-[15px] text-white/65">{project.subtitle}</p>
        </div>

        {/* Metrics Pair */}
        <div className="grid grid-cols-2 gap-6 py-6 border-y border-white/12">
          <div>
            <div className="font-display font-semibold text-3xl text-white tabular-nums mb-1">
              {project.metric1Value}
            </div>
            <p className="text-[12.5px] text-white/55">{project.metric1Label}</p>
          </div>
          <div>
            <div className="font-display font-semibold text-3xl text-white tabular-nums mb-1">
              {project.metric2Value}
            </div>
            <p className="text-[12.5px] text-white/55">{project.metric2Label}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-[11px] text-white/45 mb-2">The Challenge</h4>
            <p className="text-[14.5px] leading-[1.6] text-white/85">
              {project.challenge}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] text-white/45 mb-2">Our Approach</h4>
            <p className="text-[14.5px] leading-[1.6] text-white/85">
              {project.approach}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] text-white/45 mb-2.5">Deliverables</h4>
            <p className="text-[13.5px] text-white/75 leading-relaxed">
              {project.deliverables.join(' · ')}
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 bg-white text-[#0D0D0D] px-5 py-2.5 text-[12.5px] font-medium rounded-[2px] hover:bg-[#E5E5E3] transition-colors cursor-pointer"
          >
            <span>Discuss a similar project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-3 text-[13px] text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

export const AllProjectsDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onPickProject: (index: number, projectId: string) => void;
}> = ({ open, onClose, onPickProject }) => {
  if (!open) return null;

  return (
    <ModalShell onClose={onClose} title="Selected Archive (06)">
      <div className="divide-y divide-white/12">
        {SELECTED_PROJECTS.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            onClick={() => {
              onPickProject(idx, project.id);
              onClose();
            }}
            className="w-full py-5 flex items-start justify-between gap-6 text-left group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[11px] text-white/40 tabular-nums">
                  {project.index}
                </span>
                <span className="font-display font-medium text-xl text-white group-hover:text-white/80 transition-colors">
                  {project.title}
                </span>
              </div>
              <p className="text-[13px] text-white/55 pl-6">
                {project.subtitle} · {project.metric1Value} {project.metric1Label}
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-white shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        ))}
      </div>
    </ModalShell>
  );
};

export const VideoTestimonialModal: React.FC<{
  testimonial: TestimonialItem | null;
  onClose: () => void;
}> = ({ testimonial, onClose }) => {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    setPlaying(true);
    setProgress(18);
  }, [testimonial]);

  useEffect(() => {
    if (!testimonial || !playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 500);
    return () => window.clearInterval(timer);
  }, [testimonial, playing]);

  if (!testimonial) return null;

  return (
    <ModalShell onClose={onClose} title={`Client Interview · ${testimonial.company}`}>
      <div className="space-y-6">
        <div className="relative aspect-video w-full overflow-hidden bg-black border border-white/10">
          <img
            src={testimonial.thumbnail}
            alt={`${testimonial.author} interview frame`}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 ${
              playing ? 'scale-[1.03] brightness-95' : 'scale-100 brightness-75'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          <div className="absolute inset-x-0 bottom-0 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-white/85">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="min-h-[44px] inline-flex items-center gap-1.5 bg-white text-[#0D0D0D] px-4 py-2 rounded-[2px] font-medium cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <span className="tabular-nums text-white/85">
                {testimonial.videoDuration}
              </span>
            </div>

            <div className="w-full h-[3px] bg-white/25 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display font-medium text-xl text-white">
            {testimonial.author}
          </h3>
          <p className="text-[13px] text-white/55 mb-5">{testimonial.role}</p>
          <p className="text-[14.5px] leading-[1.6] text-white/85 mb-6">
            &ldquo;{testimonial.quote}&rdquo;
          </p>

          <div className="border-t border-white/12 pt-5 space-y-2.5">
            <p className="text-[11px] text-white/45">Interview Chapters</p>
            {testimonial.videoHighlights.map((chapter) => (
              <p
                key={chapter}
                className="text-[13px] text-white/75 leading-[1.5] tabular-nums"
              >
                {chapter}
              </p>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

export const AboutManifestoDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onStartConversation: () => void;
}> = ({ open, onClose, onStartConversation }) => {
  if (!open) return null;

  return (
    <ModalShell onClose={onClose} title="About Logicstac Studio" dark={false}>
      <div className="space-y-8">
        <LogicstacMark className="w-9 h-9 text-[#0D0D0D]" />
        <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-[-0.03em] leading-[1.18] text-[#0D0D0D]">
          Small-studio focus, transparent pricing, and direct builder accountability since 2021.
        </h3>
        <p className="text-[14.5px] leading-[1.65] text-[#3A3A3A]">
          Logicstac Studio is a lean remote-first studio built for startups, founders, and growing businesses. You talk directly with the designers and engineers crafting your website, app, or logo — never through layers of account managers.
        </p>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {[
            {
              num: '01',
              title: 'Fixed scope, zero surprises',
              body: 'Every tier — Launch ($300), Growth ($750), and Scale ($1,500) — begins with a written deliverable list and launch date.',
            },
            {
              num: '02',
              title: 'Clean code & owned assets',
              body: 'Whether we ship a React web app, mobile MVP, or logo suite, you receive 100% ownership of source files and repositories.',
            },
            {
              num: '03',
              title: 'Built to grow with you',
              body: 'Start lean with a fast Launch page and expand smoothly into full branding or custom app engineering when traction hits.',
            },
          ].map((pillar) => (
            <div key={pillar.num} className="py-5 grid grid-cols-12 gap-4">
              <span className="col-span-2 text-[12px] text-[#707070] tabular-nums pt-0.5">
                {pillar.num}
              </span>
              <div className="col-span-10">
                <p className="font-display font-semibold text-[15px] text-[#0D0D0D] mb-1">
                  {pillar.title}
                </p>
                <p className="text-[13.5px] text-[#4A4A4A] leading-[1.5]">
                  {pillar.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onStartConversation();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 bg-[#0D0D0D] text-white px-5 py-2.5 text-[12.5px] font-medium rounded-[2px] hover:bg-[#262626] transition-colors cursor-pointer"
        >
          <span>Start a conversation</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </ModalShell>
  );
};

export const CareersDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [appliedRole, setAppliedRole] = useState<string | null>(null);

  if (!open) return null;

  return (
    <ModalShell onClose={onClose} title="Careers at Logicstac Studio" dark={false}>
      <div className="space-y-8">
        <div>
          <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-[-0.03em] leading-[1.18] text-[#0D0D0D] mb-3">
            A calm remote studio for builders who care about the details.
          </h3>
          <p className="text-[14px] text-[#4A4A4A] leading-[1.55]">
            We work asynchronously with thoughtful founders worldwide, keeping meetings minimal so everyone has uninterrupted time to design and ship.
          </p>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {OPEN_ROLES.map((role) => {
            const isApplied = appliedRole === role.title;
            return (
              <div key={role.title} className="py-5 space-y-2.5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display font-semibold text-[16px] text-[#0D0D0D]">
                      {role.title}
                    </h4>
                    <p className="text-[12px] text-[#666666]">
                      {role.location} · {role.type}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAppliedRole(role.title)}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isApplied
                        ? 'bg-[#E5E5E2] text-[#0D0D0D]'
                        : 'bg-[#0D0D0D] text-white hover:bg-[#262626]'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Interest logged</span>
                      </>
                    ) : (
                      <>
                        <span>Apply</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
                <p className="text-[13.5px] text-[#4A4A4A] leading-[1.5]">
                  {role.summary}
                </p>
              </div>
            );
          })}
        </div>

        {appliedRole && (
          <p className="text-[13px] text-[#0D0D0D] bg-black/[0.04] p-4">
            We noted your interest in <strong>{appliedRole}</strong>. Send your portfolio or GitHub directly to{' '}
            <span className="underline">hello@logicstac.studio</span> with the role name in the subject line and we&apos;ll reply within 48 hours.
          </p>
        )}
      </div>
    </ModalShell>
  );
};
