import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { LogicstacMark } from './LogicstacMark';

interface ContactFooterSectionProps {
  selectedTierLabel: string;
  selectedScopePreset: string;
  onOpenCareers: () => void;
  onOpenAbout: () => void;
}

const SCOPES = [
  'Website Design & Dev',
  'App Development',
  'Logos & Branding',
] as const;

const TIERS = [
  'Launch · $300',
  'Growth · $750',
  'Scale · $1,500',
  'Custom Scope',
] as const;

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  selectedTierLabel,
  selectedScopePreset,
  onOpenCareers,
  onOpenAbout,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedScope, setSelectedScope] = useState<string>(selectedScopePreset);
  const [selectedTier, setSelectedTier] = useState<string>(selectedTierLabel);
  const [message, setMessage] = useState('');
  const [requireNda, setRequireNda] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTier(selectedTierLabel);
    setSubmitted(false);
  }, [selectedTierLabel]);

  useEffect(() => {
    setSelectedScope(selectedScopePreset);
  }, [selectedScopePreset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setError('Please enter your name so we know who to reply to.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Share a brief note about your project or goals (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSelectedScope('Website Design & Dev');
    setSelectedTier('Growth · $750');
    setRequireNda(false);
    setSubmitted(false);
    setError('');
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="contact" className="w-full bg-[#060606] text-white">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Atmospheric Stippled Frosted-Glass Silhouette Panel */}
        <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[560px] lg:min-h-[820px] overflow-hidden bg-[#DFDFDD] text-[#111111] flex flex-col justify-between p-6 sm:p-12 lg:p-14">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[56%] h-[68%] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 48% 32%, rgba(28,22,19,0.92) 0%, rgba(72,50,38,0.68) 34%, rgba(128,96,78,0.28) 58%, transparent 78%)',
                filter: 'blur(26px)',
              }}
            />
            <div
              className="absolute left-[46%] bottom-[-12%] -translate-x-1/2 w-[96%] h-[56%] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 60%, rgba(18,16,15,0.95) 0%, rgba(44,35,30,0.78) 42%, rgba(110,88,74,0.24) 68%, transparent 86%)',
                filter: 'blur(34px)',
              }}
            />
            <svg
              className="absolute inset-0 w-full h-full opacity-[0.42] mix-blend-multiply"
              aria-hidden="true"
            >
              <filter id="logicstac-frosted-grain">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.82"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0.15" />
              </filter>
              <rect
                width="100%"
                height="100%"
                filter="url(#logicstac-frosted-grain)"
              />
            </svg>
            {/* Measured top light wash + bottom dark legibility scrim */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(242,242,240,0.52) 0%, rgba(242,242,240,0.12) 45%, rgba(12,12,12,0.62) 100%)',
              }}
            />
          </div>

          {/* Editorial Copy Placed in Upper-Right Quadrant */}
          <div className="relative z-10 flex justify-end pt-4 sm:pt-12">
            <div className="max-w-[270px]">
              <div className="inline-flex items-center gap-1.5 font-display font-bold tracking-[0.04em] text-[13.5px] text-[#0D0D0D] mb-4">
                <LogicstacMark className="w-3.5 h-3.5 text-[#0D0D0D] shrink-0" />
                <span>LOGICSTAC STUDIO</span>
              </div>
              <p className="font-display font-normal text-[19px] sm:text-[22px] leading-[1.24] tracking-[-0.025em] text-[#111111]">
                Clear scope, honest pricing, and a direct line to the builders
              </p>
            </div>
          </div>

          {/* Quiet studio locations footer note on left panel */}
          <div className="relative z-10 flex items-center justify-between gap-4 text-[12px] text-white/95 pt-16">
            <span>Remote-first · Kampala · London</span>
            <span className="shrink-0">Est. 2021</span>
          </div>
        </div>

        {/* Right Pitch-Black Let's Talk Panel + Form + Oversized Architectural L Mark */}
        <div className="lg:col-span-6 bg-[#060606] text-white px-5 sm:px-10 lg:px-14 py-12 sm:py-16 flex flex-col justify-between">
          <div>
            <p className="text-[11.5px] font-medium tracking-[0.02em] text-white/80 mb-5 flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[9px]">
                •
              </span>
              <span>Let&apos;s Talk</span>
            </p>

            <h2 className="font-display font-medium text-white text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.2] tracking-[-0.025em] max-w-[460px] mb-10 [text-wrap:balance]">
              We reply within one business day, share a clear fixed quote, and work directly with you from kickoff to launch
            </h2>

            {/* Working Minimalist Editorial Inquiry Form */}
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-white/20 bg-white/[0.04] p-6 sm:p-8 max-w-[480px]"
              >
                <div className="inline-flex items-center gap-2 text-white font-display font-medium text-base mb-2">
                  <Check className="w-4 h-4 text-white" />
                  <span>Brief received</span>
                </div>
                <p className="text-[14px] text-white/80 leading-[1.55] mb-6">
                  Thank you, {name}. We logged your{' '}
                  <span className="text-white font-medium">{selectedScope}</span> inquiry (
                  <span className="text-white font-medium">{selectedTier}</span>) and will reply to{' '}
                  <span className="text-white font-medium">{email}</span> from{' '}
                  <span className="text-white font-medium">hello@logicstac.studio</span> within one business day
                  {requireNda ? ' along with an NDA.' : '.'}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[13px] text-white hover:text-white/80 underline underline-offset-4 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 max-w-[480px]"
              >
                {/* Service Selector */}
                <div>
                  <label className="block text-[12px] text-white/70 mb-2">
                    Service needed
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SCOPES.map((scope) => {
                      const active = selectedScope === scope;
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => setSelectedScope(scope)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3.5 py-2 text-[12.5px] rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-white text-[#0D0D0D] border-white font-medium'
                              : 'bg-transparent text-white/80 border-white/22 hover:border-white/50 hover:text-white'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Package Tier Selector */}
                <div>
                  <label className="block text-[12px] text-white/70 mb-2">
                    Package tier
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIERS.map((tier) => {
                      const active = selectedTier === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3.5 py-2 text-[12.5px] rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                            active
                              ? 'bg-white text-[#0D0D0D] border-white font-medium'
                              : 'bg-transparent text-white/80 border-white/22 hover:border-white/50 hover:text-white'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12px] text-white/70 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Jordan Reid"
                      className="w-full min-h-[44px] bg-transparent border-b border-white/25 focus:border-white py-2.5 text-[14px] text-white placeholder:text-white/40 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] text-white/70 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="jordan@company.com"
                      className="w-full min-h-[44px] bg-transparent border-b border-white/25 focus:border-white py-2.5 text-[14px] text-white placeholder:text-white/40 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12px] text-white/70 mb-1.5"
                  >
                    Project brief &amp; timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Tell us what you are building, desired launch window, and any links..."
                    className="w-full bg-transparent border-b border-white/25 focus:border-white py-2.5 text-[14px] text-white placeholder:text-white/40 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <label className="min-h-[44px] inline-flex items-center gap-3 text-[12.5px] text-white/80 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={requireNda}
                      onChange={(e) => setRequireNda(e.target.checked)}
                      className="w-4 h-4 accent-white cursor-pointer"
                    />
                    <span>Include a mutual NDA with reply</span>
                  </label>

                  <button
                    type="submit"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white text-[#0D0D0D] px-5 py-2.5 text-[12.5px] font-medium rounded-[2px] hover:bg-[#E5E5E3] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Send inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {error && (
                  <p role="alert" className="text-[12.5px] text-amber-300 pt-1">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Oversized Architectural "L" Mark + Quiet Footer Links */}
          <div className="mt-14 sm:mt-16 pt-10 border-t border-white/12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <LogicstacMark className="w-24 h-24 sm:w-36 sm:h-36 text-[#EFEFED] shrink-0" />

              <div className="flex flex-col sm:items-end gap-2 sm:text-right">
                <a
                  href="mailto:hello@logicstac.studio"
                  className="min-h-[44px] inline-flex items-center font-display text-[14px] text-white hover:text-white/80 transition-colors"
                >
                  hello@logicstac.studio
                </a>
                <nav
                  aria-label="Footer navigation"
                  className="flex flex-wrap sm:justify-end gap-x-5 gap-y-1 text-[12.5px] text-white/75"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo('services')}
                    className="min-h-[44px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                  >
                    Services
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('work')}
                    className="min-h-[44px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                  >
                    Work
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('pricing')}
                    className="min-h-[44px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                  >
                    Pricing
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="min-h-[44px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                  >
                    About
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCareers}
                    className="min-h-[44px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                  >
                    Careers
                  </button>
                </nav>
                <p className="text-[11.5px] text-white/60 pt-1">
                  © 2026 Logicstac Studio. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
