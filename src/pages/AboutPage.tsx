import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, Shield, Eye, Layers, Cpu, Award } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { PageMeta } from '../components/PageMeta';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta
        title="About Velnxa AI Studios | AI Creative Production"
        description="Velnxa AI Studios is an AI powered creative production studio creating high-converting commercials, product photography, UGC videos, and visual campaigns."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Hero */}
          <div className="space-y-6 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                STUDIO PHILOSOPHY
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              WE BUILD VISUALS FOR THE <br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                FUTURE OF MARKETING.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-neutral-400 leading-relaxed">
              Velnxa AI Studios was founded on a simple premise: modern brands need high-velocity, cinematic visual content without traditional physical production bottlenecks.
            </p>
          </div>

          {/* 5 Core Pillars */}
          <div className="space-y-10">
            <div className="space-y-2">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                OUR FIVE PILLARS
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
                How We Approach Creative Production
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-8 rounded-3xl bg-neutral-900 border border-white/10 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold">
                  01
                </div>
                <h3 className="text-xl font-display font-bold text-white">Creative Direction</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Every project begins with concept ideation, storyboards, lighting references, and brand alignment. Technology follows creative vision—never the other way around.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-neutral-900 border border-white/10 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold">
                  02
                </div>
                <h3 className="text-xl font-display font-bold text-white">AI Production</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  We deploy specialized generative models, ControlNet geometry locking, and neural video synthesis to generate photorealistic physical environments and fluid motion.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-neutral-900 border border-white/10 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold">
                  03
                </div>
                <h3 className="text-xl font-display font-bold text-white">Visual Storytelling</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Visuals must evoke emotion and convey key product benefits instantly. We focus on pacing, lighting contrast, and atmospheric depth to capture consumer attention.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-neutral-900 border border-white/10 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold">
                  04
                </div>
                <h3 className="text-xl font-display font-bold text-white">Human Refinement</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Raw AI outputs are never delivered as final files. Our editors apply color grading, sound scoring, typography, and retouching to ensure broadcast-level polish.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-neutral-900 border border-white/10 space-y-4 md:col-span-2 lg:col-span-2">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold">
                  05
                </div>
                <h3 className="text-xl font-display font-bold text-white">Commercial Thinking</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Beautiful visuals are only valuable if they move products and build brand equity. We design assets with conversion metrics, ad hook angles, and commercial usage in mind.
                </p>
              </div>
            </div>
          </div>

          {/* Brand Family Note */}
          <div className="p-8 sm:p-12 rounded-3xl bg-neutral-950 border border-white/10 space-y-6">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block">
              STUDIO IDENTITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Three Creative Identities. One Production Studio.
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-3xl">
              Velnxa operates as our umbrella studio identity, backed by Novixa for specialized high-volume AI visual content and Virexa for high-impact commercial video production.
            </p>
            <button
              onClick={() => navigate('/studio')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 border border-white/15 text-xs font-mono text-white hover:bg-neutral-800 transition-colors"
            >
              <span>Explore Studio Identities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* CTA */}
          <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 border border-white/15 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
              Let's Collaborate On Your Next Visual Campaign.
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto">
              Ready to see what AI creative production can do for your products?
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
