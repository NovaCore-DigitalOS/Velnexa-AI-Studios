import { serviceCards } from './portfolioData';

export interface ServiceDetail {
  slug: string;
  id: string;
  title: string;
  eyebrow: string;
  heroHeadline: string;
  heroSubtext: string;
  description: string;
  iconName: string;
  deliverables: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  portfolioCategories: string[];
}

export const servicesData: Record<string, ServiceDetail> = {
  'ai-product-video': {
    slug: 'ai-product-video',
    id: 'srv_01',
    title: 'AI Product Video & Commercials',
    eyebrow: 'CINEMATIC VIDEO PRODUCTION',
    heroHeadline: 'TURN YOUR PRODUCT INTO A CINEMATIC CAMPAIGN.',
    heroSubtext: 'Create broadcast-quality product commercials, launch spots, 3D motion simulations, and high-converting paid social ads without traditional multi-week physical set costs.',
    description: 'We blend advanced generative video models with professional creative direction, cinema camera movement simulation, custom sound scoring, and color grading to produce compelling motion campaigns.',
    iconName: 'Video',
    deliverables: [
      '30s & 15s Broadcast Product Commercials',
      '360° Rotating 3D Product Reveals',
      'Social Media Ad Cuts (9:16, 16:9, 1:1)',
      'High-Energy Product Launch Videos',
      'Fluid Dynamics & Liquid Particle Simulations'
    ],
    capabilities: [
      {
        title: 'Cinematic Camera Dynamics',
        description: 'Simulate macro lens glides, orbital camera pans, slow-motion fluid dynamics, and dramatic lighting passes.'
      },
      {
        title: 'Fluid & Material Physics',
        description: 'Generate realistic liquid caustics, rising smoke, metallic reflections, and natural atmospheric depth.'
      },
      {
        title: 'Custom Audio & Sound Design',
        description: 'Bespoke audio scoring, impact SFX, foley sound layering, and studio voiceovers.'
      },
      {
        title: 'Multi-Format Export',
        description: 'Formatted and color-calibrated for TV broadcast, YouTube, Instagram Reels, TikTok, and web headers.'
      }
    ],
    process: [
      { step: '01', title: 'Product & CAD Analysis', description: 'We analyze your product geometry, brand aesthetic, and campaign goals to design the visual moodboard.' },
      { step: '02', title: 'Generative Video Pipeline', description: 'Using specialized video models, we generate high-fps motion passes, lighting dynamics, and atmospheric effects.' },
      { step: '03', title: 'Post-Production & Audio Sync', description: 'Color grading, motion stabilization, graphic overlays, sound scoring, and precision master exports.' }
    ],
    faqs: [
      {
        question: 'Do I need to send physical product samples?',
        answer: 'Usually high-resolution studio photos or 3D CAD files are sufficient for our generative pipelines. If physical samples are needed, we provide secure shipping instructions.'
      },
      {
        question: 'What video aspect ratios are included?',
        answer: 'All deliverables can be delivered in 16:9 widescreen, 9:16 vertical (for Reels/TikTok), and 1:1 square formats.'
      },
      {
        question: 'How fast is the turnaround?',
        answer: 'Standard commercial projects are delivered in 3-7 business days, with rush 48-hour delivery available.'
      }
    ],
    portfolioCategories: ['Commercials', 'Product Video']
  },

  'ai-product-photography': {
    slug: 'ai-product-photography',
    id: 'srv_02',
    title: 'AI Product Photography',
    eyebrow: 'STUDIO & LIFESTYLE IMAGERY',
    heroHeadline: 'ELEVATE YOUR PRODUCT INTO A LUXURY VISUAL ASSET.',
    heroSubtext: 'Transform raw product photos into high-fashion studio shots, organic lifestyle placements, and ultra-high-resolution e-commerce catalog imagery.',
    description: 'Eliminate expensive studio rentals, prop sourcing, and location weather delays. We place your product into impossible environments—from wet obsidian marble to sunlit architectural penthouses.',
    iconName: 'Camera',
    deliverables: [
      'High-Fashion Editorial Product Photography',
      'Lifestyle Scene Placements (Indoors & Outdoors)',
      'E-commerce Catalog White/Neutral Backgrounds',
      'Macro Texture & Ingredient Highlight Shots',
      'Social Media Image Kits (20+ Assets)'
    ],
    capabilities: [
      {
        title: 'Realistic Shadow & Lighting Control',
        description: 'Synthesize natural sunlight patterns, soft studio diffusers, and caustic glass reflections.'
      },
      {
        title: 'Infinite Scene Variations',
        description: 'Test dozens of background concepts—desert dunes, Icelandic glaciers, luxury marble—in minutes.'
      },
      {
        title: 'Sub-Pixel Edge Isolation',
        description: 'Precision product extraction preserving fine glass refractions, metal sheen, and label typography.'
      },
      {
        title: 'Commercial Print Resolution',
        description: 'Delivered in crisp 8K resolution ready for billboard prints, packaging, and digital storefronts.'
      }
    ],
    process: [
      { step: '01', title: 'Asset Ingestion', description: 'You provide basic product imagery. We isolate product geometry and retain brand labels with 100% accuracy.' },
      { step: '02', title: 'Environment Generation', description: 'We render tailored environmental scenes matching your target demographic and luxury positioning.' },
      { step: '03', title: 'Color Calibration', description: 'Professional retouching ensures color accuracy, surface sheen, and crisp contrast.' }
    ],
    faqs: [
      {
        question: 'Will my product labels remain 100% accurate?',
        answer: 'Yes! We use precision ControlNet and masking techniques so your logo, typography, and package design are preserved flawlessly.'
      },
      {
        question: 'Can I request specific seasonal or thematic backgrounds?',
        answer: 'Absolutely. We can generate holiday themes, minimalist studio sets, tropical resort settings, or futuristic environments.'
      }
    ],
    portfolioCategories: ['AI Photography', 'Image Editing']
  },

  'ai-ugc-video': {
    slug: 'ai-ugc-video',
    id: 'srv_03',
    title: 'AI UGC Video Production',
    eyebrow: 'AUTHENTIC SOCIAL CONTENT',
    heroHeadline: 'CREATOR CONTENT ENGINEERED FOR HIGH CONVERSION.',
    heroSubtext: 'Scale authentic user-generated content for TikTok, Instagram Reels, and YouTube Shorts without managing dozens of physical influencer shipments.',
    description: 'We produce natural, high-performing creator-style product reviews, unboxings, and problem-solution hooks that feel native to social feeds and drive direct response sales.',
    iconName: 'User',
    deliverables: [
      'TikTok & Reels Direct-Response Video Ads',
      'Hook A/B Test Variations (3-5 Hooks per campaign)',
      'Product Unboxing & First-Impression Reviews',
      'Dynamic On-Screen Captions & Emojis',
      'Organic Natural Voiceover Scripting'
    ],
    capabilities: [
      {
        title: 'Authentic Creator Cadence',
        description: 'Natural pacing, organic pauses, and conversational script structures that feel genuine.'
      },
      {
        title: 'Rapid Hook Iteration',
        description: 'Test 5 different 3-second opening hooks with the same body content to maximize ad ROI.'
      },
      {
        title: 'Trending Audio & Captions',
        description: 'Formatted with high-visibility word-by-word captions optimized for muted scrolling.'
      },
      {
        title: 'Diverse Demographic Styles',
        description: 'Select creator profiles tailored to your target age group, lifestyle, and brand persona.'
      }
    ],
    process: [
      { step: '01', title: 'Hook & Copywriting Strategy', description: 'We draft viral hook angles and direct-response scripts focused on buyer pain points.' },
      { step: '02', title: 'Generative UGC Assembly', description: 'Synthesize natural creator performances paired with dynamic product close-ups.' },
      { step: '03', title: 'Editing & Captions', description: 'Add sound triggers, native fonts, emojis, and call-to-action end cards.' }
    ],
    faqs: [
      {
        question: 'Why choose AI UGC over traditional influencer hires?',
        answer: 'Zero shipping delays, instant script revisions, cost savings of 70-80%, and ability to test dozens of hook variations simultaneously.'
      },
      {
        question: 'Are the videos compliant with ad platform guidelines?',
        answer: 'Yes, all assets are fully compliant for Meta Ads, TikTok Ads, YouTube Shorts, and Amazon Video ads.'
      }
    ],
    portfolioCategories: ['UGC', 'Spokesperson']
  },

  'ai-spokesperson-video': {
    slug: 'ai-spokesperson-video',
    id: 'srv_04',
    title: 'AI Spokesperson & Presenters',
    eyebrow: 'HYPER-REALISTIC AVATARS',
    heroHeadline: 'REALISTIC BRAND AMBASSADORS ACROSS 100+ LANGUAGES.',
    heroSubtext: 'Deploy professional AI presenters for corporate explainers, product keynotes, global training, and multi-lingual marketing campaigns.',
    description: 'Bring an executive or charismatic brand ambassador to your videos with natural lip synchronization, realistic eye movement, and tone-matched professional voiceovers.',
    iconName: 'Smile',
    deliverables: [
      'Executive & Brand Ambassador Video Keynotes',
      'Multi-Lingual Global Campaign Translations',
      'Interactive Product Explainer Videos',
      'Corporate Onboarding & Training Series',
      'Social Media Presenter Updates'
    ],
    capabilities: [
      {
        title: 'Seamless Lip Synchronization',
        description: 'Micro-expression mapping and natural lip articulation in sync with audio phonemes.'
      },
      {
        title: '100+ Language Localization',
        description: 'Translate spokesperson presentations into Spanish, French, German, Japanese, Mandarin, Arabic, and more.'
      },
      {
        title: 'Custom Avatar Training',
        description: 'Clone your founder or team executive into a reusable digital presenter avatar.'
      },
      {
        title: 'Dynamic Background Integration',
        description: 'Place spokesperson avatars inside modern glass offices, tech studios, or virtual stages.'
      }
    ],
    process: [
      { step: '01', title: 'Presenter & Script Selection', description: 'Choose your avatar appearance, wardrobe, tone of voice, and language requirements.' },
      { step: '02', title: 'Voice & Gesture Synthesis', description: 'Synthesize clear, natural audio with expressive gesture cadence.' },
      { step: '03', title: 'B-Roll & Graphics Integration', description: 'Layer in product closeups, motion graphics, screen recordings, and brand logos.' }
    ],
    faqs: [
      {
        question: 'Can we create an avatar of our real founder?',
        answer: 'Yes! With a 2-minute video recording, we can create a proprietary digital avatar of your founder or spokesperson.'
      },
      {
        question: 'How natural does the speech sound?',
        answer: 'We utilize state-of-the-art neural voice models with realistic breathing, inflection, and professional studio clarity.'
      }
    ],
    portfolioCategories: ['Spokesperson', 'Commercials']
  },

  'ai-cartoon-video': {
    slug: 'ai-cartoon-video',
    id: 'srv_05',
    title: 'AI Cartoon & Animated Video',
    eyebrow: 'IMAGINATIVE ANIMATION',
    heroHeadline: 'TURN PRODUCTS AND STORIES INTO VIBRANT ANIMATION.',
    heroSubtext: 'Craft custom 3D cartoon characters, brand mascots, animated storytelling, and playful promotional campaigns.',
    description: 'Capture attention with charming animated characters that interact with your products. Ideal for gaming, youth brands, consumer goods, and memorable social media ads.',
    iconName: 'Film',
    deliverables: [
      '3D Stylized Animated Commercials',
      'Proprietary Brand Mascot Design & Animation',
      'Animated Explainer & Storytelling Spots',
      'Playful Social Media Campaign Reels',
      'Character Dialogue & Voice Acting Clips'
    ],
    capabilities: [
      {
        title: '3D Character Stylization',
        description: 'From Pixar-inspired 3D aesthetics to anime and retro 2D cartoon artistic direction.'
      },
      {
        title: 'Product-Character Interaction',
        description: 'Characters unboxing, drinking, wearing, or demonstrating your physical product.'
      },
      {
        title: 'Whimsical World Building',
        description: 'Custom animated environments, magical particle effects, and vibrant color palettes.'
      },
      {
        title: 'Expressive Acting & Lipsync',
        description: 'Character dialogue mapped with emotional facial expressions and comedic timing.'
      }
    ],
    process: [
      { step: '01', title: 'Character Design & Storyboard', description: 'We sketch and generate 3D mascot concept art matching your brand tone.' },
      { step: '02', title: 'Animation & Scene Assembly', description: 'Render character motion, camera angles, and background environments.' },
      { step: '03', title: 'Voice & Sound Effects', description: 'Pair with playful voice talent, whimsical music tracks, and sound effects.' }
    ],
    faqs: [
      {
        question: 'Can we create a permanent mascot for our brand?',
        answer: 'Yes! We establish character turnarounds and consistent design assets so your mascot can star in future campaigns.'
      },
      {
        question: 'What animation styles are available?',
        answer: '3D animated movie style, claymation, stylized anime, papercraft, comic book, and flat 2D vector animation.'
      }
    ],
    portfolioCategories: ['Cartoon', 'Product Video']
  },

  'ai-image-editing': {
    slug: 'ai-image-editing',
    id: 'srv_06',
    title: 'AI Image Editing & Compositing',
    eyebrow: 'PRECISION RETOUCHING',
    heroHeadline: 'TRANSFORM ORDINARY PHOTOS INTO CAMPAIGN ASSETS.',
    heroSubtext: 'Generative upscaling, background replacement, object removal, lighting harmonization, and high-end commercial compositing.',
    description: 'Take low-resolution photos or basic desk pictures and upgrade them into high-definition catalog covers and advertising visuals with surgical precision.',
    iconName: 'ImageIcon',
    deliverables: [
      'Generative Background Replacement',
      '8K Generative Detail Upscaling & Restoration',
      'Complex Object Removal & Reflection Compositing',
      'Product Label & Packaging Swaps',
      'Color Match & Lighting Harmonization'
    ],
    capabilities: [
      {
        title: 'Generative Detail Restoration',
        description: 'Upscale low-resolution product photos up to 8K resolution without blur or pixelation.'
      },
      {
        title: 'Reflection & Shadow Synthesis',
        description: 'Reconstruct realistic glass reflections, ground shadows, and surface gloss.'
      },
      {
        title: 'Lighting & Color Match',
        description: 'Seamlessly integrate products into new lighting environments with matching color science.'
      },
      {
        title: 'Packaging & Art Updates',
        description: 'Swap labels, colors, and text on physical products without re-shooting.'
      }
    ],
    process: [
      { step: '01', title: 'Image Inspection & Masking', description: 'Analyze source image resolution, lighting angle, and isolate product boundaries.' },
      { step: '02', title: 'Generative Reconstruction', description: 'Synthesize new backgrounds, high-frequency details, and realistic shadows.' },
      { step: '03', title: 'Final Retouching', description: 'Hand-tune color balance, sharpness, contrast, and export campaign-ready files.' }
    ],
    faqs: [
      {
        question: 'Can you fix blurry or low-res product images?',
        answer: 'Yes! Our generative upscaling pipelines can restore sharpness, fine textures, and clean contrast from compressed files.'
      },
      {
        question: 'What file formats do you deliver?',
        answer: 'Layered PSD files, high-res TIFF, PNG with transparent background, and web-optimized WebP/JPEG.'
      }
    ],
    portfolioCategories: ['Image Editing', 'AI Photography']
  }
};
