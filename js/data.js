/* ==========================================================================
   TheBrandTactics — Site Content Data
   Central content store used by js/main.js to render dynamic sections.
   ========================================================================== */

const SITE_DATA = {

  pillars: [
    {
      index: "01",
      title: "Increase Market Reach",
      desc: "Expand visibility across search, paid networks, and social ecosystems."
    },
    {
      index: "02",
      title: "Find The Right Customers",
      desc: "Precision targeting and behavioral retargeting that capture high-intent buyers."
    },
    {
      index: "03",
      title: "Give Your Product The Right Pitch",
      desc: "Story-driven creatives, scripts, reels, and brand positioning built for recall."
    },
    {
      index: "04",
      title: "Accelerate Your Business",
      desc: "Full-lifecycle lead nurturing and month-on-month compounding growth."
    }
  ],

  services: [
    {
      index: "01",
      key: "branding",
      title: "Digital Branding",
      summary: "Organic authority and discovery engineering.",
      items: [
        {
          name: "Search Engine Optimization (SEO)",
          desc: "Deep technical website audits and organic growth strategies that drive qualified traffic and leads."
        },
        {
          name: "Search Engine Marketing (SEM)",
          desc: "High-intent search acquisition engineered to win amidst fierce market competition."
        },
        {
          name: "Influencer Marketing",
          desc: "Ideology- and budget-aligned creator selection that builds authentic brand authority."
        }
      ]
    },
    {
      index: "02",
      key: "paid-media",
      title: "Business Development & Paid Media",
      summary: "Revenue-engineered acquisition infrastructure.",
      items: [
        {
          name: "Google Ads & Paid Network",
          desc: "Full-suite execution across Search, Display, Smart, Discovery, Video, and Audio campaigns."
        },
        {
          name: "Email Marketing",
          desc: "Deliverability-first lifecycle campaigns engineered to bypass spam filters and convert in the primary inbox."
        },
        {
          name: "Lead Lifecycle Management",
          desc: "Stage-specific communication and nurturing frameworks that guide informed buyers to close."
        }
      ]
    },
    {
      index: "03",
      key: "strategy",
      title: "Digital Strategy Planning",
      summary: "The intelligence layer behind every channel.",
      items: [
        {
          name: "Competitive Analysis",
          desc: "Deep benchmarking of competitor topics, tactics, and channels to uncover whitespace opportunities."
        },
        {
          name: "Strategic Marketing",
          desc: "Integrated digital strategy serving as the unified foundation for all acquisition activities."
        },
        {
          name: "Behavioral Retargeting",
          desc: "Custom behavior-triggered ad sequences that recover bouncing visitors and convert leads into customers."
        }
      ]
    },
    {
      index: "04",
      key: "content",
      title: "Content Development",
      summary: "Narrative systems built to convert attention.",
      items: [
        {
          name: "Content Creation",
          desc: "Commercial script writing and visual storyboarding that dictate the flow and impact of video ads."
        },
        {
          name: "Content Generation",
          desc: "Research-backed, search-intent content answering what modern buyers investigate before purchasing."
        },
        {
          name: "Content Marketing",
          desc: "Multi-channel distribution across social media, search engines, and email to build trust and traffic."
        }
      ]
    },
    {
      index: "05",
      key: "creative",
      title: "Creation & Designing",
      summary: "Visual craft engineered for conversion.",
      items: [
        {
          name: "Website Development",
          desc: "Fast, responsive, dynamic websites built with modern engineering standards to keep visitors engaged."
        },
        {
          name: "Graphic Designing",
          desc: "Conversion-focused web design, social posts, and ad banners that command visual attention."
        },
        {
          name: "Video & Motion Graphics",
          desc: "High-retention motion design and brand storytelling that turn attention into long-term loyalty."
        }
      ]
    }
  ],

results: {
    ads: [
      {
        label: "High-Intent Scale Account",
        tag: "Search · Scale",
        metrics: [
          { v: "11.30%", l: "CTR" },
          { v: "11.7K", l: "Conversions" },
          { v: "4.65%", l: "Conv. Rate" },
          { v: "$238K", l: "Spend" }
        ],
        spark: [18, 28, 24, 46, 42, 61, 58, 76, 82, 95]
      },
      {
        label: "Volume Acquisition Account",
        tag: "Search · Display",
        metrics: [
          { v: "188K", l: "Clicks" },
          { v: "1.73M", l: "Impressions" },
          { v: "9.97K", l: "Conversions" },
          { v: "$144K", l: "Spend" }
        ],
        spark: [32, 30, 44, 52, 48, 60, 74, 70, 84, 88]
      },
      {
        label: "Direct-Response E-Commerce — Month 2",
        tag: "E-Commerce · Shopping",
        metrics: [
          { v: "417", l: "Purchases" },
          { v: "$23.16", l: "Cost / Conv." },
          { v: "5.71K", l: "Clicks" },
          { v: "$9.66K", l: "Spend" }
        ],
        spark: [22, 26, 38, 34, 48, 56, 52, 68, 78, 92]
      },
      {
        label: "Direct-Response E-Commerce — Month 1",
        tag: "E-Commerce · Shopping",
        metrics: [
          { v: "282.9", l: "Purchases" },
          { v: "$18.02", l: "Cost / Conv." },
          { v: "3.28K", l: "Clicks" },
          { v: "$5.1K", l: "Spend" }
        ],
        spark: [10, 14, 18, 30, 26, 36, 44, 42, 56, 68]
      }
    ],
    seo: [
      {
        label: "Property 01",
        tag: "90-Day GSC Snapshot",
        metrics: [
          { v: "19.6K", l: "Clicks" },
          { v: "501K", l: "Impressions" },
          { v: "3.9%", l: "Avg. CTR" }
        ],
        spark: [14, 24, 20, 32, 38, 46, 54, 68, 76, 94]
      },
      {
        label: "Property 02",
        tag: "90-Day GSC Snapshot",
        metrics: [
          { v: "17.0K", l: "Clicks" },
          { v: "507K", l: "Impressions" },
          { v: "3.3%", l: "Avg. CTR" }
        ],
        spark: [20, 22, 28, 36, 34, 48, 52, 60, 72, 84]
      },
      {
        label: "Property 03",
        tag: "90-Day GSC Snapshot",
        metrics: [
          { v: "4.39K", l: "Clicks" },
          { v: "165K", l: "Impressions" },
          { v: "2.7%", l: "Avg. CTR" }
        ],
        spark: [16, 14, 22, 26, 24, 34, 42, 40, 54, 66]
      },
      {
        label: "Property 04",
        tag: "90-Day GSC Snapshot",
        metrics: [
          { v: "1.31K", l: "Clicks" },
          { v: "33.4K", l: "Impressions" },
          { v: "3.9%", l: "Avg. CTR" },
          { v: "21.6", l: "Avg. Position" }
        ],
        spark: [12, 18, 26, 22, 30, 38, 36, 48, 52, 62]
      }
    ]
  },

  caseStudyFilters: ["All", "Luxury & Jewellery", "F&B & D2C", "Healthcare", "Hospitality", "Kids & Lifestyle"],

  caseStudies: [
    {
      id: "noorvyaa",
      name: "Noorvyaa",
      image: "assets/cases/noorvyaa.png", primaryService: "Social Media",
      handle: "@noorvyaa",
      site: "noorvyaa.com",
      category: "Luxury & Jewellery",
      tagline: "Luxury Lab-Grown Moissanite Jewellery",
      initials: "NV",
      palette: ["#5B1327", "#E5A93C"],
      overview: "Noorvyaa positions lab-grown moissanite as an ethical, design-forward alternative to traditional diamonds. We built a cohesive brand-to-commerce engine spanning product creative, festive campaigns, and conversion-ready storytelling.",
      deliverables: ["Product-led hero creative system", "Festive & offer campaign design", "Deep burgundy brand palette system", "Creator reels & educational carousels"],
      highlights: [
        "Product-led hero creatives across rings, pendants, and earrings",
        "Festive & offer campaigns engineered around key shopping moments",
        "Cohesive deep burgundy brand palette built for instant recall",
        "Creator reels & \"swipe to unlearn\" educational carousels"
      ]
    },
    {
      id: "cane-creme",
      name: "Cane Creme",
      image: "assets/cases/cane-creme.png", primaryService: "Full-Funnel Growth",
      handle: "@canecreme",
      site: "canecreme.co",
      category: "F&B & D2C",
      tagline: "Gelato & Better-For-You Snacking F&B",
      initials: "CC",
      palette: ["#143D2B", "#E5A93C"],
      overview: "Cane Creme set out to make indulgent snacking guilt-free. We anchored the brand around a #NoMoreGuilt positioning and built a full-funnel content engine across D2C and delivery platforms.",
      deliverables: ["#NoMoreGuilt brand positioning", "Hero product photography system", "Festive gift hamper campaigns", "Meme-led engagement creative"],
      highlights: [
        "#NoMoreGuilt positioning across D2C & delivery platforms",
        "Product hero shoots for chips, makhana pops, and cookies",
        "Festive gift hampers built for seasonal gifting demand",
        "Relatable meme-led engagement creatives, reviews & creator reels"
      ]
    },
    {
      id: "chahana",
      name: "Chahana Jewel Co",
      image: "assets/cases/chahana.png", primaryService: "Social Media",
      handle: "@chahanajewelco",
      site: "chahanajewelco.com",
      category: "Luxury & Jewellery",
      tagline: "Anti-Tarnish Fashion Jewellery",
      initials: "CJ",
      palette: ["#2B2140", "#E5A93C"],
      overview: "Chahana Jewel Co. needed a positioning that made \"anti-tarnish\" feel like everyday luxury. We built lifestyle-first content and a creator engine that turned durability into a style statement.",
      deliverables: ["Waterproof luxury positioning", "Lifestyle styling reel series", "Creator unboxing program", "Sub-brand (Vayosha) campaign support"],
      highlights: [
        "Waterproof, skin-friendly luxury positioning",
        "Lifestyle styling reels — \"Stack it. Style it. Own it.\"",
        "Creator unboxings & \"pack with me\" content",
        "Sub-brand Vayosha festive teasers, giveaways & offer posts"
      ]
    },
    {
      id: "karmanya",
      name: "Karmanya Ayurveda",
      image: "assets/cases/karmanya.png", primaryService: "Branding & Web",
      handle: "@karmanyaayurveda",
      site: "karmanyaayurveda.com",
      category: "Healthcare",
      tagline: "Healthcare & Holistic Wellness",
      initials: "KA",
      palette: ["#1C3B2E", "#E5A93C"],
      overview: "Karmanya Ayurveda required clinical credibility paired with approachable patient education. We engineered awareness campaigns and trust-building content around non-surgical treatment pathways.",
      deliverables: ["Treatment awareness campaign system", "Patient testimonial video series", "Educational trust-building carousels", "Seasonal condition-specific campaigns"],
      highlights: [
        "Non-surgical spine/joint care & women's health (PCOD/thyroid) focus",
        "Seasonal treatment awareness campaigns",
        "Patient testimonial & treatment-process videos",
        "Educational carousels building clinical trust"
      ]
    },
    {
      id: "avasaa",
      name: "Avasaa Stays",
      image: "assets/cases/avasaa.jpg", primaryService: "Social Media",
      handle: "@avasaastays",
      site: null,
      category: "Hospitality",
      tagline: "Boutique Hospitality & Café",
      initials: "AS",
      palette: ["#23303C", "#E5A93C"],
      overview: "Avasaa Stays is a boutique hospitality property built around scenic discovery. We produced trend-aligned content designed to convert scroll-stopping reels into direct bookings.",
      deliverables: ["Scenic reel production", "Destination discovery series", "Property showcase content", "Pinned drone reveal content"],
      highlights: [
        "Scenic reels with trend-aligned overlays",
        "Destination discovery content — \"Things to do in Jibhi\"",
        "Room/balcony/property showcases driving direct booking intent",
        "Pinned drone reveals for maximum first impression"
      ]
    },
    {
      id: "baby-aroosa",
      name: "Baby Aroosa",
      image: "assets/cases/baby-aroosa.jpg", primaryService: "Full-Funnel Growth",
      handle: "@babyaroosa",
      site: "babyaroosa.com",
      category: "Kids & Lifestyle",
      tagline: "Luxury Baby Clothing & Worldwide Shipping",
      initials: "BA",
      palette: ["#33243F", "#E5A93C"],
      followers: "126K+ Followers",
      overview: "Baby Aroosa ships luxury baby clothing worldwide. We scaled an engaged 126K+ community through founder-led storytelling and recurring viral engagement formats.",
      deliverables: ["Founder-led product reel series", "Viral engagement carousel formats", "UGC community engine", "Editorial product photography"],
      highlights: [
        "Founder-led product reels showcasing texture and use",
        "Viral engagement carousels (monthly Baby Name Generator)",
        "Tag-to-be-featured UGC community engine",
        "Soft editorial product photography"
      ]
    }
  ],

  creativeLab: [
    {
      title: "Seasonal D2C Product Launches",
      desc: "Artisan candle collection launch creative — scent-led storytelling built for seasonal gifting demand."
    },
    {
      title: "\"Jargon to Simple: Decoded For You\"",
      desc: "A marketing education & brand breakdown series turning complex growth concepts into scroll-stopping, shareable content."
    }
  ],

  industries: [
    {
      title: "E-Commerce & D2C",
      desc: "Full-funnel acquisition and retention systems engineered for repeat-purchase revenue and LTV growth.",
      icon: "shopping-bag"
    },
    {
      title: "Beauty & Lifestyle",
      desc: "10+ years of team expertise across enterprise and disruptive brands — NPD, consumer trends, and retail.",
      icon: "sparkles"
    },
    {
      title: "Hospitality",
      desc: "Direct-booking content engines that turn discovery scroll into confirmed reservations.",
      icon: "building-2"
    },
    {
      title: "Tourism",
      desc: "Destination storytelling and demand-generation campaigns built for high-intent travel planners.",
      icon: "compass"
    },
    {
      title: "Decor & Furniture",
      desc: "Visual-first commerce strategy that sells considered, high-ticket home purchases online.",
      icon: "armchair"
    },
    {
      title: "Education",
      desc: "Enrollment funnels and lead-nurture systems built for admissions and cohort-based growth.",
      icon: "graduation-cap"
    }
  ],

  process: [
    { index: "01", title: "Deep Business Audit", desc: "We dissect your funnel, channels, creative, and competitive landscape before recommending a single tactic." },
    { index: "02", title: "Custom Strategy Blueprint", desc: "A channel-prioritized growth roadmap built around your margins, market, and sales cycle — never a template." },
    { index: "03", title: "Full-Funnel Execution", desc: "Paid, organic, content, and web working as one coordinated system, not disconnected vendors." },
    { index: "04", title: "Compounding Optimization", desc: "Weekly data reviews and iterative testing that compound ROAS and brand equity month over month." }
  ],

  webEngineering: {
    standards: [
      { code: "01", label: "Core Web Vitals", detail: "Clean code, WebP assets & fast LCP" },
      { code: "02", label: "Custom Architecture", detail: "Next.js, Custom WordPress & Shopify" },
      { code: "03", label: "Conversion Systems", detail: "Gated funnels, dynamic carts & CRM routing" },
      { code: "04", label: "Global Ready", detail: "SEO schema, WCAG AA & mobile-first UX" }
    ],
    projects: [
      {
        id: "litadzmedia",
        index: "01",
        name: "Litadzmedia",
        domain: "litadzmedia.in",
        url: "https://litadzmedia.in/",
        sector: "AdTech & Performance Media",
        platform: "Enterprise B2B Web Platform",
        image: "assets/web/litadzmedia.png",
        accent: "#1E293B",
        summary: "Full-stack corporate web platform for a global performance, affiliate, and programmatic media company operating across India and the United States.",
        highlights: [
          "Structured 6-vertical service architecture with programmatic DSP/SSP infrastructure storytelling",
          "Dedicated product showcases for proprietary coupon platforms (Couponznation & Couponzinsider)",
          "Interactive service launcher, telemetry counters, and B2B strategy-call conversion flow"
        ],
        stack: ["Custom Web Architecture", "B2B Conversion UX", "Interactive Telemetry", "Technical SEO"]
      },
      {
        id: "aashrayhomes",
        index: "02",
        name: "Aashray Homes",
        domain: "aashrayhomes.net",
        url: "https://aashrayhomes.net/",
        sector: "Real Estate & Construction",
        platform: "Custom WordPress Engineering",
        image: "assets/web/aashrayhomes.png",
        accent: "#292524",
        summary: "High-speed real estate showcase and lead-capture platform for a legacy South Kolkata developer with 17+ delivered landmarks and active residential launches.",
        highlights: [
          "Gated PDF brochure unlock flow (Aashray Glory) and priority pre-launch registration (Aashray Aroma)",
          "Project-aware callback & site-visit forms paired with direct Call and WhatsApp lead routing",
          "Engineered for mobile ad traffic with fast asset loading and structured 17-project portfolio index"
        ],
        stack: ["Custom WordPress", "Gated PDF Funnel", "WhatsApp Lead Routing", "Mobile-First UX"]
      },
      {
        id: "canecreme",
        index: "03",
        name: "Cane Creme",
        domain: "canecreme.co",
        url: "https://canecreme.co/",
        sector: "D2C Food & Gifting",
        platform: "Custom Shopify Storefront",
        image: "assets/web/canecreme.png",
        accent: "#143D2B",
        summary: "Conversion-engineered D2C storefront for a raw-cane-sugar snacking and festive gifting brand shipping Pan-India with Razorpay checkout.",
        highlights: [
          "Slide-out cart drawer with dynamic free-shipping threshold bar (₹1,999+) and one-tap CREME30 promo copy",
          "Instant predictive product search, craving-based discovery filters, and first-order coupon capture",
          "Mobile-first merchandising built for high-AOV festive and corporate gift hampers"
        ],
        stack: ["Custom Shopify", "Predictive Search", "Conversion Cart Drawer", "Razorpay D2C"]
      }
    ]
  },

  serviceInterestOptions: ["Paid Ads", "SEO", "Social Media", "Branding & Web", "Full-Funnel Growth"],
  budgetOptions: ["< $2K / ₹1.5L", "$2K–$5K", "$5K–$15K", "$15K+"]
};
