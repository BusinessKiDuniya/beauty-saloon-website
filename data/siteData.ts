export * from "@/types";

export interface BusinessInfo {
  name: string;
  tagline: string;
  phone: string;
  displayPhone: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    state: string;
    zip: string;
    full: string;
  };
  bookingUrl: string;
  isBookingDisabled: boolean;
  hours: { day: string; hours: string; isOpen: boolean }[];
  socials: {
    instagram: string;
    facebook: string;
    youtube?: string;
    tiktok?: string;
  };
  sustainability: {
    partner: string;
    description: string;
    initiatives: string[];
  };
}

export const businessInfo: BusinessInfo = {
  name: "Demo Beauty Salon & Spa",
  tagline: "Sample Placeholder Salon • Beauty & Wellness",
  phone: "+918384067060",
  displayPhone: "8384067060",
  email: "hello@demosalon.example",
  address: {
    street: "100 Demo Street, Sample Area",
    suite: "Suite 101",
    city: "Sample City",
    state: "Demo State",
    zip: "000001",
    full: "100 Demo Street, Sample Area, Suite 101, Sample City, Demo State — 000001"
  },
  bookingUrl: "#",
  isBookingDisabled: true,
  hours: [
    { day: "Sunday", hours: "9:00 AM – 9:00 PM", isOpen: true },
    { day: "Monday", hours: "9:00 AM – 9:00 PM", isOpen: true },
    { day: "Tuesday", hours: "Closed", isOpen: false },
    { day: "Wednesday", hours: "9:00 AM – 9:00 PM", isOpen: true },
    { day: "Thursday", hours: "9:00 AM – 9:00 PM", isOpen: true },
    { day: "Friday", hours: "9:00 AM – 9:00 PM", isOpen: true },
    { day: "Saturday", hours: "9:00 AM – 9:00 PM", isOpen: true }
  ],
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com"
  },
  sustainability: {
    partner: "Sample Eco-Salon Collective",
    description:
      "Placeholder sustainability commitment: sorting, composting, and repurposing up to 95% of salon waste through certified recycling partners.",
    initiatives: [
      "Hair clippings composted into nutrient-rich organic soil enrichment",
      "Foils, colour tubes, and salon glass segregated and diverted from landfills",
      "Excess colour and rinse water filtered with low-impact botanical chemistry",
      "Clean, cruelty-free botanical product lines and non-toxic nail care"
    ]
  }
};

