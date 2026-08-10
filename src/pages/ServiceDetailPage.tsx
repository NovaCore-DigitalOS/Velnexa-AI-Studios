import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, CheckCircle2, HelpCircle, Video, Camera, User, Smile, Film, Image as ImageIcon } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { portfolioItems } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Video,
  Camera,
  User,
  Smile,
  Film,
  ImageIcon,
};

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const service = slug ? servicesData[slug] : undefined;

  if (!service) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-[#08080a] flex items-center justify-center text-center px-4">
        <div className="space-y-6 max-w-md">
          <h1 className="text-3xl font-display font-bold text-white">Service Not Found</h1>
          <p className="text-sm text-neutral-400">
            The service page you are looking for does not exist.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View All Services</span>
          </Link>
        </div>
      </div>
    );
  }

  const IconComp = iconMap[service.iconName] || Video;

  // Find portfolio items relevant to this service
  const relatedPortfolio = portfolioItems.filter((item) =>
    service.portfolioCategories.includes(item.category)
  );

  return (
    <>
      <PageMeta
        title={`${service.title} | Velnxa AI Studios`}
        description={service.heroSubtext}
      />

      <article className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300 space-y-20">
        
        {/* Service Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Services Overview</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30">
                <IconComp className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-mono font-semibold tracking-widest text-blue-400 uppercase">
                  {service.eyebrow}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
                {service.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
                {service.heroSubtext}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate('/work')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-neutral-900 border border-white/15 text-white font-medium text-sm hover:bg-neutral-800 transition-colors"
                >
                  <span>View Portfolio Work</span>
                </button>
              </div>
            </div>

            {/* Deliverable Highlights Box */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-3xl bg-neutral-900 border border-white/15 space-y-4">
                <h3 className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
                  Deliverables Included
                </h3>
                <div className="space-y-2.5">
                  {service.deliverables.map((deliv, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Capabilities Section */}
        <section className="bg-neutral-950/60 py-16 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                TECHNICAL CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
                What Makes Our {service.title} Superior
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.capabilities.map((cap, i) => (
                <div key={i} className="p-6 rounded-2xl bg-neutral-900 border border-white/10 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-xs font-mono font-bold text-blue-400">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-bold text-white font-display">{cap.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{cap.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Production Process Breakdown */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              STEP-BY-STEP WORKFLOW
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
              The {service.title} Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.process.map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-neutral-900 border border-white/10 space-y-3 relative">
                <span className="text-xs font-mono font-bold text-blue-400">{p.step}</span>
                <h3 className="text-lg font-bold text-white font-display">{p.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Portfolio Work */}
        {relatedPortfolio.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                  PORTFOLIO EXAMPLES
                </span>
                <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
                  Recent {service.title} Work
                </h2>
              </div>

              <button
                onClick={() => navigate('/work')}
                className="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
              >
                <span>View All Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPortfolio.map((item) => (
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

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Questions About {service.title}
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl bg-neutral-900 border border-white/10 space-y-2">
                <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 border border-white/15 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
              Ready to Order {service.title}?
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto">
              Send us your product brief and brand goals. We’ll deliver custom visual concepts and an estimated budget within 24 hours.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-xl"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </article>
    </>
  );
};
