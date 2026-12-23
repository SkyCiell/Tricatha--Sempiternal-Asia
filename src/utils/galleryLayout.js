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
  "/events/team-building-bp-tapera-2025/imgi_138_60c211_e4eca228b59d4e35bcd9799a560ecd23~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_142_60c211_2f0d9846844a4579a816ba850657d3a4~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_163_60c211_0d6f7c30378242cfbe24d78784ae6550~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_294_60c211_a30d5bbc30bf450984fb1b2641da94f8~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_306_60c211_a1078e5d37f84f0c88ab27dddcb01ec4~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_127_60c211_f45fb6fba1cb4f1981a35b0104dd75bc~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_341_60c211_22840902c6cc4646a748ddc31f4614bb~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_37_60c211_6818b46c4d8e4d83950398fb87913b25~mv2.jpg"
]);

export function isPortraitImage(src) {
  return Boolean(src && PORTRAIT_IMAGES.has(src));
}

/**
 * Verified VIP, dignitary, keynote speaker, ceremonial highlight, and main assembly photographs.
 * Large spotlight banner slots (hero-left / hero-right) are reserved exclusively for these subjects.
 */
const VIP_HERO_IMAGES = new Set([
  // APPMBGI National Summit 2026: 7 designated hero spotlight photographs (one per hero-left / hero-right block)
  "/events/appmbgi-national-summit-2026/imgi_6_60c211_ea4c57a897e34782be4a06e14dc4a6c6~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_46_60c211_480f044dc4d645dbac399fc1c5a2926f~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_69_60c211_3e05a800479943a19c2e4ad391df57ba~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_68_60c211_9b020fd253dc46eead9bc033a8455da6~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_12_60c211_68d92e761ed4470ca4dbfd9be96ec9de~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_59_60c211_b8c41549f6514549a589b5007dd11450~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_27_60c211_e9b2b44405e2403990aa9777b8b62212~mv2.jpg",
  "/events/appmbgi-national-summit-2026/imgi_62_60c211_c6575bcf4ba640098fc2a05efbfd0785~mv2.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_186.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_188.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_194.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_139.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_170.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_26.jpg",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_172.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00163.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00168.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00188.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00213.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00227.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00252.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00257.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00280.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00392.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00411.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00412.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00415.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00443.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00455.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00471.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00512.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00560.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00566.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00621.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00643.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00647.jpg",
  "/events/Cyber Awareness & Range Training KEMENHAM/DSC00673.jpg",
  "/events/thales-kadin-innovation-day/C2_2_074.jpg",
  "/events/thales-kadin-innovation-day/C2_2_022.jpg",
  "/events/thales-kadin-innovation-day/C2_2_070.jpg",
  "/events/thales-kadin-innovation-day/photo-11.jpg",
  "/events/thales-kadin-innovation-day/C2_2_067.jpg",
  "/events/thales-kadin-innovation-day/C2_6_06.jpg",
  "/events/thales-kadin-innovation-day/C2_6_01.jpg",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1955.JPG",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1472.JPG",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1679.JPG",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1236.JPG",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1854.jpg",
  "/events/book-launching-restorative-justice/photo-11.jpg",
  "/events/book-launching-restorative-justice/photo-2.jpg",
  "/events/book-launching-restorative-justice/photo-13.jpg",
  "/events/book-launching-restorative-justice/photo-3.jpg",
  "/events/book-launching-restorative-justice/photo-18.jpg",
  "/events/book-launching-restorative-justice/photo-14.jpg",
  "/events/book-launching-restorative-justice/photo-19.jpg",
  "/events/book-launching-restorative-justice/photo-4.jpg",
  "/events/book-launching-restorative-justice/IMG_0952.jpg",
  "/events/empowering-women-in-politics/imgi_22_60c211_9c9a9332abc045f7bf84082671235d84~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_23_60c211_d6eff1ba0748453da4d3005390b9074a~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_7_60c211_1c7223a74dda4645a32b233cde3676ef~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_11_60c211_243eefd7eaea4b7585a524b1802ce8f3~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_12_60c211_bd4ace9e6fbe40e98ddbdd218420bf6a~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_18_60c211_a4da3de78905463c871af821b65d416f~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_13_60c211_cefcdefc9a2843cf8df90752821e9afc~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_16_60c211_f4d2444e7db541aba3d2c41744b8895b~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_15_60c211_6f891090ca65456db09c12abfb396fb0~mv2.jpg",
  "/events/empowering-women-in-politics/imgi_9_60c211_2ba328eaf7f04c3eac26ef99c275f44a~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_45_60c211_b0d17eeb1b6a4101bae6423a085df5b1~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_23_60c211_34a3e4ea97264fbeb0aa03e9ae0e334c~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_26_60c211_eb845eb2285a47d6870d9ae009d9e456~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_41_60c211_6e54d94f78cc475db65e87d53526079c~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_25_60c211_50483a8e09124db090f78e7767997f77~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_40_60c211_a1fba057157145a993373d5752f500ef~mv2.jpg",
  "/events/adobe-ai-art-revolution/imgi_21_60c211_569aeaedf95d4e68a0a61e64798d4d8f~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_4_60c211_862dabad434a46668ea0fea1d1d11aa9~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_11_60c211_113f2a4c49014612a6b27a632ae9953d~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_12_60c211_1bf34eb6e8b8485eb5b4e30fc27fec60~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_10_60c211_438e02c73f884fa789f1669f73ef7dda~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_25_60c211_9bf2fef9c8d449369e66c595c26ec180~mv2.jpg",
  "/events/illuminate-asia-exclusive-evening/imgi_27_60c211_114d5b0b3a3d463f8b11d647b0d51b59~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/DSCF1629.JPG",
  "/events/capacity-building-bp-tapera-2025/imgi_27_60c211_c3ab0db35c014b7ca078daaa3b5da522~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/CIL_1303.JPG",
  "/events/capacity-building-bp-tapera-2025/imgi_13_60c211_7487a9f2745d4b0eb1572f1c060b101b~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_15_60c211_084216aed10b49148f2746017e1fb31e~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_18_60c211_d9cfbb3f7bca4924a7a6bc7e6dd91fc3~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_22_60c211_d7db50f5329a4b16a49adc5976b9aaf4~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_25_60c211_2d965160738c437ebbf9ebd53aa69adb~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_20_60c211_0ccd61541f464657a12da43d5059b511~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_21_60c211_61a36be3726447f684d4c1a9e07807d1~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_24_60c211_9fe8022406504570b062ee3b9719083d~mv2.jpg",
  "/events/capacity-building-bp-tapera-2025/imgi_17_60c211_9c57ec3b27d34a6e96c70ec1b61ae8c2~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_117_60c211_ba559b3ed2e94443b1ab492e940ee9ed~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_118_60c211_da2c16c97c8047a490e7a03a10447faf~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_95_60c211_7203e6bc88a34d71b525c9182b2998d1~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_146_60c211_ecc6249ae8e448329e9c2af71b92cb00~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_133_60c211_4b090a9ab96f4e3d84dcdebc087b03fa~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_126_60c211_f943c5c3a1624ec49b4183b8420962e3~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_153_60c211_0d5f1cb2c91148c499345a14031413c0~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_175_60c211_4f8006d2dfe9493d9f33b8eb949c6a73~mv2.jpg",
  "/events/team-building-bp-tapera-2025/imgi_172_60c211_141264085afe47fe80ca883f4b748021~mv2.jpg",
  "/events/Team-Building-Thales-Indonesia/DSCF0284.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0408.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0409.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0411.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0423.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0894.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0895.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0898.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF0901.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF1318.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF1565.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF1575.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF1598.JPG",
  "/events/Team-Building-Thales-Indonesia/DSCF1599.JPG"
]);

