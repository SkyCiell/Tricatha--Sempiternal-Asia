import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { INTERNSHIP_IDENTITY, INTERNSHIP_PHOTOS } from "../data/internshipGalleryData";
import OptimizedImage from "../components/OptimizedImage";

function PhotoFrame({
  photo,
  index,
  failed,
  onError,
  onSelect,
  slotClass = "",
  sizes = "(max-width: 767px) 50vw, 33vw",
  isHero = false
}) {
  if (!photo) return null;

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`View larger photograph: ${photo.caption || photo.alt}`}
      className={`group relative block w-full h-full overflow-hidden rounded-none border-0 outline-none m-0 p-0 bg-[#071731] cursor-pointer text-left select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-20 ${slotClass}`}
    >
      {failed ? (
        <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs text-slate-300 bg-[#0A1F44]">
          <span>Photo unavailable</span>
        </div>
      ) : (
        <OptimizedImage
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          loading={isHero ? "eager" : "lazy"}
          fetchPriority={isHero ? "high" : undefined}
          decoding="async"
          onError={() => onError(photo.id)}
          className={`block absolute inset-0 w-full h-full object-cover ${photo.objectPosition || "object-center"} md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 pointer-events-none`}
        />
      )}

      {photo.caption && (
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#050F22]/80 via-[#050F22]/25 to-transparent px-3 py-2.5 sm:px-4 sm:py-3 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none">
          <p className="m-0 text-[11px] sm:text-xs font-normal text-white/95 leading-snug line-clamp-1">
            {photo.caption}
          </p>
        </div>
      )}
    </button>
  );
}

const COLLAGE_SLOTS = [
  {
    slotClass: "col-span-2 row-span-2 lg:col-start-1 lg:col-span-7 lg:row-start-1 lg:row-span-4",
    sizes: "(max-width: 1023px) 100vw, 58vw"
  },
  {
    slotClass: "col-span-1 row-span-1 lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-2",
    sizes: "(max-width: 1023px) 50vw, 42vw"
  },
  {
    slotClass: "col-span-1 row-span-2 lg:col-start-8 lg:col-span-2 lg:row-start-3 lg:row-span-2",
    sizes: "(max-width: 1023px) 50vw, 17vw"
  },
  {
    slotClass: "col-span-1 row-span-1 lg:col-start-10 lg:col-span-3 lg:row-start-3 lg:row-span-2",
    sizes: "(max-width: 1023px) 50vw, 25vw"
  },
  {
    slotClass: "col-span-2 row-span-2 lg:col-start-1 lg:col-span-4 lg:row-start-5 lg:row-span-3",
    sizes: "(max-width: 1023px) 100vw, 34vw"
  },
  {
    slotClass: "col-span-1 row-span-2 lg:col-start-5 lg:col-span-3 lg:row-start-5 lg:row-span-2",
    sizes: "(max-width: 1023px) 50vw, 25vw"
  },
  {
    slotClass: "col-span-1 row-span-1 lg:col-start-8 lg:col-span-5 lg:row-start-5 lg:row-span-3",
    sizes: "(max-width: 1023px) 50vw, 42vw"
  },
  {
    slotClass: "col-span-1 row-span-1 lg:col-start-5 lg:col-span-3 lg:row-start-7 lg:row-span-3",
    sizes: "(max-width: 1023px) 50vw, 25vw"
  },
  {
    slotClass: "col-span-1 row-span-1 lg:col-start-1 lg:col-span-4 lg:row-start-8 lg:row-span-2",
    sizes: "(max-width: 1023px) 50vw, 34vw"
  },
  {
    slotClass: "col-span-1 row-span-1 lg:col-start-8 lg:col-span-5 lg:row-start-8 lg:row-span-2",
    sizes: "(max-width: 1023px) 50vw, 42vw"
  },
  {
    slotClass: "col-span-2 row-span-2 lg:col-start-1 lg:col-span-7 lg:row-start-10 lg:row-span-3",
    sizes: "(max-width: 1023px) 100vw, 58vw"
  },
  {
    slotClass: "col-span-2 row-span-2 lg:col-start-8 lg:col-span-5 lg:row-start-10 lg:row-span-3",
    sizes: "(max-width: 1023px) 100vw, 42vw"
  }
];

export default function InternshipPage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [failedIds, setFailedIds] = useState({});

  const totalPhotos = INTERNSHIP_PHOTOS.length;

  const handleImageError = useCallback((id) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  }, []);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setActiveIndex((prev) => (prev === null ? null : prev > 0 ? prev - 1 : totalPhotos - 1));
    },
    [totalPhotos]
  );

  const handleNext = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setActiveIndex((prev) => (prev === null ? null : prev < totalPhotos - 1 ? prev + 1 : 0));
    },
    [totalPhotos]
  );

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (window.__lenis) {
      window.__lenis.stop();
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : totalPhotos - 1));
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev < totalPhotos - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) {
        window.__lenis.start();
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, totalPhotos]);

  const activePhoto = activeIndex !== null ? INTERNSHIP_PHOTOS[activeIndex] : null;
  const photos = INTERNSHIP_PHOTOS;

  return (
    <div
      data-nav-theme="light"
      className="min-h-screen bg-[#FAF9F6] text-[#071731] font-sans pt-24 sm:pt-28 lg:pt-32 pb-0 selection:bg-[#C8102E] selection:text-white"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <header className="pb-6 sm:pb-8">
          <div className="space-y-2">
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#071731] tracking-tight leading-[1.06]">
              Internship
            </h1>
            <p className="text-sm text-[#475569]">
              {INTERNSHIP_IDENTITY.school.name}
            </p>
          </div>
        </header>
      </div>

      {/* Edge-to-Edge Abstract Photographic Collage (Zero Gaps, Sharp Edges) */}
      {totalPhotos === 0 ? (
        <div className="py-16 text-center text-sm text-[#475569]">
          No internship documentation photos available yet.
        </div>
      ) : (
        <section
          aria-label="Internship photographic collage"
          className="w-full overflow-hidden bg-[#071731] m-0 p-0"
        >
          <div
            className="grid grid-cols-2 lg:grid-cols-12 auto-rows-[135px] sm:auto-rows-[165px] lg:auto-rows-[105px] xl:auto-rows-[118px] grid-flow-dense gap-0 gap-x-0 gap-y-0 m-0 p-0"
            style={{ gap: 0, rowGap: 0, columnGap: 0 }}
          >
            {photos.map((photo, index) => {
              const slot = COLLAGE_SLOTS[index] || {
                slotClass: "col-span-1 row-span-1 lg:col-span-4 lg:row-span-2",
                sizes: "(max-width: 1023px) 50vw, 33vw"
              };

              return (
                <PhotoFrame
                  key={photo.id}
                  photo={photo}
                  index={index}
                  failed={Boolean(failedIds[photo.id])}
                  onError={handleImageError}
                  onSelect={setActiveIndex}
                  slotClass={slot.slotClass}
                  sizes={slot.sizes}
                  isHero={index === 0}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* Uncropped Full-View Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption || activePhoto.alt}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#050F22]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between text-white">
            <span className="text-xs text-slate-300">
              {activeIndex + 1} / {totalPhotos}
            </span>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close photo view"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-sm text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              className="max-w-full max-h-[75vh] w-auto h-auto object-contain"
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4 text-white"
          >
            <p className="text-sm text-slate-200">{activePhoto.caption}</p>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="min-w-[44px] min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/25 text-xs text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="min-w-[44px] min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/25 text-xs text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
