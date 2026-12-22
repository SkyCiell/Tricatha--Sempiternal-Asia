import React from "react";
import { ArrowUpRight } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

const plenaryPhoto = "/brands/dibawah-about-us.jpeg";

export default function LandingAbout({ navigateTo }) {
  const handleReadCharter = () => {
    if (navigateTo) {
      navigateTo("/about");
    }
  };

  const capabilities = [
    {
      title: "Strategic Expertise & Integrity",
      desc: "Institutional foresight, ethical governance, and analytical rigor to guide organizations through high-stakes mandates."
    },
    {
      title: "Multidisciplinary Capabilities",
      desc: "Integrated execution spanning IT & Technology, Event Management, Brand Activation, Government Advisory, Food & Beverage, and Digital Production."
    },
    {
      title: "Audience Curation & Trusted Networks",
      desc: "Purposeful matchmaking powered by strategic resources and enduring relationships across public and private decision-makers."
    },
    {
      title: "Sustainable Marketing Impact",
      desc: "Brand experiences, stakeholder engagements, and campaigns engineered for lasting value and measurable outcomes."
    }
  ];

  return (
    <section
      id="about"
      data-nav-theme="light"
      className="bg-[#FAF9F6] text-[#071731] border-b border-[#E2E8F0] relative overflow-hidden"
      aria-label="About PT Tricatha Sempiternal Asia"
    >
      {/* 1. Concise Editorial Typography and Narrative */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-8 sm:pb-10 border-b border-[#E2E8F0]">
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#071731] tracking-tight leading-[1.15]">
              Resourceful Connections for Sustainable Impact.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <p className="font-sans text-sm sm:text-base lg:text-lg text-[#334155] leading-relaxed font-normal">
              Powered by resourcefulness, integrity, and multidisciplinary expertise, TSA draws on its experience and carefully cultivated network to connect the right people, resources, and opportunities.
            </p>
            <p className="font-sans text-xs sm:text-base text-[#64748B] leading-relaxed font-normal">
              Uniting GovAdv IT &amp; Technology, GWI, GovAdv, Enchantée Kitchen, and DNA Studio under one strategic ecosystem, we combine strategic expertise, audience curation, and proven operational discipline to deliver sustainable and measurable marketing impact for institutions and commercial brands alike.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleReadCharter}
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#071731] hover:text-[#C8102E] transition-colors py-1.5 cursor-pointer focus:outline-none"
              >
                <span>Full Practice Overview</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C8102E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Core Principles: Typographic Columns without Card Boxes */}
        <div className="pt-8 sm:pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {capabilities.map((item) => (
            <div key={item.title} className="space-y-1.5 sm:space-y-2 border-t border-[#071731]/15 pt-3 sm:pt-3.5">
              <h3 className="font-heading font-bold text-[#071731] text-sm sm:text-base tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] font-sans leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Fullscreen Photographic Composition: Authentic Assembly Staging */}
      <div data-nav-theme="dark" className="relative w-full h-[300px] sm:h-[440px] lg:h-[540px] overflow-hidden bg-[#071731] select-none">
        <OptimizedImage
          src={plenaryPhoto}
          alt="Jakarta Geopolitical Forum IX/2025 Plenary Stage Assembly by PT Tricatha Sempiternal Asia"
          sizes="100vw"
          className="w-full h-full object-cover object-[center_35%]"
          loading="lazy"
          decoding="async"
        />

        {/* Restrained Bottom Gradient: preserves photograph clarity while keeping caption legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071731]/85 via-[#071731]/25 via-40% to-transparent pointer-events-none" />

        {/* Integrated Framing Context Overlay */}
        <div className="absolute inset-0 p-5 sm:p-8 lg:p-12 flex flex-col justify-end text-white z-10">
          <div className="max-w-3xl space-y-2 sm:space-y-3">
            <h3 className="font-heading text-lg sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
              Delivering with sovereign protocol standards and multidisciplinary coordination.
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
              TSA brings together deep expertise, proven experience, and strategic resources, guided by integrity and strengthened by the influence of a carefully curated network.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
