import React from "react";
import { ArrowUpRight } from "lucide-react";
import ModalCards from "./ui/modal-cards";
import TechCollageShowcase from "./TechCollageShowcase";

const techPhoto = "/final-photos/brands/technology/TSAIT.jpeg";
const culinaryPhoto = "/brands/enchante/foto bg enchantee.jpeg";
const broadcastPhoto = "/brands/dna-studio/dna-podcast.jpg";
const gwiPhoto = "/events/thales-kadin-innovation-day/photo-21.jpg";
const govAdvPhoto = "/brands/gov-adv/govadv.jpg";

const BRANDS = [
  {
    id: "goadv",
    name: "GovAdv IT & Technology",
    logo: "/logo/tsa logo (with text).png",
    logoAlt: "GovAdv IT & Technology Logo",
    discipline: "IT & Technology",
    tagline: "Purpose-Built Software & Systems for Enterprise Operations",
    summary: "Custom software products, digital platforms, monitoring dashboards, and resilient technology architecture.",
    fullDescription:
      "Since 2018, GovAdv IT & Technology has designed and delivered software products, digital platforms, monitoring dashboards, and resilient technology architecture—providing reliable, purpose-built systems tailored to demanding enterprise and institutional operations.",
    deliverables: [
      "Purpose-built software products and enterprise platforms",
      "Digital platforms and monitoring dashboards",
      "Custom application engineering",
      "Enterprise system integration"
    ],
    metrics: [
      { label: "Track Record", value: "Since 2018" },
      { label: "Core Focus", value: "Software & Systems" },
      { label: "Reliability", value: "Enterprise-Ready" }
    ],
    route: "/business-group/goadv",
    photo: techPhoto,
    renderMedia: () => <TechCollageShowcase variant="card" />,
    photoAlt: "GovAdv IT & Technology Software Products and Systems",
    gridSpan: "col-span-1 md:col-span-3 lg:col-span-7",
    heightClass: "h-[320px] sm:h-[360px] lg:h-[400px]",
    imgPosition: "object-center"
  },
  {
    id: "gwi",
    name: "GWI",
    logo: "/logo/logo GWI.png",
    logoAlt: "GWI Logo",
    discipline: "MICE, Exhibitions & Brand Activation",
    tagline: "Bringing the Right Audience to the Right Experience",
    summary: "Turnkey event management, commercial MICE conferences, trade exhibitions, and audience-driven brand activations.",
    fullDescription:
      "Delivered through Gema Waskita Interaktifa (GWI), TSA executes national and international conferences, commercial trade exhibitions, corporate gatherings, and brand activations. Supported by a multisector database of over 20,000 contacts, GWI connects the right decision-makers, partners, and audiences with measurable impact.",
    deliverables: [
      "Turnkey event management and commercial MICE delivery",
      "Multi-hall exhibitions, trade expos, and pavilion logistics",
      "Brand activation concepts and experiential campaigns",
      "Audience curation, business-matching, and delegate mobilization"
    ],
    metrics: [
      { label: "Audience Network", value: "20,000+ Contacts" },
      { label: "Execution Standard", value: "National & Global" },
      { label: "Core Focus", value: "MICE & Activation" }
    ],
    route: "/business-group/gwi",
    photo: gwiPhoto,
    photoAlt: "Thales–KADIN Indonesia's Innovation Day commercial MICE delegates networking at Fairmont Jakarta",
    gridSpan: "col-span-1 md:col-span-3 lg:col-span-5",
    heightClass: "h-[320px] sm:h-[360px] lg:h-[400px]",
    imgPosition: "object-[center_30%]"
  },
  {
    id: "govadv",
    name: "GovAdv",
    logo: "/brands/gov-adv/logo govadv.jpeg",
    logoAlt: "GovAdv Logo",
    discipline: "Government Advisory",
    tagline: "Navigating Institutions, Advancing Strategic Objectives",
    summary: "Institutional engagement, regulatory insight, and strategic stakeholder relationships anchored in discretion and trust.",
    fullDescription:
      "GovAdv supports domestic and international organizations in understanding and engaging Indonesia's institutional landscape. Drawing upon extensive experience with ministries, public agencies, diplomatic missions, and industry leaders, GovAdv facilitates constructive dialogue and strategic stakeholder relationships.",
    deliverables: [
      "Strategic government advisory and institutional engagement",
      "Stakeholder mapping and public-sector landscape guidance",
      "Facilitated introductions and public-private partnership building",
      "Discreet multi-stakeholder dialogue and forum alignment"
    ],
    metrics: [
      { label: "Sector Scope", value: "Public & Diplomatic" },
      { label: "Operating Standard", value: "Institutional Trust" },
      { label: "Engagement", value: "Stakeholder Alignment" }
    ],
    route: "/business-group/govadv",
    photo: govAdvPhoto,
    photoAlt: "Indonesian government officials attending an institutional policy forum",
    gridSpan: "col-span-1 md:col-span-2 lg:col-span-4",
    heightClass: "h-[280px] sm:h-[320px] lg:h-[350px]",
    imgPosition: "object-[center_20%]"
  },
  {
    id: "enchante",
    name: "Enchantée Kitchen",
    logo: "/brands/enchante/enchante-kitchen-logo.jpg",
    logoAlt: "Enchantée Kitchen Official Logo",
    discipline: "Food & Beverage",
    tagline: "Thoughtfully Prepared, Distinctively Presented",
    summary: "Curated culinary offerings, refined banquets, and executive catering for corporate, social, and private occasions.",
    fullDescription:
      "Enchantée Kitchen creates crafted food and beverage products, bespoke menus, and attentive catering service for corporate assemblies, executive hospitality, and private gatherings. Every dish is developed with care for flavour, presentation, and the occasion it serves.",
    deliverables: [
      "Corporate dining and executive conference catering",
      "Curated culinary products and bespoke menus",
      "Private and social occasion hospitality service",
      "Thoughtful presentation and tailored banquet dining"
    ],
    metrics: [
      { label: "Occasions Served", value: "Corporate & Social" },
      { label: "Culinary Standard", value: "Artisanal Focus" },
      { label: "Menu Scope", value: "Bespoke Dining" }
    ],
    route: "/business-group/enchante",
    photo: culinaryPhoto,
    photoAlt: "Enchantée Kitchen braised beef ribs with spiced sambal, steamed herb rice, and crispy crackers",
    gridSpan: "col-span-1 md:col-span-2 lg:col-span-4",
    heightClass: "h-[280px] sm:h-[320px] lg:h-[350px]",
    imgPosition: "object-center"
  },
  {
    id: "dna-studio",
    name: "DNA Studio",
    logo: "/logo/DNA Logo.png",
    logoAlt: "DNA Studio Logo",
    discipline: "Digital Content & Creative Production",
    tagline: "Creative Production & Multimedia Storytelling",
    summary: "In-house studio producing digital content, executive podcasts, video series, and creative multimedia assets.",
    fullDescription:
      "Headquartered at Sudirman Park in Central Jakarta, DNA Studio is TSA's digital content and creative production house. We direct and produce executive podcasts, leader interviews, multi-camera video content, campaign visuals, and editorial multimedia built to engage modern audiences.",
    deliverables: [
      "Digital content creation and multimedia campaign production",
      "Executive podcast recording and video interview series",
      "Multi-camera directing, editing, and post-production",
      "Creative visual direction for events and brand storytelling"
    ],
    metrics: [
      { label: "Audience Reach", value: "2.4M+ Viewers" },
      { label: "Production Suite", value: "4K Studio Rig" },
      { label: "Location", value: "Sudirman Park, Jakarta" }
    ],
    route: "/business-group/dna-studio",
    photo: broadcastPhoto,
    photoAlt: "DNA Studio Executive Podcast Recording and Creative Content Production Suite",
    gridSpan: "col-span-1 md:col-span-2 lg:col-span-4",
    heightClass: "h-[280px] sm:h-[320px] lg:h-[350px]",
    imgPosition: "object-[center_25%]"
  }
];

