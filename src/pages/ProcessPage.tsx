import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, Layers, Cpu, ShieldCheck, Zap, Sliders } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { PageMeta } from '../components/PageMeta';

const detailedSteps = [
  {
    number: '01',
    title: 'DISCOVER',
    eyebrow: 'PHASE 01 — BRIEF & STRATEGY',
    description: 'You share the product details, target audience demographics, brand guidelines, objective, and desired channels.',
    deliverables: ['Creative Brief Approval', 'Audience Pain Point Mapping', 'Aesthetic & Moodboard Direction', 'Channel Format Matrix'],
    icon: Layers,
  },
  {
    number: '02',
    title: 'CONCEPT',
    eyebrow: 'PHASE 02 — CREATIVE DIRECTION',
    description: 'We develop cinematic visual storyboards, lighting scripts, camera motion passes, and sound direction proposals.',
    deliverables: ['Visual Moodboards', 'Commercial Script & Storyboards', 'Voice & Audio Direction', '3D Scene Pre-Visualizations'],
    icon: Sliders,
  },
  {
    number: '03',
    title: 'CREATE',
    eyebrow: 'PHASE 03 — GENERATIVE AI SYNTHESIS',
    description: 'Specialized generative video, photography, and audio model execution with fine-tuned ControlNet, fluid dynamics, and spatial lighting.',
    deliverables: ['8K Generative Image Plates', 'High-FPS Motion Video Passes', 'Custom Neural Voiceovers', 'Liquid & Atmospheric FX'],
    icon: Cpu,
  },
  {
    number: '04',
    title: 'REFINE',
    eyebrow: 'PHASE 04 — POST & HUMAN POLISH',
    description: 'Human color grading, macro retouching, precision lip-syncing, sound effects layer mastering, and sub-pixel edge alignment.',
    deliverables: ['DaVinci Resolve Color Master', 'Sound Foley & Music Mixing', 'Label Accuracy Assurance', 'Motion Stabilization'],
    icon: Zap,
  },
  {
    number: '05',
    title: 'DELIVER',
    eyebrow: 'PHASE 05 — CAMPAIGN READY MASTERS',
    description: 'Final master assets delivered formatted for TV broadcast, web storefronts, and paid social channels (16:9, 9:16, 1:1).',
    deliverables: ['4K/8K Master Exports', 'Full Commercial Rights License', 'Social Ad Cut Variations', 'Archived Master Asset Files'],
    icon: ShieldCheck,
  },
];

export const ProcessPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta
        title="Production Process | From Brief to Final Frame"
        description="Discover the Velnxa AI Studios 5-stage creative process: Discover, Concept, Create, Refine, and Deliver."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                PRODUCTION METHODOLOGY
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
              FROM BRIEF TO <br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                FINAL FRAME.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              We bridge generative AI technology with human creative craftsmanship. Every project moves through five deliberate, quality-controlled stages to ensure brand accuracy and cinematic excellence.
            </p>
          </div>

          {/* Process Timeline Sections */}
          <div className="space-y-12">
            {detailedSteps.map((step, idx) => {
              const StepIcon = step.icon;

              return (
                <div
                  key={step.number}
                  className="p-8 sm:p-12 rounded-3xl border border-white/10 bg-neutral-900/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden group hover:border-white/25 transition-all"
                >
                  {/* Step Number Background Accent */}
                  <span className="absolute -right-4 -bottom-8 text-8xl sm:text-9xl font-display font-extrabold text-white/5 pointer-events-none select-none">
                    {step.number}
                  </span>

                  {/* Left Title Box */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold text-sm">
                        {step.number}
                      </div>
                      <span className="text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest">
                        {step.eyebrow}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                      {step.title}
                    </h2>

                    <p className="text-sm text-neutral-400 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                  {/* Right Deliverables Column */}
                  <div className="lg:col-span-7 space-y-4 z-10 pt-4 lg:pt-0">
                    <span className="text-xs font-mono uppercase text-neutral-500 tracking-wider block">
                      Phase Key Deliverables & Touchpoints:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {step.deliverables.map((deliv, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl bg-neutral-950/80 border border-white/5 flex items-center gap-3"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                          <span className="text-xs font-medium text-neutral-200">{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Quality Standards Guarantee */}
          <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 border border-white/15 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
              Ready to Start Phase 01?
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto">
              Share your product brief and target channels. We’ll outline a visual roadmap and delivery estimate within 24 hours.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </>
  );
};
