/**
 * Portrait image URLs across verified TSA event galleries.
 * Storing static orientation metadata avoids DOM measurement layout shifts (CLS)
 * and ensures portrait frames (3:4 / 2:3 / 9:16) are never forced into ultra-wide boxes.
 */
const PORTRAIT_IMAGES = new Set([
  "/events/thales-kadin-innovation-day/photo-4.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_3_60c211_fed867fd381e4e98992d1b5019ea5362~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_6_60c211_63902ee77c7347e5a038364b6227202b~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_13_60c211_2a6455b770b444f284eaff399d10244d~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_14_60c211_0fe5905828d14bed8959c91a979e81cf~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_15_60c211_75588c29c2e74f69a5ab340b1cc06545~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_16_60c211_1103f8b378274e2fbf978aabae90e04b~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_17_60c211_fe7143a1fe02414f8a739d619d22eb22~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_18_60c211_4f2bc464b98a4fdcb6c6bedf98d6fdd4~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_19_60c211_946c9461ebae4c2dbac323a4b91f956a~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_21_60c211_51c00dc4c3e84fc29cb80bb84f778421~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_23_60c211_327c0c91de534ab790c65250fd696cc1~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_24_60c211_bcb4a5c77d0f421898f175f74c800557~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_26_60c211_897e885d0c98446fab549e75d67a7aa7~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_98_60c211_73845e7eb56b455fafff01c981663e37~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_138_60c211_e4eca228b59d4e35bcd9799a560ecd23~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_142_60c211_2f0d9846844a4579a816ba850657d3a4~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_163_60c211_0d6f7c30378242cfbe24d78784ae6550~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_287_60c211_83412217e5ed4ceca0f9cef215d03ff3~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_294_60c211_a30d5bbc30bf450984fb1b2641da94f8~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_298_60c211_78a3a833032f4ddd8e31b7eacb269945~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_306_60c211_a1078e5d37f84f0c88ab27dddcb01ec4~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_317_60c211_f45fb6fba1cb4f1981a35b0104dd75bc~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_330_60c211_957506a84e094873ad3facd4f33e5629~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_341_60c211_22840902c6cc4646a748ddc31f4614bb~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_7_60c211_41c3f194a7ab47c98b47354a592bc37c~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_11_60c211_99b2dbd0bb9145519c211cf0b4f154ab~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_37_60c211_6818b46c4d8e4d83950398fb87913b25~mv2.jpg"
]);

export function isPortraitImage(src) {
  return Boolean(src && PORTRAIT_IMAGES.has(src));
}

