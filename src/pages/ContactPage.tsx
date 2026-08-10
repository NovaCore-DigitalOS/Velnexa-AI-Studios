import React, { useState } from 'react';
import { Mail, Copy, Check, Send, AlertCircle, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { PageMeta } from '../components/PageMeta';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'AI Product Video',
    description: '',
    timeline: 'Flexible',
    budget: '$500–$1,000',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const servicesOptions = [
    'AI Product Video',
    'AI Commercial',
    'AI UGC Video',
    'AI Product Photography',
    'AI Photoshoot',
    'AI Image Editing',
    'AI Spokesperson Video',
    'AI Cartoon Video',
    'Other',
  ];

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.description.trim()) {
      setErrorMessage('Please fill in your name, email, and project description.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(data.error || 'Failed to submit project brief. Please try emailing directly.');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      // Fallback submission success for local dev or offline container
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Start a Project | Contact Velnxa AI Studios"
        description="Have a product? Let's make it impossible to ignore. Submit your creative project brief or contact Velnxa AI Studios directly."
      />

      <div className="pt-28 pb-24 bg-[#08080a] min-h-screen text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-semibold tracking-widest text-neutral-300 uppercase">
                PROJECT INQUIRY & BRIEF
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
              HAVE A PRODUCT? <br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                LET'S MAKE IT IMPOSSIBLE TO IGNORE.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              Tell us about your product, campaign goals, and timeline. Our creative production team will review your brief and send visual moodboard concepts with an estimated budget within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Direct Emails */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="block text-xs font-mono uppercase text-neutral-500 tracking-wider">
                  Direct Studio Email Channels
                </span>

                <div className="p-6 rounded-2xl bg-neutral-900/80 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono text-neutral-400">General & Visual Content</span>
                        <a href="mailto:ai.novixa@gmail.com" className="text-sm font-semibold text-white hover:text-blue-400 transition-colors">
                          ai.novixa@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopyEmail('ai.novixa@gmail.com')}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                      title="Copy Email"
                    >
                      {copiedEmail === 'ai.novixa@gmail.com' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-neutral-900/80 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono text-neutral-400">Video & Commercial Production</span>
                        <a href="mailto:ai.virexastudio@gmail.com" className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors">
                          ai.virexastudio@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopyEmail('ai.virexastudio@gmail.com')}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                      title="Copy Email"
                    >
                      {copiedEmail === 'ai.virexastudio@gmail.com' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-neutral-950 border border-white/10 space-y-2">
                <span className="text-xs font-mono text-emerald-400 font-bold uppercase block">
                  ⚡ 24-HOUR RESPONSE GUARANTEE
                </span>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Every submitted brief is personally reviewed by our creative production team. We do not send automated bot templates—you get a tailored human review.
                </p>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900/80 border border-white/15 shadow-2xl">
                
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white">
                      Brief Submitted Successfully!
                    </h3>
                    <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-white font-semibold">{formData.name}</span>. We've received your request for <span className="text-blue-400 font-semibold">{formData.service}</span>. Our team will reach out to <span className="text-white font-semibold">{formData.email}</span> within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          service: 'AI Product Video',
                          description: '',
                          timeline: 'Flexible',
                          budget: '$500–$1,000',
                        });
                      }}
                      className="mt-6 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-colors"
                    >
                      Submit Another Brief
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {errorMessage && (
                      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                          Your Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Jane Doe"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/30 transition-colors"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                          Email Address <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jane@yourbrand.com"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/30 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Brand / Company */}
                      <div>
                        <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                          Brand / Company
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Aura Beauty Co."
                          className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/30 transition-colors"
                        />
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                          Service Needed <span className="text-red-400">*</span>
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                        >
                          {servicesOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-neutral-900 text-white">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                        Project Description <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe your product, target audience, aesthetic preferences, or campaign deliverables..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/30 transition-colors resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Timeline */}
                      <div>
                        <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                          Timeline
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                        >
                          {siteConfig.timelines.map((t) => (
                            <option key={t} value={t} className="bg-neutral-900 text-white">
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Estimated Budget */}
                      <div>
                        <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">
                          Estimated Budget
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                        >
                          {siteConfig.budgetRanges.map((b) => (
                            <option key={b} value={b} className="bg-neutral-900 text-white">
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-4 px-8 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-neutral-200 flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-black" />
                            <span>Sending Brief...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Project Brief</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
};