export interface ServiceItem {
  name: string;
  price: string;
  duration?: string;
  description: string;
  levels?: string; // Level 1 | 2 | 3 | 4 pricing if applicable
  note?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  philosophy: string;
  heroImage: string;
  featuredBadge?: string;
  serviceGroups: {
    name: string;
    description?: string;
    items: ServiceItem[];
  }[];
  productsUsed: string[];
  faqs: { question: string; answer: string }[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    slug: "hair",
    title: "Hair Services & Healing Colour",
    subtitle: "Custom Blonding, Balayage, Precision Cuts & Plant-Based Colour",
    description:
      "At Demo Salon, luminous hair begins with scalp and strand health. We formulate with ammonia-free botanical pigments and bond-building elixirs for rich, long-lasting dimension tailored to diverse hair textures.",
    philosophy:
      "We offer a transparent four-tier stylist pricing structure reflecting each artist's years of experience, academy training, and booking demand. Every stylist upholds identical standards of intentional, health-first care.",
    heroImage: "/images/demo-service-hair.svg",
    featuredBadge: "Signature Category",
    productsUsed: [
      "Botanical Colour Systems",
      "Ammonia-Free Healing Gloss",
      "Bhringraj & Amla Scalp Elixirs",
      "Plant-Derived Bond Builders",
      "Sulfate-Free Haircare"
    ],
    serviceGroups: [
      {
        name: "Hair Colour & Dimensional Blonding",
        description:
          "All highlighting services include gloss toner, bond protector, and deep conditioning masque. Prices reflect our 4-level stylist structure (Level 1 | Level 2 | Level 3 | Master Level 4).",
        items: [
          {
            name: "Root Colour Touch Up",
            price: "₹3,500+",
            levels: "₹3,500 | ₹3,900 | ₹4,300 | ₹4,800",
            duration: "90 min",
            description: "Seamless root maintenance and grey coverage using gentle botanical pigments."
          },
          {
            name: "Global Colour All Over",
            price: "₹5,200+",
            levels: "₹5,200 | ₹5,800 | ₹6,400 | ₹7,000",
            duration: "105 min",
            description: "Rich, luminous global colour from roots to ends with mirror-like botanical shine."
          },
          {
            name: "Gloss / Toning Ritual",
            price: "₹2,200",
            duration: "45 min",
            description: "Refreshes brassy tones, boosts warmth or coolness, and seals the hair cuticle."
          },
          {
            name: "Full Balayage / Dimensional Highlight",
            price: "₹9,500+",
            levels: "₹9,500 | ₹10,500 | ₹11,500 | ₹12,500",
            duration: "180 min",
            description:
              "Hand-painted dimensional caramel, mocha, or sun-lit blonde tailored to your complexion and natural growth pattern. Includes toner, bond protector, and deep masque."
          },
          {
            name: "Partial Balayage / Highlight",
            price: "₹7,500+",
            levels: "₹7,500 | ₹8,200 | ₹9,000 | ₹9,800",
            duration: "135 min",
            description: "Crown and face-framing lightness for effortless, low-maintenance dimension."
          },
          {
            name: "T-Section Highlight",
            price: "₹6,000+",
            levels: "₹6,000 | ₹6,500 | ₹7,000 | ₹7,500",
            duration: "105 min",
            description: "Targeted parting and hairline brightening between full balayage visits."
          },
          {
            name: "Face Frame Highlight",
            price: "₹4,800+",
            levels: "₹4,800 | ₹5,200 | ₹5,600 | ₹6,000",
            duration: "90 min",
            description: "Delicate ribbons around the facial contours for an instant luminous lift."
          },
          {
            name: "Lightener Retouch (< 1 inch)",
            price: "₹5,800+",
            levels: "₹5,800 | ₹6,200 | ₹6,600 | ₹7,000",
            duration: "120 min",
            description: "Controlled regrowth lift with bond protection, gloss toner, and scalp care."
          },
          {
            name: "Add-On Haircut with Highlight",
            price: "₹1,200+",
            levels: "₹1,200 | ₹1,400 | ₹1,600 | ₹1,800",
            duration: "30 min",
            description: "Precision cut combined seamlessly with any balayage or highlight service."
          },
          {
            name: "Add-On Root / Grey Coverage with Highlight",
            price: "₹2,400+",
            levels: "₹2,400 | ₹2,600 | ₹2,800 | ₹3,000",
            duration: "30 min",
            description: "Blends stubborn greys concurrently with dimensional foilayage."
          },
          {
            name: "Corrective Colour",
            price: "₹3,200 / hr",
            duration: "Consultation required",
            description: "Bespoke multi-step colour correction requiring a prior strand test and plan."
          }
        ]
      },
      {
        name: "Precision Haircuts",
        description: "Each haircut includes consultation, organic scalp wash, acupressure massage, and signature blowout.",
        items: [
          {
            name: "Women's / Customized Haircut",
            price: "₹1,800+",
            levels: "₹1,800 | ₹2,100 | ₹2,400 | ₹2,800",
            duration: "60 min",
            description: "Architectural cut tailored to natural density, wave pattern, and lifestyle."
          },
          {
            name: "Clipper & Scissor Haircut",
            price: "₹1,100+",
            levels: "₹1,100 | ₹1,300 | ₹1,500 | ₹1,700",
            duration: "45 min",
            description: "Clean tapered or faded cut with crisp scissor detailing and scalp rinse."
          },
          {
            name: "Kid's Haircut (Under 8)",
            price: "₹850+",
            levels: "₹850 | ₹950 | ₹1,050 | ₹1,200",
            duration: "30 min",
            description: "Gentle, patient haircut for little ones. Optional blowdry (+₹450) or fade (+₹300)."
          }
        ]
      },
      {
        name: "Styling, Keratin & Restorative Treatments",
        description: "Frizz-taming and moisture-restoring rituals built for humid and seasonal climates.",
        items: [
          {
            name: "Shampoo & Signature Blowout",
            price: "₹1,200+",
            levels: "₹1,200 | ₹1,400 | ₹1,600 | ₹1,800",
            duration: "45 min",
            description: "Botanical wash and scalp massage followed by a bouncy, polished blowdry."
          },
          {
            name: "Botanical Keratin Smoothing (Formaldehyde-Free)",
            price: "₹9,500+",
            levels: "₹9,500 | ₹10,500 | ₹11,500 | ₹12,500",
            duration: "150 min",
            description:
              "Fume-free smoothing ritual that tames frizz, seals the cuticle, and keeps hair sleek through humid seasons for up to 5 months."
          },
          {
            name: "Ayurvedic Deep Conditioning Masque",
            price: "₹1,500",
            duration: "20 min",
            description: "Warm bhringraj, hibiscus, and argan moisture bath for dry or colour-treated strands."
          },
          {
            name: "Bond Protector Add-On",
            price: "₹1,500",
            duration: "15 min",
            description: "Reinforces internal disulphide hair bonds during lifting or glossing."
          },
          {
            name: "Soft Waves or Glass Finish Styling",
            price: "₹1,200",
            duration: "30 min",
            description: "Hot-tool waves, festive curls, or sleek glass-hair finish."
          },
          {
            name: "Ethically Sourced Hair Extensions",
            price: "Custom",
            duration: "Free Consult",
            description: "Seamless tape-ins, micro-links, and custom halo extensions. Consultation required."
          }
        ]
      }
    ],
    faqs: [
      {
        question: "How does your 4-tier stylist pricing work?",
        answer:
          "Our 4-tier pricing (Level 1, Level 2, Level 3, Master Stylist Level 4) reflects each artist's years of experience, specialized training, and guest demand. Every Demo Salon stylist completes continuous education and upholds identical standards of care."
      },
      {
        question: "What makes your hair colour botanical and gentle?",
        answer:
          "We formulate with ammonia-free colour systems enriched with plant lipids and amino acids. Zero-waste sorting ensures excess colour tubes and foils are responsibly recycled."
      },
      {
        question: "Do balayage and highlight packages include toner and conditioning?",
        answer:
          "Yes! Unlike salons that add surprise charges at billing, all Demo Salon highlighting and balayage appointments include gloss toner, bond protector, and a restorative masque."
      }
    ]
  },
  {
    id: "skincare",
    slug: "skincare",
    title: "Holistic & Botanical Skincare",
    subtitle: "Dosha-Personalised Facials, Marma Therapy & Kansa Wand Rituals",
    description:
      "Skincare rooted in restorative botanical science and clean actives. We craft calm, barrier-repairing treatments using Gotu Kola, Sandalwood, Saffron, and organic Neem without harsh chemical stripping.",
    philosophy:
      "Rather than aggressive peels that sensitize skin, our facials calm, brighten, and fortify the moisture barrier. Every session begins with a personalised skin evaluation and integrates bronze Kansa wand lymphatic drainage.",
    heroImage: "/images/demo-service-skincare.svg",
    featuredBadge: "Botanical Ritual",
    productsUsed: [
      "Kumkumadi & Saffron Elixirs",
      "Cold-Pressed Neem & Vetiver",
      "Sacred Bronze Kansa Wands",
      "Gotu Kola & Sandalwood Packs"
    ],
    serviceGroups: [
      {
        name: "Botanical Facial Therapies",
        description: "Choose your ideal duration. Every treatment is customised to your skin constitution.",
        items: [
          {
            name: "Age Defying Firming Facial",
            price: "₹2,800 – ₹6,200",
            duration: "30 / 50 / 80 min",
            levels: "30 min: ₹2,800 | 50 min: ₹4,500 | 80 min: ₹6,200",
            description:
              "Reclaim skin elasticity with Gotu Kola and ashwagandha. Firms contours and smooths texture with focused acupressure and a restorative herbal masque."
          },
          {
            name: "Kumkumadi Brightening Glow Facial",
            price: "₹2,500 – ₹5,800",
            duration: "30 / 50 / 80 min",
            levels: "30 min: ₹2,500 | 50 min: ₹4,200 | 80 min: ₹5,800",
            description:
              "Deeply hydrates and restores luminous clarity using saffron-infused Kumkumadi botanicals and traditional bronze Kansa wand massage for natural lymphatic lift."
          },
          {
            name: "Intensive Healing Neem Facial",
            price: "₹2,500 – ₹5,800",
            duration: "30 / 50 / 80 min",
            levels: "30 min: ₹2,500 | 50 min: ₹4,200 | 80 min: ₹5,800",
            description:
              "Purify stressed or blemish-prone skin with organic Neem, tulsi, and cooling cucumber hydrosol to calm inflammation and restore balance."
          }
        ]
      }
    ],
    faqs: [
      {
        question: "Can I book a facial right before a special occasion?",
        answer:
          "Yes! Because our botanical rituals prioritise barrier nourishment and lymphatic drainage instead of harsh acid stripping, you leave with an immediate glow and zero redness."
      },
      {
        question: "What is a Dosha skin analysis?",
        answer:
          "Before your facial, we assess whether your skin shows dry/dehydrated, sensitive/warm, or oil-prone traits so we can blend custom oils, masques, and massage pressures."
      }
    ]
  },
  {
    id: "massage",
    slug: "massage",
    title: "Therapeutic & Spa Massage",
    subtitle: "Warm Herbal Oils, Relaxation, Deep Tissue & Prenatal Care",
    description:
      "Rooted in restorative wellness traditions that honour body, mind, and breath as one. Each massage uses slow-infused warm herbal oils to calm nervous system fatigue, release deep muscular knots, and restore vitality.",
    philosophy:
      "Delivered by certified spa bodywork specialists and trained maternal care therapists, our sessions blend rhythmic strokes, warm basalt stones, and botanical oils.",
    heroImage: "/images/demo-service-massage.svg",
    featuredBadge: "Restorative Bodywork",
    productsUsed: [
      "Herbal Joint & Muscle Oil",
      "Botanical Sesame Decoctions",
      "Organic Vetiver & Jasmine Aromatherapy",
      "Natural Basalt Warm Stones"
    ],
    serviceGroups: [
      {
        name: "Signature Massage Rituals",
        description: "Tailored pressures and directional strokes aligned with your comfort and tension areas.",
        items: [
          {
            name: "Signature Abhyanga Spa Massage",
            price: "₹4,800",
            duration: "75 min",
            description:
              "Customised to restore balance with warm herbal oils, rhythmic acupressure strokes, and your choice of dry brushing, scrub, or hot stones."
          },
          {
            name: "Swedish Relaxation Massage",
            price: "₹3,500 – ₹5,000",
            duration: "60 / 90 min",
            levels: "60 min: ₹3,500 | 90 min: ₹5,000",
            description:
              "Full-body gentle relaxation using long flowing strokes to soothe everyday work fatigue and improve circulation."
          },
          {
            name: "Therapeutic Deep Tissue",
            price: "₹4,000 – ₹5,600",
            duration: "60 / 90 min",
            levels: "60 min: ₹4,000 | 90 min: ₹5,600",
            description:
              "Targeted release for chronic neck, back, and shoulder stiffness caused by long commute and desk hours."
          },
          {
            name: "Prenatal Nurturing Massage",
            price: "₹3,800",
            duration: "50 min",
            description:
              "Gentle, bolster-supported massage for expectant mothers performed by a certified maternal care specialist to ease lower-back pressure and swelling."
          },
          {
            name: "Foot Bath & Bronze Bowl Reflexology",
            price: "₹1,800",
            duration: "30 min",
            description:
              "Warm herbal mineral soak followed by bronze bowl foot massage and reflexology."
          },
          {
            name: "Head, Neck & Shoulder Relief",
            price: "₹1,800",
            duration: "30 min",
            description:
              "Traditional warm-oil scalp massage paired with upper-back and neck tension release."
          }
        ]
      },
      {
        name: "Holistic Enhancements",
        description: "Enrich any massage session with targeted therapeutic upgrades (₹850 each).",
        items: [
          { name: "Warm Basalt Hot Stones", price: "₹850", description: "Melts deep muscle knots with soothing thermal warmth." },
          { name: "Herbal Infusion Oil", price: "₹850", description: "Botanical blend of warming herbs for sore joints and muscles." },
          { name: "Myofascial Cupping", price: "₹850", description: "Decompresses tight fascia and stimulates local circulation." },
          { name: "Herbal Healing Poultice", price: "₹850", description: "Steamed cotton bundles filled with turmeric, camphor, and warming herbs." },
          { name: "Exfoliating Sandalwood Sugar Scrub", price: "₹850", description: "Polishes back or feet with raw cane sugar and botanical oils." }
        ]
      }
    ],
    faqs: [
      {
        question: "Is prenatal massage safe across trimesters?",
        answer:
          "Yes. After the first trimester, our certified maternal care therapist uses supportive side-lying cushions and gentle, safe techniques tailored for both mother and baby."
      },
      {
        question: "What oils are used during spa bodywork?",
        answer:
          "We use slow-infused sesame, ashwagandha, ginger, and vetiver botanical oils warmed to body temperature to nourish joints and calm tension."
      }
    ]
  },
  {
    id: "nails",
    slug: "nails",
    title: "Clean & High-Performance Nails",
    subtitle: "9-Free Quick-Dry Polish, HEMA-Free Gel, Gel-X & Russian Cuticle Care",
    description:
      "A completely fume-free nail studio. We omit harsh monomer acrylics and dip powders to protect nail plate health and indoor air quality, using quick-dry 9-Free lacquers and 21-Free HEMA-free gels.",
    philosophy:
      "We pair non-toxic chemistry with meticulous Russian dry cuticle detailing, soft Gel-X extensions, and custom hand-painted nail artistry.",
    heroImage: "/images/demo-service-nails.svg",
    featuredBadge: "Clean Beauty Lounge",
    productsUsed: [
      "9-Free Quick-Dry Botanical Polish (Dries in 5 min)",
      "21-Free & HEMA-Free Clean Gel",
      "Soft Gel-X Full Coverage Tips",
      "Organic Cuticle & Paraffin Oils"
    ],
    serviceGroups: [
      {
        name: "Manicures & Extensions",
        description: "All manicures include shaping, gentle cuticle care, hand massage, and non-toxic finish.",
        items: [
          { name: "Manicure with 9-Free Quick-Dry Polish", price: "₹1,400", duration: "45 min", description: "Dries rock-hard in 5 minutes without UV light and wears chip-free up to 2–3 weeks." },
          { name: "Manicure with HEMA-Free Gel", price: "₹2,000", duration: "60 min", description: "Clean 21-Free gel cured under low-heat LED for mirror shine and zero plate damage." },
          { name: "Natural Nail Care Manicure (No Polish)", price: "₹1,100", duration: "40 min", description: "Precision shaping, cuticle detail, high-shine buffing, and botanical oil finish." },
          { name: "Full Gel-X Soft Extensions", price: "₹3,200", duration: "90 min", description: "Lightweight soak-off soft gel extensions with zero harsh chemical fumes." },
          { name: "Hard Gel Tips Russian Manicure", price: "₹3,800", duration: "105 min", description: "Precision Russian dry cuticle care paired with structured hard-gel sculpting." },
          { name: "Hard Gel Overlay / Fill", price: "₹3,000", duration: "90 min", description: "Maintenance fill and builder reinforcement for natural nail strength." },
          { name: "Junior Manicure (Under 10)", price: "₹750", duration: "30 min", description: "Gentle shaping and kid-safe non-toxic polish." }
        ]
      },
      {
        name: "Pedicures & Spa Rituals",
        description: "Hygienic, pipeless pedicure bowls with botanical foot soaks and therapeutic massage.",
        items: [
          { name: "Pedicure with Quick-Dry Polish", price: "₹1,800", duration: "50 min", description: "Herbal foot soak, scrub, heel smoothing, massage, and 5-minute quick-dry polish." },
          { name: "Pedicure with Clean Gel", price: "₹2,400", duration: "60 min", description: "Long-lasting, smudge-proof gel finish ready for open sandals immediately." },
          { name: "Natural Pedicure (No Polish)", price: "₹1,400", duration: "45 min", description: "Thorough grooming, exfoliation, foot massage, and natural buff." },
          { name: "Botanical Spa Pedicure Upgrade", price: "+₹900", duration: "+20 min", description: "Extended foot massage, scrub, warm paraffin wrap, and herbal oil." },
          { name: "Russian Cuticle Care Upgrade", price: "+₹600", duration: "+15 min", description: "Precision dry cuticle detailing for immaculate polish borders." },
          { name: "Warm Paraffin Moisture Upgrade", price: "+₹600", duration: "+15 min", description: "Deep warmth therapy for cracked heels and dry cuticles." }
        ]
      },
      {
        name: "Custom Hand-Painted Nail Art",
        description: "Bespoke minimalist, festive, and bridal designs by Artist Sample Four and Artist Sample Eight.",
        items: [
          { name: "Classic / Micro French Tips", price: "₹400", duration: "15 min", description: "Crisp classic, micro, or pastel French smile lines." },
          { name: "Cat Eye Magnetic Velvet", price: "₹250", duration: "10 min", description: "Dimensional magnetic shimmer effect." },
          { name: "Glazed Pearl / Chrome Dusting", price: "₹250", duration: "10 min", description: "Iridescent pearl, champagne, or rose-gold chrome finish." },
          { name: "Tier 1 Nail Art (1–2 Nails)", price: "₹250 – ₹450", duration: "15 min", description: "Minimalist accent lines, gold leaf, or delicate dots." },
          { name: "Tier 2 Nail Art (3–4 Nails)", price: "₹650", duration: "30 min", description: "Multiple botanical motifs, marbling, or textured foils." },
          { name: "Tier 3 Nail Art (Full Set)", price: "₹1,100", duration: "45 min", description: "Custom hand-painted artwork across all ten nails." },
          { name: "Tier 4 Bridal / Editorial Art", price: "₹1,600+", duration: "60+ min", description: "Intricate 3D accents, pearl embellishments, and multi-layered bridal artistry." }
        ]
      }
    ],
    faqs: [
      {
        question: "Why does Demo Salon avoid traditional monomer acrylics and dip powders?",
        answer:
          "Conventional acrylics and dip systems release harsh chemical fumes and require aggressive e-file thinning that weakens natural nails. Our 9-Free quick-dry polish, 21-Free HEMA-free gel, and soft Gel-X extensions keep both your nails and our air clean."
      },
      {
        question: "How quickly does the 9-Free polish dry?",
        answer:
          "It sets completely rock-hard in 5 minutes after top coat—with zero UV lamp required—so you can reach into your handbag without worrying about smudges."
      }
    ]
  },
  {
    id: "lashes-brows-waxing",
    slug: "lashes-brows-waxing",
    title: "Lashes, Eyebrows & Gentle Waxing",
    subtitle: "Faux Mink Extensions, Brow Lamination & Sensitive-Skin Waxing",
    description:
      "Frame your natural features with feather-light lash extensions, brow architecture, and soothing botanical waxing tailored for comfortable, low-redness results.",
    philosophy:
      "From subtle lash lifts to airy hybrid sets and sculpted brow lamination, our estheticians customise curl, length, and tone so you look effortlessly polished without daily mascara.",
    heroImage: "/images/demo-service-lashes.svg",
    featuredBadge: "Brow & Lash Studio",
    productsUsed: [
      "Ultra-Soft Faux Mink Lash Fibers",
      "Humidity-Balanced Sensitive Adhesives",
      "Chamomile & Azulene Gentle Waxes",
      "Botanical Vegetable Brow Tints"
    ],
    serviceGroups: [
      {
        name: "Lash Extensions & Lifts",
        description: "Featherweight lashes customised to your eye shape. (Sample Intro Offer available).",
        items: [
          { name: "Full Set Classic Lashes", price: "₹4,800", duration: "120 min", description: "One ultra-fine extension per natural lash for soft, everyday definition." },
          { name: "Full Set Hybrid Lashes", price: "₹5,800", duration: "135 min", description: "A wispy blend of classic strands and handmade volume fans for airy fullness." },
          { name: "Full Set Volume Lashes", price: "₹6,800", duration: "150 min", description: "Soft, lightweight handmade fans for plush, camera-ready depth." },
          { name: "Lash Fill (< 14 Days)", price: "₹2,400 – ₹2,900", duration: "60 min", levels: "Classic ₹2,400 | Hybrid ₹2,650 | Volume ₹2,900", description: "Two-week refresh to replace naturally shed lashes." },
          { name: "Lash Fill (< 21 Days)", price: "₹2,900 – ₹3,500", duration: "75 min", levels: "Classic ₹2,900 | Hybrid ₹3,200 | Volume ₹3,500", description: "Three-week maintenance fill to restore full density." },
          { name: "Lash Lift & Tint", price: "₹3,200", duration: "60 min", description: "Gently curls natural lashes upward with deep black tint lasting 6–8 weeks." },
          { name: "Lash Lift Only", price: "₹2,500", duration: "45 min", description: "Lifts and curls your natural lashes without extensions." },
          { name: "Lash Tint Only", price: "₹1,000", duration: "25 min", description: "Rich jet-black or espresso tint for natural lashes." },
          { name: "Gentle Lash Removal", price: "₹1,200", duration: "30 min", description: "Conditioning cream removal that protects natural lash roots." }
        ]
      },
      {
        name: "Eyebrows & Facial Grooming",
        description: "Balanced brow mapping to complement your natural bone structure.",
        items: [
          { name: "Brow Wax, Threading & Mapping", price: "₹850", duration: "20 min", description: "Precision brow shaping tailored to your facial symmetry." },
          { name: "Brow Tint", price: "₹950", duration: "20 min", description: "Soft botanical tint to add fullness to sparse brows." },
          { name: "Brow Lamination", price: "₹2,600", duration: "45 min", description: "Smooths and sets brow hairs into a fuller, brushed-up silhouette." },
          { name: "Brow Lamination & Tint", price: "₹3,400", duration: "60 min", description: "Complete brow transformation: lamination, shaping, and custom tint." },
          { name: "Upper Lip & Chin Gentle Wax", price: "₹450", duration: "15 min", description: "Quick, low-temperature soothing wax for delicate facial skin." }
        ]
      },
      {
        name: "Full Body Gentle Waxing",
        description: "Low-heat chamomile and aloe waxes formulated to minimise redness and ingrowns.",
        items: [
          { name: "Bikini Line", price: "₹1,100", duration: "25 min", description: "Neat, comfortable grooming along the bikini line." },
          { name: "Bikini Full", price: "₹1,500", duration: "35 min", description: "Clean front bikini waxing with calming aloe aftercare." },
          { name: "Brazilian Wax", price: "₹2,400", duration: "45 min", description: "Complete gentle waxing with soothing botanical post-care." },
          { name: "Underarms", price: "₹850", duration: "20 min", description: "Quick, comfortable underarm hard-wax service." },
          { name: "Half Arm / Full Arm", price: "₹1,200 / ₹1,800", duration: "30 / 45 min", description: "Smooth hair removal leaving skin soft and hydrated." },
          { name: "Half Leg / Full Leg", price: "₹1,500 / ₹2,500", duration: "45 / 60 min", description: "Silky finish with ingrown-preventing tea tree lotion." },
          { name: "Chest / Back Wax", price: "₹1,800 / ₹2,200", duration: "40 min", description: "Broad-area smoothing with calming botanical mist." }
        ]
      }
    ],
    faqs: [
      {
        question: "How long should hair growth be before waxing?",
        answer:
          "About 1/4 inch (roughly the length of a grain of rice), usually 2 to 3 weeks after shaving, gives our low-heat wax the cleanest grip."
      },
      {
        question: "How do lash extensions hold up in humid weather?",
        answer:
          "We cure with humidity-calibrated, low-fume adhesives. Avoid steam for the first 24 hours, brush daily with a clean spoolie, and stick to oil-free cleansers."
      }
    ]
  },
  {
    id: "makeup",
    slug: "makeup",
    title: "Professional Makeup Artistry & Lessons",
    subtitle: "Luminous Event Makeup, Bridal Looks & Hands-On Education",
    description:
      "Skin-first makeup designed to celebrate natural undertones and features rather than masking them—from effortless cocktail glam to 1-on-1 personal artistry lessons.",
    philosophy:
      "Whether you are attending a celebration, reception, or editorial shoot, we build breathable, long-wear coverage that photographs beautifully without caking or flashback.",
    heroImage: "/images/demo-service-makeup.svg",
    featuredBadge: "Artistry Studio",
    productsUsed: [
      "Undertone-True Clean Foundations",
      "Hypoallergenic Mineral Pigments",
      "Humidity-Proof Setting Mists",
      "Weightless Silk Lash Strips"
    ],
    serviceGroups: [
      {
        name: "Application Services",
        description: "Luminous, long-wear applications for celebrations, milestones, and photography.",
        items: [
          { name: "Full Occasion / Party Makeup", price: "₹6,500", duration: "60 min", description: "Polished, skin-like finish tailored to your outfit, lighting, and undertone." },
          { name: "Bridal Makeup (In-Salon)", price: "₹18,000", duration: "90 min", description: "Long-wear bridal artistry crafted to stay radiant through ceremonies and receptions." },
          { name: "Junior / Guest Touch-Up", price: "₹2,200", duration: "30 min", description: "Light, age-appropriate shimmer and lip tint for younger guests." },
          { name: "Add-On Custom Strip Lashes", price: "₹850", duration: "15 min", description: "Weightless faux-mink strip lashes trimmed to your eye shape." }
        ]
      },
      {
        name: "Personalised Makeup Lessons",
        description: "Hands-on 1-on-1 coaching covering undertone matching, brush technique, and everyday speed.",
        items: [
          { name: "60-Minute Lesson (2 Techniques)", price: "₹3,800", duration: "60 min", description: "Master two essentials such as seamless under-eye concealing and effortless daily brow/lip balance." },
          { name: "90-Minute Lesson (3 Techniques)", price: "₹5,200", duration: "90 min", description: "Learn complexion prep, soft smokey kohl placement, and sculpted blush draping." },
          { name: "120-Minute Masterclass (Full Face)", price: "₹6,800", duration: "120 min", description: "Complete day-to-evening masterclass including a personalised audit of your own makeup kit." }
        ]
      }
    ],
    faqs: [
      {
        question: "Should I bring my own makeup bag to a lesson?",
        answer:
          "Yes! Bring the products and brushes you already own so we can audit your shades, show you how to use them effectively, and recommend only genuine gaps."
      }
    ]
  },
  {
    id: "bridal",
    slug: "bridal",
    title: "Bridal Experience & Wedding Packages",
    subtitle: "Complete Bridal Hair, Draping, Makeup, Pre-Wedding Spa & Travel",
    description:
      "Serene, punctual wedding beauty packages in Sample City and nearby venues. We handle bridal hair, floral styling, draping, and pre-wedding botanical glow rituals.",
    philosophy:
      "Host your bridal party in our private suite or invite our senior artists on-location to your wedding venue. Every timeline is planned down to the minute for a calm, joyful morning.",
    heroImage: "/images/demo-service-bridal.svg",
    featuredBadge: "Luxury Wedding Packages",
    productsUsed: [
      "Humidity-Proof Long-Wear Makeup",
      "Fresh Floral & Hairpin Styling",
      "Pre-Bridal Botanical Skincare",
      "Faux Mink Hybrid Lashes"
    ],
    serviceGroups: [
      {
        name: "Curated Bridal Packages",
        description: "Thoughtful beauty journeys from pre-bridal prep to reception night.",
        items: [
          {
            name: "Wedding Day Glow (Hair + Makeup + Draping)",
            price: "₹22,000 (+₹4,500 for bride)",
            duration: "Day-of priority",
            description: "Signature bridal hairstyle with floral placement, draping, and high-definition bridal makeup."
          },
          {
            name: "Renew & Relax Pre-Wedding Spa",
            price: "₹7,500 (Value: ₹8,700 • Save ₹1,200)",
            duration: "120 min",
            description: "Calm wedding-week nerves with a 60-Min Kumkumadi Glow Facial + 60-Min Aromatherapy Relaxation Massage."
          },
          {
            name: "Honeymoon Prep Package",
            price: "₹9,800 (Value: ₹11,300 • Save ₹1,500)",
            duration: "150 min",
            description: "Brow Shaping + Upper Lip + Underarms + Bikini Wax + Hybrid Lash Extensions."
          },
          {
            name: "The Complete Demo Salon Bridal Experience",
            price: "₹34,000 (Value: ₹38,000 • Save ₹4,000)",
            duration: "Multi-day journey",
            description:
              "Complete bridal prep: Bridal Hair, Draping & Makeup + 60-min Massage + 60-min Glow Facial + Full Waxing + Hybrid Lash Extensions + Gel Manicure & Spa Pedicure."
          }
        ]
      },
      {
        name: "Bridal À La Carte & Enhancements",
        description: "Custom previews and add-ons for brides and wedding guests.",
        items: [
          { name: "Bridal Trial Hairstyle & Draping", price: "₹4,500", duration: "75 min", description: "Preview bun, waves, and floral styling before the wedding." },
          { name: "Bridal Trial Makeup", price: "₹5,500", duration: "75 min", description: "Full complexion and eye preview tailored to your bridal attire." },
          { name: "Volume Lash Extension Upgrade", price: "+₹2,000", description: "Upgrade pre-wedding lash set to airy handmade volume fans." },
          { name: "Extend Massage or Facial to 90 Min", price: "+₹1,600", description: "Deepen pre-wedding relaxation with extra treatment time." }
        ]
      }
    ],
    faqs: [
      {
        question: "Does your bridal team travel to wedding venues?",
        answer:
          "Yes! In addition to our private bridal suite in Sample Area, our senior team travels across Sample City and surrounding destination venues upon request."
      },
      {
        question: "How early should I reserve my wedding dates?",
        answer:
          "We recommend booking 3 to 6 months ahead for peak wedding dates, with trials scheduled 4 to 6 weeks before the ceremony."
      }
    ]
  }
];

