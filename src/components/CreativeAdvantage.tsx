import React from 'react';
import { Compass, Cpu, Sliders, CheckCircle, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const CreativeAdvantage: React.FC = () => {
  return (
    <section className="py-24 bg-[#09090c] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
              The Velnxa Methodology
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            AI Is the Technology. <br />
            <span className="text-blue-400">Creativity Is the Advantage.</span>
          </h2>
          <p className="mt-4 text-base text-neutral-400 leading-relaxed">
            We don't simply type prompts into software. Velnxa AI Studios operates as a full-service creative agency that uses generative AI as our state-of-the-art production engine.
          </p>
        </div>

        {/* 3 Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 01 */}
          <div className="relative p-8 rounded-2xl bg-neutral-900/60 border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-white/20">01</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-white mb-3">
                Creative Direction
              </h3>

              <p className="text-sm text-neutral-400 leading-relaxed">
                Every project begins with a bespoke concept, moodboards, lighting strategy, storyboards, and clear campaign objectives tailored to your brand identity.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs font-mono text-neutral-500 flex items-center justify-between">
              <span>Strategy Phase</span>
              <span className="text-neutral-400">Concept & Scripting</span>
            </div>
          </div>

          {/* Pillar 02 */}
          <div className="relative p-8 rounded-2xl bg-neutral-900/60 border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-white/20">02</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-white mb-3">
                AI Production
              </h3>

              <p className="text-sm text-neutral-400 leading-relaxed">
                We combine state-of-the-art generative video, 3D motion, and high-fidelity image diffusion models with strict camera and lighting control.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs font-mono text-neutral-500 flex items-center justify-between">
              <span>Execution Phase</span>
              <span className="text-neutral-400">Multi-Model AI</span>
            </div>
          </div>

          {/* Pillar 03 */}
          <div className="relative p-8 rounded-2xl bg-neutral-900/60 border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                  <Sliders className="w-6 h-6" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-white/20">03</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-white mb-3">
                Human Refinement
              </h3>

              <p className="text-sm text-neutral-400 leading-relaxed">
                Professional editing, composition, motion tracking, bespoke sound scoring, color grading, and final master polish turn generated assets into broadcast campaigns.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs font-mono text-neutral-500 flex items-center justify-between">
              <span>Mastering Phase</span>
              <span className="text-neutral-400">Post Production</span>
            </div>
          </div>

        </div>

        {/* Comparison Statement */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold block mb-1">
              PROMISE OF CRAFTSMANSHIP
            </span>
            <h4 className="text-xl font-display font-bold text-white">
              Why Brands Choose Velnxa Over Freelance Prompters
            </h4>
            <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
              We deliver commercial license rights, broadcast 4K master formats, color-matched brand fidelity, and reliable turnarounds—backed by senior post-production engineering.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="px-4 py-2 rounded-full bg-white text-black font-semibold text-xs">
              Commercial Grade Output
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
