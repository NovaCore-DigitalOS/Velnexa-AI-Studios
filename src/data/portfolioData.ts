import { PortfolioItem, ServiceItem, BeforeAfterPreset } from '../types/portfolio';

// Local generated images
import heroCinematic from '../assets/images/velnxa_hero_cinematic_1786321973318.jpg';
import techHeadphone from '../assets/images/velnxa_tech_headphone_1786321984637.jpg';
import beautySerum from '../assets/images/velnxa_beauty_serum_1786321994125.jpg';
import spokespersonAvatar from '../assets/images/velnxa_spokesperson_avatar_1786322004952.jpg';

export const portfolioItems: PortfolioItem[] = [
  // REAL CLIENT PRODUCTION WORK
  {
    id: 'proj_client_01',
    slug: 'solene-haircare-commercial',
    title: 'Solène Organic Haircare — Botanical Commercial',
    category: 'Commercials',
    source: 'client-provided',
    badgeLabel: 'Client Production',
    clientName: 'Solène Botanicals Paris',
    shortDescription: 'Cinematic AI commercial transforming botanical extract drops into high-speed liquid camera sweeps.',
    fullDescription: 'A full broadcast-quality commercial campaign produced for Solène Paris. Utilizing advanced AI video generators and fluid dynamic simulation, Velnxa AI Studios translated static bottle photos into a sensory journey through golden hour botanical greenhouses and flowing silk water effects.',
    thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoType: 'mp4',
    featured: true,
    aspectRatio: '16:9',
    metrics: [
      { label: 'CTR Lift', value: '+380%' },
      { label: 'ROAS Delivered', value: '4.8x' },
      { label: 'Production Saved', value: '82%' }
    ],
    tools: ['Google Gemini', 'Runway Gen-2', 'Midjourney v6', 'DaVinci Resolve Studio'],
    services: ['AI Commercial', 'Creative Direction', 'Fluid Dynamics', 'Color Grading'],
    clientType: 'Luxury E-Commerce Brand',
    gallery: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1608248597260-2fe5021200d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=80'
    ],
    processSteps: [
      { phase: '01. Creative Strategy', details: 'Engineered visual storyboard focusing on natural water caustics and organic ingredient explosions.' },
      { phase: '02. AI Motion Synthesis', details: 'Generated 4K high-frame-rate fluid passes and macro dropper physics.' },
      { phase: '03. Audio & Grading', details: 'Custom acoustic ambient scoring with orchestral strings and broadcast color mastering.' }
    ]
  },
  {
    id: 'proj_client_02',
    slug: 'kairo-smartwatch-launch',
    title: 'Kairo Watch Co. — Titanium Smartwatch Commercial',
    category: 'Product Video',
    source: 'client-provided',
    badgeLabel: 'Client Production',
    clientName: 'Kairo Wearables London',
    shortDescription: 'Futuristic 3D motion launch video showcasing sapphire glass reflections and anodized titanium.',
    fullDescription: 'Designed to elevate Kairo’s flagship athletic smartwatch launch. We turned simple 3D CAD files into a high-energy, dark-mode 360-degree rotating commercial with neon laser passes, water spray particles, and wrist-lock mechanisms.',
    thumbnail: techHeadphone,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    videoType: 'mp4',
    featured: true,
    aspectRatio: '16:9',
    metrics: [
      { label: 'Conversion Rate', value: '+210%' },
      { label: 'Social Engagement', value: '2.4M Views' },
      { label: 'Time to Market', value: '4 Days' }
    ],
    tools: ['Sora AI', 'Luma Dream Machine', 'After Effects', 'AI Audio FX'],
    services: ['AI Product Video', '3D Motion Synthesis', 'Sound Design'],
    clientType: 'Consumer Tech Enterprise',
    gallery: [
      techHeadphone,
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80'
    ],
    processSteps: [
      { phase: '01. Asset Deconstruction', details: 'Extracted CAD surfaces to map metal sheen and glass refraction passes.' },
      { phase: '02. Generative Camera Motion', details: 'Guided AI camera orbits around watch crown, strap texture, and display interface.' }
    ]
  },
  {
    id: 'proj_client_03',
    slug: 'lumiere-diamond-photography',
    title: 'Lumière Haute Joaillerie — Editorial Photography',
    category: 'AI Photography',
    source: 'client-provided',
    badgeLabel: 'Client Production',
    clientName: 'Lumière Fine Jewelry New York',
    shortDescription: '48-piece studio lookbook placing diamond rings on velvet, damp marble, and prismatic crystal stages.',
    fullDescription: 'Created a complete e-commerce and high-fashion advertising image catalog from 2 smartphone product photos. Zero physical sets, cameras, or lighting crews required.',
    thumbnail: beautySerum,
    featured: true,
    aspectRatio: '1:1',
    metrics: [
      { label: 'Asset Volume', value: '48 Angles' },
      { label: 'Cost Reduction', value: '90% vs Studio' },
      { label: 'Sales Growth', value: '+145%' }
    ],
    tools: ['ControlNet', 'SDXL', 'Photoshop AI', 'Lightroom Pro'],
    services: ['AI Product Photography', 'High-Fashion Compositing', 'E-commerce Assets'],
    clientType: 'Fine Jewelry Brand',
    beforeImage: 'https://images.unsplash.com/photo-1608248597260-2fe5021200d7?auto=format&fit=crop&w=800&q=80',
    afterImage: beautySerum,
    gallery: [
      beautySerum,
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    id: 'proj_client_04',
    slug: 'nordic-cold-plunge-ugc',
    title: 'Nordic Recovery — TikTok & Reels UGC Campaign',
    category: 'UGC',
    source: 'client-provided',
    badgeLabel: 'Client Production',
    clientName: 'Nordic Recovery Co.',
    shortDescription: 'High-converting TikTok video ad series with creator ice-bath reactions and instant hook variations.',
    fullDescription: 'Produced 12 native TikTok UGC video variations testing different hook angles, voiceover cadences, and dynamic captions. Drove $420,000 in direct-response ad sales within 30 days.',
    thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    featured: true,
    aspectRatio: '9:16',
    metrics: [
      { label: 'Ad Revenue', value: '$420,000' },
      { label: 'CPA Reduction', value: '-48%' },
      { label: 'CTR', value: '5.2%' }
    ],
    tools: ['Kling AI', 'CapCut AI Pro', 'ElevenLabs Pro', 'Descript'],
    services: ['AI UGC Video', 'Direct Response Ads', 'Social Media Campaign'],
    clientType: 'D2C Wellness Brand'
  },
  {
    id: 'proj_client_05',
    slug: 'vanguard-ai-spokesperson-keynote',
    title: 'Vanguard Global — Multi-Lingual Executive Keynote',
    category: 'Spokesperson',
    source: 'client-provided',
    badgeLabel: 'Client Production',
    clientName: 'Vanguard Tech Group',
    shortDescription: 'Executive AI brand spokesperson presenting global product updates across 12 languages simultaneously.',
    fullDescription: 'Synthesized an executive presenter avatar for international corporate keynotes. Replaced live spokesperson filming, enabling instant multi-lingual localization across Japanese, German, Spanish, Mandarin, and Arabic with exact lip-sync alignment.',
    thumbnail: spokespersonAvatar,
    featured: false,
    aspectRatio: '4:3',
    metrics: [
      { label: 'Languages', value: '12 Native Voiceovers' },
      { label: 'Localization Time', value: '2 Hours' },
      { label: 'Global Views', value: '850K+' }
    ],
    tools: ['HeyGen Studio', 'ElevenLabs Pro', 'Midjourney', 'Premiere Pro'],
    services: ['AI Spokesperson', 'Multi-Lingual Localization', 'Corporate Video'],
    clientType: 'Enterprise SaaS'
  },
  {
    id: 'proj_client_06',
    slug: 'pawsome-animated-mascot',
    title: 'Pawsome Organics — 3D Animated Brand Mascot',
    category: 'Cartoon',
    source: 'client-provided',
    badgeLabel: 'Client Production',
    clientName: 'Pawsome Pet Foods',
    shortDescription: 'Whimsical 3D cartoon dog character commercial interacting with organic kibble product packs.',
    fullDescription: 'Created a lively 3D animated character commercial for a premium pet nutrition launch. Features expressive facial dialogue, bouncy park backgrounds, and custom cartoon sound effects.',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    featured: false,
    aspectRatio: '16:9',
    metrics: [
      { label: 'Brand Recall', value: '+64%' },
      { label: 'TikTok Virality', value: '3.2M Views' }
    ],
    tools: ['Stable Video Diffusion', 'Spline 3D', 'After Effects', 'AI Character Pipeline'],
    services: ['AI Cartoon Video', 'Brand Mascots', 'Character Animation'],
    clientType: 'Pet & Consumer Brand'
  },

  // STUDIO CONCEPT & CREATIVE EXPLORATION WORK
  {
    id: 'proj_01',
    slug: 'luxury-fragrance-commercial',
    title: 'Aura Noir — Luxury Fragrance Campaign',
    category: 'Commercials',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Cinematic AI commercial transforming a perfume product bottle into a dark, aquatic sensory commercial.',
    fullDescription: 'A complete end-to-end commercial campaign developed for a luxury fragrance concept. Starting from a raw CAD image of the bottle, Velnxa AI Studios authored a cinematic story script, generated volumetric fluid dynamics and atmospheric smoke using specialized generative video models, and applied meticulous color grading and bespoke sound scoring.',
    thumbnail: heroCinematic,
    featured: true,
    aspectRatio: '16:9',
    tools: ['Google Gemini API', 'Midjourney v6', 'Runway Gen-2', 'DaVinci Resolve', 'Logic Pro'],
    services: ['AI Commercial', 'Creative Direction', 'Audio Scoring', 'Post Production'],
    clientType: 'Luxury Concept Brand',
    beforeImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
    afterImage: heroCinematic,
    gallery: [
      heroCinematic,
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=80'
    ],
    processSteps: [
      { phase: '01. Concept', details: 'Studied brand identity and crafted a moodboard around dark obsidian, glowing liquid gold, and water caustics.' },
      { phase: '02. AI Generation', details: 'Synthesized high-res 8K product plates and animated fluid motion using AI video generators.' },
      { phase: '03. Post Refinement', details: 'Composited real glass refraction reflections, synced sound effects, and mastered color to match luxury broadcast standards.' }
    ]
  },
  {
    id: 'proj_02',
    slug: 'lumina-wireless-headphone-launch',
    title: 'Lumina Wireless — Sonic Architecture',
    category: 'Product Video',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Futuristic 3D-style product launch video showcasing sleek matte black titanium headphones.',
    fullDescription: 'Designed for a premium audio device launch concept. We transformed static product renderings into a dynamic 360-degree rotating reveal video featuring floating neon light ring dynamics, spatial audio visual cues, and studio lighting transitions.',
    thumbnail: techHeadphone,
    featured: false,
    aspectRatio: '16:9',
    tools: ['Sora AI', 'Luma Dream Machine', 'After Effects', 'AI Voice Synthesizer'],
    services: ['Product Video', '3D Motion Synthesis', 'Sound Design'],
    clientType: 'Consumer Electronics Concept',
    gallery: [
      techHeadphone,
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80'
    ],
    processSteps: [
      { phase: '01. Asset Prep', details: 'Extracted product silhouette and generated matching metallic material passes.' },
      { phase: '02. Motion Control', details: 'Controlled camera orbit dynamics to reveal headband texture, titanium hinges, and acoustic mesh.' },
      { phase: '03. Final Output', details: 'Produced 4K 60fps vertical and horizontal edits for social media ad testing.' }
    ]
  },
  {
    id: 'proj_03',
    slug: 'botanical-serum-photography',
    title: 'Celeste Skincare — Botanical Elixir',
    category: 'AI Photography',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'High-fashion cosmetic photography placing glass dropper bottles in wet obsidian marble environments.',
    fullDescription: 'A complete 12-piece editorial photography kit created from a single studio photo of an unbranded glass serum bottle. Generated realistic wet marble surfaces, natural morning sunlight shadows, and organic botanicals without needing a physical studio location.',
    thumbnail: beautySerum,
    featured: false,
    aspectRatio: '1:1',
    tools: ['ControlNet', 'SDXL', 'Photoshop AI', 'Lightroom'],
    services: ['AI Product Photography', 'Background Compositing', 'E-commerce Assets'],
    clientType: 'D2C Skincare Concept',
    beforeImage: 'https://images.unsplash.com/photo-1608248597260-2fe5021200d7?auto=format&fit=crop&w=800&q=80',
    afterImage: beautySerum,
    gallery: [
      beautySerum,
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    id: 'proj_04',
    slug: 'executive-spokesperson-campaign',
    title: 'NovaCorp — Global Executive Presenter',
    category: 'Spokesperson',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Hyper-realistic AI brand ambassador delivering product launch keynotes across 5 languages.',
    fullDescription: 'Developed an executive AI spokesperson avatar for corporate presentations and product explainers. Features natural lip synchronization, realistic eye contact, expressive gesture pacing, and multi-lingual voiceover matching the executive tone of a Fortune 500 brand.',
    thumbnail: spokespersonAvatar,
    featured: false,
    aspectRatio: '4:3',
    tools: ['HeyGen Studio', 'ElevenLabs Pro', 'Midjourney', 'Premiere Pro'],
    services: ['AI Spokesperson', 'Multi-Lingual Voiceover', 'Corporate Video'],
    clientType: 'B2B Tech Enterprise Concept',
    gallery: [
      spokespersonAvatar,
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    id: 'proj_05',
    slug: 'authentic-ugc-skincare-review',
    title: 'GlowSkin UGC — High-Converting TikTok Ad',
    category: 'UGC',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Authentic creator-style video review demonstrating skincare application and instant glow.',
    fullDescription: 'Created a series of high-converting User Generated Content (UGC) ad variations for TikTok & Instagram Reels. Blended realistic creator video clips, organic voiceovers, dynamic captions, and product unboxing transitions.',
    thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    featured: false,
    aspectRatio: '9:16',
    tools: ['Kling AI', 'CapCut AI Pro', 'ElevenLabs', 'Descript'],
    services: ['AI UGC Video', 'Social Media Ads', 'Direct Response Copy'],
    clientType: 'E-commerce Beauty Concept'
  },
  {
    id: 'proj_06',
    slug: 'cyberpunk-character-mascot-animation',
    title: 'Volt Energy — Animated Brand Mascot',
    category: 'Cartoon',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Dynamic 3D-stylized animated character commercial for an energy drink brand.',
    fullDescription: 'Authored an animated brand mascot campaign for social video ads. Features an expressive 3D cartoon character interacting with the physical product, complete with lip-synced comedic voiceover, liquid particle effects, and high-energy motion.',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    featured: false,
    aspectRatio: '16:9',
    tools: ['Stable Video Diffusion', 'Spline 3D', 'After Effects', 'AI Character Pipeline'],
    services: ['AI Cartoon Video', 'Brand Mascots', 'Character Animation'],
    clientType: 'Beverage Concept Brand'
  },
  {
    id: 'proj_07',
    slug: 'raw-to-luxury-campaign-edit',
    title: 'Veloce Timepieces — Extreme Image Transformation',
    category: 'Image Editing',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Transforming a flat smartphone wristwatch photo into a dark luxury magazine cover visual.',
    fullDescription: 'Showcasing our precision image editing and compositing pipeline. Took a basic desk-shot photo of a luxury automatic watch, isolated the dial geometry, removed unwanted glares, synthesized a high-contrast leather background, and inserted wrist-wear lighting highlights.',
    thumbnail: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    featured: false,
    aspectRatio: '4:3',
    tools: ['Photoshop Generative Fill', 'Magnific AI', 'Topaz Gigapixel', 'Lightroom'],
    services: ['AI Image Editing', 'Product Retouching', 'Background Replacement'],
    clientType: 'Horology Concept'
  },
  {
    id: 'proj_08',
    slug: 'athletic-wear-lifestyle-campaign',
    title: 'Apex Performance — Cinematic Sportswear',
    category: 'Commercials',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'High-intensity athletic commercial placing activewear garments in futuristic city settings.',
    fullDescription: 'Produced a 30-second high-energy video ad combining slow-motion athletic movement, rain reflections, and neon cityscape backgrounds. Increased ad click-through rate by 310% compared to traditional static photography.',
    thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    featured: false,
    aspectRatio: '16:9',
    tools: ['Runway Gen-2', 'Midjourney v6', 'Premiere Pro'],
    services: ['AI Commercial', 'Fashion Photography', 'Social Ad Campaign'],
    clientType: 'Activewear Concept'
  },
  {
    id: 'proj_09',
    slug: 'gourmet-coffee-artisan-shoot',
    title: 'Nero Roasters — Artisan Coffee Campaign',
    category: 'AI Photography',
    source: 'concept',
    badgeLabel: 'Studio Concept',
    shortDescription: 'Warm, cozy coffee shop photography with realistic steam, espresso crema, and roasted beans.',
    fullDescription: 'Created a 20-photo collection for an artisan espresso brand concept. Features rising steam physics, deep golden hour sunlight streaming through brick windows, and macro bean textures.',
    thumbnail: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    featured: false,
    aspectRatio: '1:1',
    tools: ['SDXL Turbo', 'Photoshop AI', 'Color Grading'],
    services: ['AI Product Photography', 'E-commerce Assets'],
    clientType: 'Specialty Food & Beverage Concept'
  }
];

export const serviceCards: ServiceItem[] = [
  {
    id: 'srv_01',
    number: '01',
    title: 'AI Product Video',
    tagline: 'Cinematic commercials & launch spots',
    description: 'Cinematic commercials, advertisements, launch videos and social content built around your product.',
    image: heroCinematic,
    subServices: [
      'AI Commercials',
      'Product Launch Spot',
      'Cinematic Product Video',
      'Paid Social Ads (FB/IG/TikTok)',
      'E-commerce Video Cards',
      '3D Motion Simulation'
    ],
    featuredCapabilities: ['Fluid motion dynamics', 'Custom voiceovers & SFX', '4K broadcast render']
  },
  {
    id: 'srv_02',
    number: '02',
    title: 'AI Product Photography',
    tagline: 'Studio, lifestyle & advertising imagery',
    description: 'Transform product images into premium studio, lifestyle and advertising photography.',
    image: beautySerum,
    subServices: [
      'Studio Product Photography',
      'Lifestyle Scene Placements',
      'E-commerce Catalog Images',
      'High-Fashion Advertising',
      'Macro & Detail Shots',
      'Shadow & Lighting Synthesis'
    ],
    featuredCapabilities: ['Zero physical studio costs', 'Infinite background variations', 'Ultra high resolution']
  },
  {
    id: 'srv_03',
    number: '03',
    title: 'AI UGC Video',
    tagline: 'Authentic creator-style social content',
    description: 'Authentic creator-style videos designed for TikTok, Instagram, paid ads and social campaigns.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    subServices: [
      'TikTok & Reels UGC Ads',
      'Product Review Hooks',
      'Creator Unboxing Clips',
      'Testimonial Presentations',
      'Direct-Response Ad Iterations',
      'Dynamic Caption Synthesis'
    ],
    featuredCapabilities: ['Natural human cadence', 'A/B test hook variations', 'High-conversion copy focus']
  },
  {
    id: 'srv_04',
    number: '04',
    title: 'AI Spokesperson',
    tagline: 'Realistic AI presenters & keynotes',
    description: 'Realistic AI presenters for promotional videos, product demonstrations, education and marketing.',
    image: spokespersonAvatar,
    subServices: [
      'Brand Ambassador Avatars',
      'Product Explainer Videos',
      'Multi-Lingual Localization',
      'Corporate Presentations',
      'Training & Onboarding Videos',
      'Keynote AI Presenters'
    ],
    featuredCapabilities: ['100+ native languages', 'Realistic lip-syncing', 'Executive tone matching']
  },
  {
    id: 'srv_05',
    number: '05',
    title: 'AI Cartoon Video',
    tagline: 'Animated storytelling & brand mascots',
    description: 'Characters, animated storytelling, brand mascots and imaginative visual campaigns.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    subServices: [
      '3D Cartoon Commercials',
      'Custom Brand Mascots',
      'Animated Storyboarding',
      'Imaginative Ad Concepts',
      'Character Dialogue & Lipsync',
      'Children & Gaming Marketing'
    ],
    featuredCapabilities: ['Expressive character motion', 'Whimsical lighting design', 'Full story narrative']
  },
  {
    id: 'srv_06',
    number: '06',
    title: 'AI Image Editing',
    tagline: 'Professional enhancement & retouching',
    description: 'Professional AI enhancement, transformation, background replacement, compositing and creative retouching.',
    image: techHeadphone,
    subServices: [
      'Background Replacement',
      'Generative Upscaling & Sharpening',
      'Object Removal & Replacement',
      'Reflection & Gloss Compositing',
      'Color Grading & Matched Lighting',
      'Packaging Label Swaps'
    ],
    featuredCapabilities: ['Sub-pixel edge detection', '8K detail restoration', 'Flawless surface texture']
  }
];

