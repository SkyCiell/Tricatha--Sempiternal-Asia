import React from "react";
import OptimizedImage from "./OptimizedImage";

const GROUP_PANELS = [
  {
    id: "gwi",
    name: "GWI",
    role: "MICE & Exhibitions",
    logo: "/logo/logo GWI.png",
    src: "/events/thales-kadin-innovation-day/photo-21.jpg",
    alt: "GWI commercial MICE delegates networking at Fairmont Jakarta",
    position: "object-[center_30%]",
    spanClass: "col-span-3 row-span-1",
    route: "/business-group/gwi"
  },
  {
    id: "govadv",
    name: "GovAdv",
    role: "Government Advisory",
    logo: "/logo/LOGO GOV.png",
    src: "/brands/gov-adv/govadv.jpg",
    alt: "Government officials attending institutional assembly facilitated with GovAdv",
    position: "object-[center_20%]",
    spanClass: "col-span-3 row-span-1",
    route: "/business-group/govadv"
  },
  {
    id: "tsa-tech",
    name: "GovAdv IT & Technology",
    role: "Software & Systems",
    logo: "/logo/tsa logo (with text).png",
    src: "/final-photos/brands/technology/TSAIT.jpeg",
    alt: "GovAdv IT & Technology mission-critical command systems showcase",
    position: "object-center",
    spanClass: "col-span-2 row-span-1",
    route: "/business-group/tsa-tech"
  },
  {
    id: "enchante",
    name: "Enchantée Kitchen",
    role: "Food & Beverage",
    logo: "/brands/enchante/enchante-kitchen-logo.jpg",
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.31.jpeg",
    alt: "Enchantée Kitchen artisanal culinary offerings and executive dining",
    position: "object-[center_45%]",
    spanClass: "col-span-2 row-span-1",
    route: "/business-group/enchante"
  },
  {
    id: "dna-studio",
    name: "DNA Studio",
    role: "Digital Production",
    logo: "/logo/DNA Logo.png",
    src: "/brands/dna-studio/dna-podcast.jpg",
    alt: "DNA Studio executive podcast and digital content production studio",
    position: "object-[center_25%]",
    spanClass: "col-span-2 row-span-1",
    route: "/business-group/dna-studio"
  }
];

/**
 * 5-panel visual composition representing TSA's multidisciplinary business ecosystem.
 * Combines real photographs from GovAdv IT & Technology, GWI, GovAdv, Enchantée Kitchen, and DNA Studio.
 */
export default function BusinessGroupOverviewComposition({ onNavigate, aspectClass = "sm:aspect-[16/11]" }) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#071731] shadow-sm ${aspectClass}`}
      aria-label="Visual composition representing TSA's five business units"
    >
      <div className="grid grid-cols-2 sm:grid-cols-6 sm:grid-rows-2 gap-0.5 w-full h-full bg-[#071731]">
        {GROUP_PANELS.map((panel, idx) => (
          <button
            key={panel.id}
            type="button"
            onClick={() => onNavigate?.(panel.route)}
            aria-label={`Explore ${panel.name}: ${panel.role}`}
            className={`group/tile relative w-full h-[124px] sm:h-full overflow-hidden bg-[#0A1F44] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] ${
              idx < 2 ? "col-span-1 sm:col-span-3" : idx === 4 ? "col-span-2 sm:col-span-2" : "col-span-1 sm:col-span-2"
            }`}
          >
            <OptimizedImage
              src={panel.src}
              alt={panel.alt}
              sizes="(max-width: 640px) 50vw, 25vw"
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover ${panel.position} md:transition-transform md:duration-700 md:ease-out md:group-hover/tile:scale-105 pointer-events-none`}
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071731]/90 via-[#071731]/40 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 px-2.5 py-2 flex items-center gap-2 pointer-events-none">
              {panel.logo && (
                <span className="inline-flex items-center justify-center bg-white/95 rounded-xs px-1 py-0.5 h-6 shrink-0">
                  <img
                    src={panel.logo}
                    alt={`${panel.name} logo`}
                    loading="lazy"
                    className="h-full w-auto max-w-[40px] object-contain"
                  />
                </span>
              )}
              <div className="min-w-0">
                <div className="font-heading text-[11px] sm:text-xs font-semibold text-white leading-tight truncate">
                  {panel.name}
                </div>
                <div className="font-mono text-[9px] text-slate-300 leading-tight truncate">
                  {panel.role}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
