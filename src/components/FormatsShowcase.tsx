import React, { useState } from 'react';
import { Layers, CheckCircle2, ArrowRight } from 'lucide-react';

interface FormatCategory {
  title: string;
  subtitle: string;
  formats: { name: string; desc: string }[];
}

const formatCategories: FormatCategory[] = [
  {
    title: 'PRODUCT',
    subtitle: 'Commercial & E-commerce Formats',
    formats: [
      { name: 'Photography', desc: 'Studio & outdoor environment photography' },
      { name: 'Commercial', desc: '30s broadcast & TV spot video masters' },
      { name: 'UGC Video', desc: 'Native TikTok & Instagram creator style ads' },
      { name: 'Social Ad', desc: 'High-velocity creative variants for A/B testing' },
    ],
  },
  {
    title: 'BRAND',
    subtitle: 'Narrative & Identity Formats',
    formats: [
      { name: 'Campaign', desc: 'Omni-channel hero visual packages' },
      { name: 'Lifestyle', desc: 'In-context human interaction & surroundings' },
      { name: 'Spokesperson', desc: 'Executive AI presenters & multi-lingual avatars' },
      { name: 'Storytelling', desc: 'Brand origin short films & cinematic keynotes' },
    ],
  },
  {
    title: 'CREATIVE',
    subtitle: 'Animated & Experimental Formats',
    formats: [
      { name: 'Cartoon', desc: '3D stylized characters & animated spots' },
      { name: 'Characters', desc: 'Custom brand mascots & virtual influencers' },
      { name: 'Animation', desc: 'Liquid, particle & product motion graphics' },
      { name: 'Experimental', desc: 'Surrealist & high-concept luxury visuals' },
    ],
  },
];

export const FormatsShowcase: React.FC<{ onStartProject: () => void }> = ({ onStartProject }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-24 bg-[#09090c] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
                Versatile Output
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              One Studio. <br />
              <span className="text-neutral-400">Multiple Formats.</span>
            </h2>
          </div>

          <p className="text-sm text-neutral-400 max-w-md">
            Whether you need high-volume e-commerce catalog renders or a hero broadcast commercial, Velnxa delivers ready-to-publish assets.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-3 border-b border-white/10 mb-8 overflow-x-auto no-scrollbar">
          {formatCategories.map((cat, idx) => (
            <button
              key={cat.title}
              onClick={() => setActiveTab(idx)}
              className={`pb-4 px-2 text-sm font-display font-bold tracking-wider transition-colors relative whitespace-nowrap ${
                activeTab === idx
                  ? 'text-white border-b-2 border-white'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {cat.title} FORMATS
            </button>
          ))}
        </div>

        {/* Active Tab Formats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {formatCategories[activeTab].formats.map((fmt, idx) => (
            <div
              key={fmt.name}
              className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="font-mono text-xs text-blue-400 font-semibold uppercase tracking-wider block mb-2">
                  Format 0{idx + 1}
                </span>
                <h3 className="text-xl font-display font-bold text-white group-hover:text-blue-300 transition-colors">
                  {fmt.name}
                </h3>
                <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
                  {fmt.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-neutral-500 font-mono">
                <span>Campaign Ready</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <button
            onClick={onStartProject}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-400 transition-colors group"
          >
            <span>Need a custom format or combined multi-channel package?</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
};
