import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Layers, Camera, Video, Mail, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { PageMeta } from '../components/PageMeta';

export const StudioPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta
        title="Studio & Brand Family | Velnxa, Novixa & Virexa"
        description="Three Creative Identities. One Production Studio. Discover Velnxa, Novixa, and Virexa—bringing AI creative direction, visual photography, and video production under unified standards."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                CREATIVE ECOSYSTEM
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
              THREE CREATIVE IDENTITIES. <br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                ONE PRODUCTION STUDIO.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              Different creative identities. Shared creative standards. Velnxa, Novixa, and Virexa represent targeted creative units operated under a unified production operation.
            </p>
          </div>

          {/* 3 Brand Cards Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* VELNXA - Flagship */}
            <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900 border-2 border-white/20 shadow-2xl relative space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white text-black font-mono font-bold text-xs">
                    FLAGSHIP STUDIO
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white font-bold font-display">
                    VX
                  </div>
                </div>

                <h2 className="text-3xl font-display font-extrabold text-white">
                  VELNXA
                </h2>
                <p className="text-xs font-mono text-blue-400 uppercase tracking-wider">
                  AI Creative Production Studio
                </p>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  The central creative studio leading campaign direction, multi-channel strategy, client partnerships, and full-suite visual execution.
                </p>

                <div className="pt-4 space-y-2 border-t border-white/10">
                  <span className="text-[10px] font-mono uppercase text-neutral-500 block">Core Focus:</span>
                  <div className="space-y-1.5 text-xs text-neutral-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Full Commercial Campaigns</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Creative Direction & Storyboards</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Multi-Channel Visual Licensing</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => navigate('/contact')}
                  className="w-full py-3 rounded-full bg-white text-black font-semibold text-xs text-center flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors"
                >
                  <span>Start a Velnxa Campaign</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* NOVIXA */}
            <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900/80 border border-white/10 shadow-xl relative space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs">
                    VISUAL CONTENT
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Camera className="w-5 h-5" />
                  </div>
                </div>

                <h2 className="text-3xl font-display font-extrabold text-white">
                  NOVIXA
                </h2>
                <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  AI Visual Content & Photography
                </p>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  Focused on high-volume product photography, lifestyle placements, e-commerce catalog renders, and generative retouching.
                </p>

                <div className="pt-4 space-y-2 border-t border-white/10">
                  <span className="text-[10px] font-mono uppercase text-neutral-500 block">Core Focus:</span>
                  <div className="space-y-1.5 text-xs text-neutral-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>AI Product Photography</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Background Compositing & Edits</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>E-commerce Catalog Assets</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <a href="mailto:ai.novixa@gmail.com" className="hover:text-white transition-colors">ai.novixa@gmail.com</a>
                </div>
              </div>
            </div>

            {/* VIREXA */}
            <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900/80 border border-white/10 shadow-xl relative space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-mono text-xs">
                    VIDEO & COMMERCIALS
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                    <Video className="w-5 h-5" />
                  </div>
                </div>

                <h2 className="text-3xl font-display font-extrabold text-white">
                  VIREXA
                </h2>
                <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  AI Video & Commercial Production
                </p>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  Dedicated to cinematic video commercials, UGC video ads, spokesperson presenters, 3D animated spots, and motion graphics.
                </p>

                <div className="pt-4 space-y-2 border-t border-white/10">
                  <span className="text-[10px] font-mono uppercase text-neutral-500 block">Core Focus:</span>
                  <div className="space-y-1.5 text-xs text-neutral-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>AI Broadcast Commercials</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>TikTok & Reels UGC Video Ads</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Spokesperson & Animated Mascots</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <a href="mailto:ai.virexastudio@gmail.com" className="hover:text-white transition-colors">ai.virexastudio@gmail.com</a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Banner */}
          <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 border border-white/15 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
              One Contact Point For All Creative Identities.
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto">
              Ready to submit a brief to Velnxa, Novixa, or Virexa? Fill out our studio project inquiry form and we'll route it to the appropriate creative team.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
            >
              <span>Submit Studio Brief</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </>
  );
};
