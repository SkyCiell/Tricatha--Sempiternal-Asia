import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles, UtensilsCrossed, X } from "lucide-react";
import { EntityBreadcrumbHeader, EntityContactBand, EntityLinkedEvents } from "../components/EntityPageChrome";

const enchanteLogoImg = "/brands/enchante/enchante-kitchen-logo.jpg";
const signaturePastaHeroImg = "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.31.jpeg";
const platedServiceImg = "/brands/enchante/WhatsApp Image 2026-11-20 at 15.48.05.jpeg";

const CULINARY_SERVICES = [
  {
    title: "Corporate & Institutional Catering",
    description:
      "Tailored breakfast trays, executive luncheons, coffee breaks, and full-day summit dining designed around meeting schedules and organizational hospitality standards."
  },
  {
    title: "Executive & Private Dinner Service",
    description:
      "Intimate seated dining and hosted reception hospitality combining composed plates, coordinated table service, and relaxed pacing for leadership conversations."
  },
  {
    title: "Handcrafted Savory & Pastry Productions",
    description:
      "Made-to-order culinary selections spanning handmade pasta, gourmet sandwiches, laminated pastries, glazed loaves, tacos, and freshly plated hospitality snacks."
  },
  {
    title: "Social & Diplomatic Occasions",
    description:
      "Warm, attentive catering service adapted cleanly to embassy receptions, private celebrations, cultural evenings, and VIP guest hosting."
  }
];

/**
 * All 9 unique non-logo culinary & cafe images in public/brands/enchante/
 * ordered into balanced seamless bands preserving exact natural aspect ratios.
 */
const ENCHANTE_GALLERY_ITEMS = [
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.31.jpeg",
    alt: "Handmade herb-finished pasta plated with garlic flatbread and freshly grated cheese",
    caption: "Handmade Tomato Pasta & Flatbread",
    w: 948,
    h: 1498
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.48.05.jpeg",
    alt: "Soft tacos plated on stainless stands beside a chilled citrus mocktail at Enchantée Kitchen",
    caption: "Taco Stand Service & Citrus Pairing",
    w: 416,
    h: 262
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.24.jpeg",
    alt: "Warm soft corn tacos filled with seasoned chicken, charred sweet corn, red onion, and lime",
    caption: "Roasted Corn & Spiced Taco Trio",
    w: 260,
    h: 295
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.52.jpeg",
    alt: "Crisp corn tortilla chips served in turquoise bowls with fresh diced tomato salsa",
    caption: "Corn Tortilla Crisps & House Salsa",
    w: 948,
    h: 1000
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.28.jpeg",
    alt: "Neon cactus counter lamp illuminating Enchantée Kitchen evening hospitality bar",
    caption: "Evening Counter & Bar Atmosphere",
    w: 330,
    h: 374
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.39.jpeg",
    alt: "Flaky baked layered pastry dusted with powdered sugar beside espresso cup",
    caption: "Flaky Viennoiserie & Morning Pastry",
    w: 948,
    h: 1498
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.44.jpeg",
    alt: "Spiced loaf cake finished with vanilla glaze and roasted pecans on timber board",
    caption: "Glazed Pecan Tea Loaf",
    w: 948,
    h: 1498
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.35.jpeg",
    alt: "Toasted steak and melted cheese sub served with crispy golden potato tots",
    caption: "Gourmet Toasted Melt & Crispy Tots",
    w: 828,
    h: 1308
  },
  {
    src: "/brands/enchante/WhatsApp Image 2026-11-20 at 15.47.48.jpeg",
    alt: "Guest seated at turquoise tiled table enjoying a freshly brewed cafe latte at Enchantée Kitchen",
    caption: "Craft Coffee & Patio Hospitality",
    w: 902,
    h: 1425
  }
];

function GalleryTile({ item, index, className = "", flexWeight, onOpen }) {
  const ratio = flexWeight ?? item.w / item.h;

  return (
    <figure
      className={`relative min-w-0 m-0 p-0 overflow-hidden bg-[#071731] rounded-none border-0 outline-none ${className || "[flex:var(--tile-flex)]"}`}
      style={{
        "--tile-flex": `${ratio} 1 0%`,
        aspectRatio: `${item.w} / ${item.h}`
      }}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`View ${item.caption} in lightbox`}
        className="group relative block w-full h-full p-0 m-0 border-0 outline-none rounded-none shadow-none bg-transparent cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-20"
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="block w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-left opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="flex items-center justify-between gap-2 w-full text-white text-[11px] sm:text-xs font-mono">
            <span className="font-semibold text-slate-100 truncate">
              {item.caption}
            </span>
            <span className="hidden sm:inline text-white/80 text-[11px] shrink-0">
              Enlarge &rarr;
            </span>
          </div>
        </figcaption>
      </button>
    </figure>
  );
}

/**
 * Dedicated detail page for Enchantée Kitchen (/business-group/enchante).
 * Styled as a culinary lookbook showcasing authentic kitchen creations and executive dinner hospitality.
 */
