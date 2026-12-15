import React from "react";

const GROUP_PANELS = [
  {
    id: "gwi",
    name: "GWI",
    role: "MICE & Exhibitions",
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
            <img
              src={panel.src}
              alt={panel.alt}
              loading="lazy"
              className={`w-full h-full object-cover ${panel.position} transition-transform duration-700 ease-out group-hover/tile:scale-105 pointer-events-none`}
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#071731]/85 via-[#071731]/35 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 px-2.5 py-2 flex items-end justify-between pointer-events-none">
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