const BLOCK_LAYOUTS = {
  "hero-left": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-2 aspect-[16/10] md:col-start-1 md:col-span-8 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/2] md:col-start-9 md:col-span-4 md:row-start-1",
      "col-span-1 aspect-[3/2] md:col-start-9 md:col-span-4 md:row-start-2"
    ]
  },
  "hero-right": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/2] md:col-start-1 md:col-span-4 md:row-start-1",
      "col-span-1 aspect-[3/2] md:col-start-1 md:col-span-4 md:row-start-2",
      "col-span-2 aspect-[16/10] md:col-start-5 md:col-span-8 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full"
    ]
  },
  quartet: {
    container: "grid grid-cols-2 md:grid-cols-4 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/2]",
      "col-span-1 aspect-[3/2]",
      "col-span-1 aspect-[3/2]",
      "col-span-1 aspect-[3/2]"
    ]
  },
  triad: {
    container: "grid grid-cols-2 md:grid-cols-3 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-2 aspect-[16/10] md:col-span-1 md:aspect-[3/2]",
      "col-span-1 aspect-[3/2]",
      "col-span-1 aspect-[3/2]"
    ]
  },
  diptych: {
    container: "grid grid-cols-1 sm:grid-cols-2 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/2]",
      "col-span-1 aspect-[3/2]"
    ]
  },
  "portrait-wings": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4] md:col-start-1 md:col-span-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/4] md:col-start-9 md:col-span-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/2] md:col-start-5 md:col-span-4 md:row-start-1",
      "col-span-1 aspect-[3/2] md:col-start-5 md:col-span-4 md:row-start-2"
    ]
  },
  "portrait-wings-left": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4] md:col-start-1 md:col-span-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/4] md:col-start-5 md:col-span-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/2] md:col-start-9 md:col-span-4 md:row-start-1",
      "col-span-1 aspect-[3/2] md:col-start-9 md:col-span-4 md:row-start-2"
    ]
  },
  "portrait-wings-right": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4] md:col-start-5 md:col-span-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/4] md:col-start-9 md:col-span-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/2] md:col-start-1 md:col-span-4 md:row-start-1",
      "col-span-1 aspect-[3/2] md:col-start-1 md:col-span-4 md:row-start-2"
    ]
  },
  "portrait-duo-left": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-2 aspect-[3/2] md:col-start-1 md:col-span-6 md:row-start-1",
      "col-span-1 aspect-[3/4] md:col-start-7 md:col-span-3 md:row-start-1 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/4] md:col-start-10 md:col-span-3 md:row-start-1 md:aspect-auto md:h-full"
    ]
  },
  "portrait-duo-right": {
    container: "grid grid-cols-2 md:grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4] md:col-start-1 md:col-span-3 md:row-start-1 md:aspect-auto md:h-full",
      "col-span-1 aspect-[3/4] md:col-start-4 md:col-span-3 md:row-start-1 md:aspect-auto md:h-full",
      "col-span-2 aspect-[3/2] md:col-start-7 md:col-span-6 md:row-start-1"
    ]
  },
  "portrait-left-pair": {
    container: "grid grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-4 col-start-1 row-start-1 h-full",
      "col-span-8 col-start-5 row-start-1 aspect-[3/2]"
    ]
  },
  "landscape-left-pair": {
    container: "grid grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-8 col-start-1 row-start-1 aspect-[3/2]",
      "col-span-4 col-start-9 row-start-1 h-full"
    ]
  },
  "portrait-quartet": {
    container: "grid grid-cols-2 md:grid-cols-4 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4]",
      "col-span-1 aspect-[3/4]",
      "col-span-1 aspect-[3/4]",
      "col-span-1 aspect-[3/4]"
    ]
  },
  "portrait-triad": {
    container: "grid grid-cols-1 sm:grid-cols-3 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4]",
      "col-span-1 aspect-[3/4]",
      "col-span-1 aspect-[3/4]"
    ]
  },
  "portrait-pair": {
    container: "grid grid-cols-2 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-1 aspect-[3/4]",
      "col-span-1 aspect-[3/4]"
    ]
  },
  "mixed-trio": {
    container: "grid grid-cols-12 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: [
      "col-span-12 aspect-[16/10] md:col-start-1 md:col-span-5 md:row-start-1 md:aspect-[3/2]",
      "col-span-4 col-start-1 row-start-2 h-full md:col-start-6 md:col-span-3 md:row-start-1",
      "col-span-8 col-start-5 row-start-2 aspect-[3/2] md:col-start-9 md:col-span-4 md:row-start-1 md:aspect-auto md:h-full"
    ]
  },
  panorama: {
    container: "grid grid-cols-1 gap-0 gap-x-0 gap-y-0 m-0 p-0",
    items: ["col-span-1 aspect-[16/9]"]
  }
};

/** Returns CSS grid container and slot classes for an editorial gallery block type. */
export function getGalleryBlockLayout(blockType) {
  return BLOCK_LAYOUTS[blockType] || BLOCK_LAYOUTS.panorama;
}

/**
 * Partitions gallery image URLs into tightly packed, zero-gap editorial grid modules
 * while preserving original record indices for lightbox navigation and captions.
 *
 * Guarantees:
 * - Zero trailing orphan cells across desktop (lg), tablet (md), and mobile
 * - Exact aspect ratio alignment so neighboring cards share flush top/bottom edges
 * - Natural orientation pairing (portraits into 3:4 slots, landscapes into 3:2/16:10 slots)
 * - Alternating asymmetrical visual rhythm across consecutive blocks
 */