export interface SalonPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  tagline: string;
  description: string;
  monthlyInclusions: string[];
  memberPerks: string[];
  rolloverPolicy: string;
  upgradeOptions: string[];
  recommendedFor: string;
}

export type PranaPlan = SalonPlan;

export const salonPlans: SalonPlan[] = [
  {
    id: "essential-glow",
    name: "Essential Glow Plan",
    price: "₹4,500",
    period: "per month",
    badge: "Most Popular",
    tagline: "Monthly restorative rituals to keep hair, skin, and nails thriving.",
    description:
      "Built for effortless, consistent self-care. Choose one core salon or spa ritual each month and enjoy member savings on retail and extra visits.",
    monthlyInclusions: [
      "Choice of ONE monthly core service:",
      "• 60-Minute Swedish Relaxation Massage",
      "• 50-Minute Custom Botanical Facial (Age-Defying, Kumkumadi, or Neem)",
      "• 9-Free Quick-Dry Manicure & Pedicure Duo",
      "• Bi-weekly Classic Lash Fill",
      "• Precision Haircut & Conditioning Blowout"
    ],
    memberPerks: [
      "10% off all botanical retail products in our boutique",
      "10% off any additional salon services booked during the month",
      "Unused monthly treatments roll over as long as membership is active",
      "Gift 1 rollover credit per year to a friend or family member",
      "Priority weekend and seasonal appointment slots"
    ],
    rolloverPolicy:
      "Never lose a ritual. If a month gets busy, unused service credits roll over automatically without expiry while your plan is active.",
    upgradeOptions: [
      "Upgrade to Deep Tissue or 75-min Signature Massage: +₹1,000",
      "Upgrade to Gel-X or Hard Gel Nails: +₹1,000",
      "Upgrade to Hybrid / Volume Lash Fill: +₹600–₹1,000"
    ],
    recommendedFor:
      "Guests committed to calm monthly wellness, glowing skin maintenance, and consistent stress relief."
  },
  {
    id: "radiance-deluxe",
    name: "Radiance Deluxe Plan",
    price: "₹6,800",
    period: "per month",
    badge: "Ultimate Wellness",
    tagline: "Expanded, multi-category luxury care with generous VIP privileges.",
    description:
      "Our flagship membership offering extended 75–80 minute botanical rituals, colour touch-ups, Russian gel nails, and higher-tier lash care.",
    monthlyInclusions: [
      "Choice of ONE premier deluxe service each month:",
      "• 75-Minute Signature Massage with warm herbal oils & enhancement",
      "• 80-Minute Age Defying or Kumkumadi Facial with Kansa wand therapy",
      "• HEMA-Free Gel Manicure + Botanical Spa Pedicure Upgrade",
      "• Hybrid or Volume Lash Fill",
      "• Root Colour Touch-Up with Botanical Gloss & Scalp Treatment"
    ],
    memberPerks: [
      "15% off all boutique haircare and botanical skincare products",
      "15% off all additional services and enhancements",
      "Complimentary birthday ritual upgrade during your birth month",
      "Unused credits roll over indefinitely while active",
      "Transfer up to 2 unused credits per year to loved ones",
      "Priority concierge scheduling and welcome herbal elixir bar"
    ],
    rolloverPolicy:
      "All monthly credits accumulate seamlessly and never expire while your membership remains active.",
    upgradeOptions: [
      "Upgrade to 90-Minute Therapeutic Deep Tissue: +₹1,000",
      "Tier 3 / Tier 4 Custom Nail Art: +₹750",
      "Haircut add-on with colour service: +₹1,200"
    ],
    recommendedFor:
      "Guests who enjoy comprehensive multi-category rituals and maximum value on colour, skincare, and spa care."
  }
];

