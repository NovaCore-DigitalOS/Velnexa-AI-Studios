import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, CheckCircle2, ShoppingBag, Megaphone, Share2, Globe, Building2 } from 'lucide-react';
import { solutionsData } from '../data/solutionsData';
import { portfolioItems } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  ecommerce: ShoppingBag,
  'product-advertising': Megaphone,
  'social-media': Share2,
  'brand-campaigns': Globe,
  agencies: Building2,
};

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const solution = slug ? solutionsData[slug] : undefined;

  if (!solution) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-[#08080a] flex items-center justify-center text-center px-4">
        <div className="space-y-6 max-w-md">
          <h1 className="text-3xl font-display font-bold text-white">Solution Not Found</h1>
          <p className="text-sm text-neutral-400">
            The solution page you are looking for does not exist.
          </p>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View All Solutions</span>
          </Link>
        </div>
      </div>
    );
  }

  const IconComp = iconMap[solution.slug] || ShoppingBag;

  // Relevant portfolio items
  const relevantPortfolio = portfolioItems.filter((item) =>
    solution.portfolioCategories.includes(item.category)
  );

  return (
    <>
      <PageMeta
        title={`${solution.title} Solution | Velnxa AI Studios`}
        description={solution.heroSubtext}
      />

      <article className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300 space-y-20">
        
        {/* Solution Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <button
              onClick={() => navigate('/solutions')}
              className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Solutions</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30">
                <IconComp className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-mono font-semibold tracking-widest text-blue-400 uppercase">
                  {solution.eyebrow}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
                {solution.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
                {solution.heroSubtext}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
                >
                  <span>{solution.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate('/work')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-neutral-900 border border-white/15 text-white font-medium text-sm hover:bg-neutral-800 transition-colors"
                >
                  <span>Explore Portfolio</span>
                </button>
              </div>
            </div>

            {/* Client Need Summary Box */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-3xl bg-neutral-900 border border-white/15 space-y-4">
                <h3 className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
                  The Objective
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed font-normal">
                  {solution.clientNeed}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What Velnxa Creates */}
        <section className="bg-neutral-950/60 py-16 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                DELIVERABLE SUITE
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
                What Velnxa Creates For {solution.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {solution.whatVelnxaCreates.map((item, i) => (
                <div key={i} className="p-5 rounded-2xl bg-neutral-900 border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-neutral-200 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              BUSINESS ADVANTAGE
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
              Why Brands Choose Velnxa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.keyBenefits.map((b, i) => (
              <div key={i} className="p-6 rounded-2xl bg-neutral-900 border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white font-display">{b.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Services Links */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-8 rounded-3xl bg-neutral-900 border border-white/15 space-y-6">
            <h2 className="text-xl font-display font-bold text-white">
              Recommended Services for This Solution
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {solution.recommendedServices.map((srv) => (
                <button
                  key={srv.slug}
                  onClick={() => navigate(`/services/${srv.slug}`)}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-colors flex items-center justify-between"
                >
                  <span className="text-xs font-semibold text-white">{srv.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Relevant Portfolio Examples */}
        {relevantPortfolio.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                PORTFOLIO MATCHES
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
                Example {solution.title} Projects
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relevantPortfolio.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/work/${item.slug}`)}
                  className="group rounded-2xl overflow-hidden border border-white/10 bg-neutral-900/60 hover:border-white/30 transition-all cursor-pointer p-4 space-y-3"
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-black">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <span className="text-[10px] font-mono text-blue-400 block uppercase">{item.category}</span>
                  <h3 className="text-sm font-bold text-white group-hover:text-neutral-200 line-clamp-1 font-display">{item.title}</h3>
                  <p className="text-xs text-neutral-400 line-clamp-2">{item.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 border border-white/15 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
              Ready to Implement Your Solution?
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto">
              Send us your project brief. We’ll curate visual moodboards and a tailored production proposal within 24 hours.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
            >
              <span>{solution.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </article>
    </>
  );
};