export function buildEditorialGalleryBlocks(images = []) {
  if (!Array.isArray(images) || images.length === 0) return [];

  const items = images.map((src, idx) => ({
    src,
    idx,
    isPortrait: isPortraitImage(src)
  }));

  if (items.length === 1) {
    return [{ type: "panorama", items }];
  }

  const blocks = [];
  let cursor = 0;
  let lastType = "";
  let flipSide = false;
  let wingVariantIdx = 0;
  const wingVariants = ["portrait-wings", "portrait-wings-left", "portrait-wings-right"];

  const canConsume = (rem, k) => rem === k || rem - k >= 2;

  while (cursor < items.length) {
    const rem = items.length - cursor;

    // 1. Prefer 4-item mixed Portrait + Landscape wings [2P + 2L] with asymmetric variations
    if (canConsume(rem, 4)) {
      const w4 = items.slice(cursor, cursor + 4);
      const p4 = w4.filter((x) => x.isPortrait);
      const l4 = w4.filter((x) => !x.isPortrait);

      if (p4.length === 2 && l4.length === 2) {
        const blockType = wingVariants[wingVariantIdx % wingVariants.length];
        wingVariantIdx += 1;
        blocks.push({
          type: blockType,
          items: [p4[0], p4[1], l4[0], l4[1]]
        });
        lastType = blockType;
        cursor += 4;
        continue;
      }

      if (p4.length === 4) {
        blocks.push({
          type: "portrait-quartet",
          items: w4
        });
        lastType = "portrait-quartet";
        cursor += 4;
        continue;
      }
    }

    // 2. Check 3-item Duo Portrait + Feature Landscape [1L + 2P]
    if (canConsume(rem, 3)) {
      const w3 = items.slice(cursor, cursor + 3);
      const p3 = w3.filter((x) => x.isPortrait);
      const l3 = w3.filter((x) => !x.isPortrait);

      if (l3.length === 1 && p3.length === 2) {
        const alignRight = flipSide;
        flipSide = !flipSide;
        blocks.push({
          type: alignRight ? "portrait-duo-right" : "portrait-duo-left",
          items: alignRight ? [p3[0], p3[1], l3[0]] : [l3[0], p3[0], p3[1]]
        });
        lastType = "portrait-duo";
        cursor += 3;
        continue;
      }
    }

    // 3. Landscape Editorial Rhythm (alternating Hero Feature, Quartet Strip, and Triad)
    // Decide 4-item quartet vs 3-item hero/triad smoothly
    if (canConsume(rem, 4)) {
      const w4 = items.slice(cursor, cursor + 4);
      const allLandscape4 = w4.every((x) => !x.isPortrait);
      const shouldUseQuartet =
        allLandscape4 &&
        lastType !== "quartet" &&
        (lastType === "hero-left" || lastType === "hero-right" || rem === 4);

      if (shouldUseQuartet) {
        blocks.push({
          type: "quartet",
          items: w4
        });
        lastType = "quartet";
        cursor += 4;
        continue;
      }
    }

    if (canConsume(rem, 3)) {
      const w3 = items.slice(cursor, cursor + 3);
      const allLandscape3 = w3.every((x) => !x.isPortrait);

      if (allLandscape3) {
        let nextType;
        if (lastType === "hero-left" || lastType === "hero-right") {
          nextType = "triad";
        } else {
          nextType = flipSide ? "hero-right" : "hero-left";
          flipSide = !flipSide;
        }
        // On final 3 landscape items, Hero Left/Right feels stronger unless preceded by Hero
        if (rem === 3 && (lastType === "triad" || lastType === "quartet")) {
          nextType = flipSide ? "hero-right" : "hero-left";
          flipSide = !flipSide;
        }
        blocks.push({
          type: nextType,
          items: w3
        });
        lastType = nextType;
        cursor += 3;
        continue;
      }
    }

    // 4. 2-item pairs (Landscape + Portrait OR Diptych Landscape OR Portrait Pair)
    if (canConsume(rem, 2)) {
      const w2 = items.slice(cursor, cursor + 2);
      const p2 = w2.filter((x) => x.isPortrait);
      const l2 = w2.filter((x) => !x.isPortrait);

      if (l2.length === 1 && p2.length === 1) {
        const alignLeftPortrait = flipSide;
        flipSide = !flipSide;
        blocks.push({
          type: alignLeftPortrait ? "portrait-left-pair" : "landscape-left-pair",
          items: alignLeftPortrait ? [p2[0], l2[0]] : [l2[0], p2[0]]
        });
        lastType = "pair";
        cursor += 2;
        continue;
      }

      if (l2.length === 2) {
        blocks.push({
          type: "diptych",
          items: w2
        });
        lastType = "diptych";
        cursor += 2;
        continue;
      }

      if (p2.length === 2) {
        blocks.push({
          type: "portrait-pair",
          items: w2
        });
        lastType = "portrait-pair";
        cursor += 2;
        continue;
      }
    }

    // 5. Remaining 3-item mixed fallback (e.g. [1 Portrait + 2 Landscapes])
    if (canConsume(rem, 3)) {
      const w3 = items.slice(cursor, cursor + 3);
      const p3 = w3.filter((x) => x.isPortrait);
      const l3 = w3.filter((x) => !x.isPortrait);

      if (p3.length === 1 && l3.length === 2) {
        blocks.push({
          type: "mixed-trio",
          items: [l3[0], p3[0], l3[1]]
        });
        lastType = "mixed-trio";
        cursor += 3;
        continue;
      }

      blocks.push({
        type: "portrait-triad",
        items: w3
      });
      lastType = "portrait-triad";
      cursor += 3;
      continue;
    }

    // Final safety (unreachable for rem >= 2 due to canConsume invariant)
    blocks.push({
      type: "panorama",
      items: items.slice(cursor)
    });
    break;
  }

  return blocks;
}
