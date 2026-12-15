import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { INTERNSHIP_PHOTOS } from "../data/internshipGalleryData";

export default function InternshipPage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [failedSrcs, setFailedSrcs] = useState({});

  const totalPhotos = INTERNSHIP_PHOTOS.length;

  const handleImageError = useCallback((src) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  }, []);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev === null ? null : prev > 0 ? prev - 1 : totalPhotos - 1));
  }, [totalPhotos]);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev === null ? null : prev < totalPhotos - 1 ? prev + 1 : 0));
  }, [totalPhotos]);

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

  return (
    <div
      data-nav-theme="light"
      className="min-h-screen bg-[#FAF9F6] text-[#071731] font-sans pt-24 sm:pt-28 pb-12 sm:pb-16 selection:bg-[#C8102E] selection:text-white"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#071731] tracking-tight mb-5 sm:mb-6">
          Internship
        </h1>

        {totalPhotos === 0 ? (
          <div className="py-16 text-center text-sm text-[#475569]">
            No internship photos available yet.
          </div>
        ) : (
          <div
            className="grid grid-cols-2 lg:grid-cols-3 gap-0 gap-x-0 gap-y-0 m-0 p-0 rounded-md sm:rounded-lg overflow-hidden bg-[#071731]"
            style={{ gap: 0, rowGap: 0, columnGap: 0 }}
          >
            {INTERNSHIP_PHOTOS.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={photo.alt}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-none border-0 m-0 p-0 bg-[#071731] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-10"
              >
                {failedSrcs[photo.src] ? (
                  <div className="w-full h-full flex items-center justify-center p-3 text-center text-xs text-[#475569] bg-[#F1F5F9]">
                    <span>Photo unavailable</span>
                  </div>
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading={index < 3 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    decoding="async"
                    onError={() => handleImageError(photo.src)}
                    className={`block w-full h-full object-cover ${photo.objectPosition || "object-center"} transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#050F22]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close photo view"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center my-4 min-h-0"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
