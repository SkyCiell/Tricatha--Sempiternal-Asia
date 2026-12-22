import React from "react";
import { ArrowUpRight } from "lucide-react";
import BusinessGroupOverviewComposition from "./BusinessGroupOverviewComposition";
import TechCollageShowcase from "./TechCollageShowcase";
import OptimizedImage from "./OptimizedImage";

const micePhoto = "/events/thales-kadin-innovation-day/bg-utama thales.jpeg";
const govPhoto = "/brands/gov-adv/govadv.jpg";
const broadcastPhoto = "/brands/dna-studio/dna-podcast.jpg";
const culinaryPhoto = "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.31.jpeg";

const CORE_BUSINESS_CAPABILITIES = [
  {
    title: "Event Management",
    desc: "Turnkey operational planning and seamless delivery for conferences, corporate assemblies, and commercial MICE programs."
  },
  {
    title: "Brand Activation",
    desc: "Strategic experiential activations, interactive exhibitions, and creative showcases designed to amplify brand engagement."
  },
  {
    title: "Government Advisory",
    desc: "Informed institutional engagement, regulatory guidance, and strategic public-private stakeholder relationships."
  },
  {
    title: "IT & Technology",
    desc: "Purpose-built software products, intuitive dashboards, and reliable mission-critical systems engineered for performance."
  },
  {
    title: "Audience Curation & Trusted Networks",
    desc: "Leveraging carefully cultivated cross-sector relationships to bring the right decision-makers, partners, and audiences together."
  },
  {
    title: "Sustainable Marketing Impact",
    desc: "Integrating creative production, audience intelligence, and strategic execution to build measurable, lasting value."
  }
];

const BUSINESS_CHAPTERS = [
  {
    id: "biz-tech",
    discipline: "Technology Products, Software & Mission-Critical Systems",
    brandName: "GovAdv IT & Technology",
    brandRoute: "/business-group/tsa-tech",
    domain: "Enterprise Software & System Integration",
    headline: "Purpose-built software interfaces, command dashboards, and resilient technology solutions.",
    description:
      "Since 2018, GovAdv IT & Technology has developed specialized software products, monitoring dashboards, and scalable digital platforms tailored for complex operational environments—combining clean user interfaces with dependable enterprise architecture.",
    deliverables: [
      "Custom software products and enterprise web applications",
      "HELP Dashboard System and operational analytics interfaces",
      "Resilient systems integration and technical infrastructure",
      "Purpose-built digital solutions for demanding workflows"
    ],
    useTechCollage: true,
    photoCaption: "GovAdv IT & Technology Software Products & Systems Showcase",
    layout: "media-right"
  },
  {
    id: "biz-mice",
    discipline: "Turnkey Event Management & Commercial MICE",
    brandName: "GWI (Gema Waskita Interaktifa)",
    brandRoute: "/business-group/gwi",
    domain: "Conferences, Exhibitions & Brand Activation",
    headline: "Exhibitions, commercial conferences, brand activations, and curated audience mobilization.",
    description:
      "Delivered through Gema Waskita Interaktifa (GWI), TSA leads turnkey event management, commercial MICE forums, multi-hall trade exhibitions, and experiential brand activations. Backed by a verified database of more than 20,000 contacts, GWI ensures the right delegates, partners, and buyers meet in the room.",
    deliverables: [
      "Turnkey event management and commercial MICE conferences",
      "Trade exhibitions, spatial staging, and exhibitor logistics",
      "Experiential brand activations and product showcases",
      "Curated business-matching salons and delegate mobilization"
    ],
    photo: micePhoto,
    photoCaption: "Thales–KADIN Indonesia's Innovation Day Commercial MICE at Fairmont Jakarta",
    imgPosition: "object-[center_30%]",
    layout: "media-left"
  },
  {
    id: "biz-gov",
    discipline: "Government Advisory & Institutional Engagement",
    brandName: "GovAdv",
    brandRoute: "/business-group/govadv",
    domain: "Strategic Advisory & Stakeholder Relationships",
    headline: "Navigating institutions and building enduring public-private stakeholder relationships.",
    description:
      "GovAdv supports domestic and international organizations in understanding and engaging Indonesia's institutional landscape. Drawing upon extensive experience with ministries, state bodies, and diplomatic envoys, GovAdv fosters trusted stakeholder relationships and constructive policy dialogue.",
    deliverables: [
      "Strategic government advisory and institutional consultation",
      "Public-sector landscape assessment and stakeholder mapping",
      "Facilitated introductions and public-private partnership alignment",
      "Discreet multi-stakeholder dialogue and forum coordination"
    ],
    photo: govPhoto,
    photoCaption: "Indonesian Government Officials Attending Institutional Policy Forum",
    imgPosition: "object-[center_20%]",
    layout: "media-right"
  },
  {
    id: "biz-culinary",
    discipline: "Food & Beverage Hospitality Solutions",
    brandName: "Enchantée Kitchen",
    brandRoute: "/business-group/enchante",
    domain: "Culinary Craft & Bespoke Catering",
    headline: "Thoughtfully prepared culinary products and refined catering for executive and private occasions.",
    description:
      "Enchantée Kitchen creates crafted food and beverage selections, tailored menus, and attentive catering service for corporate assemblies, executive dining, social celebrations, and private gatherings—developed with constant focus on flavour and presentation.",
    deliverables: [
      "Corporate dining and executive conference catering",
      "Curated culinary products and bespoke menus",
      "Private and social occasion hospitality service",
      "Distinctive presentation and tailored banquet dining"
    ],
    photo: culinaryPhoto,
    photoCaption: "Enchantée Kitchen Artisanal Culinary Offerings & Executive Dining",
    imgPosition: "object-[center_45%]",
    layout: "media-left"
  },
  {
    id: "biz-broadcast",
    discipline: "Digital Content & Creative Production",
    brandName: "DNA Studio",
    brandRoute: "/business-group/dna-studio",
    domain: "Multimedia Production & Brand Storytelling",
    headline: "Studio podcasts, creative campaigns, video productions, and engaging digital content.",
    description:
      "Headquartered at Sudirman Park in Central Jakarta, DNA Studio is TSA's digital content and creative production house. We conceptualize and produce executive podcasts, multi-camera video storytelling, and editorial visual assets designed to extend reach and elevate brand narratives.",
    deliverables: [
      "Digital content strategy and campaign video production",
      "Executive podcast recording and interview series",
      "Multi-camera directing, editing, and post-production",
      "Creative visual direction for events and brand communications"
    ],
    photo: broadcastPhoto,
    photoCaption: "DNA Studio Executive Podcast and Digital Content Production Suite",
    imgPosition: "object-[center_25%]",
    layout: "media-right"
  }
];