/**
 * Per-image focal points (`object-position`) so off-center subjects in 16:9 photos
 * are never awkwardly cropped when placed inside 3:2 or 16:10 gallery frames.
 */
const IMAGE_FOCUS_POSITIONS = {
  "/events/appmbgi-national-summit-2026/imgi_28_60c211_6311b243fccb420f9793d1f019f00231~mv2.jpg": "50% 60%",
  "/events/appmbgi-national-summit-2026/imgi_26_60c211_1f8da3a173b148c090c884484ad74db6~mv2.jpg": "8% 45%",
  "/events/appmbgi-national-summit-2026/imgi_36_60c211_ae8a437ec7394b89b2aea1e8db7d7e59~mv2.jpg": "35% 40%",
  "/events/appmbgi-national-summit-2026/imgi_52_60c211_6b7b36a213a94f9f833c4597f94e7ac5~mv2.jpg": "48% 25%",
  "/events/appmbgi-national-summit-2026/imgi_47_60c211_7cc18db4d02c44eabca38664c340f390~mv2.jpg": "38% 25%",
  "/events/appmbgi-national-summit-2026/imgi_6_60c211_ea4c57a897e34782be4a06e14dc4a6c6~mv2.jpg": "48% 25%",
  "/events/appmbgi-national-summit-2026/imgi_42_60c211_790ee7f36fe34825a05bdfa82bc8a1c8~mv2.jpg": "60% 25%",
  "/events/appmbgi-national-summit-2026/imgi_14_60c211_18769577f5014a8e9a7eb0189eb266bc~mv2.jpg": "55% 40%",
  "/events/appmbgi-national-summit-2026/imgi_68_60c211_9b020fd253dc46eead9bc033a8455da6~mv2.jpg": "40% 28%",
  "/events/appmbgi-national-summit-2026/imgi_2_60c211_ac03244531074105bc72b6601afa51ba~mv2.jpg": "55% 30%",
  "/events/appmbgi-national-summit-2026/imgi_48_60c211_5b729bd7b11f402a9ccad2dc9f69dc1b~mv2.jpg": "50% 25%",
  "/events/appmbgi-national-summit-2026/imgi_44_60c211_a4706c2226b1434b8a311c24d184c277~mv2.jpg": "52% 22%",
  "/events/appmbgi-national-summit-2026/imgi_12_60c211_68d92e761ed4470ca4dbfd9be96ec9de~mv2.jpg": "15% 35%",
  "/events/appmbgi-national-summit-2026/imgi_11_60c211_d24ff111ad17468b9567615a0351dbdd~mv2.jpg": "45% 25%",
  "/events/appmbgi-national-summit-2026/imgi_18_60c211_ab40ec8ea9354b68a292bfa552205cf0~mv2.jpg": "50% 22%",
  "/events/appmbgi-national-summit-2026/imgi_15_60c211_94c2d6d7e3f84dcfa1b0625c37790c2c~mv2.jpg": "55% 22%",
  "/events/appmbgi-national-summit-2026/imgi_10_60c211_518d6fc3e5574ea49051e6f7541a5605~mv2.jpg": "32% 30%",
  "/events/appmbgi-national-summit-2026/imgi_56_60c211_12893646d42d47309e93c5a9fe0969aa~mv2.jpg": "65% 30%",
  "/events/appmbgi-national-summit-2026/imgi_46_60c211_480f044dc4d645dbac399fc1c5a2926f~mv2.jpg": "45% 35%",
  "/events/appmbgi-national-summit-2026/imgi_25_60c211_d33ef9d8fbfa4524aea171e5f958867b~mv2.jpg": "50% 45%",
  "/events/appmbgi-national-summit-2026/imgi_76_60c211_1f256caef0814dc397bae62962b498d6~mv2.jpg": "50% 22%",
  "/events/appmbgi-national-summit-2026/imgi_29_60c211_99baa1505a264345b81844199fd6bed2~mv2.jpg": "50% 40%",
  "/events/appmbgi-national-summit-2026/imgi_77_60c211_b173ac907cdb47d7a36c410700aee8b2~mv2.jpg": "50% 35%",
  "/events/appmbgi-national-summit-2026/imgi_40_60c211_f0456d88e16b41b49a8d7436c18ada2f~mv2.jpg": "45% 22%",
  "/events/appmbgi-national-summit-2026/imgi_30_60c211_2455807fdbb7413d88fd3261a74883e5~mv2.jpg": "50% 50%",
  "/events/appmbgi-national-summit-2026/imgi_64_60c211_2ac469ff91414399bae0e165337eac11~mv2.jpg": "50% 48%",
  "/events/appmbgi-national-summit-2026/imgi_62_60c211_c6575bcf4ba640098fc2a05efbfd0785~mv2.jpg": "50% 45%",
  "/events/appmbgi-national-summit-2026/imgi_63_60c211_0d71f6071d0b47629d1d9de187a6e648~mv2.jpg": "50% 45%",
  "/events/appmbgi-national-summit-2026/imgi_81_60c211_d7e337a2a1304b69b0a4a02b261e6ae5~mv2.jpg": "38% 25%",
  "/events/appmbgi-national-summit-2026/imgi_45_60c211_03804dc6e7aa4e5c9172bea8fc2b5909~mv2.jpg": "50% 22%",
  "/events/appmbgi-national-summit-2026/imgi_53_60c211_9f19a4332c5a43e4a4add91c63e462cf~mv2.jpg": "50% 25%",
  "/events/appmbgi-national-summit-2026/imgi_55_60c211_87ab5e9ad3c04daea2841de6b47acbe7~mv2.jpg": "50% 25%",
  "/events/appmbgi-national-summit-2026/imgi_32_60c211_81c3cc3c35cd4d17bd818c2b9040b4c6~mv2.jpg": "50% 22%",
  "/events/appmbgi-national-summit-2026/imgi_66_60c211_20802d63f5784b0b8b330320c6fcc536~mv2.jpg": "50% 25%",
  "/events/appmbgi-national-summit-2026/imgi_59_60c211_b8c41549f6514549a589b5007dd11450~mv2.jpg": "50% 30%",
  "/events/appmbgi-national-summit-2026/imgi_78_60c211_94b1f02510f34d6aacf97a985994caf2~mv2.jpg": "50% 22%",
  "/events/appmbgi-national-summit-2026/imgi_4_60c211_f3881e4280fa470d8a346f935cdd7a24~mv2.jpg": "55% 40%",
  "/events/appmbgi-national-summit-2026/imgi_35_60c211_38075d36d66b4c9f81f96f44940fa02a~mv2.jpg": "50% 22%",
  "/events/appmbgi-national-summit-2026/imgi_37_60c211_08c8a2c917f64732b0a59dbf829e0607~mv2.jpg": "50% 25%",
  "/events/appmbgi-national-summit-2026/imgi_49_60c211_a16f01d428044a59b4b0625c508c59f9~mv2.jpg": "50% 20%",
  // Thales-KADIN Innovation Day focal points
  "/events/thales-kadin-innovation-day/C2_2_074.jpg": "50% 45%",
  "/events/thales-kadin-innovation-day/C2_2_022.jpg": "40% 25%",
  "/events/thales-kadin-innovation-day/C2_2_070.jpg": "50% 25%",
  "/events/thales-kadin-innovation-day/photo-11.jpg": "50% 40%",
  "/events/thales-kadin-innovation-day/C2_2_067.jpg": "40% 25%",
  "/events/thales-kadin-innovation-day/C3_2_014.jpg": "50% 25%",
  "/events/thales-kadin-innovation-day/C3_2_032.jpg": "50% 25%",
  "/events/thales-kadin-innovation-day/C2_2_023.jpg": "50% 25%",
  "/events/thales-kadin-innovation-day/C2_2_05.jpg": "45% 25%",
  "/events/thales-kadin-innovation-day/C2_6_01.jpg": "40% 20%",
  "/events/thales-kadin-innovation-day/C2_6_04.jpg": "50% 25%",
  "/events/thales-kadin-innovation-day/C2_6_06.jpg": "40% 20%",
  "/events/thales-kadin-innovation-day/C2_6_015.jpg": "50% 28%",
  "/events/thales-kadin-innovation-day/C2_6_045.jpg": "40% 20%",
  "/events/thales-kadin-innovation-day/C2_6_059.jpg": "50% 28%",
  "/events/thales-kadin-innovation-day/C2_6_065.jpg": "50% 25%",
  "/events/thales-kadin-innovation-day/C3_6_046.jpg": "50% 22%",
  // Adobe AI Art Revolution focal points (skip ceiling slats, center subjects cleanly in 3:2 cards)
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0087.jpg": "50% 62%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0036.jpg": "50% 56%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0032.jpg": "55% 58%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0040.jpg": "50% 62%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0018.jpg": "50% 62%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0047.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0077.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0013.jpg": "50% 60%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0063.jpg": "50% 62%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0024.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0065.jpg": "50% 60%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0071.jpg": "50% 60%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0033.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0073.jpg": "50% 56%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0053.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0080.jpg": "50% 60%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0041.jpg": "50% 62%",
  "/events/adobe-ai-art-revolution/IMG-20260214-WA0054.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/PHOTO-2026-02-05-11-17-35.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/PHOTO-2026-02-05-11-17-37.jpg": "50% 58%",
  "/events/adobe-ai-art-revolution/imgi_37_60c211_6818b46c4d8e4d83950398fb87913b25~mv2.jpg": "50% 40%",
  "/events/adobe-ai-art-revolution/imgi_23_60c211_34a3e4ea97264fbeb0aa03e9ae0e334c~mv2.jpg": "48% 35%",
  // IEIS 2023 focal points
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1236.JPG": "50% 35%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1304.jpg": "50% 35%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1472.JPG": "45% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1679.JPG": "50% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1854.jpg": "50% 45%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1511.jpg": "50% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1371.JPG": "45% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_2103.jpg": "50% 22%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_2115.jpg": "50% 20%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_2131.jpg": "50% 45%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_2162.jpg": "40% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1128.jpg": "50% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1162.jpg": "50% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1307.jpg": "50% 25%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1694.jpg": "50% 30%",
  "/events/indonesia-europe-investment-summit-2023/IEIS2023_1955.JPG": "50% 50%",
  // Book Launching & Discussion on Restorative Justice focal points
  "/events/book-launching-restorative-justice/photo-4.jpg": "50% 25%",
  "/events/book-launching-restorative-justice/IMG_0374.jpg": "50% 30%",
  "/events/book-launching-restorative-justice/IMG_0377.jpg": "50% 35%",
  "/events/book-launching-restorative-justice/IMG_0510.jpg": "50% 30%",
  "/events/book-launching-restorative-justice/IMG_0614.jpg": "50% 40%",
  "/events/book-launching-restorative-justice/IMG_0633.jpg": "50% 25%",
  "/events/book-launching-restorative-justice/IMG_0672.jpg": "50% 45%",
  "/events/book-launching-restorative-justice/IMG_0709.jpg": "50% 40%",
  "/events/book-launching-restorative-justice/IMG_0718.jpg": "50% 25%",
  "/events/book-launching-restorative-justice/IMG_0753.jpg": "50% 25%",
  "/events/book-launching-restorative-justice/IMG_0919.jpg": "50% 45%",
  "/events/book-launching-restorative-justice/IMG_0926.jpg": "50% 25%",
  "/events/book-launching-restorative-justice/IMG_0952.jpg": "50% 45%",
  // Jakarta Geopolitical Forum IX/2025 focal points
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_186.jpg": "45% 40%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_58.jpg": "50% 30%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_43.jpg": "50% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_30.jpg": "50% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_20.jpg": "50% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_28.jpg": "50% 25%",
  "/events/Jakarta Geopolitical Forum IX-26/A GWI_GF_10.jpg": "50% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_124.jpg": "50% 25%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_177.jpg": "50% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_188.jpg": "45% 22%",
  "/events/Jakarta Geopolitical Forum IX-26/A presscon2.jpg": "50% 50%",
  "/events/Jakarta Geopolitical Forum IX-26/presscon1.jpg": "50% 42%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_136.jpg": "50% 28%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_139.jpg": "50% 22%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_154.jpg": "50% 24%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_91.jpg": "45% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_55.jpg": "50% 25%",
  "/events/Jakarta Geopolitical Forum IX-26/A GWI_GF_17.jpg": "50% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_194.jpg": "50% 40%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_107.jpg": "50% 18%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_207.jpg": "50% 50%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_120.jpg": "40% 22%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_41.jpg": "50% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_147.jpg": "45% 20%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_151.jpg": "50% 22%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_44.jpg": "50% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_170.jpg": "50% 40%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_144.jpg": "45% 22%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_133.jpg": "40% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_108.jpg": "45% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_53.jpg": "50% 22%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_26.jpg": "50% 42%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_210.jpg": "45% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/GF_1_218.jpg": "50% 45%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_52.jpg": "45% 25%",
  "/events/Jakarta Geopolitical Forum IX-26/A GF_1_204.jpg": "55% 40%",
  "/events/Jakarta Geopolitical Forum IX-26/A GWI_GF_39.jpg": "50% 50%",
  "/events/Jakarta Geopolitical Forum IX-26/A GWI_GF_47.jpg": "50% 50%",
  // Team Building Thales Indonesia focal points
  "/events/Team-Building-Thales-Indonesia/DSCF1609.JPG": "50% 50%",
  // Empowering Women in Politics focal points
  "/events/empowering-women-in-politics/DSC08399.JPG": "50% 25%",
  "/events/empowering-women-in-politics/DSC08479.JPG": "50% 55%",
  "/events/empowering-women-in-politics/DSC08493.JPG": "45% 22%",
  // Capacity Building BP TAPERA 2025 focal points
  "/events/capacity-building-bp-tapera-2025/imgi_11_60c211_99b2dbd0bb9145519c211cf0b4f154ab~mv2.jpg": "50% 88%",
  "/events/capacity-building-bp-tapera-2025/imgi_27_60c211_c3ab0db35c014b7ca078daaa3b5da522~mv2.jpg": "50% 35%",
  "/events/capacity-building-bp-tapera-2025/DSCF1629.JPG": "55% 22%",
  "/events/capacity-building-bp-tapera-2025/CIL_1283.JPG": "65% 25%",
  "/events/capacity-building-bp-tapera-2025/ADD00107.JPG": "50% 25%",
  "/events/capacity-building-bp-tapera-2025/ADD00140.JPG": "50% 45%",
  "/events/capacity-building-bp-tapera-2025/CIL_0014.JPG": "45% 25%",
  "/events/capacity-building-bp-tapera-2025/DSCF3001.JPG": "50% 20%",
  "/events/capacity-building-bp-tapera-2025/ADD00178.JPG": "50% 25%",
  "/events/capacity-building-bp-tapera-2025/CIL_1295.JPG": "50% 25%",
  "/events/capacity-building-bp-tapera-2025/CIL_1303.JPG": "50% 25%",
  "/events/capacity-building-bp-tapera-2025/CIL_1407.JPG": "50% 50%"
};

