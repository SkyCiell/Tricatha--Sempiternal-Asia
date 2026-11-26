import React from "react";
import { ArrowRight, Cpu, Database, Network, Shield, Terminal } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand, EntityLinkedEvents } from "../components/EntityPageChrome";
import { featuredProjects } from "../data/tsaData";

const heroOpsImg = "/final-photos/brands/technology/TSAIT.jpeg";
const cryptoBriefingImg = "/brands/technology/tsa-it.jpg";
const emblemImg = "/brands/tsa-emblem.png";

const ENGINEERING_DISCIPLINES = [
  {
    code: "SYS-01",
    title: "Custom Software & Enterprise Systems",
    description:
      "Designing and engineering purpose-built web applications and operational platforms tailored to institutional reporting, administrative control, and complex organizational workflows.",
    focus: "Bespoke web engineering & system architecture",
    icon: Terminal
  },
  {
    code: "SYS-02",
    title: "Data Dashboards & Operational Monitoring",
    description:
      "Rooted in TSA's 2018 founding work on the HELP Dashboard System for Indonesian law enforcement agencies, converting multi-source institutional inputs into clear executive command interfaces.",
    focus: "Law enforcement & institutional analytics",
    icon: Database
  },
  {
    code: "SYS-03",
    title: "Enterprise Integration & Deployment",
    description:
      "Bridging legacy institutional software with modern enterprise technology stacks through disciplined deployment, system integration, and continuous technical maintenance.",
    focus: "End-to-end IT infrastructure upgrades",
    icon: Network
  },
  {
    code: "SYS-04",
    title: "High-Security Forum & Summit Tech Ops",
    description:
      "Providing technical infrastructure, delegate workflow digitization, and resilient operational coordination across national summits, bilateral forums, and defense briefings.",
    focus: "Mission-critical on-site technical operations",
    icon: Shield
  }
];

const DEPLOYMENT_SECTORS = [
  {
    sector: "Indonesian Law Enforcement Agencies",
    note: "Mission-critical monitoring dashboards and HELP Dashboard System delivery initiated in 2018."
  },
  {
    sector: "Government Ministries & Public Agencies",
    note: "Custom web systems, digital governance workflows, and inter-agency operational tools."
  },
  {
    sector: "Defense, Aerospace & Cybersecurity Summits",
    note: "Technical coordination supporting international defense and security leadership dialogues."
  },
  {
    sector: "Financial & Enterprise Organizations",
    note: "Enterprise software integrations and technical summit command environments."
  }
];

/**
 * Dedicated detail page for TSA IT & Technology (/business-group/tsa-tech).
 * Styled as a structured technical architecture monograph in TSA daylight tones.
 */