export const pranaPlans = salonPlans;

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  levelTitle: string;
  bio: string;
  specialties: string[];
  instagramHandle: string;
  instagramUrl: string;
  image: string;
  bookingUrl: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "stylist-sample-one",
    name: "Stylist Sample One",
    role: "Founder & Master Hair Stylist",
    levelTitle: "Master Stylist Level 4 (Sample)",
    bio: "Sample placeholder bio: began hair artistry training in 2013 and completed advanced precision cutting and colour residencies before founding Demo Salon in Sample City to unite architectural hair design with fume-free botanical care.",
    specialties: [
      "Lived-In Balayage",
      "Corrective Colour",
      "Precision Layered Cutting",
      "Botanical Scalp Care",
      "Sustainable Salon Leadership"
    ],
    instagramHandle: "@stylist.sample1",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-hair.svg",
    bookingUrl: "#"
  },
  {
    id: "specialist-sample-two",
    name: "Specialist Sample Two",
    role: "Lead Esthetician & Lash Artist",
    levelTitle: "Esthetician & Lash Specialist (Sample)",
    bio: "Sample placeholder bio: trained in holistic skin aesthetics and lash artistry, specialising in feather-light faux mink lash sets, brow lamination, and gentle botanical facials.",
    specialties: [
      "Faux Mink Lash Extensions",
      "Lash Lifts & Tints",
      "Brow Lamination & Mapping",
      "Gentle Body Waxing",
      "Botanical Facials"
    ],
    instagramHandle: "@esthetician.sample2",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-skin.svg",
    bookingUrl: "#"
  },
  {
    id: "stylist-sample-three",
    name: "Stylist Sample Three",
    role: "Senior Hair Colorist & Stylist",
    levelTitle: "Hair Stylist Level 2 (Sample)",
    bio: "Sample placeholder bio: brings 6+ years of salon artistry in lived-in caramel balayage, dimensional brunettes, gloss toning, textured layers, and crisp scissor tailoring.",
    specialties: [
      "Caramel & Honey Balayage",
      "Colour Correction",
      "Long Layered Haircuts",
      "Clipper & Fade Detailing",
      "Gloss Toning"
    ],
    instagramHandle: "@colorist.sample3",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-hair.svg",
    bookingUrl: "#"
  },
  {
    id: "artist-sample-four",
    name: "Artist Sample Four",
    role: "Nail Artist & Care Specialist",
    levelTitle: "Clean Nail & Cuticle Specialist (Sample)",
    bio: "Sample placeholder bio: passionate about fume-free nail wellness, specialising in meticulous Russian dry cuticle care, 5-minute 9-Free manicures, and delicate bridal nail sets.",
    specialties: [
      "Natural Nail Health",
      "9-Free Quick-Dry Polish",
      "HEMA-Free Gel",
      "Bridal Nail Sets",
      "Botanical Spa Pedicures"
    ],
    instagramHandle: "@nails.sample4",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-nails.svg",
    bookingUrl: "#"
  },
  {
    id: "specialist-sample-five",
    name: "Specialist Sample Five",
    role: "Skincare Specialist & Stylist",
    levelTitle: "Skincare Specialist, Level 1 (Sample)",
    bio: "Sample placeholder bio: pairs modern cosmetology with calming botanical facial rituals, bouncy signature blowouts, effortless everyday haircuts, and soothing clarifying facials.",
    specialties: [
      "Botanical Skincare",
      "Signature Blowouts",
      "Custom Haircuts",
      "Clarifying Facials"
    ],
    instagramHandle: "@skincare.sample5",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-skin.svg",
    bookingUrl: "#"
  },
  {
    id: "therapist-sample-six",
    name: "Therapist Sample Six",
    role: "Spa Bodywork & Maternal Therapist",
    levelTitle: "Certified Spa & Prenatal Specialist (Sample)",
    bio: "Sample placeholder bio: with 8+ years of spa bodywork experience, customises every relaxation, deep tissue, and prenatal bolster session using warm botanical oils and acupressure.",
    specialties: [
      "Signature Spa Massage",
      "Prenatal & Postnatal Care",
      "Deep Tissue Therapy",
      "Myofascial Cupping",
      "Bronze Bowl Reflexology"
    ],
    instagramHandle: "@spa.sample6",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-spa.svg",
    bookingUrl: "#"
  },
  {
    id: "stylist-sample-seven",
    name: "Stylist Sample Seven",
    role: "Senior Hair Stylist & Bridal Expert",
    levelTitle: "Hair Stylist Level 3 (Sample Senior)",
    bio: "Sample placeholder bio: nearly two decades in salon styling, blending classic botanical haircare with architectural cuts, grey-blending colour, and intricate bridal styling.",
    specialties: [
      "Lived-In Colour",
      "Grey Blending",
      "Bridal Hair & Draping",
      "Precision Cuts",
      "Botanical Hair Rituals"
    ],
    instagramHandle: "@bridal.sample7",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-hair.svg",
    bookingUrl: "#"
  },
  {
    id: "artist-sample-eight",
    name: "Artist Sample Eight",
    role: "Master Nail Art & Gel-X Specialist",
    levelTitle: "Gel-X & Nail Art Specialist (Sample)",
    bio: "Sample placeholder bio: brings sensory-friendly, unhurried hospitality and editorial precision to custom Gel-X extensions, chrome finishes, and hand-painted 3D nail art.",
    specialties: [
      "Soft Gel-X Extensions",
      "Hand-Painted Nail Art",
      "3D Bridal & Festive Nails",
      "Sensory-Inclusive Visits"
    ],
    instagramHandle: "@nailart.sample8",
    instagramUrl: "https://instagram.com",
    image: "/images/demo-avatar-nails.svg",
    bookingUrl: "#"
  }
];

