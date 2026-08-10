import React from 'react';
import { ArrowRight, Sparkles, CheckCircle, Film, Layers, Sliders } from 'lucide-react';
import { portfolioItems } from '../data/portfolioData';
import { PortfolioItem } from '../types/portfolio';

// Local generated image
import heroCinematic from '../assets/images/velnxa_hero_cinematic_1786321973318.jpg';

interface FeaturedCaseStudyProps {
  onOpenCaseStudy: (item: PortfolioItem) => void;
}

export const FeaturedCaseStudy: React.FC<FeaturedCaseStudyProps> = ({ onOpenCaseStudy }) => {
  const caseStudyItem = portfolioItems[0]; // Aura Noir Fragrance

  return (
    <section className="py-24 bg-[#09090c] border-y border-white/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow & Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
              <Film className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-blue-400 uppercase">
                01 / FEATURED CASE STUDY
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              From Product Image to <br />
              <span className="text-neutral-400">Cinematic Campaign.</span>
            </h2>
          </div>

          <button
            onClick={() => onOpenCaseStudy(caseStudyItem)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-all shadow-lg self-start md:self-auto"
          >
            <span>View Full Case Study</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Progression Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Step 1: Raw Product */}
          <div className="rounded-2xl p-4 bg-neutral-900/60 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 font-mono text-xs text-neutral-400">
                <span>01. INPUT</span>
                <span className="text-neutral-500">RAW CAD / PHOTO</span>
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black mb-4 border border-white/5">
                <img
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80"
                  alt="Original Product"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-80"
                />
              </div>
              <h3 className="font-display font-bold text-base text-white">
                Isolated Bottle Photo
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Single studio snapshot of unbranded glass bottle on plain backdrop.
              </p>
            </div>
          </div>

          {/* Step 2: AI Concept */}
          <div className="rounded-2xl p-4 bg-neutral-900/60 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 font-mono text-xs text-blue-400">
                <span>02. CONCEPT</span>
                <span>AI VISUAL DIRECTION</span>
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black mb-4 border border-blue-500/20 relative">
                <img
                  src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80"
                  alt="AI Concept"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
              </div>
              <h3 className="font-display font-bold text-base text-white">
                Fluid & Volumetric Lighting
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Synthetic atmosphere generation, liquid ripple physics & caustics.
              </p>
            </div>
          </div>

          {/* Step 3: Final Commercial */}
          <div className="rounded-2xl p-4 bg-gradient-to-b from-neutral-900 to-black border border-white/25 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-3 font-mono text-xs text-emerald-400">
                <span>03. OUTPUT</span>
                <span>4K BROADCAST MASTER</span>
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black mb-4 border border-white/20">
                <img
                  src={heroCinematic}
                  alt="Final Commercial"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-base text-white">
                Aura Noir Master Campaign
              </h3>
              <p className="mt-1 text-xs text-neutral-300">
                Color-graded, audio scored, and motion-tracked 4K commercial.
              </p>
            </div>
          </div>

        </div>

        {/* 3 Pillars Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0 mt-0.5">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">Creative Direction</h4>
              <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                Moodboard creation, lighting language, and sensory story outline.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">AI Production</h4>
              <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                Controlled generative diffusion and motion synthesis.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0 mt-0.5">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">Post Production</h4>
              <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                Precision compositing, sound effects, and color grading.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