export default function LandingBusiness({ navigateTo }) {
  const handleBrandClick = (route) => {
    if (navigateTo && route) {
      navigateTo(route);
    }
  };

  return (
    <section
      id="business"
      data-nav-theme="light"
      className="bg-[#FAF9F6] text-[#071731] border-b border-[#E2E8F0] py-10 sm:py-16 relative"
      aria-label="TSA Core Business Areas"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Responsive Text Scaling */}
        <div className="pb-6 sm:pb-8 border-b border-[#E2E8F0]">
          <div className="max-w-3xl space-y-2 sm:space-y-3">
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-[48px] font-bold text-[#071731] tracking-tight leading-[1.12]">
              Our Business.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#334155] leading-relaxed font-normal">
              While our specialized entities define who operates within the TSA ecosystem, our six core business capabilities reflect what we deliver—uniting technology, event management, brand activation, government advisory, audience curation, and sustainable marketing impact.
            </p>
          </div>
        </div>

        {/* Holding Anchor Feature: PT Tricatha Sempiternal Asia */}
        <div className="py-8 sm:py-12 border-b border-[#E2E8F0]">
          <div className="bg-white rounded-lg sm:rounded-xl border border-[#E2E8F0] p-5 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Column: TSA Holding Editorial Profile */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="space-y-1 sm:space-y-1.5">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold block">
                  Parent Holding · Executive Command
                </span>
                <h3 className="font-heading text-xl sm:text-3xl lg:text-4xl font-bold text-[#071731] tracking-tight leading-tight">
                  PT Tricatha Sempiternal Asia
                </h3>
              </div>

              <p className="font-editorial italic text-sm sm:text-lg text-[#475569]">
                "Single-source strategic command, fiduciary governance, and inter-ministerial liaison across all specialized practices."
              </p>

              <p className="font-sans text-xs sm:text-base text-[#334155] leading-relaxed font-normal">
                Headquartered in Jakarta, PT Tricatha Sempiternal Asia acts as the parent holding organization guiding each specialized operating division. TSA guarantees institutional protocol, sovereign security covenants, and turnkey delivery standards across government and commercial corridors.
              </p>

              {/* Key Holding Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-3 font-mono text-xs border-t border-[#E2E8F0]">
                <div>
                  <div className="text-[10px] text-[#64748B] uppercase tracking-wider">Structure</div>
                  <div className="font-semibold text-[#071731] text-xs sm:text-sm mt-0.5">Holding Ecosystem</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#64748B] uppercase tracking-wider">Practice Entities</div>
                  <div className="font-semibold text-[#071731] text-xs sm:text-sm mt-0.5">5 Business Units</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-[10px] text-[#64748B] uppercase tracking-wider">Headquarters</div>
                  <div className="font-semibold text-[#071731] text-xs sm:text-sm mt-0.5 truncate">Sudirman Park, Jakarta</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleBrandClick("/business-group")}
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#071731] hover:text-[#C8102E] transition-colors py-1 cursor-pointer focus:outline-none"
                >
                  <span>Explore Holding Structure</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8102E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Visual Composition Representing All Five Business Groups */}
            <div className="lg:col-span-6">
              <BusinessGroupOverviewComposition onNavigate={handleBrandClick} />
            </div>

          </div>

          {/* Updated Core Business Capabilities Matrix (6 Capabilities) */}
          <div className="pt-8 sm:pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CORE_BUSINESS_CAPABILITIES.map((cap) => (
              <div key={cap.title} className="space-y-1.5 border-t border-[#071731]/15 pt-3.5">
                <h4 className="font-heading font-bold text-[#071731] text-sm sm:text-base tracking-tight">
                  {cap.title}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Chapters Flowing with Natural Vertical Scroll */}
        <div className="divide-y divide-[#E2E8F0]">
          {BUSINESS_CHAPTERS.map((chapter) => {
            const isMediaRight = chapter.layout === "media-right";

            return (
              <div
                key={chapter.id}
                className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center"
              >
                {/* Content Column */}
                <div
                  className={`lg:col-span-6 space-y-3 sm:space-y-4 ${isMediaRight ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <div className="space-y-1 sm:space-y-1.5">
                    <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold block">
                      {chapter.brandName}
                    </span>

                    <h3 className="font-heading text-xl sm:text-3xl lg:text-4xl font-bold text-[#071731] tracking-tight leading-tight">
                      {chapter.discipline}
                    </h3>
                  </div>

                  <p className="font-editorial italic text-sm sm:text-lg text-[#475569]">
                    "{chapter.headline}"
                  </p>

                  <p className="font-sans text-xs sm:text-base text-[#334155] leading-relaxed font-normal">
                    {chapter.description}
                  </p>

                  {/* Core Deliverables List */}
                  <div className="space-y-2 pt-1 sm:pt-2">
                    <ul className="space-y-2 border-t border-[#E2E8F0] pt-3.5 sm:pt-4 font-sans text-xs sm:text-sm text-[#1E293B]">
                      {chapter.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-baseline gap-2">
                          <span className="text-[#C8102E] font-bold text-base leading-none">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleBrandClick(chapter.brandRoute)}
                      className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#071731] hover:text-[#C8102E] transition-colors py-1 cursor-pointer focus:outline-none"
                    >
                      <span>{chapter.brandName} Specifications</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C8102E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Major Visual Column */}
                <div
                  className={`lg:col-span-6 ${isMediaRight ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <div className="relative rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#071731] aspect-[16/10] sm:aspect-[16/11] shadow-sm group">
                    {chapter.useTechCollage ? (
                      <TechCollageShowcase className="w-full h-full" />
                    ) : (
                      <OptimizedImage
                        src={chapter.photo}
                        alt={chapter.photoCaption}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className={`w-full h-full object-cover ${chapter.imgPosition || "object-center"} md:group-hover:scale-102 md:transition-transform md:duration-700`}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
