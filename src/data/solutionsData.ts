export interface SolutionDetail {
  slug: string;
  id: string;
  title: string;
  eyebrow: string;
  heroHeadline: string;
  heroSubtext: string;
  description: string;
  clientNeed: string;
  whatVelnxaCreates: string[];
  recommendedServices: {
    title: string;
    slug: string;
  }[];
  keyBenefits: {
    title: string;
    description: string;
  }[];
  portfolioCategories: string[];
  ctaLabel: string;
}

export const solutionsData: Record<string, SolutionDetail> = {
  'ecommerce': {
    slug: 'ecommerce',
    id: 'sol_01',
    title: 'E-commerce & D2C Brands',
    eyebrow: 'E-COMMERCE GROWTH',
    heroHeadline: 'VISUAL CONTENT THAT TURNS BROWSERS INTO BUYERS.',
    heroSubtext: 'High-converting product photography, 360° product videos, lifestyle placements, and high-velocity social ad variations designed for online storefronts.',
    description: 'E-commerce brands live and die by visual perception. We give online store owners luxury-grade studio imagery and captivating video ads without multi-week shoot lead times.',
    clientNeed: 'D2C and e-commerce store owners need frequent fresh visual assets for product detail pages, Meta/TikTok ads, email campaigns, and Amazon listings.',
    whatVelnxaCreates: [
      'Studio Product Photography with clean white & custom backgrounds',
      '360° Rotating 3D Product Video Reveals',
      'Organic Lifestyle Product Placements',
      'A/B Testing UGC Ad Variations for Meta & TikTok',
      'Amazon & Shopify High-Resolution Media Kits'
    ],
    recommendedServices: [
      { title: 'AI Product Photography', slug: 'ai-product-photography' },
      { title: 'AI Product Video', slug: 'ai-product-video' },
      { title: 'AI UGC Video', slug: 'ai-ugc-video' }
    ],
    keyBenefits: [
      { title: 'Higher Store Conversion Rate', description: 'Interactive videos and luxury lifestyle photos build buyer trust and reduce cart bounce rates.' },
      { title: 'Rapid Asset Velocity', description: 'Launch seasonal campaigns and new SKUs in days instead of waiting weeks for studio photographers.' },
      { title: 'Lower CAC on Paid Social', description: 'Fresh video ad hooks keep your creative ad fatigue low and lower cost-per-acquisition.' }
    ],
    portfolioCategories: ['AI Photography', 'Product Video', 'UGC'],
    ctaLabel: 'Create E-commerce Content →'
  },

  'product-advertising': {
    slug: 'product-advertising',
    id: 'sol_02',
    title: 'Product Advertising & Launch Campaigns',
    eyebrow: 'COMMERCIAL CAMPAIGNS',
    heroHeadline: 'LAUNCH NEW PRODUCTS WITH CINEMATIC IMPACT.',
    heroSubtext: 'Broadcast-quality AI commercials, product teaser trailers, high-energy launch videos, and high-converting advertising creatives.',
    description: 'When launching a flagship product, generic photos won’t cut it. We turn your product into a blockbuster cinematic experience that elevates your brand perception above competitors.',
    clientNeed: 'Brands launching new products or entering retail distribution need memorable, high-production-value video commercials for launch campaigns.',
    whatVelnxaCreates: [
      'Cinematic 30s & 15s Commercial Spots',
      'Product Teaser Videos for Social Hype',
      '3D Motion Renderings & Feature Explosions',
      'Paid Media Ad Kits in Vertical & Horizontal aspect ratios',
      'High-Resolution Print & Digital Campaign Banners'
    ],
    recommendedServices: [
      { title: 'AI Product Video', slug: 'ai-product-video' },
      { title: 'AI Image Editing', slug: 'ai-image-editing' },
      { title: 'AI Cartoon Video', slug: 'ai-cartoon-video' }
    ],
    keyBenefits: [
      { title: 'Cinematic Brand Perception', description: 'Look like an established global brand with broadcast lighting, fluid motion, and bespoke sound.' },
      { title: 'Zero Multi-Location Shooting', description: 'Achieve cinematic locations—from mountain peaks to sleek futuristic labs—without travel budgets.' },
      { title: 'Full Channel Optimization', description: 'Get widescreen YouTube/TV cuts and vertical mobile ad cuts simultaneously.' }
    ],
    portfolioCategories: ['Commercials', 'Product Video'],
    ctaLabel: 'Plan Product Launch →'
  },

  'social-media': {
    slug: 'social-media',
    id: 'sol_03',
    title: 'Social Media & Paid Ads',
    eyebrow: 'SOCIAL & PAID MEDIA',
    heroHeadline: 'STOP THE SCROLL WITH HIGH-VELOCITY SOCIAL CREATIVE.',
    heroSubtext: 'TikTok Reels, Instagram Reels, Shorts, UGC ads, spokesperson hooks, and viral social imagery designed to beat creative ad fatigue.',
    description: 'Social algorithms reward fresh, engaging content. We empower social media teams and performance marketers with endless video variations, creator hooks, and striking visual posts.',
    clientNeed: 'Social media marketers and performance agencies need a constant stream of new video ad creatives to combat creative fatigue on Meta, TikTok, and YouTube.',
    whatVelnxaCreates: [
      'Authentic UGC Video Reviews & Unboxings',
      'Scrolling-Stopper Product Hooks & A/B Variations',
      'Short-Form Vertical Videos (9:16) with Dynamic Captions',
      'AI Spokesperson Video Updates & Product Demos',
      'High-Contrast Carousel Visuals & Memes'
    ],
    recommendedServices: [
      { title: 'AI UGC Video', slug: 'ai-ugc-video' },
      { title: 'AI Spokesperson Video', slug: 'ai-spokesperson-video' },
      { title: 'AI Product Photography', slug: 'ai-product-photography' }
    ],
    keyBenefits: [
      { title: 'Beat Creative Ad Fatigue', description: 'Test 10 video hook angles in the time it usually takes to shoot one video.' },
      { title: 'Native Platform Feel', description: 'Content designed specifically for vertical mobile viewing with word-by-word captions.' },
      { title: 'Scalable Content Production', description: 'Never run out of social media posts or paid ad assets again.' }
    ],
    portfolioCategories: ['UGC', 'Spokesperson', 'Product Video'],
    ctaLabel: 'Scale Social Creatives →'
  },

  'brand-campaigns': {
    slug: 'brand-campaigns',
    id: 'sol_04',
    title: 'Global Brand Campaigns',
    eyebrow: 'GLOBAL BRANDING',
    heroHeadline: 'TELL UNFORGETTABLE VISUAL STORIES.',
    heroSubtext: 'Integrated campaign photography, commercial video, multi-lingual spokesperson localization, and creative storytelling for flagship brands.',
    description: 'For brands scaling globally or establishing an iconic brand universe. We craft unified visual languages across video, photography, and interactive media.',
    clientNeed: 'Established brands require cohesive multi-asset visual campaigns across international markets with localized messaging and consistent creative direction.',
    whatVelnxaCreates: [
      'Integrated Multi-Channel Campaign Kits',
      'Multi-Lingual AI Spokesperson Presentations (100+ Languages)',
      'High-Fashion Editorial & Architectural Photography',
      'Brand Identity Visual Guides & Moodboards',
      'Hero Commercials & Brand Story Films'
    ],
    recommendedServices: [
      { title: 'AI Product Video', slug: 'ai-product-video' },
      { title: 'AI Product Photography', slug: 'ai-product-photography' },
      { title: 'AI Spokesperson Video', slug: 'ai-spokesperson-video' }
    ],
    keyBenefits: [
      { title: 'Global Multi-Lingual Reach', description: 'Deliver localized video campaigns in Spanish, Japanese, German, and Arabic effortlessly.' },
      { title: 'Unified Creative Direction', description: 'Ensure your brand aesthetic remains consistent across all international touchpoints.' },
      { title: 'Commercial Licensing Included', description: 'All master deliverables include full global commercial rights.' }
    ],
    portfolioCategories: ['Commercials', 'AI Photography', 'Spokesperson'],
    ctaLabel: 'Discuss Brand Campaign →'
  },

  'agencies': {
    slug: 'agencies',
    id: 'sol_05',
    title: 'Agency & White-Label Production',
    eyebrow: 'AGENCY PARTNERSHIP',
    heroHeadline: 'EXPAND YOUR AGENCY CAPABILITIES INSTANTLY.',
    heroSubtext: 'White-label AI video production, product photography, campaign assets, and creative support for marketing, ad, and design agencies.',
    description: 'Supercharge your agency’s production bandwidth. Offer high-end video commercials, 3D product renders, and AI photography to your clients under your own brand identity.',
    clientNeed: 'Agencies need fast, reliable, cost-effective visual production support to satisfy client demands without bloating internal overhead.',
    whatVelnxaCreates: [
      'White-Label AI Video Commercials & Social Ads',
      'High-Volume Product Photography & Retouching',
      'Client Concept Pitch Storyboards & Pre-Visualizations',
      'A/B Ad Creative Variations for Client Campaigns',
      'Dedicated Studio Support & Priority Timelines'
    ],
    recommendedServices: [
      { title: 'AI Product Video', slug: 'ai-product-video' },
      { title: 'AI Product Photography', slug: 'ai-product-photography' },
      { title: 'AI Image Editing', slug: 'ai-image-editing' }
    ],
    keyBenefits: [
      { title: 'Higher Agency Profit Margins', description: 'Deliver broadcast-grade visuals at a fraction of traditional production house costs.' },
      { title: 'Fast Client Pitch Turnarounds', description: 'Win client pitches by presenting fully realized 3D video storyboards in 48 hours.' },
      { title: 'Strict NDA & White-Label Confidentiality', description: 'We operate as your silent back-end production partner.' }
    ],
    portfolioCategories: ['Commercials', 'AI Photography', 'Product Video', 'Image Editing'],
    ctaLabel: 'Partner With Velnxa →'
  }
};
