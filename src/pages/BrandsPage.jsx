import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import BusinessGroupOverviewComposition from "../components/BusinessGroupOverviewComposition";
import TechCollageShowcase from "../components/TechCollageShowcase";

const gwiPhoto = "/events/thales-kadin-innovation-day/photo-21.jpg";

const ENTITY_LOGOS = {
  "tsa-tech": "/logo/tsa logo (with text).png",
  gwi: "/logo/logo GWI.png",
  govadv: "/logo/LOGO GOV.png",
  enchante: "/brands/enchante/enchante-kitchen-logo.jpg",
  "dna-studio": "/logo/DNA Logo.png"
};

export default function BrandsPage({ navigateTo }) {
  useEffect(() => {
    const hash = (window.location.hash || "").replace("#", "").toLowerCase();
    const resolvedHash = hash === "govard" ? "govadv" : hash;
    if (hash && ["tsa-tech", "gwi", "govadv", "govard", "enchante", "dna-studio"].includes(hash)) {
      if (navigateTo) {
        navigateTo(`/business-group/${resolvedHash}`);
      }
      return;
    }

    window.scrollTo(0, 0);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    }
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [navigateTo]);

  const handleInquiry = () => {
    if (navigateTo) navigateTo("/contact");
  };

  const entities = [
    {
      id: "tsa-tech",
      domain: "IT & Technology",
      name: "GovAdv IT & Technology",
      title: "IT & Technology Division",
      tagline: "Purpose-Built Software & Systems for Mission-Critical Operations",
      mandate:
        "Since 2018, GovAdv IT & Technology has developed specialized software products, operational dashboards, and mission-critical technology solutions. From custom enterprise platforms and the HELP Dashboard System to resilient systems integration, every solution is engineered for security, precision, and real-world operational performance.",
      metrics: [
        { label: "Operational Track Record", value: "Since 2018" },
        { label: "Core Solutions", value: "Software & Systems" },
        { label: "Execution Standard", value: "Precision & Reliability" }
      ],
      deliverables: [
        "Purpose-Built Software Products & Digital Platforms",
        "HELP Dashboard System & Operational Monitoring UI",
        "Enterprise Information Architecture & System Integration",
        "Resilient Mission-Critical Technology Infrastructure"
      ],
      useTechCollage: true,
      photo: "/final-photos/brands/technology/TSAIT.jpeg",
      photoCaption: "Purpose-Built Software Products & Technology Solutions · GovAdv IT & Technology",
      venues: "Enterprise Workloads · Public-Sector Platforms · Command Infrastructure",
      featuredEvent: {
        name: "Cyber Awareness & Range Training KEMENHAN",
        slug: "cyber-awareness-range-training-kemenham"
      }
    },
    {
      id: "gwi",
      domain: "Event Management & Commercial MICE",
      name: "GWI",
      title: "GWI | Event Management & MICE",
      tagline: "Bringing the Right Audience to the Right Experience",
      mandate:
        "Gema Waskita Interaktifa (GWI) is TSA’s turnkey event management, commercial MICE, exhibitions, and brand activation division. Supported by an organic multisector database of more than 20,000 contacts, GWI curates high-value delegates and buyers to transform client mandates into commercially meaningful exhibitions, conferences, and activations.",
      metrics: [
        { label: "Audience Database", value: "20,000+ Contacts" },
        { label: "Target Sectors", value: "Multi-Sector" },
        { label: "Core Portfolio", value: "MICE & Activation" }
      ],
      deliverables: [
        "Turnkey Event Management & Commercial MICE",
        "Multi-Hall Trade Exhibitions & Commercial Expos",
        "Brand Activations & Experiential Audience Engagement",
        "Business-Matching Programs & Curated Delegate Mobilization"
      ],
      photo: gwiPhoto,
      imgPosition: "object-[center_30%]",
      photoCaption: "Thales–KADIN Indonesia's Innovation Day Commercial MICE Operations at Fairmont Jakarta",
      venues: "Fairmont Jakarta · The St. Regis Jakarta · National & International Convention Centres",
      featuredEvent: {
        name: "Thales–KADIN Indonesia's Innovation Day",
        slug: "thales-kadin-innovation-day"
      }
    },
    {
      id: "govadv",
      domain: "Government Advisory",
      name: "GovAdv",
      title: "Government Advisory Division",
      tagline: "Navigating Institutions, Advancing Strategic Objectives",
      mandate:
        "GovAdv is TSA’s government advisory and institutional engagement division, supporting domestic and international organizations in building strategic stakeholder relationships across Indonesia. Drawing on deep experience engaging ministries, regulators, diplomatic communities, and private-sector partners, GovAdv guides institutional dialogue with discretion and integrity.",
      metrics: [
        { label: "Sector Scope", value: "Public & Diplomatic" },
        { label: "Core Methodology", value: "Stakeholder Mapping" },
        { label: "Engagement Ethos", value: "Discretion & Trust" }
      ],
      deliverables: [
        "Government Advisory & Institutional Engagement",
        "Strategic Stakeholder Relationship Building",
        "Public-Sector Landscape & Policy Context Analysis",
        "Discreet Multi-Stakeholder Dialogue & Partnership Facilitation"
      ],
      photo: "/brands/gov-adv/govadv.jpg",
      imgPosition: "object-[center_20%]",
      photoCaption: "Indonesian Government Officials Attending Institutional Policy Forum",
      venues: "Government Ministries · Diplomatic Missions · Public Institutions · Policy Conclaves",
      featuredEvent: {
        name: "Jakarta Geopolitical Forum IX/2025",
        slug: "jakarta-geopolitical-forum-ix-2025"
      }
    },
    {
      id: "enchante",
      domain: "Food & Beverage",
      name: "Enchantée Kitchen",
      title: "Food & Beverage Division",
      tagline: "Thoughtfully Prepared, Distinctively Presented",
      mandate:
        "Enchantée Kitchen is TSA’s food and beverage division, creating thoughtfully prepared culinary products and catering experiences for corporate, social, and private occasions. Every offering is developed with attention to flavour, quality, presentation, and the character of the occasion it is intended to complement. From intimate gatherings to larger-scale events, Enchantée Kitchen provides food and hospitality solutions tailored to each client’s requirements with warmth, refinement, and reliable service.",
      metrics: [
        { label: "Occasion Scope", value: "Corporate & Private" },
        { label: "Culinary Standard", value: "Artisanal Quality" },
        { label: "Service Ethos", value: "Warmth & Poise" }
      ],
      deliverables: [
        "Corporate Dining & Executive Conference Catering",
        "Social Celebrations & Private Occasion Hospitality",
        "Curated Culinary Products & Bespoke Tasting Menus",
        "Distinctive Presentation, Tablescape & Service Staffing"
      ],
      photo: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.31.jpeg",
      imgPosition: "object-[center_45%]",
      photoCaption: "Handcrafted Pasta & Culinary Presentation · Enchantée Kitchen",
      venues: "Corporate Plenaries · Private Estates · Five-Star Ballrooms · Curated Social Venues",
      featuredEvent: {
        name: "Annual Diplomatic Corps & Ambassadorial Gala",
        slug: "diplomatic-corps-ambassadorial-gala-dinner-2024"
      }
    },
    {
      id: "dna-studio",
      domain: "Digital Content & Creative Production",
      name: "DNA Studio",
      title: "Digital Content & Creative Production Suite",
      tagline: "Creative Production & Multimedia Storytelling",
      mandate:
        "Headquartered at Sudirman Park in Central Jakarta, DNA Studio is TSA's digital content and creative production unit. We conceptualize and produce studio podcasts, executive video interviews, brand campaign visuals, and multi-camera multimedia productions engineered for digital and event audiences.",
      metrics: [
        { label: "Syndicated Viewers", value: "2.4M+" },
        { label: "Production Suite", value: "4K Studio Rig" },
        { label: "Studio Location", value: "Sudirman Park, Jakarta" }
      ],
      deliverables: [
        "Digital Content Strategy & Campaign Production",
        "Executive Podcast Studio & Leader Interview Series",
        "Multi-Camera Video Directing & Post-Production",
        "Visual Storytelling & Brand Multimedia Assets"
      ],
      photo: "/brands/dna-studio/dna-podcast.jpg",
      imgPosition: "object-[center_25%]",
      photoCaption: "DNA Studio Executive Podcast & Creative Production Suite",
      venues: "Sudirman Park · Soehanna Hall SCBD · Digital Media Channels",
      featuredEvent: {
        name: "DNA Studio Leader Dialogue: Geopolitical Horizons 2026",
        slug: "dna-studio-leader-dialogue-geopolitical-horizons-2026"
      }
    }
  ];

  const handleOpenEntity = (unitId) => {
    const path = `/business-group/${unitId}`;
    if (navigateTo) {
      navigateTo(path);
    } else {
      window.location.href = path;
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#071731] font-sans pt-20 sm:pt-28 pb-12 sm:pb-16 selection:bg-[#C8102E] selection:text-white">

      {/* 1. ARCHITECTURAL EDITORIAL HEADER */}
      <section id="overview" className="max-w-[1520px] mx-auto px-4 sm:px-8 pt-4 sm:pt-8 pb-6 scroll-mt-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-6 sm:pb-8 border-b border-[#071731]/10">

          <div className="lg:col-span-8 space-y-3 sm:space-y-4">
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[56px] font-semibold text-[#071731] tracking-tight leading-[1.08]">
              The Business Ecosystem &amp; <br />
              <span className="font-editorial italic font-normal text-slate-600">
                Specialized Group Entities.
              </span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base lg:text-lg font-normal leading-relaxed max-w-2xl">
              Operating under parent holding <strong>PT Tricatha Sempiternal Asia</strong>, our five business divisions deliver integrated solutions spanning software &amp; IT systems, turnkey event management, government advisory, food &amp; beverage hospitality, and creative digital production.
            </p>
          </div>

          <div className="lg:col-span-4 flex items-start lg:items-end justify-start lg:justify-end">
            <button
              onClick={handleInquiry}
              className="btn-editorial-red"
            >
              <span>Inquire Group Mandate</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 2. ECOSYSTEM ARCHITECTURE & SYNERGY MAP */}
      <section id="areas" className="max-w-[1520px] mx-auto px-4 sm:px-8 py-8 sm:py-12 border-b border-[#071731]/10 scroll-mt-[80px]">

        {/* Holding Anchor Feature: PT Tricatha Sempiternal Asia */}
        <div className="bg-white border border-[#071731]/10 rounded-lg shadow-xs mb-10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-6 sm:p-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="font-mono text-[11px] text-[#C8102E] font-semibold uppercase tracking-wider">
              Parent Holding &amp; Governance
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#071731]">
              PT Tricatha Sempiternal Asia (Holding)
            </h2>

            <p className="font-editorial italic text-sm sm:text-base text-slate-600">
              "Unified strategic command, institutional protocol, and single-source accountability across 5 specialized practice divisions."
            </p>

            <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Strategic direction, fiduciary oversight, and unified executive command from Sudirman Park, Central Jakarta. All group practices operate under single-source accountability.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs border-t border-[#071731]/10 text-slate-600">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">STRUCTURE</span>
                <span className="font-semibold text-[#071731] block mt-0.5">Holding Ecosystem</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">DIVISIONS</span>
                <span className="font-semibold text-[#071731] block mt-0.5">5 Specialized Entities</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">HEADQUARTERS</span>
                <span className="font-semibold text-[#071731] block mt-0.5">Sudirman Park, Jakarta</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BusinessGroupOverviewComposition
              onNavigate={navigateTo}
              aspectClass="aspect-[16/11]"
            />
          </div>
        </div>

        {/* Operating Entities Seamless Connected Composition */}
        <div
          className="grid grid-cols-1 md:grid-cols-6 gap-0 gap-x-0 gap-y-0 m-0 p-0 rounded-xl overflow-hidden border border-[#071731]/12 bg-[#071731] shadow-sm"
          style={{ gap: 0, rowGap: 0, columnGap: 0 }}
        >
          {entities.map((unit, idx) => {
            const logoSrc = ENTITY_LOGOS[unit.id];
            const spanClass = idx < 2 ? "md:col-span-3" : "md:col-span-2";
            const targetPath = `/business-group/${unit.id}`;

            return (
              <a
                key={unit.id}
                id={unit.id}
                href={targetPath}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenEntity(unit.id);
                }}
                className={`group rounded-none border-0 outline-none shadow-none m-0 bg-white overflow-hidden transition-colors duration-300 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-20 ${spanClass}`}
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#071731]">
                    {unit.useTechCollage ? (
                      <TechCollageShowcase className="w-full h-full transition-transform duration-700 group-hover:scale-102" />
                    ) : (
                      <img
                        src={unit.photo}
                        alt={unit.name}
                        loading="lazy"
                        className={`w-full h-full object-cover ${unit.imgPosition || "object-center"} transition-transform duration-700 group-hover:scale-103`}
                      />
                    )}
                  </div>

                  <div className="p-6 sm:p-7 space-y-3">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#C8102E] uppercase block">
                      {unit.domain}
                    </span>

                    <div className="flex items-center gap-3">
                      {logoSrc && (
                        <img
                          src={logoSrc}
                          alt={`${unit.name} logo`}
                          loading="lazy"
                          className="h-9 sm:h-10 w-auto max-w-[82px] object-contain shrink-0"
                        />
                      )}
                      <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#071731] group-hover:text-[#C8102E] transition-colors">
                        {unit.name}
                      </h3>
                    </div>

                    <p className="font-editorial italic text-sm text-slate-600">
                      "{unit.tagline}"
                    </p>

                    <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed line-clamp-3">
                      {unit.mandate}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 bg-[#FAF9F6] flex items-center justify-between text-xs font-mono font-semibold text-[#071731] group-hover:bg-[#071731] group-hover:text-white transition-colors min-h-[48px]">
                  <span>View {unit.name} Page</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C8102E] group-hover:text-white transition-colors" />
                </div>
              </a>
            );
          })}
        </div>

      </section>
      {/* 4. MARKETS & PROTOCOL FOOTPRINT MATRIX */}
      <section id="partnerships" className="max-w-[1520px] mx-auto px-4 sm:px-8 py-16 sm:py-20 border-b border-[#071731]/10 scroll-mt-[80px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#071731]/10">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#071731] tracking-tight">
              Cross-Sector Operational Coverage
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md font-normal leading-relaxed">
            Delivering sovereign protocol, commercial MICE exhibitions, and corporate shareholder summits across Southeast Asia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 font-sans text-xs">
          <div className="p-6 bg-white border border-[#071731]/10 rounded space-y-3 shadow-xs">
            <div className="font-mono text-[11px] font-bold text-[#C8102E] uppercase">
              Sovereign &amp; Diplomatic
            </div>
            <div className="font-heading text-base font-semibold text-[#071731]">
              Ministerial &amp; Embassy Conclaves
            </div>
            <p className="text-slate-600 leading-relaxed">
              Bilateral ministerial plenaries, head-of-state diplomatic banquets, and sovereign treaty signing ceremonies.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#071731]/10 rounded space-y-3 shadow-xs">
            <div className="font-mono text-[11px] font-bold text-[#C8102E] uppercase">
              State-Owned Enterprises
            </div>
            <div className="font-heading text-base font-semibold text-[#071731]">
              National Corporate Assemblies
            </div>
            <p className="text-slate-600 leading-relaxed">
              Holding leadership assemblies, ESG investor symposiums, and national corporate governance conclaves.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#071731]/10 rounded space-y-3 shadow-xs">
            <div className="font-mono text-[11px] font-bold text-[#C8102E] uppercase">
              Trade &amp; Commercial MICE
            </div>
            <div className="font-heading text-base font-semibold text-[#071731]">
              Multi-Hall Trade Expositions
            </div>
            <p className="text-slate-600 leading-relaxed">
              Multi-hall energy transition expos, maritime congresses, clean tech showcases, and B2B buyer-seller matchmaking.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#071731]/10 rounded space-y-3 shadow-xs">
            <div className="font-mono text-[11px] font-bold text-[#C8102E] uppercase">
              Civic &amp; Media Broadcast
            </div>
            <div className="font-heading text-base font-semibold text-[#071731]">
              Mass Assemblies &amp; Telepresence
            </div>
            <p className="text-slate-600 leading-relaxed">
              Mass public cultural heritage assemblies, 4K television syndication, and interactive thought leadership broadcasts.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CLOSING INQUIRY PANEL (Selective Navy Contrast Moment) */}
      <section className="max-w-[1520px] mx-auto px-4 sm:px-8 mt-10 sm:mt-14">
        <div className="bg-[#071731] text-white rounded-lg sm:rounded-xl p-6 sm:p-10 border border-[#071731] shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight font-heading leading-tight">
                Engage the TSA Business Group.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
                Coordinate with our executive directorate at Sudirman Park in Central Jakarta to align one or multiple group practices with your organization's strategic mandates.
              </p>
            </div>

            <div className="shrink-0">
              <button
                onClick={handleInquiry}
                className="btn-editorial-red"
              >
                <span>Initiate Group Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}