export default function EnchantePage({ navigateTo }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % ENCHANTE_GALLERY_ITEMS.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + ENCHANTE_GALLERY_ITEMS.length) % ENCHANTE_GALLERY_ITEMS.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? ENCHANTE_GALLERY_ITEMS[lightboxIndex] : null;
  const heroLeftFlex = (ENCHANTE_GALLERY_ITEMS[0].w / ENCHANTE_GALLERY_ITEMS[0].h) * 2;
  const rightTopSum =
    ENCHANTE_GALLERY_ITEMS[1].w / ENCHANTE_GALLERY_ITEMS[1].h +
    ENCHANTE_GALLERY_ITEMS[2].w / ENCHANTE_GALLERY_ITEMS[2].h;
  const rightBottomSum =
    ENCHANTE_GALLERY_ITEMS[3].w / ENCHANTE_GALLERY_ITEMS[3].h +
    ENCHANTE_GALLERY_ITEMS[4].w / ENCHANTE_GALLERY_ITEMS[4].h +
    ENCHANTE_GALLERY_ITEMS[5].w / ENCHANTE_GALLERY_ITEMS[5].h;
  const rightClusterFlex = (rightTopSum + rightBottomSum) / 2;
  const block2PairSum =
    ENCHANTE_GALLERY_ITEMS[7].w / ENCHANTE_GALLERY_ITEMS[7].h +
    ENCHANTE_GALLERY_ITEMS[8].w / ENCHANTE_GALLERY_ITEMS[8].h;
  const block2LeftFlex = ENCHANTE_GALLERY_ITEMS[6].w / ENCHANTE_GALLERY_ITEMS[6].h;
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#071731] font-sans pt-[76px] sm:pt-[80px]">
      <EntityBreadcrumbHeader
        currentId="enchante"
        currentLabel="Enchantée Kitchen"
        navigateTo={navigateTo}
      />

      {/* HERO: Brand Mark + Executive Dining Showcase */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden border border-[#E2E8F0] bg-white p-1 shrink-0 shadow-xs">
                <img
                  src={enchanteLogoImg}
                  alt="Enchantée Kitchen illustrated brand emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-widest text-[#C8102E] font-semibold">
                  Culinary &amp; Catering Division
                </div>
                <div className="text-xs font-mono text-slate-500">
                  PT Tricatha Sempiternal Asia
                </div>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#071731]">
              Enchantée Kitchen
            </h1>

            <p className="font-editorial italic text-lg sm:text-2xl text-[#0A1F44]/85">
              "Thoughtfully Prepared Culinary Products &amp; Catering"
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Enchantée Kitchen creates handcrafted food products and custom catering menus for corporate gatherings, executive dinners, social celebrations, and private occasions — focusing on fresh ingredients, reliable preparation, and gracious table service.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo?.("/contact")}
                className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Inquire Custom Menu &amp; Catering</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#kitchen-lookbook"
                className="min-h-[44px] px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#071731] hover:text-[#C8102E] inline-flex items-center gap-2 transition-colors"
              >
                <UtensilsCrossed className="w-3.5 h-3.5 text-[#C8102E]" />
                <span>View Culinary Gallery</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[4/5] max-h-[540px] w-full overflow-hidden border border-[#CBD5E1] bg-[#071731]">
              <img
                src={signaturePastaHeroImg}
                alt="Handmade tomato pasta topped with shaved parmesan, microgreens, and charred garlic flatbread by Enchantée Kitchen"
                className="w-full h-full object-cover object-[center_45%]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
              <span>Signature Kitchen Preparation · Handmade Pasta &amp; Baked Sides</span>
              <span className="text-[#071731] font-semibold">Enchantée Kitchen Culinary</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOSPITALITY SERVICE FORMATS + SUPPORTING FRAME */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                Catering &amp; Hospitality Services
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight">
                Structured Around Every Gathering Format
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E2E8F0] bg-white">
              {CULINARY_SERVICES.map((service) => (
                <div key={service.title} className="p-6 sm:p-7 border-r border-b border-[#E2E8F0] space-y-2.5">
                  <div className="flex items-center gap-2 text-[#C8102E]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">
                      Service Track
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#071731]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="aspect-[416/262] overflow-hidden border border-[#CBD5E1] bg-[#071731]">
              <img
                src={platedServiceImg}
                alt="Soft tacos served on stainless stands beside a citrus drink from Enchantée Kitchen catering service"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="text-xs font-mono text-slate-600 leading-relaxed">
              Freshly prepared savory platters, pastries, and beverage pairings coordinated for hosted meetings and private gatherings.
            </p>
          </div>
        </div>
      </section>

      {/* AUTHENTIC KITCHEN CRAFT LOOKBOOK */}
      <section id="kitchen-lookbook" className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-6">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                From the Kitchen
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight">
                Handcrafted Culinary &amp; Bakery Selections
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500 max-w-sm">
              Savories, pastries, and handmade plates prepared in-house for corporate orders and hosted occasions.
            </p>
          </div>

          {/* Seamless Edge-to-Edge Asymmetrical Editorial Masonry Gallery */}
          <div
            className="flex flex-col gap-0 m-0 p-0 rounded-xl sm:rounded-2xl overflow-hidden bg-[#071731] shadow-lg"
            style={{ gap: 0, rowGap: 0, columnGap: 0 }}
          >
            {/* Block 1: Tall 2-Row Hero Feature (Left) + 5-Tile Stacked Editorial Bento (Right) */}
            <div
              className="flex flex-col md:flex-row gap-0 m-0 p-0 w-full"
              style={{ gap: 0, rowGap: 0, columnGap: 0 }}
            >
              <GalleryTile
                item={ENCHANTE_GALLERY_ITEMS[0]}
                index={0}
                flexWeight={heroLeftFlex}
                className="flex-none w-full md:w-auto md:[flex:var(--tile-flex)] md:[aspect-ratio:auto]"
                onOpen={setLightboxIndex}
              />

              <div
                className="flex flex-col gap-0 m-0 p-0 w-full md:w-auto md:[flex:var(--cluster-r)] min-w-0"
                style={{ "--cluster-r": `${rightClusterFlex} 1 0%`, gap: 0, rowGap: 0, columnGap: 0 }}
              >
                <div className="flex flex-row gap-0 m-0 p-0 w-full" style={{ gap: 0, rowGap: 0, columnGap: 0 }}>
                  <GalleryTile item={ENCHANTE_GALLERY_ITEMS[1]} index={1} onOpen={setLightboxIndex} />
                  <GalleryTile item={ENCHANTE_GALLERY_ITEMS[2]} index={2} onOpen={setLightboxIndex} />
                </div>

                <div className="flex flex-row gap-0 m-0 p-0 w-full" style={{ gap: 0, rowGap: 0, columnGap: 0 }}>
                  <GalleryTile item={ENCHANTE_GALLERY_ITEMS[3]} index={3} onOpen={setLightboxIndex} />
                  <GalleryTile item={ENCHANTE_GALLERY_ITEMS[4]} index={4} onOpen={setLightboxIndex} />
                  <GalleryTile item={ENCHANTE_GALLERY_ITEMS[5]} index={5} onOpen={setLightboxIndex} />
                </div>
              </div>
            </div>

            {/* Block 2: Trio Showcase (Full Feature + 2-Up on Mobile, Seamless Triptych on Desktop) */}
            <div
              className="flex flex-col md:flex-row gap-0 m-0 p-0 w-full"
              style={{ gap: 0, rowGap: 0, columnGap: 0 }}
            >
              <GalleryTile
                item={ENCHANTE_GALLERY_ITEMS[6]}
                index={6}
                flexWeight={block2LeftFlex}
                className="flex-none w-full md:w-auto md:[flex:var(--tile-flex)]"
                onOpen={setLightboxIndex}
              />

              <div
                className="flex flex-row gap-0 m-0 p-0 w-full md:w-auto md:[flex:var(--pair-r)] min-w-0"
                style={{ "--pair-r": `${block2PairSum} 1 0%`, gap: 0, rowGap: 0, columnGap: 0 }}
              >
                <GalleryTile item={ENCHANTE_GALLERY_ITEMS[7]} index={7} onOpen={setLightboxIndex} />
                <GalleryTile item={ENCHANTE_GALLERY_ITEMS[8]} index={8} onOpen={setLightboxIndex} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#050F22]/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white">
              <span className="text-xs sm:text-sm font-mono text-slate-200">
                {lightboxIndex + 1} / {ENCHANTE_GALLERY_ITEMS.length} · {activePhoto.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image viewer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center w-full max-h-[75vh] overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-auto h-auto object-contain rounded"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + ENCHANTE_GALLERY_ITEMS.length) % ENCHANTE_GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous image"
                className="min-w-[44px] min-h-[44px] px-4 rounded border border-white/20 text-white hover:bg-white hover:text-[#071731] inline-flex items-center gap-2 text-xs font-mono cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % ENCHANTE_GALLERY_ITEMS.length)}
                aria-label="Next image"
                className="min-w-[44px] min-h-[44px] px-4 rounded border border-white/20 text-white hover:bg-white hover:text-[#071731] inline-flex items-center gap-2 text-xs font-mono cursor-pointer transition-colors"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <EntityLinkedEvents
        kicker="Hospitality in Execution"
        heading="Featured Hosted Reception"
        slugs={["illuminate-asia-exclusive-evening"]}
        navigateTo={navigateTo}
      />

      <EntityContactBand
        entityName="Enchantée Kitchen"
        headline="Plan bespoke catering menus or crafted culinary orders."
        description="Reach TSA's Secretariat to discuss guest counts, dietary preferences, corporate event schedules, or bespoke pastry and catering requests with the Enchantée Kitchen team."
        inquirySubject="Culinary & Catering Inquiry — Enchantée Kitchen"
        navigateTo={navigateTo}
      />
    </div>
  );
}
