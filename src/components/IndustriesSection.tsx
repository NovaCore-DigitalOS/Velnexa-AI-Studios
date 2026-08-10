import React from 'react';
import { ShoppingBag, Sparkles, Rocket, UserCheck, Building2, PackageCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const IndustriesSection: React.FC = () => {
  const getIndustryIcon = (index: number) => {
    switch (index) {
      case 0: return <ShoppingBag className="w-5 h-5 text-blue-400" />;
      case 1: return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 2: return <Rocket className="w-5 h-5 text-indigo-400" />;
      case 3: return <UserCheck className="w-5 h-5 text-emerald-400" />;
      case 4: return <Building2 className="w-5 h-5 text-amber-400" />;
      default: return <PackageCheck className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section className="py-24 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-mono font-medium tracking-widest text-neutral-300 uppercase">
              Target Audiences
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            Built For Brands That Need More Content.
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            From direct-to-consumer e-commerce brands to global creative agencies, Velnxa provides high-throughput visual asset production.
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.industries.map((ind, idx) => (
            <div
              key={ind.title}
              className="p-8 rounded-2xl bg-neutral-900/50 border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIndustryIcon(idx)}
                </div>

                <h3 className="text-2xl font-display font-bold text-white">
                  {ind.title}
                </h3>

                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                  {ind.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10">
                <span className="block text-[10px] font-mono uppercase text-neutral-500 mb-2">Primary Deliverables</span>
                <div className="flex flex-wrap gap-1.5">
                  {ind.deliverables.map((del) => (
                    <span
                      key={del}
                      className="px-2.5 py-1 rounded bg-white/5 text-xs text-neutral-300 font-mono"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
