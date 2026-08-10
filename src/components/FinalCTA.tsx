import React from 'react';
import { ArrowRight, Sparkles, Layers } from 'lucide-react';

interface FinalCTAProps {
  onStartProject: () => void;
  onViewWork: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartProject, onViewWork }) => {
  return (
    <section className="py-24 bg-[#08080a] relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-b from-neutral-900 via-neutral-950 to-black border border-white/20 shadow-2xl relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
              LET'S COLLABORATE
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
            Have A Product? <br />
            <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              Let's Make It Impossible To Ignore.
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Tell us what you're building. We'll turn the idea into high-converting visual content designed specifically for your target audience.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onStartProject}
              className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_35px_rgba(255,255,255,0.3)] active:scale-95"
            >
              <span>Start A Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={onViewWork}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-neutral-900 text-white border border-white/15 font-medium text-sm transition-all duration-300 hover:bg-neutral-800 hover:border-white/30 active:scale-95"
            >
              <span>View Our Work</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
