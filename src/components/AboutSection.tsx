import React from 'react';
import { Compass, Sparkles, Check, Layers } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#09090c] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
                Studio Story & Vision
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              We Build Visuals For The Future of Marketing.
            </h2>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Velnxa AI Studios is an AI-powered creative production studio focused on helping modern brands produce compelling visual content faster, more creatively, and with greater flexibility.
            </p>

            <p className="text-sm text-neutral-400 leading-relaxed">
              We eliminate the friction of traditional multi-week physical photoshoots, expensive studio permits, and location logistics. By uniting generative AI technology with seasoned creative direction, we allow brands to launch global campaigns in days instead of months.
            </p>

            {/* Approach Pillars List */}
            <div className="pt-4 border-t border-white/10">
              <span className="block text-xs font-mono text-neutral-500 uppercase tracking-wider mb-4">
                Our Core Approach
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/60 border border-white/5">
                  <div className="p-1 rounded bg-blue-500/10 text-blue-400 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Creative Thinking</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">Brand-first concept development and moodboarding.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/60 border border-white/5">
                  <div className="p-1 rounded bg-indigo-500/10 text-indigo-400 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">AI Production</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">Custom generative model pipelines & camera direction.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/60 border border-white/5">
                  <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Human Refinement</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">Senior color grading, compositing, and audio mastering.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/60 border border-white/5">
                  <div className="p-1 rounded bg-amber-500/10 text-amber-400 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Commercial Storytelling</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">Visuals engineered to move audiences and drive sales.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Studio Architecture Card */}
          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-neutral-900/80 border border-white/15 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-blue-400 font-bold uppercase tracking-wider">
                  BRAND ECOSYSTEM
                </span>
                <span className="text-xs text-neutral-500 font-mono">1 STUDIO · 3 IDENTITIES</span>
              </div>

              <div className="space-y-4">
                {siteConfig.brandIdentities.map((brand) => (
                  <div
                    key={brand.name}
                    className={`p-4 rounded-xl border transition-colors ${
                      brand.isFlagship
                        ? 'bg-white/10 border-white/30 text-white'
                        : 'bg-neutral-950 border-white/10 text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-display font-extrabold text-lg text-white">
                        {brand.name}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                        {brand.role}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {brand.tagline}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 text-center">
                <p className="text-xs text-neutral-400 font-mono">
                  Different identities. Shared creative standards.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
