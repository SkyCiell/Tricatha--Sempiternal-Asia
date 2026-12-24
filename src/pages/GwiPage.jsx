import React, { useState, useEffect, useCallback } from "react";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand } from "../components/EntityPageChrome";

const bannerSummitImg = "/events/thales-kadin-innovation-day/C2_2_011.jpg";
const fieldOpsTeamImg = "/events/thales-kadin-innovation-day/photo-21.jpg";

const GWI_ROLES = [
  {
    title: "Turnkey Event Management & MICE",
    detail:
      "End-to-end orchestration of commercial conferences, bilateral business forums, corporate gatherings, and executive assemblies."
  },
  {
    title: "Exhibitions, Expos & Business Matching",
    detail:
      "Exhibition floor logistics, showcase environments, and structured buyer-partner matchmaking aligned with commercial goals."
  },
  {
    title: "Brand Activation & Experiential Programs",
    detail:
      "On-ground activations and interactive formats designed to translate brand positioning into tangible audience engagement."
  },
  {
    title: "Audience Curation & Field Operations",
    detail:
      "Targeted delegate mobilization across a 20,000+ contact network backed by run-of-show, protocol, and venue crew management."
  }
];

const GWI_ACTIVITY_PHOTOS = [
  {
    src: "/events/thales-kadin-innovation-day/cover.jpg",
    alt: "Main conference hall seating, lighting, and screens prepared prior to program opening",
    width: 2400,
    height: 1602,
    objectPosition: "object-center"
  },
  {
    src: "/events/Jakarta Geopolitical Forum IX-26/A GWI_GF_10.jpg",
    alt: "Field director briefing event operations crew members over schedule sheets",
    width: 3000,
    height: 2000,
    objectPosition: "object-[center_25%]"
  },
  {
    src: "/events/Jakarta Geopolitical Forum IX-26/A GWI_GF_39.jpg",
    alt: "Floor coordinators aligning plenary seating and stage cues before session start",
    width: 3000,
    height: 2000,
    objectPosition: "object-[center_25%]"
  },
  {
    src: "/events/book-launching-restorative-justice/photo-18.jpg",
    alt: "Technical audio and simultaneous interpretation console monitored during a live forum",
    width: 2106,
    height: 1404,
    objectPosition: "object-[center_25%]"
  },
  {
    src: "/events/empowering-women-in-politics/imgi_5_60c211_bbaa193c608940d9ae8378eb4ef908d1~mv2.jpg",
    alt: "Camera operator capturing live program footage and participant discussions",
    width: 2400,
    height: 1600,
    objectPosition: "object-[center_25%]"
  },
  {
    src: "/events/Team-Building-Thales-Indonesia/DSCF1531.JPG",
    alt: "Operations staff with communication headsets managing backstage logistics and guest materials",
    width: 4896,
    height: 3264,
    objectPosition: "object-[center_25%]"
  }
];

/**
 * Business profile page for GWI (PT Gema Waskita Interaktifa) (/business-group/gwi).
 * Presents company identity, core event management capabilities, and supporting activity photography.
 */
export default function GwiPage({ navigateTo }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [failedSrcs, setFailedSrcs] = useState({});

  const totalPhotos = GWI_ACTIVITY_PHOTOS.length;

  const handleClose = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  const handlePrev = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setActivePhotoIndex((prev) => (prev === null ? null : prev > 0 ? prev - 1 : totalPhotos - 1));
    },
    [totalPhotos]
  );

  const handleNext = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setActivePhotoIndex((prev) => (prev === null ? null : prev < totalPhotos - 1 ? prev + 1 : 0));
    },
    [totalPhotos]
  );

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (window.__lenis) {
      window.__lenis.stop();
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : totalPhotos - 1));
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) => (prev < totalPhotos - 1 ? prev + 1 : 0));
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
  }, [activePhotoIndex, totalPhotos]);

  const activePhoto = activePhotoIndex !== null ? GWI_ACTIVITY_PHOTOS[activePhotoIndex] : null;

  return (
    <div className="min-h-screen bg-[#071731] text-white font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="gwi"
        currentLabel="GWI · PT Gema Waskita Interaktifa"
        navigateTo={navigateTo}
        dark
      />

      {/* HERO: Company Name, Identity & Concise Summary */}
      <section className="relative border-b border-white/10">
        <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex items-end overflow-hidden bg-[#050F22]">
          <img
            src={bannerSummitImg}
            alt="GWI turnkey MICE conference stage, live LED production, and delegates at Fairmont Jakarta"
            width={8192}
            height={5464}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[center_42%] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071731] via-[#071731]/80 via-45% to-[#071731]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071731] via-[#071731]/35 to-transparent" />

          <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#FF8596] font-semibold">
                PT Gema Waskita Interaktifa · Event Management &amp; Brand Activation
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06]">
                GWI
              </h1>

              <p className="font-editorial italic text-lg sm:text-2xl text-slate-200">
                "Bringing the Right Audience to the Right Experience"
              </p>

              <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed pt-1">
                PT Gema Waskita Interaktifa is TSA&apos;s dedicated business entity for turnkey event management, commercial MICE forums, trade exhibitions, brand activations, and corporate programs, combining structured operational execution with curated stakeholder participation.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo?.("/contact")}
                  className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Commission Event Production</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS PROFILE & ROLE IN EVENT OPERATIONS */}
      <section className="py-14 sm:py-20 bg-white text-[#071731] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#CBD5E1] bg-[#071731] rounded-sm">
              <img
                src={fieldOpsTeamImg}
                alt="Corporate forum participants and executives networking during a GWI-managed program"
                width={2880}
                height={1920}
                loading="lazy"
                className="block w-full h-full object-cover object-[center_30%]"
              />
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Operational Role
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                Full-Cycle Event Management &amp; Audience Mobilization
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                GWI leads venue coordination, run-of-show command, stakeholder outreach, and on-site hospitality so institutional and commercial clients reach the right audience across every format.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {GWI_ROLES.map((item) => (
              <div key={item.title} className="py-6 sm:py-7 space-y-1.5">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#071731] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORTING PHOTOGRAPHY: DIVERSE GWI OPERATIONS */}
      <section className="py-14 sm:py-20 bg-[#FAF9F6] text-[#071731]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
              Practice &amp; Field Operations
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#071731]">
              GWI Operations in Action
            </h2>
          </div>

          <div
            className="grid grid-cols-2 lg:grid-cols-3 gap-0 gap-x-0 gap-y-0 m-0 p-0 rounded-md sm:rounded-lg overflow-hidden bg-[#071731]"
            style={{ gap: 0, rowGap: 0, columnGap: 0 }}
          >
            {GWI_ACTIVITY_PHOTOS.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActivePhotoIndex(index)}
                aria-label={`View photograph: ${photo.alt}`}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-none border-0 m-0 p-0 bg-[#071731] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-10"
              >
                {failedSrcs[photo.src] ? (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs text-slate-300 bg-[#0A1F44]">
                    <span>Photograph unavailable</span>
                  </div>
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailedSrcs((prev) => ({ ...prev, [photo.src]: true }))}
                    className={`block w-full h-full object-cover ${photo.objectPosition || "object-center"} transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <EntityContactBand
        entityName="GWI (PT Gema Waskita Interaktifa)"
        headline="Plan your upcoming conference, exhibition, or brand activation."
        description="Coordinate with TSA's Secretariat and GWI directors to review event scope, audience strategy, venue logistics, and operational execution."
        inquirySubject="Event Production Inquiry: GWI (PT Gema Waskita Interaktifa)"
        navigateTo={navigateTo}
        dark
      />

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
