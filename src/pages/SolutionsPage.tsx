import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShoppingBag, Megaphone, Share2, Globe, Building2, CheckCircle2 } from 'lucide-react';
import { solutionsData } from '../data/solutionsData';
import { PageMeta } from '../components/PageMeta';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  ecommerce: ShoppingBag,
  'product-advertising': Megaphone,
  'social-media': Share2,
  'brand-campaigns': Globe,
  agencies: Building2,
};

export const SolutionsPage: React.FC = () => {
  const navigate = useNavigate();
  const solutionList = Object.values(solutionsData);

  return (
    <>
      <PageMeta
        title="AI Creative Solutions | Tailored to Your Goal"
        description="Velnxa AI Studios delivers tailored visual production solutions for E-commerce, Product Advertising, Social Media Ads, Global Brand Campaigns, and Creative Agencies."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                TAILORED SOLUTIONS
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
              VISUAL CONTENT BUILT <br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                AROUND YOUR GOAL.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              Whether you're scaling an online storefront, launching a breakthrough product, or expanding agency bandwidth, we organize our visual production around your specific business objective.
            </p>
          </div>

          {/* Solution Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionList.map((sol) => {
              const IconComp = iconMap[sol.slug] || ShoppingBag;

              return (
                <div
                  key={sol.slug}
                  onClick={() => navigate(`/solutions/${sol.slug}`)}
                  className="group p-8 rounded-3xl border border-white/10 bg-neutral-900/70 hover:border-white/30 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between space-y-6 shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-neutral-500 uppercase tracking-widest">
                        SOLUTION
                      </span>
                    </div>

                    <h2 className="text-xl font-display font-bold text-white group-hover:text-blue-400 transition-colors">
                      {sol.title}
                    </h2>

                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {sol.heroSubtext}
                    </p>

                    <div className="pt-2 space-y-2">
                      <span className="text-[10px] font-mono uppercase text-neutral-500 block">
                        Recommended Services:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {sol.recommendedServices.map((srv) => (
                          <span
                            key={srv.slug}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/10"
                          >
                            {srv.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono font-semibold text-white group-hover:text-blue-400 transition-colors">
                    <span>{sol.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
};
