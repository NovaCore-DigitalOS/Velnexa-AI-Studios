import React from 'react';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-[#09090c] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
              Production Workflow
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            From Brief to Brand Asset.
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            A seamless five-step production timeline designed to deliver campaign-ready visual assets with speed, precision, and predictability.
          </p>
        </div>

        {/* 5 Steps Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {siteConfig.processSteps.map((step, idx) => (
            <div
              key={step.number}
              className="relative p-6 rounded-2xl bg-neutral-900/60 border border-white/10 flex flex-col justify-between group hover:border-white/30 transition-all"
            >
              <div>
                <span className="block font-mono text-xs font-bold text-blue-400 mb-2">
                  PHASE {step.number}
                </span>

                <h3 className="text-xl font-display font-bold text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                <span>Step {idx + 1} of 5</span>
                {idx < 4 && <ArrowRight className="w-3 h-3 hidden md:block text-neutral-600" />}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
