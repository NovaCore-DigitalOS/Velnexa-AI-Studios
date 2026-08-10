import { BrandIdentity } from '../types/portfolio';

export const siteConfig = {
  brandName: 'VELNXA AI STUDIOS',
  tagline: 'AI Visuals. Built to Sell.',
  eyebrow: 'AI CREATIVE PRODUCTION STUDIO',
  heroTitle: 'We Turn Products Into Visual Experiences.',
  heroSubtitle:
    'AI powered commercials, product photography, UGC, spokesperson videos and creative campaigns designed to capture attention and move audiences.',
  contactEmails: [
    { label: 'General & Licensing', email: 'ai.novixa@gmail.com' },
    { label: 'Video & Commercial Production', email: 'ai.virexastudio@gmail.com' },
  ],
  navLinks: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Process', href: '/process' },
    { label: 'About', href: '/about' },
    { label: 'Studio', href: '/studio' },
  ],
  brandIdentities: [
    {
      name: 'VELNXA',
      role: 'AI Creative Studio',
      tagline: 'The flagship creative production identity bringing all capabilities together.',
      description: 'Centralized production studio leading creative direction, campaign execution, and multi-channel visual assets.',
      isFlagship: true,
    },
    {
      name: 'NOVIXA',
      role: 'AI Visual Content',
      tagline: 'Focused on AI powered imagery, product visuals and creative content.',
      description: 'High-volume high-resolution product photography, lifestyle retouching, background compositing and visual assets.',
      isFlagship: false,
    },
    {
      name: 'VIREXA',
      role: 'AI Video & Commercial Production',
      tagline: 'Focused on AI commercials, UGC and video production.',
      description: 'Cinematic brand spots, UGC video ads, spokesperson avatars, and animated motion campaigns.',
      isFlagship: false,
    },
  ] as BrandIdentity[],
  pillars: [
    {
      number: '01',
      title: 'Creative Direction',
      description: 'Every project begins with a concept, visual language, moodboards and clear objective. We design the campaign strategy before touching generative tools.',
    },
    {
      number: '02',
      title: 'AI Production',
      description: 'We combine modern generative AI workflows with controlled, state-of-the-art model engineering to generate high-fidelity photorealistic assets.',
    },
    {
      number: '03',
      title: 'Human Refinement',
      description: 'Editing, composition, motion tracking, sound design, color grading, and final polish turn raw AI outputs into campaign-ready master files.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'DISCOVER',
      description: 'You share the product, brand guidelines, objective, and creative direction.',
    },
    {
      number: '02',
      title: 'CONCEPT',
      description: 'We develop the visual concept, storyboards, and production roadmap.',
    },
    {
      number: '03',
      title: 'CREATE',
      description: 'AI generation, video synthesis, lighting setup, photography, and audio development.',
    },
    {
      number: '04',
      title: 'REFINE',
      description: 'Editing, compositing, sound design, color grading, and precision polish.',
    },
    {
      number: '05',
      title: 'DELIVER',
      description: 'Final campaign-ready master assets formatted and optimized for all required channels.',
    },
  ],
  industries: [
    {
      title: 'E-commerce',
      deliverables: ['Product photography', '360° Product videos', 'High-converting paid ads'],
      description: 'Drive conversion with luxury studio imagery and high-velocity social ad iterations.',
    },
    {
      title: 'Fashion & Beauty',
      deliverables: ['Campaign imagery', 'Lifestyle content', 'Cinematic commercials'],
      description: 'High-fashion editorial visuals and skincare macro shots without multi-day location shoots.',
    },
    {
      title: 'Startups & Tech',
      deliverables: ['Launch campaigns', 'Product demos', 'Brand visuals'],
      description: 'Bring physical hardware or software products to life with futuristic cinematic narratives.',
    },
    {
      title: 'Personal Brands',
      deliverables: ['UGC video ads', 'AI Spokesperson', 'Social content'],
      description: 'Scale authentic video presence without needing hours in front of a camera crew.',
    },
    {
      title: 'Agencies',
      deliverables: ['White-label production', 'Campaign assets', 'Creative support'],
      description: 'Expand agency capabilities with instant high-end visual production bandwidth.',
    },
    {
      title: 'Consumer Products',
      deliverables: ['Package transformations', 'Lifestyle ads', 'Retail promos'],
      description: 'Place products in impossible environments—from Icelandic glaciers to rooftop penthouses.',
    },
  ],
  budgetRanges: [
    'Under $100',
    '$100–$250',
    '$250–$500',
    '$500–$1,000',
    '$1,000+',
    'Not sure yet',
  ],
  timelines: [
    'Urgent (24-48 hours)',
    '1 Week',
    '2-3 Weeks',
    'Flexible',
  ],
};