export default function TechnologyPage({ navigateTo }) {
  const govTechProject = featuredProjects.find((p) => p.id === 4);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#071731] font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="tsa-tech"
        currentLabel="TSA IT & Technology"
        navigateTo={navigateTo}
      />

      {/* HERO: Structured Technical Split Header */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded bg-[#FAF9F6] border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={emblemImg}
                  alt="TSA IT & Technology emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#C8102E] font-semibold">
                  TSA Technology Division
                </div>
                <div className="text-xs font-mono text-slate-500">
                  PT Tricatha Sempiternal Asia
                </div>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#071731] tracking-tight leading-[1.08]">
              TSA IT &amp; Technology
            </h1>

            <p className="font-editorial italic text-lg sm:text-2xl text-[#0A1F44]/85">
              "Purpose-Built Technology for Mission-Critical Operations"
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Founded on software and operational systems work delivered for Indonesian law enforcement agencies through the HELP Dashboard System since 2018, TSA IT &amp; Technology engineers custom software, real-time monitoring tools, and integrated enterprise infrastructure for public and private institutions.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo?.("/contact")}
                className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Schedule Technical Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#tsa-tech-architecture"
                className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#071731] hover:text-[#C8102E] transition-colors"
              >
                <span>Review System Architecture</span>
                <Cpu className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[4/3] overflow-hidden border border-[#CBD5E1] bg-[#071731]">
              <img
                src={heroOpsImg}
                alt="AI-Driven Operations command screen demonstration attended by enterprise and security delegates"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-slate-500">
              <span>AI-Driven Operations &amp; Security Systems Showcase</span>
              <span className="text-[#071731] font-semibold">TSA Technical Operations</span>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED TECHNICAL PARAMETERS BAR */}
      <section className="bg-[#071731] text-white border-b border-white/10">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="py-6 sm:pr-6 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Founding Milestone
            </div>
            <div className="font-heading text-xl font-bold">
              HELP Dashboard System (2018)
            </div>
            <div className="text-xs text-slate-300">
              Delivered for Indonesian law enforcement agencies
            </div>
          </div>

          <div className="py-6 sm:px-6 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Technical Leadership
            </div>
            <div className="font-heading text-xl font-bold">
              R. Januardy — Chief Technology Officer
            </div>
            <div className="text-xs text-slate-300">
              Custom software engineering, web platforms &amp; infrastructure
            </div>
          </div>

          <div className="py-6 sm:pl-6 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Primary Mandate
            </div>
            <div className="font-heading text-xl font-bold">
              Systems &amp; Intelligence Integration
            </div>
            <div className="text-xs text-slate-300">
              Public security, ministerial systems &amp; enterprise IT
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM ARCHITECTURE LEDGER */}
      <section id="tsa-tech-architecture" className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
              Engineering Capabilities
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight">
              Four Core Technology Pillars
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From dashboard architecture to enterprise integration, every deployment prioritizes system reliability, institutional accountability, and clean operational handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E8F0] bg-white">
            {ENGINEERING_DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="p-7 sm:p-9 border-r border-b border-[#E2E8F0] flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#C8102E] tracking-wider">
                        {item.code}
                      </span>
                      <Icon className="w-5 h-5 text-[#071731]/70" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#071731] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] text-xs font-mono text-slate-500">
                    Scope: <span className="text-[#071731] font-semibold">{item.focus}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRIEFING ROOM DOCUMENTATION & SECTOR RECORD */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="aspect-[16/9] overflow-hidden border border-[#E2E8F0] bg-[#071731]">
              <img
                src={cryptoBriefingImg}
                alt="Public Sector Blockchain & Crypto Intelligence Knowledge Sharing Session at AYANA Midplaza Jakarta"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Knowledge Transfer &amp; Public Sector Sessions
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Public-sector intelligence and technology knowledge-sharing session convened at AYANA Midplaza Jakarta, bringing together regulatory stakeholders and technical analysts around emerging digital infrastructure topics.
              </p>
            </div>

            {govTechProject && (
              <div className="p-6 bg-[#FAF9F6] border border-[#E2E8F0] space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                  Featured Deployment Record · {govTechProject.year}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#071731]">
                  {govTechProject.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {govTechProject.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-[#071731]">
                  {govTechProject.highlights.map((h) => (
                    <span key={h}>· {h}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Deployment Footprint
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                Operating Sectors
              </h2>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {DEPLOYMENT_SECTORS.map((item) => (
                <div key={item.sector} className="py-5 space-y-1.5">
                  <div className="font-heading font-bold text-base text-[#071731]">
                    {item.sector}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EntityLinkedEvents
        kicker="Related Technical & Defense Program"
        heading="Field Technology Briefings"
        slugs={["thales-kadin-innovation-day"]}
        navigateTo={navigateTo}
      />

      <EntityContactBand
        entityName="TSA IT & Technology"
        headline="Discuss custom systems, dashboards, or enterprise deployment."
        description="Coordinate directly with TSA's technical leadership and project secretariat regarding software engineering requirements, monitoring dashboards, or integrated summit technology."
        inquirySubject="Technical Consultation Inquiry — TSA IT & Technology"
        navigateTo={navigateTo}
      />
    </div>
  );
}