export interface ClientReview {
  id: string;
  author: string;
  service: string;
  text: string;
  rating: number;
  providerMentioned?: string;
}

export const clientReviews: ClientReview[] = [
  {
    id: "review-1",
    author: "Client Sample A",
    service: "Colour Correction & Caramel Balayage",
    rating: 5,
    providerMentioned: "Stylist Sample Three",
    text: "Sample review: I walked in worried about uneven previous dye, and Stylist Sample Three transformed my hair in a single session. The warm caramel balayage looks effortless and there were zero surprise charges at checkout."
  },
  {
    id: "review-2",
    author: "Client Sample B",
    service: "Precision Cut & Botanical Colour",
    rating: 5,
    providerMentioned: "Stylist Sample One",
    text: "Sample review: Stylist Sample One really listens to how your hair behaves before picking up scissors. My layered cut still falls gracefully two months later, and the ammonia-free colour smells gentle instead of harsh."
  },
  {
    id: "review-3",
    author: "Client Sample C",
    service: "Bridal Nails & HEMA-Free Gel",
    rating: 5,
    providerMentioned: "Artist Sample Four",
    text: "Sample review: Artist Sample Four did my event nails and they stayed immaculate through every celebration! The studio has zero acrylic fumes, and the dry cuticle detailing made my hands look photo-ready."
  },
  {
    id: "review-4",
    author: "Client Sample D",
    service: "9-Free Quick-Dry Manicure & Pedicure",
    rating: 5,
    providerMentioned: "Sample Nail Care Team",
    text: "Sample review: Loved trying the 5-minute quick-dry polish at Demo Salon. No UV lamp, zero chemical smell, and it lasted over two weeks without chipping. The herbal welcome tea makes it feel like a retreat."
  },
  {
    id: "review-5",
    author: "Client Sample E",
    service: "Spa Massage & Glow Facial",
    rating: 5,
    providerMentioned: "Therapist Sample Six",
    text: "Sample review: Therapist Sample Six's warm herbal oil massage melted weeks of desk stiffness in one afternoon. Paired with the Kansa wand facial, my skin had a calm, rested glow for days."
  },
  {
    id: "review-6",
    author: "Client Sample F",
    service: "Sanctuary Atmosphere & Lash Lift",
    rating: 5,
    providerMentioned: "Specialist Sample Two",
    text: "Sample review: Truly a quiet oasis off 100 Demo Street in Sample City. Specialist Sample Two's lash lift gave my natural lashes an effortless curl, and the entire space feels thoughtful and unhurried."
  }
];

