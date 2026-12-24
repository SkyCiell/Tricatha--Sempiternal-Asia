import React from "react";
import { ArrowRight, Building2, FileText, Globe, Scale } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand, EntityLinkedEvents } from "../components/EntityPageChrome";

const ministerialPlenaryImg = "/brands/gov-adv/govadv-jgf-hd.jpg";
const defenseBriefingImg = "/final-photos/brands/gov-adv/GoADV.jpeg";

const CHARTER_PARAMETERS = [
  { label: "Practice Identity", value: "Government Advisory & Institutional Relations" },
  { label: "Institutional Scope", value: "Ministries, Legislators, Diplomatic Missions & Regulators" },
  { label: "Operating Principles", value: "Compliance, Discretion & Institutional Trust" },
  { label: "Holding Integration", value: "PT Tricatha Sempiternal Asia · Sudirman Park" }
];

const ADVISORY_PILLARS = [
  {
    code: "GA-01",
    title: "Institutional & Stakeholder Mapping",
    summary:
      "Identifying relevant ministerial directorates, legislative committees, regulatory agencies, and bilateral trade counterparts aligned with a client's long-term mandate in Indonesia.",
    icon: Building2
  },
  {
    code: "GA-02",
    title: "Policy Dialogue & Forum Architecture",
    summary:
      "Structuring constructive roundtables, closed-door executive briefings, and legal or policy launch forums that bring public decision-makers and private enterprises into informed dialogue.",
    icon: Scale
  },
  {
    code: "GA-03",
    title: "Bilateral & Chamber Relationship Management",
    summary:
      "Supporting cross-border enterprises, foreign chambers of commerce, and domestic industry bodies in coordinating public-private cooperation and institutional partnerships.",
    icon: Globe
  },
  {
    code: "GA-04",
    title: "Diplomatic Protocol & Discreet Execution",
    summary:
      "Managing high-stakes protocol arrangements, formal correspondence, delegation sequencing, and sensitive briefing coordination with rigorous confidentiality.",
    icon: FileText
  }
];

/**
 * Dedicated detail page for GovAdv (/business-group/govadv).
 * Styled as a restrained editorial policy monograph with dual documentary photography.
 */
export default function GovAdvPage({ navigateTo }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#071731] font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="govadv"
        currentLabel="GovAdv · Government Advisory"
        navigateTo={navigateTo}
      />

      {/* HERO: Archival Policy Dossier Header */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#C8102E] font-semibold">
              GovAdv · Government Advisory Practice
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.06] text-[#071731]">
              Government Advisory &amp; Institutional Engagement
            </h1>

            <p className="font-editorial italic text-lg sm:text-2xl text-[#0A1F44]/85">
              "Navigating Institutions, Advancing Strategic Objectives"
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              GovAdv serves as the government advisory and institutional engagement practice of PT Tricatha Sempiternal Asia, helping domestic and international organizations build strategic stakeholder relationships across government institutions, regulatory bodies, and diplomatic communities in Indonesia.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo?.("/contact")}
                className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Initiate Confidential Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Side Practice Charter Table */}
          <div className="lg:col-span-5 bg-[#FAF9F6] border border-[#CBD5E1] divide-y divide-[#E2E8F0]">
            <div className="px-6 py-4 bg-[#071731] text-white text-[11px] font-mono uppercase tracking-widest font-semibold">
              Practice Charter &amp; Mandate Parameters
            </div>
            {CHARTER_PARAMETERS.map((row) => (
              <div key={row.label} className="px-6 py-4 flex flex-col gap-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {row.label}
                </span>
                <span className="text-sm font-semibold text-[#071731]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTARY DIPTYCH: Genuine Institutional & Ministerial Photography */}
      <section className="py-14 sm:py-16 bg-[#FAF9F6] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <figure className="space-y-3">
            <div className="aspect-[3/2] overflow-hidden border border-[#CBD5E1] bg-[#071731]">
              <img
                src={ministerialPlenaryImg}
                alt="Cabinet officials, diplomatic envoys, and plenary speakers standing on stage at Jakarta Geopolitical Forum IX/2025"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-600 leading-relaxed">
              Cabinet officials, diplomatic envoys, and policy leaders gathered on stage during Jakarta Geopolitical Forum IX/2025.
            </figcaption>
          </figure>

          <figure className="space-y-3">
            <div className="aspect-[3/2] overflow-hidden border border-[#CBD5E1] bg-[#071731]">
              <img
                src={defenseBriefingImg}
                alt="Executive briefing conducted with uniformed Indonesian institutional personnel"
                className="w-full h-full object-cover object-[center_30%]"
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-600 leading-relaxed">
              Executive advisory session connecting organizational leaders with senior defence and institutional officials.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ADVISORY PRACTICE FRAMEWORK */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
              Advisory Scope
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight">
              Structured Institutional Engagement
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              GovAdv operates with discipline, transparency in compliance, and practical understanding of how public-sector policy dialogues and regulatory frameworks are coordinated.
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {ADVISORY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-2 flex items-center gap-2.5 text-xs font-mono font-bold text-[#C8102E]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{pillar.code}</span>
                  </div>
                  <h3 className="md:col-span-4 font-heading text-xl font-bold text-[#071731]">
                    {pillar.title}
                  </h3>
                  <p className="md:col-span-6 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EntityLinkedEvents
        kicker="Documented Policy & Diplomatic Forums"
        heading="Institutional & Legislative Gatherings"
        slugs={[
          "jakarta-geopolitical-forum-ix-2025",
          "book-launching-restorative-justice",
          "empowering-women-in-politics"
        ]}
        navigateTo={navigateTo}
      />

      <EntityContactBand
        entityName="GovAdv (Government Advisory)"
        headline="Arrange a discreet consultation regarding institutional relations or policy dialogue."
        description="Contact PT Tricatha Sempiternal Asia's Secretariat directly to schedule an exploratory discussion with GovAdv directors on stakeholder mapping or formal forum execution."
        inquirySubject="Confidential Consultation — GovAdv Government Advisory"
        navigateTo={navigateTo}
      />
    </div>
  );
}
