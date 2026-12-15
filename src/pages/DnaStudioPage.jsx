import React from "react";
import { ArrowRight, Headphones, Mic, Radio, Video } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand, EntityLinkedEvents } from "../components/EntityPageChrome";
import { featuredProjects } from "../data/tsaData";

const studioPodcastImg = "/brands/dna-studio/dna-podcast.jpg";
const interpretationArrayImg = "/brands/dna-studio/dna-studio.jpg";

const STUDIO_PRODUCTION_TRACKS = [
  {
    code: "STD-01",
    title: "Digital Content Strategy & Campaign Videos",
    description:
      "End-to-end concept development, scripting, shooting, and post-production for corporate brand storytelling, social campaigns, and event recap films.",
    icon: Video
  },
  {
    code: "STD-02",
    title: "Executive Podcast & Leader Dialogue Studio",
    description:
      "Dedicated Sudirman Park recording studio fitted with broadcast microphones and acoustic treatment for executive interviews, thought-leadership series, and brand voices.",
    icon: Mic
  },
  {
    code: "STD-03",
    title: "Audio Visual Scenography & Event Multimedia",
    description:
      "Integrated visual direction, motion graphics, sound engineering, and plenary visual storytelling tailored to brand activations and corporate assemblies.",
    icon: Headphones
  },
  {
    code: "STD-04",
    title: "Multi-Camera Creative Recording & Livestreams",
    description:
      "4K multi-camera recording and curated live content streams uniting studio sessions, keynote panels, and brand launches with digital audiences.",
    icon: Radio
  }
];

/**
 * Dedicated detail page for DNA Studio (/business-group/dna-studio).
 * Styled as a broadcast studio control environment tailored to live audio-visual & podcast production.
 */
export default function DnaStudioPage({ navigateTo }) {
  const hybridAgmProject = featuredProjects.find((p) => p.id === 6);

  return (
    <div className="min-h-screen bg-[#071731] text-white font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="dna-studio"
        currentLabel="DNA Studio"
        navigateTo={navigateTo}
        dark
      />

      {/* HERO: Studio Floor Split Dark Composition */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#050F22] border-b border-white/10">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#FF8596] font-semibold">
              Digital Content &amp; Creative Production
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06]">
              DNA Studio
            </h1>

            <p className="font-editorial italic text-lg sm:text-2xl text-slate-200">
              "Where Every Story Comes Alive in Frame"
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              DNA Studio is PT Tricatha Sempiternal Asia's dedicated digital content and creative production unit at Sudirman Park, Central Jakarta — crafting executive podcasts, video series, campaign visuals, and multimedia storytelling for brands and institutions.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo?.("/contact")}
                className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Book Studio or Live Broadcast</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#dna-studio-tracks"
                className="min-h-[44px] px-5 py-2.5 border border-white/25 hover:bg-white hover:text-[#071731] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors rounded-[4px]"
              >
                <span>Production Specifications</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[3/2] overflow-hidden border border-white/15 bg-[#071731]">
              <img
                src={studioPodcastImg}
                alt="DNA Studio executive podcast recording session equipped with broadcast microphones and studio headphones"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
              <span>Leader Dialogue &amp; Studio Recording Suite</span>
              <span className="text-white font-semibold">Sudirman Park · Central Jakarta</span>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED STUDIO TELEMETRY STRIP */}
      <section className="bg-[#071731] border-b border-white/10">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="py-6 sm:pr-6 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Verified Broadcast Reach
            </div>
            <div className="font-heading text-2xl font-bold text-white">
              2.4M+ Syndicated Viewers
            </div>
            <div className="text-xs text-slate-300">
              Across livestreamed forums and broadcast transmissions
            </div>
          </div>

          <div className="py-6 sm:px-6 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Studio &amp; Creative Direction
            </div>
            <div className="font-heading text-xl font-bold text-white">
              Raditya Pratama &amp; Joseph Saryuf
            </div>
            <div className="text-xs text-slate-300">
              Multimedia broadcasting, stage scenography &amp; post-production
            </div>
          </div>

          <div className="py-6 sm:pl-6 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Production Infrastructure
            </div>
            <div className="font-heading text-2xl font-bold text-white">
              4K Multi-Camera Suite
            </div>
            <div className="text-xs text-slate-300">
              In-house soundstage &amp; mobile plenary broadcast rigs
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTION TRACKS + AUDIO INTERPRETATION HARDWARE SPLIT */}
      <section id="dna-studio-tracks" className="py-16 sm:py-20 bg-white text-[#071731]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Studio &amp; Creative Content Direction
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                From Executive Podcasts to Branded Digital Campaigns
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether producing an intimate one-on-one Leader Dialogue series at Sudirman Park or directing creative multimedia campaigns, motion graphics, and multi-camera video storytelling across event venues, DNA Studio unifies editorial craft with polished production quality.
              </p>

              {hybridAgmProject && (
                <div className="p-6 bg-[#FAF9F6] border border-[#E2E8F0] space-y-2 mt-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                    Verified Hybrid Broadcast Case · {hybridAgmProject.year}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#071731]">
                    {hybridAgmProject.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {hybridAgmProject.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-[#071731]">
                    {hybridAgmProject.highlights.map((h) => (
                      <span key={h}>· {h}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-[3/2] overflow-hidden border border-[#CBD5E1] bg-[#071731]">
                <img
                  src={interpretationArrayImg}
                  alt="TAIDEN simultaneous interpretation receivers and conference headsets arranged prior to multilingual plenary session"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
                <span>Simultaneous Interpretation &amp; Plenary Audio Hardware</span>
                <span className="text-[#071731] font-semibold">Conference Technical Kit</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E8F0] bg-[#FAF9F6]">
            {STUDIO_PRODUCTION_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div key={track.code} className="p-7 sm:p-9 border-r border-b border-[#E2E8F0] space-y-3 bg-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#C8102E]">
                      {track.code}
                    </span>
                    <Icon className="w-5 h-5 text-[#071731]/70" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#071731]">
                    {track.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {track.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EntityLinkedEvents
        kicker="Production & Forum Coverage"
        heading="Live Forums & Broadcast Documentation"
        slugs={["empowering-women-in-politics"]}
        navigateTo={navigateTo}
        dark
      />

      <EntityContactBand
        entityName="DNA Studio"
        headline="Schedule studio recording time or live multi-camera production."
        description="Connect with PT Tricatha Sempiternal Asia's Secretariat and DNA Studio multimedia team to book podcast production at Sudirman Park or commission live event broadcast crews."
        inquirySubject="Broadcast & Studio Production Inquiry — DNA Studio"
        navigateTo={navigateTo}
        dark
      />
    </div>
  );
}
