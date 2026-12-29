import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Plus, X } from 'lucide-react';
import { LogicstacMark } from './LogicstacMark';

interface NavbarProps {
  onOpenCareers: () => void;
  onOpenAbout: () => void;
  onSelectService: (serviceId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCareers,
  onOpenAbout,
  onSelectService,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'studio' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background page scroll while mobile menu overlay is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const navigateTo = (id: string) => {
    setOpenDropdown(null);
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    document.body.style.overflow = '';

    const scrollTarget = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (wasMobileOpen) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollTarget);
      });
    } else {
      scrollTarget();
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[70] transition-colors duration-200 ${
          mobileOpen
            ? 'bg-[#080808] border-b border-white/12 py-3.5'
            : scrolled
              ? 'bg-[#080808]/92 backdrop-blur-md border-b border-white/12 py-3.5'
              : 'bg-transparent py-4 sm:py-5 md:py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('hero');
            }}
            className="inline-flex items-center gap-2 min-h-[44px] text-white font-display font-bold tracking-[0.04em] text-[14px] sm:text-[14.5px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <LogicstacMark className="w-4 h-4 text-white shrink-0" />
            <span>LOGICSTAC STUDIO</span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] text-white/90 font-normal"
          >
            {/* Services + dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'services' ? null : 'services')
                }
                aria-expanded={openDropdown === 'services'}
                className="inline-flex items-center gap-1 min-h-[44px] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Services</span>
                <Plus
                  className={`w-3 h-3 transition-transform duration-150 ${
                    openDropdown === 'services' ? 'rotate-45 text-white' : 'text-white/70'
                  }`}
                />
              </button>

              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full mt-2 w-72 bg-[#0D0D0D] border border-white/15 p-2 shadow-2xl">
                  {[
                    { id: 'website-design-dev', label: 'Website design and development' },
                    { id: 'app-development', label: 'App development' },
                    { id: 'logos-branding', label: 'Logos and branding' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectService(item.id);
                        navigateTo('services');
                      }}
                      className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/60 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('work');
              }}
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Work
            </a>

            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('pricing');
              }}
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Pricing
            </a>

            {/* Studio + dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'studio' ? null : 'studio')
                }
                aria-expanded={openDropdown === 'studio'}
                className="inline-flex items-center gap-1 min-h-[44px] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Studio</span>
                <Plus
                  className={`w-3 h-3 transition-transform duration-150 ${
                    openDropdown === 'studio' ? 'rotate-45 text-white' : 'text-white/70'
                  }`}
                />
              </button>

              {openDropdown === 'studio' && (
                <div className="absolute left-0 top-full mt-2 w-56 bg-[#0D0D0D] border border-white/15 p-2 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => navigateTo('about')}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                  >
                    <span>About &amp; Ethos</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('clients')}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                  >
                    <span>Clients &amp; Results</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('testimonials')}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                  >
                    <span>Testimonials</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('team')}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                  >
                    <span>Our Team</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenCareers();
                    }}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                  >
                    <span>Careers</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenAbout();
                    }}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-left text-[13px] text-white/85 hover:text-white hover:bg-white/8 transition-colors cursor-pointer border-t border-white/10 mt-1 pt-2.5"
                  >
                    <span>How We Work</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60" />
                  </button>
                </div>
              )}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] bg-white text-[#0D0D0D] px-4 py-2 text-[12px] font-medium tracking-[-0.01em] rounded-[2px] hover:bg-[#E8E8E6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-white/10 transition-colors cursor-pointer rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Solid Full-Viewport Mobile Navigation Overlay (sibling to header so backdrop-filter never traps fixed stacking) */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-0 z-[60] bg-[#080808] text-white pt-[76px] flex flex-col justify-between overflow-y-auto"
        >
          <div className="px-6 sm:px-10 py-4 flex flex-col divide-y divide-white/12">
            {[
              { label: 'Services', id: 'services' },
              { label: 'Selected Work', id: 'work' },
              { label: 'Pricing', id: 'pricing' },
              { label: 'About Studio', id: 'about' },
              { label: 'Clients & Proof', id: 'clients' },
              { label: 'Testimonials', id: 'testimonials' },
              { label: 'Our Team', id: 'team' },
              { label: 'Contact', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="min-h-[52px] flex items-center justify-between py-3.5 text-left font-display text-[22px] font-medium tracking-tight text-white hover:text-white/80 cursor-pointer"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-5 h-5 text-white/55 shrink-0" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                document.body.style.overflow = '';
                onOpenCareers();
              }}
              className="min-h-[52px] flex items-center justify-between py-3.5 text-left font-display text-[22px] font-medium tracking-tight text-white hover:text-white/80 cursor-pointer"
            >
              <span>Careers</span>
              <ArrowUpRight className="w-5 h-5 text-white/55 shrink-0" />
            </button>
          </div>

          <div className="px-6 sm:px-10 py-6 border-t border-white/12 bg-[#080808] flex flex-col gap-4">
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-white text-[#0D0D0D] py-3 px-5 text-sm font-medium rounded-[2px] hover:bg-[#E5E5E3] transition-colors cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-white/65">
              Remote-first · Kampala · London — hello@logicstac.studio
            </p>
          </div>
        </div>
      )}
    </>
  );
};