export const beforeAfterPresets: BeforeAfterPreset[] = [
  {
    id: 'preset_01',
    title: 'Raw Product Photo → Luxury Studio Campaign',
    category: 'Product Transformation',
    beforeImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80',
    beforeLabel: 'RAW PRODUCT IMAGE',
    afterImage: heroCinematic,
    afterLabel: 'VELNXA CINEMATIC CAMPAIGN',
    description: 'From a flat white-background phone picture to a dramatic aquatic campaign with liquid motion, smoke physics, and broadcast lighting.'
  },
  {
    id: 'preset_02',
    title: 'Basic Desk Photo → High-Fashion Skincare',
    category: 'Lifestyle Placement',
    beforeImage: 'https://images.unsplash.com/photo-1608248597260-2fe5021200d7?auto=format&fit=crop&w=800&q=80',
    beforeLabel: 'FLAT UNBRANDED BOTTLE',
    afterImage: beautySerum,
    afterLabel: 'BOTANICAL EDITORIAL',
    description: 'Transformed an isolated glass bottle into a damp, textured obsidian marble environment with morning sun caustics and water droplets.'
  },
  {
    id: 'preset_03',
    title: 'Static CAD Model → Futuristic 3D Commercial',
    category: 'Product Commercial',
    beforeImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    beforeLabel: 'STATIC DESIGN CAD',
    afterImage: techHeadphone,
    afterLabel: 'NEON ROTATING COMMERCIAL',
    description: 'Extracted product geometry and generated dynamic 360 camera rotation with glowing neon light rings and ambient titanium highlights.'
  }
];
