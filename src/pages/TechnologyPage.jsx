import React from "react";
import { ArrowRight, Cpu, Database, Network, Shield, Terminal } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand } from "../components/EntityPageChrome";
import { featuredProjects } from "../data/tsaData";
import TechCollageShowcase from "../components/TechCollageShowcase";

const operationsWallImg = "/final-photos/brands/technology/TSAIT.jpeg";
const emblemImg = "/brands/tsa-emblem.png";

const ENGINEERING_DISCIPLINES = [
  {
    code: "SYS-01",
    title: "Custom Software & Enterprise Products",
    description:
      "Designing and engineering purpose-built software products, web applications, and digital interfaces tailored to administrative control, reporting, and complex operational workflows.",
    focus: "Bespoke software engineering & UI architecture",
    icon: Terminal
  },
  {
    code: "SYS-02",
    title: "Data Dashboards & Operational Monitoring",
    description:
      "Rooted in TSA's 2018 work on the HELP Dashboard System, transforming multi-source operational inputs into responsive executive dashboards and analytical monitoring screens.",
    focus: "Real-time dashboards & operational analytics",
    icon: Database
  },
  {
    code: "SYS-03",
    title: "Enterprise Integration & System Architecture",
    description:
      "Connecting legacy software platforms with modern enterprise technology stacks through structured APIs, data pipelines, and dependable technical maintenance.",
    focus: "End-to-end systems integration & upgrades",
    icon: Network
  },
  {
    code: "SYS-04",
    title: "Mission-Critical Infrastructure & Security",
    description:
      "Building resilient, security-conscious technical systems engineered for high availability, role-based governance, and reliable continuous operation.",
    focus: "High-reliability systems & infrastructure",
    icon: Shield
  }
];

const DEPLOYMENT_SECTORS = [
  {
    sector: "Enterprise & Institutional Workloads",
    note: "Mission-critical monitoring dashboards and HELP Dashboard System delivery initiated in 2018."
  },
  {
    sector: "Digital Platforms & Custom Web Systems",
    note: "Purpose-built software products, application backends, and interactive management portals."
  },
  {
    sector: "Command Centers & Data Telemetry",
    note: "Integrated command-wall visualization and real-time operational coordination interfaces."
  },
  {
    sector: "Financial & Commercial Organizations",
    note: "Enterprise software integrations, workflow automation, and resilient IT solutions."
  }
];

/**
 * Dedicated detail page for GovAdv IT & Technology (/business-group/tsa-tech).
 * Styled as a structured technical architecture monograph in TSA daylight tones.
 */
export default function TechnologyPage({ navigateTo }) {
  const govTechProject = featuredProjects.find((p) => p.id === 4);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#071731] font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="tsa-tech"
        currentLabel="GovAdv IT & Technology"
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
                  alt="GovAdv IT & Technology emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#C8102E] font-semibold">
                  GovAdv Technology Division
                </div>
                <div className="text-xs font-mono text-slate-500">
                  PT Tricatha Sempiternal Asia
                </div>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#071731] tracking-tight leading-[1.08]">
              GovAdv IT &amp; Technology
            </h1>

            <p className="font-editorial italic text-lg sm:text-2xl text-[#0A1F44]/85">
              "Purpose-Built Software &amp; Systems for Mission-Critical Operations"
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Starting with the HELP Dashboard System in 2018, GovAdv IT &amp; Technology builds software products, intuitive user interfaces, operational monitoring dashboards, and integrated enterprise infrastructure engineered for mission-critical reliability.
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
              <TechCollageShowcase className="w-full h-full" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-slate-500">
              <span>Software Interfaces, Dashboards &amp; Technology Solutions Showcase</span>
              <span className="text-[#071731] font-semibold">GovAdv IT &amp; Technology</span>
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
              Enterprise software &amp; mission-critical dashboards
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
              Software platforms, data systems &amp; enterprise IT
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
                src={operationsWallImg}
                alt="AI-Driven Operations systems integration command wall and real-time software solution display"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Command Interfaces &amp; Systems Deployment
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Integrating custom software dashboards, monitoring visualizations, and enterprise systems infrastructure so operational teams act on timely, reliable data.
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

      <EntityContactBand
        entityName="GovAdv IT & Technology"
        headline="Discuss custom systems, dashboards, or enterprise deployment."
        description="Coordinate directly with TSA's technical leadership and project secretariat regarding software engineering requirements, monitoring dashboards, or integrated summit technology."
        inquirySubject="Technical Consultation Inquiry — GovAdv IT & Technology"
        navigateTo={navigateTo}
      />
    </div>
  );
}
