import React, { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import Masonry from "./Masonry";
import { EVENTS_DATA } from "../data/eventsData";

export default function LandingFeaturedEvents({ navigateTo }) {
  const featuredEvents = useMemo(() => {
    const appmbgi = EVENTS_DATA.find((e) => e.slug === "appmbgi-national-summit-2026") || EVENTS_DATA[0];
    const taperaTb = EVENTS_DATA.find((e) => e.slug === "team-building-bp-tapera-2025") || EVENTS_DATA[1];
    const thales = EVENTS_DATA.find((e) => e.slug === "thales-kadin-innovation-day") || EVENTS_DATA[2];
    const investment = EVENTS_DATA.find((e) => e.slug === "indonesia-europe-investment-summit-2023") || EVENTS_DATA[3];
    const illuminate = EVENTS_DATA.find((e) => e.slug === "illuminate-asia-exclusive-evening") || EVENTS_DATA[4];
    const restorativeJustice = EVENTS_DATA.find((e) => e.slug === "book-launching-restorative-justice") || EVENTS_DATA[5];

    return [
      appmbgi,
      taperaTb,
      thales,
      investment,
      illuminate,
      restorativeJustice
    ].filter(Boolean);
  }, []);

  const handleEventClick = (item) => {
    const targetUrl = item.slug ? `/events/${item.slug}` : `/events/${item.id}`;
    if (navigateTo) {
      navigateTo(targetUrl);
    }
  };

  const handleViewAllEvents = () => {
    if (navigateTo) {
      navigateTo("/events");
    }
  };

  return (
    <section
      id="event"
      data-nav-theme="light"
      className="bg-[#FAF9F6] text-[#071731] border-b border-[#E2E8F0] py-10 sm:py-16 relative"
      aria-label="TSA Featured Events"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8">
        {/* Section Header with compact editorial hierarchy */}
        <div className="pb-6 sm:pb-8 border-b border-[#E2E8F0]">
          <div className="space-y-2.5 max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-[#071731] tracking-tight leading-[1.12]">
              Featured Events.
            </h2>
            <p className="font-sans text-xs sm:text-base text-[#64748B] leading-relaxed font-normal">
              Selected landmark productions demonstrating TSA's plenary architecture, MICE scale, and sovereign protocol standards.
            </p>
          </div>
        </div>

        {/* Seamless Grid Showcase: completely flush cards with gap: 0 */}
        <div className="pt-6 sm:pt-8">
          <Masonry
            items={featuredEvents}
            onItemNavigate={handleEventClick}
          />
        </div>

        {/* Explore All Events CTA placed cleanly below the seamless event gallery */}
        <div className="pt-8 sm:pt-10 flex justify-center">
          <button
            type="button"
            onClick={handleViewAllEvents}
            className="btn-editorial-red text-xs sm:text-sm py-3.5 px-8 cursor-pointer inline-flex items-center justify-center gap-2 shadow-xs hover:shadow-md transition-all active:scale-[0.99]"
          >
            <span>View Full Event Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
