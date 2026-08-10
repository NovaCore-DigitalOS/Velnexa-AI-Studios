import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { BrandFamily } from '../components/BrandFamily';
import { FeaturedWork } from '../components/FeaturedWork';
import { FeaturedCaseStudy } from '../components/FeaturedCaseStudy';
import { ServicesSection } from '../components/ServicesSection';
import { CreativeAdvantage } from '../components/CreativeAdvantage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { FormatsShowcase } from '../components/FormatsShowcase';
import { IndustriesSection } from '../components/IndustriesSection';
import { ProcessSection } from '../components/ProcessSection';
import { ShowreelSection } from '../components/ShowreelSection';
import { AboutSection } from '../components/AboutSection';
import { FinalCTA } from '../components/FinalCTA';
import { PageMeta } from '../components/PageMeta';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { PortfolioItem } from '../types/portfolio';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [modalProject, setModalProject] = useState<PortfolioItem | null>(null);

  return (
    <>
      <PageMeta
        title="Velnxa AI Studios | AI Creative Production Studio"
        description="Velnxa AI Studios creates AI powered commercials, product photography, UGC videos, spokesperson videos, cartoon videos, and creative visual campaigns for modern brands."
      />

      <div className="space-y-0">
        {/* 1. Hero */}
        <Hero
          onStartProject={() => navigate('/contact')}
          onViewWork={() => navigate('/work')}
        />

        {/* 2. Brand Family */}
        <BrandFamily />

        {/* 3. Featured Selected Work */}
        <FeaturedWork
          onSelectProject={(item) => navigate(`/work/${item.slug}`)}
        />

        {/* 4. Featured Case Study Spotlight */}
        <FeaturedCaseStudy
          onOpenCaseStudy={(item) => navigate(`/work/${item.slug}`)}
        />

        {/* 5. What We Create Services */}
        <ServicesSection
          onStartProjectForService={(serviceTitle) => {
            const slugMap: Record<string, string> = {
              'AI Product Video': 'ai-product-video',
              'AI Product Photography': 'ai-product-photography',
              'AI UGC Video': 'ai-ugc-video',
              'AI Spokesperson': 'ai-spokesperson-video',
              'AI Cartoon Video': 'ai-cartoon-video',
              'AI Image Editing': 'ai-image-editing',
            };
            const slug = slugMap[serviceTitle] || 'ai-product-video';
            navigate(`/services/${slug}`);
          }}
        />

        {/* 6. Creative Advantage */}
        <CreativeAdvantage />

        {/* 7. Interactive Before/After Slider */}
        <BeforeAfterSlider />

        {/* 8. Formats Showcase */}
        <FormatsShowcase onStartProject={() => navigate('/contact')} />

        {/* 9. Industries & Solutions */}
        <IndustriesSection />

        {/* 10. Production Process */}
        <ProcessSection />

        {/* 11. Creative Showreel */}
        <ShowreelSection />

        {/* 12. About Section */}
        <AboutSection />

        {/* 13. Final CTA */}
        <FinalCTA
          onStartProject={() => navigate('/contact')}
          onViewWork={() => navigate('/work')}
        />
      </div>

      {modalProject && (
        <CaseStudyModal
          project={modalProject}
          onClose={() => setModalProject(null)}
          onStartProject={() => navigate('/contact')}
        />
      )}
    </>
  );
};