export default function LandingBrands({ navigateTo }) {
  const handleViewAllBrands = () => {
    if (navigateTo) {
      navigateTo("/business-group");
    } else {
      window.location.href = "/business-group";
    }
  };

  return (
    <section
      id="brands"
      data-nav-theme="light"
      className="bg-[#FAF9F6] text-[#071731] border-b border-[#E2E8F0] py-10 sm:py-16 relative"
      aria-label="TSA Operating Practices"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8">
        {/* Section Header with Responsive Alignment */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#E2E8F0]">
          <div className="space-y-2 sm:space-y-2.5 max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#071731] tracking-tight leading-[1.15]">
              Operating Brands.
            </h2>
            <p className="font-sans text-xs sm:text-base text-[#64748B] leading-relaxed font-normal">
              Specialized entities orchestrated under PT Tricatha Sempiternal Asia, each maintaining dedicated domain authority. Tap any card to open its operational dossier.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleViewAllBrands}
              className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B] hover:text-[#071731] transition-colors py-1 cursor-pointer focus:outline-none"
            >
              <span>View Division Index</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C8102E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Seamless Edge-to-Edge Connected Composition */}
        <ModalCards
          items={BRANDS}
          onNavigate={navigateTo}
          directNavigate
          edgeToEdge
          className="mt-6 sm:mt-8"
          cardGridClassName="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-0 gap-x-0 gap-y-0 rounded-lg sm:rounded-xl overflow-hidden bg-[#071731]"
        />
      </div>
    </section>
  );
}
