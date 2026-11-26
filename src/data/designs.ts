export type DesignLayout = "portrait" | "tall-feature";

export type DesignWork = {
  id: string;
  title: string;
  layout: DesignLayout;
  panDirection?: "up" | "down";
  formatLabel: string;
  dimensions: string;
  width: number;
  height: number;
  src: string;
  context: string;
  accentColor: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  tags: string[];
};

/**
 * Curated graphic design works showcased in `#designs`.
 * Reorder items here or update descriptions/tags without touching the UI layer.
 */
export const DESIGNS: DesignWork[] = [
  {
    id: "poster-pionir",
    title: "GAMADAKITA — Action Plan Poster",
    layout: "portrait",
    formatLabel: "A3 Event Poster",
    dimensions: "1414 × 2000 px",
    width: 1414,
    height: 2000,
    src: "/assets/designs/poster-pionir.webp",
    context: "PIONIR Gadjah Mada · Gugus Soehardi Tjahjono 14 (2024)",
    accentColor: "rgba(139, 92, 246, 0.22)",
    shortDescription:
      "Retro 8-bit arcade event poster documenting four community action programs in Karangwaru, Yogyakarta for UGM's PIONIR orientation.",
    description:
      "Designed for Gugus Soehardi Tjahjono 14 during Action Plan PIONIR Universitas Gadjah Mada under the theme 'Gadjah Mada Muda, Kuatkan Ikatan, Tingkatkan Asa' (RW 06 Karangwaru, Yogyakarta — August 11, 2024). The poster frames four neighborhood initiatives—Sosialisasi Gadget, Lomba Berkelompok, Jalan Sehat, and Fun Games—inside retro desktop window cards over a twilight pixel-art castle backdrop.",
    highlights: [
      "Retro OS window framing keeps four distinct photo recaps structured and legible",
      "Pixel-art typography and arcade trophies reinforce a cohesive 8-bit event identity",
      "Balanced top-to-bottom hierarchy from institutional header to mission statement footer",
    ],
    tags: ["Event Poster", "Pixel Art", "Visual Identity"],
  },
  {
    id: "poster-toko-ortu",
    title: "BareTone MAX15MHWR — Product Poster",
    layout: "portrait",
    formatLabel: "A4 Commercial Poster",
    dimensions: "1587 × 2245 px",
    width: 1587,
    height: 2245,
    src: "/assets/designs/poster-toko-ortu.webp",
    context: "Toko Plasma Elektronik · Commercial Promo (2023)",
    accentColor: "rgba(239, 68, 68, 0.18)",
    shortDescription:
      "High-contrast brutalist promotional poster featuring echoed vertical typography and technical audio specs for a retail electronics storefront.",
    description:
      "Promotional product poster created for a family-run electronics store (Toko Plasma Elektronik) spotlighting the BareTone MAX15MHWR 15-inch 2-way portable speaker system. Echoed outline-to-solid vertical typography anchors the left spine, creating depth behind the studio hardware cutout while keeping technical specifications and storefront call-to-action crisp against a deep matte-black canvas.",
    highlights: [
      "Triple-layered outline-to-solid vertical display type creates kinetic rhythm",
      "High-contrast monochrome staging isolates the product silhouette and dual wireless mics",
      "Red-outlined model badge balances the bottom grid opposite the store URL",
    ],
    tags: ["Commercial", "Typography", "Product Design"],
  },
  {
    id: "poster-personal",
    title: "Personal Editorial Poster",
    layout: "portrait",
    formatLabel: "9:16 Editorial Poster",
    dimensions: "1080 × 1920 px",
    width: 1080,
    height: 1920,
    src: "/assets/designs/poster-personal.webp",
    context: "Personal Work · Hobby (2023)",
    accentColor: "rgba(217, 119, 6, 0.18)",
    shortDescription:
      "Minimalist 1970s-inspired editorial triptych pairing warm analog objects with contrasting Indonesian typography and reflective verse.",
    description:
      "A personal editorial poster created just for fun, exploring generational memory and 1970s Indonesian domestic nostalgia ('Tahun 70-an'). Three horizontal photographic vignettes—vintage film cameras and books, a Sharp solid-state CRT television, and a Nusantara shortwave radio—carry the phrase 'suatu / saat / nanti' across three distinct type treatments (italic serif, handwritten script, and heavy slab sans) before resolving into a quiet closing poem.",
    highlights: [
      "Three-panel photographic rhythm paced by shifting typographic voices ('suatu · saat · nanti')",
      "Warm off-white editorial margins evoke print magazine layouts and archival paper",
      "Restrained rule lines and dot motifs anchor the header and poetic colophon",
    ],
    tags: ["Editorial", "Triptych", "Print Aesthetics"],
  },
  {
    id: "stand-banner-capstone",
    title: "AICU-Lens — MIPA Expo Stand Banner",
    layout: "tall-feature",
    panDirection: "down",
    formatLabel: "60 × 160 cm Stand Banner",
    dimensions: "1800 × 4801 px (3:8 Print)",
    width: 1800,
    height: 4801,
    src: "/assets/designs/stand-banner-capstone.webp",
    context: "Capstone Project · DIKE UGM (2026)",
    accentColor: "rgba(59, 130, 246, 0.22)",
    shortDescription:
      "Large-format technical infographic stand banner translating an Edge-AI ICU vital-sign digitization prototype into a clear 6-part visual narrative.",
    description:
      "Exhibition X-banner / stand banner designed for the AICU-Lens multidisciplinary capstone team at Universitas Gadjah Mada. Built for live booth walkthroughs at viewing distances from 0.5m to 3m, the layout distills complex medical & computer-vision engineering—clinical problem metrics, Raspberry Pi 5 + IMX708 hardware architecture, a 4-stage YOLOv12 + SVTRv2 OCR pipeline, and 31-monitor validation benchmarks (0.951 mAP@0.5 at 0.34s latency)—into scannable numbered cards.",
    highlights: [
      "6-step numbered information architecture guides booth visitors from clinical problem to Edge-AI benchmarks",
      "Custom 3D hardware callouts and dashboard mockups bridge physical device design with software UI",
      "High-contrast data cards highlight key metrics (35% nurse shift overhead, 0.951 mAP@0.5, 0.34s latency) at a glance",
    ],
    tags: ["Infographic", "Exhibition Print", "Technical Communication"],
  },
  {
    id: "feeds-ig-pionir",
    title: "GAMADAKITA — Seamless Instagram Feeds",
    layout: "tall-feature",
    panDirection: "up",
    formatLabel: "Seamless 3-Col IG Feed",
    dimensions: "1260 × 5880 px (3:14 Canvas)",
    width: 1260,
    height: 5880,
    src: "/assets/designs/feeds-ig-pionir.webp",
    context: "PIONIR Gadjah Mada · Gugus Soehardi Tjahjono 14 (2024)",
    accentColor: "rgba(168, 85, 247, 0.24)",
    shortDescription:
      "Continuous 1260 × 5880 px retro game world designed to slice seamlessly across a 3-column Instagram profile grid from START to GAME OVER.",
    description:
      "A continuous vertical pixel-art tapestry engineered for a 3-column Instagram profile grid. Designed to be experienced bottom-to-top as new posts were published across the orientation timeline, the canvas begins on a lush pixel grass 'START' screen with the full cohort photo, climbs through cloud-platform introductions of class officers and co-facilitators, transitions into twilight for the GAMADAKITA action-plan recap, and reaches outer space for the 'GAME OVER — YOU WIN!' aftermovie finale.",
    highlights: [
      "Seamless vertical environment shifts smoothly from ground-level grass to sky clouds, twilight castle, and deep space",
      "Engineered so every individual 3-column row functions standalone while uniting into one continuous scroll",
      "Designed bottom-to-top ('START' at base → 'GAME OVER' at apex) to match chronological Instagram grid publishing",
    ],
    tags: ["Social Media", "Seamless Grid", "Pixel Art"],
  },
];