export interface LookbookItem {
  id: string;
  title: string;
  category: "Hair" | "Skincare" | "Nails" | "Lashes" | "Bridal" | "Atmosphere";
  image: string;
  description: string;
  stylist?: string;
}

export const lookbookItems: LookbookItem[] = [
  {
    id: "lb-1",
    title: "Lived-In Dimensional Honey Balayage",
    category: "Hair",
    image: "/images/demo-lookbook-balayage.svg",
    description: "Seamless dimensional caramel and honey waves with ammonia-free botanical gloss.",
    stylist: "Stylist Sample One & Stylist Sample Three"
  },
  {
    id: "lb-2",
    title: "Sample City Botanical Sanctuary",
    category: "Atmosphere",
    image: "/images/demo-lookbook-sanctuary.svg",
    description: "Placeholder salon interior: arched backlit mirrors, travertine stone, and calm greenery."
  },
  {
    id: "lb-3",
    title: "Botanical Kansa & Herbal Facial Ritual",
    category: "Skincare",
    image: "/images/demo-service-skincare.svg",
    description: "Traditional bronze Kansa wand ritual with organic neem, Brahmi, and warm oils.",
    stylist: "Specialist Sample Two & Specialist Sample Five"
  },
  {
    id: "lb-4",
    title: "Clean 9-Free Botanical Manicure",
    category: "Nails",
    image: "/images/demo-service-nails.svg",
    description: "Flawless Russian dry cuticle care with 5-minute quick-dry non-toxic polish.",
    stylist: "Artist Sample Four & Artist Sample Eight"
  },
  {
    id: "lb-5",
    title: "Floral & Ivory Bridal Suite",
    category: "Bridal",
    image: "/images/demo-service-bridal.svg",
    description: "Fresh floral hair styling, silk draping, and luminous long-wear bridal makeup.",
    stylist: "Demo Salon Bridal Team"
  },
  {
    id: "lb-6",
    title: "Serene Spa Bodywork Room",
    category: "Atmosphere",
    image: "/images/demo-service-massage.svg",
    description: "Warm basalt stones, botanical oil infusions, and organic linen spa sanctuary.",
    stylist: "Therapist Sample Six"
  },
  {
    id: "lb-7",
    title: "Botanical Hair Colour Apothecary",
    category: "Hair",
    image: "/images/demo-service-hair.svg",
    description: "Hand-blended hibiscus, amla, and plant-based colour formulations.",
    stylist: "Stylist Sample One"
  },
  {
    id: "lb-8",
    title: "Featherlight Volume Lashes & Brow Lamination",
    category: "Lashes",
    image: "/images/demo-service-lashes.svg",
    description: "Humidity-balanced faux mink lash fans customised for natural eye framing.",
    stylist: "Specialist Sample Two"
  }
];
