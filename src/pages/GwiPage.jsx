import React from "react";
import { ArrowRight, Building2, Globe, Megaphone, Users } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand, EntityLinkedEvents } from "../components/EntityPageChrome";

const bannerSummitImg = "/events/appmbgi-national-summit-2026/imgi_14_60c211_18769577f5014a8e9a7eb0189eb266bc~mv2.jpg";
const fieldOpsTeamImg = "/brands/gwi/gwi.jpg";

const GWI_SERVICES = [
  {
    title: "National & International Conferences",
    detail:
      "End-to-end delivery of plenary forums, keynote programming, institutional summits, and bilateral conferences connecting Indonesian policymakers with international delegations.",
    icon: Globe
  },
  {
    title: "Exhibitions & Business-Matching Forums",
    detail:
      "Structured B2B and G2B matchmaking sessions, exhibitor floor operations, and moderated buyer-supplier meetings built to convert attendance into measurable commercial partnerships.",
    icon: Building2
  },
  {
    title: "Target Audience & Stakeholder Mobilization",
    detail:
      "Data-informed audience acquisition leveraging an established institutional database of over 20,000 targeted contacts across ministries, embassies, state enterprises, and C-suite leaders.",
    icon: Megaphone
  },
  {
    title: "Corporate Gatherings & Institutional Retreats",
    detail:
      "Coordinated town halls, corporate incentive programs, and organizational retreats executing hospitality, logistics, team-building programming, and executive protocol under unified command.",
    icon: Users
  }
];

const AUDIENCE_SEGMENTS = [
  "Indonesian Government Ministries & Regional Authorities",
  "Diplomatic Missions & Bilateral Business Chambers",
  "C-Suite Executives, Investors & Trade Associations",
  "State-Owned Enterprises & Public Institution Leadership"
];

/**
 * Dedicated detail page for GWI — PT Gema Waskita Interaktifa (/business-group/gwi).
 * Styled as a high-scale summit showcase anchoring its flagship dark hero to real event execution.
 */
export default function GwiPage({ navigateTo }) {
  return (
    <div className="min-h-screen bg-[#071731] text-white font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="gwi"
        currentLabel="GWI · PT Gema Waskita Interaktifa"
        navigateTo={navigateTo}
        dark
      />

      {/* HERO: Full-Bleed Summit Stage & Positioning */}
      <section className="relative border-b border-white/10">
        <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[580px] flex items-end overflow-hidden bg-[#050F22]">
          <img
            src={bannerSummitImg}
            alt="APPMBGI National Summit plenary auditorium orchestrated with national institutional delegates"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071731] via-[#071731]/70 to-[#071731]/30" />

          <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#FF8596] font-semibold">
                PT Gema Waskita Interaktifa · Experiential MICE Division
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06]">
                GWI
              </h1>

              <p className="font-editorial italic text-lg sm:text-2xl text-slate-200">
                "Bringing the Right Audience to the Right Experience"
              </p>

              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed pt-1">
                PT Gema Waskita Interaktifa manages national and international conferences, summits, exhibitions, business-matching forums, and corporate retreats — connecting institutional clients with verified audiences through precision delegate mobilization and end-to-end event delivery.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo?.("/contact")}
                  className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Commission Event Production</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#gwi-programs"
                  className="min-h-[44px] px-5 py-2.5 border border-white/25 hover:bg-white hover:text-[#071731] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors rounded-[4px]"
                >
                  <span>Inspect Verified Summits</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REACH & FIELD COMMAND BAND */}
      <section className="py-16 sm:py-20 bg-white text-[#071731] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[3/2] overflow-hidden border border-[#CBD5E1] bg-[#071731]">
              <img
                src={fieldOpsTeamImg}
                alt="PT Tricatha Sempiternal Asia and GWI field operations personnel stationed at Indonesia Europe Investment Summit"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
              <span>Event Protocol &amp; Delegate Coordination Team</span>
              <span className="text-[#071731] font-semibold">Indonesia–Europe Investment Summit</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Audience Curation &amp; Mobilization
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                20,000+ Targeted Contacts Across Public &amp; Private Sectors
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every successful forum depends on who is in the room. GWI couples turnkey venue production and run-of-show management with structured audience acquisition — mobilizing vetted participants from ministerial offices, foreign chambers, and enterprise leadership teams.
            </p>

            <div className="pt-2 space-y-3 border-t border-[#E2E8F0]">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                Primary Audience Constituencies
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AUDIENCE_SEGMENTS.map((segment) => (
                  <div
                    key={segment}
                    className="p-3.5 bg-[#FAF9F6] border border-[#E2E8F0] text-sm font-medium text-[#071731]"
                  >
                    {segment}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE MICE CAPABILITIES */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6] text-[#071731]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
              Service Scope
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              Full-Cycle Corporate Event Execution
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              From bilateral ministerial summits in Central Jakarta to large-scale organizational retreats in West Java, GWI delivers structured hospitality, technical operations, and stakeholder alignment.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0] bg-white px-6 sm:px-8">
            {GWI_SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-2 flex items-center gap-2 text-xs font-mono text-[#C8102E] font-bold">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>0{index + 1}</span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#071731]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div id="gwi-programs">
        <EntityLinkedEvents
          kicker="Verified Event Portfolio"
          heading="Conferences, Summits & Corporate Programs"
          slugs={[
            "appmbgi-national-summit-2026",
            "indonesia-europe-investment-summit-2023",
            "team-building-bp-tapera-2025"
          ]}
          navigateTo={navigateTo}
          dark
        />
      </div>

      <EntityContactBand
        entityName="GWI (PT Gema Waskita Interaktifa)"
        headline="Plan your upcoming summit, business-matching forum, or corporate program."
        description="Coordinate with TSA's Secretariat and GWI directors to review event scope, delegate targets, venue logistics, and integrated timeline execution."
        inquirySubject="Event Production Inquiry — GWI (PT Gema Waskita Interaktifa)"
        navigateTo={navigateTo}
        dark
      />
    </div>
  );
}
