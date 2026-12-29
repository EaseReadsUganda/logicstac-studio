import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StudioAboutSection } from './components/StudioAboutSection';
import { ProofClientsSection } from './components/ProofClientsSection';
import { ServicesSection } from './components/ServicesSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { TeamSection } from './components/TeamSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import {
  AboutManifestoDrawer,
  AllProjectsDrawer,
  CareersDrawer,
  CaseStudyDrawer,
  VideoTestimonialModal,
} from './components/Overlays';
import {
  PricingTier,
  ProjectCaseStudy,
  SELECTED_PROJECTS,
  TestimonialItem,
} from './data/logicstacData';

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState<string>('website-design-dev');
  const [activeWorkIndex, setActiveWorkIndex] = useState<number>(0);
  const [selectedTierLabel, setSelectedTierLabel] = useState<string>('Growth · $750');
  const [selectedScopePreset, setSelectedScopePreset] = useState<string>('Website Design & Dev');

  // Interactive modal/drawer states
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);
  const [activeVideoTestimonial, setActiveVideoTestimonial] =
    useState<TestimonialItem | null>(null);
  const [showAboutDrawer, setShowAboutDrawer] = useState<boolean>(false);
  const [showCareersDrawer, setShowCareersDrawer] = useState<boolean>(false);

  const openCaseStudyById = (projectId: string) => {
    const idx = SELECTED_PROJECTS.findIndex((p) => p.id === projectId);
    if (idx !== -1) {
      setActiveWorkIndex(idx);
      setActiveCaseStudy(SELECTED_PROJECTS[idx]);
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectPricingTier = (tier: PricingTier) => {
    setSelectedTierLabel(`${tier.name} · ${tier.price}`);
    setSelectedScopePreset(tier.defaultScope);
    scrollToContact();
  };

  return (
    <div className="min-h-screen w-full bg-[#F6F6F5] text-[#0D0D0D] overflow-x-clip">
      <Navbar
        onOpenCareers={() => setShowCareersDrawer(true)}
        onOpenAbout={() => setShowAboutDrawer(true)}
        onSelectService={(id) => setActiveServiceId(id)}
      />

      <main>
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Studio / About */}
        <StudioAboutSection onOpenAbout={() => setShowAboutDrawer(true)} />

        {/* 3. Proof / Metrics & Client Brands */}
        <ProofClientsSection onSelectProject={openCaseStudyById} />

        {/* 4. Services */}
        <ServicesSection
          activeServiceId={activeServiceId}
          onActiveServiceChange={setActiveServiceId}
          onExploreProject={openCaseStudyById}
          onViewAllProjects={() => setShowAllProjects(true)}
        />

        {/* 5. Selected Work */}
        <SelectedWorkSection
          activeIndex={activeWorkIndex}
          onChangeIndex={setActiveWorkIndex}
          onExploreProject={openCaseStudyById}
          onViewAllProjects={() => setShowAllProjects(true)}
        />

        {/* 6. Testimonials */}
        <TestimonialsSection
          onPlayVideo={(item) => setActiveVideoTestimonial(item)}
        />

        {/* 7. Pricing */}
        <PricingSection onSelectTier={handleSelectPricingTier} />

        {/* 8. Team Structure */}
        <TeamSection onOpenCareers={() => setShowCareersDrawer(true)} />
      </main>

      {/* 9. Contact / Footer */}
      <ContactFooterSection
        selectedTierLabel={selectedTierLabel}
        selectedScopePreset={selectedScopePreset}
        onOpenCareers={() => setShowCareersDrawer(true)}
        onOpenAbout={() => setShowAboutDrawer(true)}
      />

      {/* Interactive Overlays */}
      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onStartProject={scrollToContact}
      />
      <AllProjectsDrawer
        open={showAllProjects}
        onClose={() => setShowAllProjects(false)}
        onPickProject={(idx, projectId) => {
          setActiveWorkIndex(idx);
          openCaseStudyById(projectId);
        }}
      />
      <VideoTestimonialModal
        testimonial={activeVideoTestimonial}
        onClose={() => setActiveVideoTestimonial(null)}
      />
      <AboutManifestoDrawer
        open={showAboutDrawer}
        onClose={() => setShowAboutDrawer(false)}
        onStartConversation={scrollToContact}
      />
      <CareersDrawer
        open={showCareersDrawer}
        onClose={() => setShowCareersDrawer(false)}
      />
    </div>
  );
}
