import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Play, Pause, Volume2, VolumeX, Briefcase, TrendingUp } from 'lucide-react';
import { portfolioItems } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const project = portfolioItems.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-[#08080a] flex items-center justify-center text-center px-4">
        <div className="space-y-6 max-w-md">
          <h1 className="text-3xl font-display font-bold text-white">Project Not Found</h1>
          <p className="text-sm text-neutral-400">
            The case study you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  // Related work items in same category or featured
  const relatedProjects = portfolioItems
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <PageMeta
        title={`${project.title} | Case Study`}
        description={project.shortDescription}
      />

      <article className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Back Button */}
          <div>
            <button
              onClick={() => navigate('/work')}
              className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Work</span>
            </button>
          </div>

          {/* Project Header */}
          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-semibold uppercase">
                {project.category}
              </span>

              {project.source === 'client-provided' ? (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Client Production</span>
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-neutral-800 border border-white/10 text-neutral-300 text-xs font-mono font-medium uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Studio Concept</span>
                </span>
              )}

              {project.clientName && (
                <>
                  <span className="text-xs font-mono text-neutral-500">|</span>
                  <span className="text-xs font-mono text-neutral-300 font-semibold">
                    {project.clientName}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-neutral-300 leading-relaxed font-normal">
              {project.shortDescription}
            </p>
          </div>

          {/* Metrics Overview Bar if present */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-neutral-900 to-neutral-900 border border-emerald-500/30 grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-2xl">
              {project.metrics.map((metric, i) => (
                <div key={i} className="space-y-1 text-center sm:text-left">
                  <span className="text-2xl sm:text-4xl font-display font-extrabold text-emerald-400 block tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Main Media Player / Visual Gallery */}
          <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl space-y-4 p-2 sm:p-4">
            
            {project.videoUrl ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black group">
                <video
                  src={project.videoUrl}
                  poster={project.thumbnail}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Gallery Thumbnails if available */}
            {project.gallery && project.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3 pt-2">
                {project.gallery.map((imgUrl, i) => (
                  <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-black">
                    <img
                      src={imgUrl}
                      alt={`${project.title} frame ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
            
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Project Overview */}
              <section className="space-y-4">
                <h2 className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">
                  OVERVIEW & BRIEF
                </h2>
                <h3 className="text-2xl font-display font-bold text-white">
                  The Creative Challenge & Solution
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-neutral-300">
                  {project.fullDescription}
                </p>
              </section>

              {/* Before & After comparison if present */}
              {project.beforeImage && project.afterImage && (
                <section className="space-y-4 pt-4 border-t border-white/10">
                  <h2 className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">
                    VISUAL TRANSFORMATION
                  </h2>
                  <h3 className="text-2xl font-display font-bold text-white">
                    Raw Asset vs Final Velnxa AI Production
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-neutral-400 block uppercase">Source Image</span>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-black">
                        <img src={project.beforeImage} alt="Before" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-blue-400 block uppercase">Velnxa Campaign Result</span>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border border-blue-500/30 bg-black">
                        <img src={project.afterImage} alt="After" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Production Process Steps */}
              {project.processSteps && project.processSteps.length > 0 && (
                <section className="space-y-6 pt-6 border-t border-white/10">
                  <h2 className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">
                    PRODUCTION METHODOLOGY
                  </h2>
                  <h3 className="text-2xl font-display font-bold text-white">
                    How We Executed The Vision
                  </h3>

                  <div className="space-y-4">
                    {project.processSteps.map((step, idx) => (
                      <div key={idx} className="p-5 rounded-2xl bg-neutral-900/70 border border-white/10 flex items-start gap-4">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono font-bold text-white shrink-0">
                          {idx + 1}
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-white font-display">{step.phase}</h4>
                          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{step.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            </div>

            {/* Right Meta Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-6 rounded-2xl bg-neutral-900 border border-white/15 space-y-6 sticky top-28">
                <h3 className="text-sm font-mono uppercase text-neutral-400 tracking-wider">
                  Project Specs
                </h3>

                <div className="space-y-4 text-xs font-mono">
                  {project.clientName && (
                    <div>
                      <span className="text-neutral-500 block uppercase mb-1">Client Brand</span>
                      <span className="text-white font-semibold">{project.clientName}</span>
                    </div>
                  )}

                  <div>
                    <span className="text-neutral-500 block uppercase mb-1">Category</span>
                    <span className="text-white font-semibold">{project.category}</span>
                  </div>

                  <div>
                    <span className="text-neutral-500 block uppercase mb-1">Client Profile</span>
                    <span className="text-white font-semibold">{project.clientType}</span>
                  </div>

                  <div>
                    <span className="text-neutral-500 block uppercase mb-1">Services Delivered</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.services.map((s) => (
                        <span key={s} className="px-2 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-neutral-500 block uppercase mb-1">Generative & Post Tools</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.tools.map((t) => (
                        <span key={t} className="px-2 py-1 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <button
                    onClick={() => navigate('/contact')}
                    className="w-full py-3 px-4 rounded-full bg-white text-black font-semibold text-xs text-center flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors"
                  >
                    <span>Request Similar Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Related Case Studies */}
          {relatedProjects.length > 0 && (
            <div className="pt-16 border-t border-white/10 space-y-8">
              <h2 className="text-2xl font-display font-bold text-white">
                Related AI Production Case Studies
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => navigate(`/work/${rel.slug}`)}
                    className="group rounded-2xl overflow-hidden border border-white/10 bg-neutral-900/60 hover:border-white/30 transition-all cursor-pointer p-4 space-y-3"
                  >
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-black">
                      <img src={rel.thumbnail} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <span className="text-[10px] font-mono text-blue-400 block uppercase">{rel.category}</span>
                    <h3 className="text-sm font-bold text-white group-hover:text-neutral-200 line-clamp-1 font-display">{rel.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </article>
    </>
  );
};
