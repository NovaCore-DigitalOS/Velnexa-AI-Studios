import React from 'react';
import { Sparkles, Video, Camera, Compass } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const BrandFamily: React.FC = () => {
  return (
    <section id="solutions" className="py-20 relative bg-[#09090c] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
              Brand Architecture
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Three Creative Identities. <br />
            <span className="text-neutral-400">One Production Studio.</span>
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Velnxa AI Studios unites our creative identities under one unified studio operation, providing specialized expertise across visual content, video production, and flagship campaign direction.
          </p>
        </div>

        {/* Brand Identity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* NOVIXA */}
          <div className="group relative p-8 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6" />
              </div>

              <div className="inline-block px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                AI Visual Content
              </div>

              <h3 className="text-2xl font-display font-bold text-white tracking-wide">
                NOVIXA
              </h3>

              <p className="mt-2 text-sm text-neutral-300 font-medium">
                AI Powered Imagery & Product Visuals
              </p>

              <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                Specialized in studio-quality product photography, lifestyle imagery, brand assets, and high-resolution creative visuals built to elevate catalog presentation.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-500 font-mono">
              <span>Identity 01</span>
              <span>Photography & Assets</span>
            </div>
          </div>

          {/* VIREXA */}
          <div className="group relative p-8 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                <Video className="w-6 h-6" />
              </div>

              <div className="inline-block px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                AI Video & Commercials
              </div>

              <h3 className="text-2xl font-display font-bold text-white tracking-wide">
                VIREXA
              </h3>

              <p className="mt-2 text-sm text-neutral-300 font-medium">
                AI Commercials, UGC & Video Production
              </p>

              <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                Focused on high-impact AI commercials, TikTok/Reels UGC ads, realistic AI spokesperson avatars, and dynamic animated video assets.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-500 font-mono">
              <span>Identity 02</span>
              <span>Motion & Commercials</span>
            </div>
          </div>

          {/* VELNXA (Flagship) */}
          <div className="group relative p-8 rounded-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 border border-white/20 hover:border-white/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-2xl">
            {/* Flagship Badge */}
            <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white text-black font-mono font-bold text-[10px] tracking-wider uppercase shadow">
              FLAGSHIP STUDIO
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                <Compass className="w-6 h-6" />
              </div>

              <div className="inline-block px-2.5 py-1 rounded bg-white/10 text-white text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                AI Creative Studio
              </div>

              <h3 className="text-2xl font-display font-bold text-white tracking-wide">
                VELNXA
              </h3>

              <p className="mt-2 text-sm text-neutral-200 font-medium">
                Flagship Creative Production Identity
              </p>

              <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
                The master umbrella bringing full-service creative direction, multi-channel strategy, bespoke AI workflows, and campaign orchestration together.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-neutral-400 font-mono">
              <span>Identity 03</span>
              <span>Full Campaign Studio</span>
            </div>
          </div>

        </div>

        {/* Supporting Banner Line */}
        <div className="mt-12 text-center p-4 rounded-xl bg-white/5 border border-white/10 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-neutral-300 font-mono">
            Different creative identities. One commitment to creating visuals that make brands impossible to ignore.
          </p>
        </div>

      </div>
    </section>
  );
};
