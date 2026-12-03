import {
  serviceCategories,
  salonPlans,
  teamMembers,
  clientReviews,
  lookbookItems
} from "./siteData";
import { ClientProfile } from "@/types";
export type { ClientProfile };

/* ==========================================================================
   DEMO CLIENT REGISTRY — DUMMY PLACEHOLDER BEAUTY SALON PROFILES
   ========================================================================== */

export const clientsRegistry: Record<string, ClientProfile> = {
  // --------------------------------------------------------------------------
  // CLIENT 1: DEMO BEAUTY SALON & SPA (Sample City)
  // --------------------------------------------------------------------------
  "demo-salon": {
    id: "demo-salon",
    name: "Demo Beauty Salon & Spa",
    shortName: "Demo Salon",
    tagline: "Sample Placeholder Salon • Beauty & Wellness",
    badge: "Demo Sector, Sample City",
    accentColor: "#2B4035",
    businessInfo: {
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
    },
    hero: {
      badge: "DEMO SECTOR, SAMPLE CITY",
      titleLine1: "Demo Beauty Salon,",
      titleItalic: "Sample City.",
      subtitle:
        "Sample placeholder beauty salon & spa template for modern hair artistry, skincare, clean nails, lashes, and restorative wellness care.",
      heroImage: "/images/demo-hero-salon.svg",
      secondaryImage: "/images/demo-hero-detail.svg",
      stats: [
        { number: "95%", label: "Salon Waste Diverted" },
        { number: "100%", label: "Cruelty-Free Botanicals" },
        { number: "12+", label: "Years Sample Experience" },
        { number: "4.9 ★", label: "Demo Guest Rating" }
      ]
    },
    announcement: {
      locationBadge: "DEMO • Sample City",
      headline: "Sample Placeholder Beauty Salon & Spa Template",
      promo: "Sample Intro Offer Placeholder",
      phonePrompt: "Call or WhatsApp"
    },
    aboutStory: {
      badge: "OUR PHILOSOPHY & ROOTS",
      title: "Rooted in Care, Botanical Alchemy & Sample Artistry",
      paragraphs: [
        "Demo Beauty Salon & Spa is a placeholder salon profile created to showcase hair artistry, restorative spa rituals, and clean nail care without referencing any specific real-world brand or location.",
        "Every section uses dummy names, sample locations, and wireframe beauty salon visuals while keeping realistic treatment workflows, ammonia-free botanical care, and transparent pricing tiers."
      ],
      founderName: "Founder Sample One",
      founderRole: "Founder & Master Hair Stylist (Sample)",
      founderBio:
        "Trained in architectural precision cutting, botanical colour chemistry, and restorative scalp therapies, Founder Sample One leads our dummy sample salon team in Sample City.",
      founderImage: "/images/demo-avatar-hair.svg",
      coreValues: [
        { title: "Precision Hair Artistry", description: "Intentional haircuts shaped to move naturally and grow out gracefully." },
        { title: "Restorative Spa Touch", description: "Warm botanical oils, lymphatic facial rituals, and mindful relaxation." },
        { title: "Zero-Waste Stewardship", description: "Segregating and recycling up to 95% of salon foils, tubes, and organic waste." }
      ]
    },
    services: serviceCategories,
    plans: salonPlans,
    team: teamMembers,
    reviews: clientReviews,
    lookbook: lookbookItems
  },

  // --------------------------------------------------------------------------
  // CLIENT 2: SAMPLE HAIR & SKIN STUDIO (Demo Town)
  // --------------------------------------------------------------------------
  "sample-studio": {
    id: "sample-studio",
    name: "Sample Hair & Skin Studio",
    shortName: "Sample Studio",
    tagline: "Sample Contemporary Studio • Balayage & Skin",
    badge: "Sample Area, Demo Town",
    accentColor: "#1B2A32",
    businessInfo: {
      name: "Sample Hair & Skin Studio",
      tagline: "Sample Contemporary Studio • Balayage & Skin",
      phone: "+918384067060",
      displayPhone: "8384067060",
      email: "studio@demosalon.example",
      address: {
        street: "200 Sample Avenue, Demo Block",
        suite: "Suite 202",
        city: "Demo Town",
        state: "Sample Region",
        zip: "000002",
        full: "200 Sample Avenue, Demo Block, Suite 202, Demo Town, Sample Region — 000002"
      },
      bookingUrl: "#",
      isBookingDisabled: true,
      hours: [
        { day: "Sunday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Monday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Tuesday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Wednesday", hours: "10:00 AM – 8:30 PM", isOpen: true },
        { day: "Thursday", hours: "10:00 AM – 8:30 PM", isOpen: true },
        { day: "Friday", hours: "10:00 AM – 9:00 PM", isOpen: true },
        { day: "Saturday", hours: "9:30 AM – 9:00 PM", isOpen: true }
      ],
      socials: {
        instagram: "https://instagram.com",
        facebook: "https://facebook.com"
      },
      sustainability: {
        partner: "Clean Beauty Demo Collective",
        description:
          "Sample Studio pairs modern salon artistry with ammonia-free formulations and 100% recyclable colour packaging.",
        initiatives: [
          "Zero-ammonia glosses and plant-derived bond builders",
          "Water-saving micro-mist basin filtration systems",
          "Cruelty-free nail systems and vegan faux-mink lash fibers"
        ]
      }
    },
    hero: {
      badge: "SAMPLE AREA, DEMO TOWN",
      titleLine1: "Sample Hair &",
      titleItalic: "Skin Studio.",
      subtitle:
        "Placeholder studio profile in Demo Town for lived-in colour, precision haircuts, botanical facials, and private nail suites.",
      heroImage: "/images/demo-hero-studio.svg",
      secondaryImage: "/images/demo-service-nails.svg",
      stats: [
        { number: "8+", label: "Sample Master Artists" },
        { number: "4.9 ★", label: "Demo Client Rating" },
        { number: "100%", label: "Custom Formula Match" },
        { number: "VIP", label: "Private Styling Suites" }
      ]
    },
    announcement: {
      locationBadge: "DEMO • Demo Town",
      headline: "Sample Placeholder Hair & Skin Studio Demo",
      promo: "Complimentary Bond Repair Placeholder",
      phonePrompt: "Concierge Desk"
    },
    aboutStory: {
      badge: "THE SAMPLE STUDIO STANDARD",
      title: "Where Precision Meets Effortless Everyday Confidence",
      paragraphs: [
        "Set along 200 Sample Avenue in Demo Town, Sample Studio turns routine salon visits into an unhurried hospitality experience with herbal infusions and private styling suites.",
        "This placeholder profile demonstrates bespoke balayage architecture and bond-first hair chemistry alongside clean skincare and nail care."
      ],
      founderName: "Director Sample Two & Sample Three",
      founderRole: "Artistic Directors & Colour Educators (Sample)",
      founderBio:
        "With 16+ years of sample salon and editorial education, Director Sample Two and Sample Three bring colour mastery and luminous skin artistry to every guest.",
      founderImage: "/images/demo-avatar-skin.svg",
      coreValues: [
        { title: "Bespoke Colour Architecture", description: "Tailoring caramel, espresso, and honey tones to natural undertones." },
        { title: "Hospitality First", description: "Artisanal herbal tea service, quiet visits on request, and private suites." },
        { title: "Bond-First Chemistry", description: "Preserving strand elasticity with plant-based bond repair." }
      ]
    },
    services: serviceCategories.map((c) => ({
      ...c,
      description: c.description.replace(/Demo Salon/g, "Sample Studio"),
      philosophy: c.philosophy.replace(/Demo Salon/g, "Sample Studio"),
      faqs: c.faqs.map((f) => ({
        question: f.question.replace(/Demo Salon/g, "Sample Studio"),
        answer: f.answer.replace(/Demo Salon/g, "Sample Studio")
      }))
    })),
    plans: salonPlans.map((p) => ({
      ...p,
      name: p.name.replace("Essential Glow", "Sample Studio Glow").replace("Radiance Deluxe", "Studio VIP Luxury")
    })),
    team: teamMembers,
    reviews: clientReviews.map((r) => ({
      ...r,
      text: r.text.replace(/Demo Salon/g, "Sample Studio").replace(/Sample City/g, "Demo Town").replace(/100 Demo Street/g, "200 Sample Avenue")
    })),
    lookbook: lookbookItems.map((lb) => ({
      ...lb,
      title: lb.title.replace("Sample City", "Demo Town"),
      stylist: lb.stylist?.replace("Demo Salon", "Sample Studio")
    }))
  },

  // --------------------------------------------------------------------------
  // CLIENT 3: PLACEHOLDER BOTANICAL PARLOUR & SPA (Sample Metro)
  // --------------------------------------------------------------------------
  "sample-parlour": {
    id: "sample-parlour",
    name: "Placeholder Botanical Parlour & Spa",
    shortName: "Sample Parlour",
    tagline: "Dummy Herbal Beauty Sanctuary • Hair & Spa",
    badge: "Test Zone, Sample Metro",
    accentColor: "#3F4F3A",
    businessInfo: {
      name: "Placeholder Botanical Parlour & Spa",
      tagline: "Dummy Herbal Beauty Sanctuary • Hair & Spa",
      phone: "+918384067060",
      displayPhone: "8384067060",
      email: "parlour@demosalon.example",
      address: {
        street: "300 Placeholder Lane, Demo Plaza",
        suite: "Unit 305",
        city: "Sample Metro",
        state: "Demo Province",
        zip: "000003",
        full: "300 Placeholder Lane, Demo Plaza, Unit 305, Sample Metro, Demo Province — 000003"
      },
      bookingUrl: "#",
      isBookingDisabled: true,
      hours: [
        { day: "Sunday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Monday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Tuesday", hours: "Closed", isOpen: false },
        { day: "Wednesday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Thursday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Friday", hours: "10:00 AM – 8:00 PM", isOpen: true },
        { day: "Saturday", hours: "10:00 AM – 8:00 PM", isOpen: true }
      ],
      socials: {
        instagram: "https://instagram.com",
        facebook: "https://facebook.com"
      },
      sustainability: {
        partner: "Botanical Zero-Waste Sanctuary",
        description:
          "Energy-conscious dummy sanctuary using biodynamic plant infusions, clean 9-Free nail lacquers, and gentle botanicals.",
        initiatives: [
          "Biodynamic plant dyes, hibiscus infusions, and ammonia-free colour",
          "Complimentary herbal tea bar for every guest",
          "Compostable organic cotton towels and zero single-use plastics"
        ]
      }
    },
    hero: {
      badge: "TEST ZONE, SAMPLE METRO",
      titleLine1: "Placeholder Botanical",
      titleItalic: "Parlour & Spa.",
      subtitle:
        "Dummy herbal hair sanctuary and spa template in Sample Metro. Plant-powered colour, scalp detox, and non-toxic nail care.",
      heroImage: "/images/demo-hero-spa.svg",
      secondaryImage: "/images/demo-service-massage.svg",
      stats: [
        { number: "100%", label: "Clean Botanical Formulas" },
        { number: "Zero", label: "Synthetic Fragrances" },
        { number: "29+", label: "Botanical Herbs Used" },
        { number: "5.0 ★", label: "Demo Sanctuary Rating" }
      ]
    },
    announcement: {
      locationBadge: "DEMO • Sample Metro",
      headline: "Dummy Herbal Scalp Spa & Hair Sanctuary Template",
      promo: "Sample Scalp Oil Add-On Placeholder",
      phonePrompt: "Herbal Care Line"
    },
    aboutStory: {
      badge: "HERBAL ALCHEMY & INTENTION",
      title: "Honouring Your Scalp, Hair, and Living Botanicals",
      paragraphs: [
        "Located at 300 Placeholder Lane in Sample Metro, Sample Parlour is a dummy sanctuary concept devoted to non-toxic botanical beauty—nurturing the scalp microbiome with slow-steeped herbs and cold-pressed oils.",
        "Guests step into a calm atmosphere with herbal tea, warm compresses, and sample artists who prioritise both hair integrity and relaxation."
      ],
      founderName: "Specialist Sample Four",
      founderRole: "Herbalist & Master Scalp Specialist (Sample)",
      founderBio:
        "Specialist Sample Four brings 14 years of sample trichology and botanical alchemy experience to shape our signature scalp detox and herbal colour rituals.",
      founderImage: "/images/demo-avatar-spa.svg",
      coreValues: [
        { title: "Holistic Scalp Health", description: "Micro-circulation scalp massages, herbal infusions, and warm steam mists." },
        { title: "Plant-Based Mastery", description: "Gentle hair glosses crafted with hibiscus, amla, and botanical extracts." },
        { title: "Sanctuary of Quiet", description: "Unplug from city noise, breathe clean botanical air, and deeply unwind." }
      ]
    },
    services: serviceCategories.map((c) => ({
      ...c,
      description: c.description.replace(/Demo Salon/g, "Sample Parlour"),
      philosophy: c.philosophy.replace(/Demo Salon/g, "Sample Parlour"),
      faqs: c.faqs.map((f) => ({
        question: f.question.replace(/Demo Salon/g, "Sample Parlour"),
        answer: f.answer.replace(/Demo Salon/g, "Sample Parlour")
      }))
    })),
    plans: salonPlans.map((p) => ({
      ...p,
      name: p.name.replace("Essential Glow", "Sample Parlour Glow").replace("Radiance Deluxe", "Wild Herbal Sanctuary")
    })),
    team: teamMembers,
    reviews: clientReviews.map((r) => ({
      ...r,
      text: r.text.replace(/Demo Salon/g, "Sample Parlour").replace(/Sample City/g, "Sample Metro").replace(/100 Demo Street/g, "300 Placeholder Lane")
    })),
    lookbook: lookbookItems.map((lb) => ({
      ...lb,
      title: lb.title.replace("Sample City", "Sample Metro"),
      stylist: lb.stylist?.replace("Demo Salon", "Sample Parlour")
    }))
  }
};

export const DEFAULT_CLIENT_ID = "demo-salon";

/**
 * Returns the requested client profile, falling back safely to DEFAULT_CLIENT_ID ('demo-salon').
 */
export function getClient(clientId?: string | null): ClientProfile {
  if (!clientId) {
    return clientsRegistry[DEFAULT_CLIENT_ID];
  }

  const normalized = clientId.toLowerCase().trim();
  return clientsRegistry[normalized] || clientsRegistry[DEFAULT_CLIENT_ID];
}

/**
 * Returns a quick list of all available clients for switchers and previews.
 */
export function getAllClients() {
  return Object.values(clientsRegistry).map((c) => ({
    id: c.id,
    name: c.name,
    shortName: c.shortName,
    tagline: c.tagline,
    badge: c.badge,
    accentColor: c.accentColor
  }));
}