export function getImageObjectPosition(src, isPortrait) {
  if (src && IMAGE_FOCUS_POSITIONS[src]) {
    return IMAGE_FOCUS_POSITIONS[src];
  }
  return isPortrait ? "50% 20%" : "50% 35%";
}

export function isVipHeroImage(src) {
  return Boolean(src && VIP_HERO_IMAGES.has(src));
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

  const items = images.map((src, idx) => {
    const isPortrait = isPortraitImage(src);
    return {
      src,
      idx,
      isPortrait,
      objectPosition: getImageObjectPosition(src, isPortrait)
    };
  });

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

    // 3. Landscape Editorial Rhythm: VIP/keynote/ceremony images earn Hero spotlights; non-VIPs stay in balanced equal-grid triads/quartets
    const canHero3 = canConsume(rem, 3) && items.slice(cursor, cursor + 3).every((x) => !x.isPortrait);
    const w3All = canHero3 ? items.slice(cursor, cursor + 3) : null;
    const vipInW3 = w3All ? w3All.findIndex((x) => isVipHeroImage(x.src)) : -1;
    const isPrevHero = lastType === "hero-left" || lastType === "hero-right";

    if (canConsume(rem, 4)) {
      const w4 = items.slice(cursor, cursor + 4);
      const allLandscape4 = w4.every((x) => !x.isPortrait);
      const vipHoldForNextHero =
        allLandscape4 &&
        rem - 3 >= 3 &&
        w4.slice(0, 3).every((x) => !isVipHeroImage(x.src)) &&
        isVipHeroImage(w4[3].src);

      if (vipHoldForNextHero) {
        blocks.push({
          type: "triad",
          items: w4.slice(0, 3)
        });
        lastType = "triad";
        cursor += 3;
        continue;
      }

      const shouldUseQuartet =
        allLandscape4 &&
        lastType !== "quartet" &&
        (isPrevHero || vipInW3 === -1 || rem === 4);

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

    if (w3All) {
      if (vipInW3 !== -1 && (!isPrevHero || rem === 3)) {
        const nextType = flipSide ? "hero-right" : "hero-left";
        flipSide = !flipSide;
        const vipItem = w3All[vipInW3];
        const others = w3All.filter((_, idx) => idx !== vipInW3);
        const arranged =
          nextType === "hero-right" ? [others[0], others[1], vipItem] : [vipItem, others[0], others[1]];
        blocks.push({
          type: nextType,
          items: arranged
        });
        lastType = nextType;
        cursor += 3;
        continue;
      }

      blocks.push({
        type: "triad",
        items: w3All
      });
      lastType = "triad";
      cursor += 3;
      continue;
    }

    // 4. Prefer balanced mixed-trio [L + P + L] before 8-col pairs when first landscape isn't a VIP highlight
    if (canConsume(rem, 3)) {
      const w3 = items.slice(cursor, cursor + 3);
      const p3 = w3.filter((x) => x.isPortrait);
      const l3 = w3.filter((x) => !x.isPortrait);
      if (p3.length === 1 && l3.length === 2 && !isVipHeroImage(l3[0].src)) {
        blocks.push({
          type: "mixed-trio",
          items: [l3[0], p3[0], l3[1]]
        });
        lastType = "mixed-trio";
        cursor += 3;
        continue;
      }
    }

    // 5. 2-item pairs (Landscape + Portrait OR Diptych Landscape OR Portrait Pair)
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

    // 6. Remaining 3-item mixed fallback (e.g. [1 Portrait + 2 Landscapes])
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
