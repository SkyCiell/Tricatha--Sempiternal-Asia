import React from "react";
import { ArrowUpRight } from "lucide-react";
import ModalCards from "./ui/modal-cards";

const techPhoto = "/final-photos/brands/technology/TSAIT.jpeg";
const culinaryPhoto = "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.31.jpeg";
const broadcastPhoto = "/brands/dna-studio/dna-podcast.jpg";
const gwiPhoto = "/events/appmbgi-national-summit-2026/imgi_14_60c211_18769577f5014a8e9a7eb0189eb266bc~mv2.jpg";
const govAdvPhoto = "/final-photos/brands/gov-adv/GoADV.jpeg";

const BRANDS = [
  {
    id: "tsa-tech",
    name: "TSA IT & Technology",
    logo: "/brands/tsa-emblem.png",
    logoAlt: "TSA IT & Technology Official Emblem",
    discipline: "Mission-Critical Systems",
    tagline: "Purpose-Built Technology for Mission-Critical Operations",
    summary: "Secure digital infrastructure and tactical command systems for Indonesian Law Enforcement Agencies.",
    fullDescription:
      "Since 2018, TSA’s IT & Technology division has delivered specialized digital software, situational command coordination, and secure information platforms for Indonesian Law Enforcement Agencies. The division provides dependable technology infrastructure designed to operate under strict protocol, security covenants, and operational rigor.",
    deliverables: [
      "Law enforcement digital platforms and operational coordination",
      "Secure public-sector information architecture and system integration",
      "Operational coordination and situational decision support",
      "Resilient mission-critical technology infrastructure"
    ],
    metrics: [
      { label: "Track Record", value: "Since 2018" },
      { label: "Domain Focus", value: "Law Enforcement" },
      { label: "Security Covenants", value: "Classified-Grade" }
    ],
    route: "/business-group/tsa-tech",
    photo: techPhoto,
    photoAlt: "TSA IT & Technology Mission-Critical Systems Architecture",
    gridSpan: "col-span-1 md:col-span-3 lg:col-span-7",
    heightClass: "h-[320px] sm:h-[360px] lg:h-[400px]",
    imgPosition: "object-center"
  },
  {
    id: "gwi",
    name: "GWI",
    logo: null, // Note: GWI logo asset missing from repository
    logoAlt: "GWI Logo",
    discipline: "MICE & Commercial Expositions",
    tagline: "Bringing the Right Audience to the Right Experience",
    summary: "National summits, multilateral trade expos, and curated audience mobilization across Southeast Asia.",
    fullDescription:
      "Delivered through Gema Waskita Interaktifa, TSA manages large-scale international conferences, multi-hall commercial trade expositions, and strategic engagements. Backed by a verified multi-sector audience database of more than 20,000 contacts, GWI curates the right delegates, ministers, and buyers into the room.",
    deliverables: [
      "Multi-hall spatial floor architecture and turnkey booth logistics",
      "National and international plenary agendas with keynote curation",
      "B2B buyer-seller matchmaking salons and hosted buyer management",
      "Curated audience mobilization across sovereign and commercial sectors"
    ],
    metrics: [
      { label: "Audience Network", value: "20,000+ Contacts" },
      { label: "Execution Standard", value: "National & Global" },
      { label: "Flagship Format", value: "B2B Trade Expos" }
    ],
    route: "/business-group/gwi",
    photo: gwiPhoto,
    photoAlt: "GWI Strategic Event Management and Multilateral Summits",
    gridSpan: "col-span-1 md:col-span-3 lg:col-span-5",
    heightClass: "h-[320px] sm:h-[360px] lg:h-[400px]",
    imgPosition: "object-[center_35%]"
  },
  {
    id: "govadv",
    name: "GovAdv",
    logo: null, // Note: GovAdv logo asset missing from repository
    logoAlt: "GovAdv Logo",
    discipline: "Government Advisory",
    tagline: "Navigating Institutions, Advancing Strategic Objectives",
    summary: "Institutional consultation, regulatory analysis, and public-private strategic dialogue.",
    fullDescription:
      "GovAdv supports domestic and international organizations in understanding and engaging Indonesia's institutional landscape. Drawing upon deep experience with national ministries, state secretariats, and diplomatic envoys, GovAdv facilitates dialogue with discretion, context, and institutional trust.",
    deliverables: [
      "Strategic institutional consultation and stakeholder mapping",
      "Public-sector regulatory analysis and inter-ministerial liaison",
      "Carefully facilitated introductions and public-private alliances",
      "Discreet multi-stakeholder dialogue and bilateral accord staging"
    ],
    metrics: [
      { label: "Sector Scope", value: "Public & Diplomatic" },
      { label: "Operating Standard", value: "Institutional Trust" },
      { label: "Engagement", value: "Bilateral Dialogue" }
    ],
    route: "/business-group/govadv",
    photo: govAdvPhoto,
    photoAlt: "GovAdv Sovereign Government Advisory and Institutional Liaison",
    gridSpan: "col-span-1 md:col-span-2 lg:col-span-4",
    heightClass: "h-[280px] sm:h-[320px] lg:h-[350px]",
    imgPosition: "object-center"
  },
  {
    id: "enchante",
    name: "Enchantée Kitchen",
    logo: "/brands/enchante/enchante-kitchen-logo.jpg",
    logoAlt: "Enchantée Kitchen Official Logo",
    discipline: "Executive Hospitality",
    tagline: "Thoughtfully Prepared, Distinctively Presented",
    summary: "Artisanal culinary curation and tailored banquets for diplomatic assemblies and state occasions.",
    fullDescription:
      "Enchantée Kitchen creates refined culinary offerings, tailored banquets, and hospitality management for corporate assemblies, diplomatic galas, and private institutional gatherings. Every menu is developed with attention to flavour, presentation, and the dignified character of the occasion.",
    deliverables: [
      "Corporate dining and executive conference catering",
      "Curated culinary products and bespoke tasting menus",
      "Diplomatic reception hospitality staffing and decorum",
      "Tailored banquets, canapé bars, and VIP service"
    ],
    metrics: [
      { label: "Occasions Served", value: "Corporate & Social" },
      { label: "Culinary Standard", value: "Artisanal Focus" },
      { label: "Menu Scope", value: "Bespoke Dining" }
    ],
    route: "/business-group/enchante",
    photo: culinaryPhoto,
    photoAlt: "Enchantée Kitchen Handcrafted Pasta and Artisanal Culinary Offerings",
    gridSpan: "col-span-1 md:col-span-2 lg:col-span-4",
    heightClass: "h-[280px] sm:h-[320px] lg:h-[350px]",
    imgPosition: "object-[center_45%]"
  },
  {
    id: "dna-studio",
    name: "DNA Studio",
    logo: null, // Note: DNA Studio logo asset missing from repository
    logoAlt: "DNA Studio Logo",
    discipline: "Broadcast & 4K Cinema",
    tagline: "Creative Broadcast & 4K Cinema Production Suite",
    summary: "Multi-camera broadcast soundstage producing leader dialogues, hybrid AGMs, and syndicated telecasts.",
    fullDescription:
      "Headquartered at Sudirman Park in Central Jakarta, DNA Studio is TSA's dedicated media engineering soundstage. We engineer 4K multi-camera telecasts, virtual AGM electronic voting systems, live satellite uplinks, and syndicated thought leadership forums viewed across the ASEAN corridor.",
    deliverables: [
      "4K multi-camera live broadcast switching and telepresence feeds",
      "Audited hybrid AGM electronic proxy voting architecture",
      "Leader dialogue broadcast curation and digital distribution",
      "Kinetic soundstage lighting, acoustic scenography, and LED arrays"
    ],
    metrics: [
      { label: "Syndicated Views", value: "2.4M+ Viewers" },
      { label: "Production Suite", value: "4K Cinema Rig" },
      { label: "Location", value: "Sudirman Park, Jakarta" }
    ],
    route: "/business-group/dna-studio",
    photo: broadcastPhoto,
    photoAlt: "DNA Studio 4K Broadcast Scenography and Soundstage",
    gridSpan: "col-span-1 md:col-span-2 lg:col-span-4",
    heightClass: "h-[280px] sm:h-[320px] lg:h-[350px]",
    imgPosition: "object-center"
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
