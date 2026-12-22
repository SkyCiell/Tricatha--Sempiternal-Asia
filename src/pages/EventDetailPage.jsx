import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Users,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { getEventBySlug, EVENTS_DATA } from "../data/eventsData";
import { buildEditorialGalleryBlocks, getGalleryBlockLayout } from "../utils/galleryLayout";
import OptimizedImage from "../components/OptimizedImage";

const INITIAL_VISIBLE_BLOCKS = 4;
const BLOCK_BATCH_SIZE = 4;

export default function EventDetailPage({ slug, navigateTo }) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [visibleBlocks, setVisibleBlocks] = useState(INITIAL_VISIBLE_BLOCKS);
  const loadMoreRef = useRef(null);

  // Retrieve event by slug or fallback to the first event
  const event = getEventBySlug(slug) || EVENTS_DATA[0];

  const galleryImages = useMemo(() => {
    const filtered = (event?.gallery || []).filter((p) => p && p !== event?.img);
    const raw = filtered.length > 0 ? filtered : [event?.img || ""];
    return Array.from(new Set(raw.filter(Boolean)));
  }, [event]);

  const galleryBlocks = useMemo(
    () => buildEditorialGalleryBlocks(galleryImages),
    [galleryImages]
  );

  // Reset progressive gallery window when switching events
  useEffect(() => {
    setVisibleBlocks(INITIAL_VISIBLE_BLOCKS);
  }, [slug]);

  // Progressively reveal remaining gallery blocks as the user scrolls
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el || visibleBlocks >= galleryBlocks.length) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisibleBlocks(galleryBlocks.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleBlocks((prev) =>
            Math.min(galleryBlocks.length, prev + BLOCK_BATCH_SIZE)
          );
        }
      },
      { rootMargin: "360px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleBlocks, galleryBlocks.length]);

  // Full set of unique event images for complete lightbox walkthrough
  const allLightboxImages = useMemo(() => {
    const list = [];
    if (event?.img) list.push(event.img);
    if (event?.gallery) {
      for (const p of event.gallery) {
        if (!list.includes(p)) list.push(p);
      }
    }
    return list.length > 0 ? list : [event?.img || ""];
  }, [event]);

  const handlePrevPhoto = (e) => {
    if (e) e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev > 0 ? prev - 1 : allLightboxImages.length - 1));
  };

  const handleNextPhoto = (e) => {
    if (e) e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev < allLightboxImages.length - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedPhotoIndex((prev) => (prev > 0 ? prev - 1 : allLightboxImages.length - 1));
      } else if (e.key === "ArrowRight") {
        setSelectedPhotoIndex((prev) => (prev < allLightboxImages.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) window.__lenis.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhotoIndex, allLightboxImages.length]);

  const handleBackToEvents = () => {
    if (navigateTo) {
      navigateTo("/events");
    } else {
      window.history.pushState(null, "", "/events");
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  const handleContact = () => {
    if (navigateTo) {
      navigateTo("/contact");
    } else {
      window.history.pushState(null, "", "/contact");
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#071731] pt-28 pb-16 flex items-center justify-center px-4">
        <div className="text-center space-y-4 max-w-md">
          <h2 className="text-2xl font-medium font-heading text-[#071731]">
            Event Record Not Found
          </h2>
          <p className="text-sm text-[#475569]">
            The requested event archive could not be located in our active directory.
          </p>
          <button
            onClick={handleBackToEvents}
            className="btn-editorial-red"
          >
            Back to Events Archive
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#071731] font-sans pb-20 selection:bg-[#C8102E] selection:text-white">

      {/* 1. FULL UNINTERRUPTED COVER PHOTO (Clean Floating Back, Never Cropped) */}
      <section className="relative w-full bg-[#050F22] text-white overflow-hidden select-none border-b border-[#071731]/10">

        {/* Floating Back Control - No Dividing Line */}
        <div className="absolute top-20 sm:top-24 left-4 sm:left-8 lg:left-12 z-20">
          <button
            onClick={handleBackToEvents}
            className="group inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-slate-200 hover:text-white transition-colors cursor-pointer bg-[#071731]/95 hover:bg-[#071731] px-4 py-2 rounded-md border border-white/20 shadow-md"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1 text-[#C8102E]" />
            <span>Return to Events Gallery</span>
          </button>
        </div>

        {/* Full Cover Photo Stage - Never Cropped */}
        <div className="relative w-full min-h-[320px] sm:min-h-[420px] lg:min-h-[500px] max-h-[80vh] bg-[#050F22] flex items-center justify-center overflow-hidden py-4 sm:py-5">
          {/* Ambient blurred backdrop for subtle cinematic depth (desktop only to avoid mobile GPU blur cost) */}
          <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none opacity-25">
            <OptimizedImage
              src={event.img}
              alt=""
              aria-hidden="true"
              sizes="100vw"
              loading="eager"
              className="w-full h-full object-cover blur-3xl scale-110"
            />
          </div>

          {/* Full uncropped cover photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center max-w-full"
          >
            <OptimizedImage
              src={event.img}
              fallbackSrc={event.fallbackImg}
              alt={event.title}
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="max-w-full max-h-[75vh] w-auto h-auto object-contain mx-auto cursor-pointer drop-shadow-2xl"
              onClick={() => {
                setSelectedPhotoIndex(0);
              }}
              title="Click to view full image in lightbox"
            />
          </motion.div>
        </div>

      </section>

      {/* 2. EDITORIAL EVENT TITLE & CORE METADATA */}
      <section className="max-w-[1520px] mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 max-w-5xl"
        >
          {/* Category, Year, Date */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B]">
            <span className="text-[#C8102E] font-semibold uppercase">{event.category}</span>
            <span>·</span>
            <span>{event.year}</span>
            {event.date && (
              <>
                <span>·</span>
                <span>{event.date}</span>
              </>
            )}
          </div>

          {/* Monumental Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-heading text-[#071731] tracking-tight leading-[1.08]">
            {event.title}
          </h1>

          {/* Venue & Telemetry */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#475569] pt-1">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C8102E] shrink-0" />
              <span className="font-normal">{event.venue}</span>
            </div>
            {event.attendees && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#C8102E] shrink-0" />
                <span className="font-mono text-xs">{event.attendees}</span>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* 2. EVENT INFORMATION STRIP (Off-White Foundation) */}
      <section className="max-w-[1520px] mx-auto px-4 sm:px-8 py-5 sm:py-7">
        <div className="bg-white rounded-lg p-5 sm:p-7 border border-[#071731]/10 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#071731]/10">

            {/* 1. Client */}
            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-wider text-[#64748B] block">
                Client Organization
              </span>
              <span className="font-heading font-semibold text-sm sm:text-base text-[#071731] tracking-tight block truncate">
                {event.client || "Corporate Partner"}
              </span>
            </div>

            {/* 2. Category */}
            <div className="pt-3 md:pt-0 md:pl-6 space-y-1">
              <span className="text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-wider text-[#64748B] block">
                Practice Category
              </span>
              <span className="font-heading font-semibold text-sm sm:text-base text-[#071731] tracking-tight block truncate">
                {event.category}
              </span>
            </div>

            {/* 3. Venue */}
            <div className="pt-3 md:pt-0 md:pl-6 space-y-1">
              <span className="text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-wider text-[#64748B] block">
                Spatial Location
              </span>
              <span className="font-heading font-semibold text-sm sm:text-base text-[#071731] tracking-tight block truncate">
                {event.venue}
              </span>
            </div>

            {/* 4. Scope / Delegates */}
            <div className="pt-3 md:pt-0 md:pl-6 space-y-1">
              <span className="text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-wider text-[#64748B] block">
                Scale &amp; Attendance
              </span>
              <span className="font-heading font-semibold text-sm sm:text-base text-[#071731] tracking-tight block truncate">
                {event.attendees || `${event.year} Plenary`}
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 3. EVENT GALLERY */}
      <section className="max-w-[1520px] mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 border-b border-[#071731]/10 pb-3.5">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold font-heading text-[#071731] tracking-tight">
              Event Documentation Archive
            </h2>
          </div>
          <span className="text-xs font-mono text-[#64748B]">
            {galleryImages.length} High-Resolution Photographic Records
          </span>
        </div>

        {/* Seamless Edge-to-Edge Asymmetrical Editorial Gallery (Zero Gaps, Outer Perimeter Radius Only) */}
        <div
          className="flex flex-col gap-0 m-0 p-0 rounded-xl sm:rounded-2xl overflow-hidden bg-[#071731] shadow-lg"
          style={{ gap: 0, rowGap: 0, columnGap: 0 }}
        >
          {galleryBlocks.slice(0, visibleBlocks).map((block, blockIdx) => {
            const layout = getGalleryBlockLayout(block.type);
            return (
              <div
                key={`${block.type}-${blockIdx}`}
                className={layout.container}
                style={{ gap: 0, rowGap: 0, columnGap: 0 }}
              >
                {block.items.map((item, itemIdx) => {
                  const slotClass = layout.items[itemIdx] || "col-span-1 aspect-[3/2]";
                  const openLightbox = () => {
                    const fullIdx = allLightboxImages.indexOf(item.src);
                    setSelectedPhotoIndex(fullIdx !== -1 ? fullIdx : item.idx);
                  };
                  const slotSizes =
                    block.type === "single"
                      ? "(max-width: 767px) 100vw, 1520px"
                      : "(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw";

                  return (
                    <div
                      key={`${item.src}-${item.idx}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${event.title} record ${item.idx + 1} in lightbox`}
                      onClick={openLightbox}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openLightbox();
                        }
                      }}
                      className={`group relative overflow-hidden rounded-none border-0 outline-none shadow-none m-0 p-0 bg-[#071731] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-20 ${slotClass}`}
                    >
                      <OptimizedImage
                        src={item.src}
                        fallbackSrc={event.fallbackImg}
                        alt={`${event.title} record ${item.idx + 1}`}
                        sizes={slotSizes}
                        className="block absolute inset-0 w-full h-full object-cover md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-105 pointer-events-none"
                        style={{ objectPosition: item.objectPosition || (item.isPortrait ? "50% 20%" : "50% 35%") }}
                        loading={blockIdx === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                      <div className="hidden sm:flex absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none items-end p-2.5 sm:p-4">
                        <div className="flex items-center justify-between gap-2 w-full text-white text-[11px] sm:text-xs font-mono">
                          <span className="font-semibold text-slate-200 truncate">
                            Record {String(item.idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-white/80 text-[11px] shrink-0">
                            Enlarge &rarr;
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {visibleBlocks < galleryBlocks.length && (
          <div ref={loadMoreRef} className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleBlocks((prev) =>
                  Math.min(galleryBlocks.length, prev + BLOCK_BATCH_SIZE)
                )
              }
              className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#071731] border border-[#071731]/20 rounded-md hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer"
            >
              Load More Documentation ({galleryBlocks.length - visibleBlocks} sections remaining)
            </button>
          </div>
        )}
      </section>

      {/* 4. EVENT NARRATIVE & SPECIFICATIONS */}
      <section className="max-w-[1520px] mx-auto px-4 sm:px-8 pt-8 sm:pt-12">
        <div className="border-t border-[#071731]/10 pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

            {/* Left Column: Narrative Summary */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold font-heading text-[#071731] tracking-tight mb-4">
                  Overview &amp; Context
                </h3>
                <p className="text-base text-[#334155] leading-relaxed font-normal">
                  {event.description}
                </p>
              </div>

              {event.scope && (
                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2 font-medium">
                    Scope of Protocol &amp; Technical Execution
                  </h4>
                  <div className="p-5 bg-white border border-[#071731]/10 rounded text-sm text-[#334155] font-normal leading-relaxed shadow-xs">
                    {event.scope}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Structured Key Parameters (Selective Navy Contrast Moment) */}
            <div className="lg:col-span-4 bg-[#071731] text-white p-6 sm:p-7 rounded border border-white/10 space-y-4 shadow-md">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-white block pb-3 border-b border-white/10">
                Key Parameters
              </span>

              <div className="space-y-3.5 text-xs">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Event Title</span>
                  <span className="font-medium text-white text-sm">{event.title}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Client Partner</span>
                  <span className="font-medium text-slate-200">{event.client}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Practice Category</span>
                  <span className="font-medium text-[#C8102E]">{event.category}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Spatial Location</span>
                  <span className="font-medium text-slate-200">{event.venue}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Period</span>
                  <span className="font-mono text-slate-200">{event.year} ({event.date || event.year})</span>
                </div>

                {event.attendees && (
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">Delegates / Attendance</span>
                    <span className="font-medium text-white flex items-center gap-1.5 mt-0.5">
                      <Users className="w-3.5 h-3.5 text-[#C8102E]" />
                      <span>{event.attendees}</span>
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={handleContact}
                  className="btn-editorial-red w-full flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Inquire Similar Format</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BOTTOM NAVIGATION BAR */}
      <section className="max-w-[1520px] mx-auto px-4 sm:px-8 pt-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-5 border-t border-[#071731]/10">
          <button
            onClick={handleBackToEvents}
            className="group flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-[#475569] hover:text-[#071731] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#C8102E]" />
            <span>Return to Events Gallery</span>
          </button>

          <button
            onClick={handleContact}
            className="text-xs font-medium text-[#475569] hover:text-[#071731] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Consult Event Directors at Jakarta HQ</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C8102E]" />
          </button>
        </div>
      </section>

      {/* 6. LIGHTBOX IMAGE PREVIEW MODAL */}
      {selectedPhotoIndex !== null && allLightboxImages[selectedPhotoIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050F22]/95 transition-all"
          onClick={() => setSelectedPhotoIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          {/* Top Right Close Button */}
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 w-11 h-11 rounded-full bg-white text-[#071731] hover:bg-[#C8102E] hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#071731]/10 shadow-lg"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Arrow (Prev) */}
          {allLightboxImages.length > 1 && (
            <button
              onClick={handlePrevPhoto}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white text-[#071731] hover:bg-[#C8102E] hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#071731]/10 shadow-xl group"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6 transition-transform group-hover:-translate-x-0.5" />
            </button>
          )}

          {/* Right Arrow (Next) */}
          {allLightboxImages.length > 1 && (
            <button
              onClick={handleNextPhoto}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white text-[#071731] hover:bg-[#C8102E] hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-[#071731]/10 shadow-xl group"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}

          {/* Centered Image with Border and Shadow */}
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-center px-10 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={selectedPhotoIndex}
              src={allLightboxImages[selectedPhotoIndex]}
              alt={`${event.title} record ${selectedPhotoIndex + 1}`}
              onError={(e) => {
                if (event.fallbackImg && e.currentTarget.src !== event.fallbackImg) {
                  e.currentTarget.src = event.fallbackImg;
                }
              }}
              className="max-w-full max-h-[78vh] sm:max-h-[82vh] object-contain rounded-lg shadow-2xl border border-[#071731]/10 bg-white"
            />

            {/* Bottom Meta & Index Pill */}
            <div className="mt-3.5 px-4 py-1.5 rounded-full bg-white text-[#071731] border border-[#071731]/10 shadow-sm text-xs font-mono font-medium flex items-center gap-2 select-none">
              <span className="font-bold text-[#C8102E]">{selectedPhotoIndex + 1}</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-600">{allLightboxImages.length}</span>
              <span className="text-slate-300">·</span>
              <span className="font-sans text-slate-700 font-medium truncate max-w-[200px] sm:max-w-md">
                {event.title}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
