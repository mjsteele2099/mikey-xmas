export interface BagColorOption {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
  vibe: string;
  isLight: boolean;
}

export interface BagModel {
  id: "vessel-player-v" | "sun-mountain-eclipse";
  brand: string;
  modelName: string;
  shortName: string;
  tagline: string;
  weightRange: string;
  material: string;
  dividerOptions: string[];
  defaultDivider: string;
  pros: string[];
  tradeoff: string;
  colors: BagColorOption[];
}

export interface BagGalleryImage {
  src: string;
  label: string;
  isCloseUp?: boolean;
}

export interface PresetBagOption {
  id: string;
  optionNumber: number;
  badge: string;
  isFeatured?: boolean;
  title: string;
  subtitle: string;
  modelId: BagModel["id"];
  modelDisplay: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  isLightBag: boolean;
  divider: string;
  imagePath: string;
  gallery?: BagGalleryImage[];
  description: string;
  highlights: string[];
  weight: string;
  ctaLabel: string;
}

export interface LogoPatchOption {
  id: string;
  name: string;
  subtitle: string;
  badgeText?: string;
  imagePath: string | null;
  fallbackMotif: "tree" | "crest" | "fox" | "paw" | "none";
}

export interface ThreadColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface PlacementOption {
  id: string;
  label: string;
  description: string;
}

export interface FontStyleOption {
  id: "block" | "script";
  label: string;
  sample: string;
  description: string;
}

/**
 * Easy-to-edit Brothey contact & holiday copy configuration.
 */
export const GIFT_CONFIG = {
  recipientName: "Mikey",
  senderTitle: "Brothey",
  brotheyPhoneNumber: "",
  holidaySeason: "Christmas 2026",
  heroEyebrow: "Secret Santa Reveal",
  heroHeadline: "Merry Christmas! Your Real Gift Didn't Fit in the Box.",
  heroSubheadline:
    "I know how much you love PRESENTTTTSSSSS!!!!!.",
  heroCta: "See Your Options",
  personalNoteTitle: "A Quick Note Before We Order",
  personalNoteBody:
    "I didn't hit order yet because a custom bag is yours to carry for years—I wanted to make sure you got the exact setup you love.",
  qrFrameHeadline: "Scan to Unwrap Your Real Gift",
  qrFrameSubline: "Point your iPhone camera here — Merry Christmas!",
};

export const BAG_MODELS: BagModel[] = [
  {
    id: "vessel-player-v",
    brand: "Vessel",
    modelName: "Player V Stand Bag",
    shortName: "Vessel Player V",
    tagline: "Tour-grade luxury & structured craftsmanship",
    weightRange: "~6.1–6.5 lbs",
    material: "Tour-grade synthetic leather",
    dividerOptions: ["14-Way Divider"],
    defaultDivider: "14-Way Divider",
    pros: [
      "Tour-grade synthetic leather",
      "Patented Rotator Stand Base",
      "Magnetic velour-lined pockets",
      "Equilibrium 2.0 double strap",
    ],
    tradeoff: "Slightly heavier (~6.1–6.5 lbs) for the luxury build",
    colors: [
      {
        id: "white",
        name: "Crisp White",
        hex: "#F6F7F9",
        accentHex: "#1B1E23",
        vibe: "Tour-pro clean & unmistakable on the tee box",
        isLight: true,
      },
      {
        id: "black",
        name: "Stealth Black",
        hex: "#191C20",
        accentHex: "#C5A059",
        vibe: "Timeless, understated & effortless to keep spotless",
        isLight: false,
      },
      {
        id: "grey",
        name: "Pebble Grey",
        hex: "#8E969E",
        accentHex: "#1F2429",
        vibe: "Modern matte tone that pairs with any headcovers",
        isLight: false,
      },
      {
        id: "navy",
        name: "Clubhouse Navy",
        hex: "#1B2E4B",
        accentHex: "#E8E2D5",
        vibe: "Classic country-club heritage colorway",
        isLight: false,
      },
    ],
  },
  {
    id: "sun-mountain-eclipse",
    brand: "Sun Mountain",
    modelName: "Eclipse Stand Bag (E-3.5 / E-4.5)",
    shortName: "Sun Mountain Eclipse",
    tagline: "Featherweight walking comfort & effortless utility",
    weightRange: "~4.85–5.7 lbs",
    material: "Lightweight high-denier performance nylon",
    dividerOptions: ["14-Way Divider (E-4.5)", "4-Way Divider (E-3.5)"],
    defaultDivider: "14-Way Divider (E-4.5)",
    pros: [
      "Significant weight savings (~4.85–5.7 lbs)",
      "Roomy, tangle-free top opening",
      "Zip-off ball pocket for clean embroidery",
      "Ergonomic X-Strap walking comfort",
    ],
    tradeoff: "Performance nylon finish instead of synthetic leather",
    colors: [
      {
        id: "white",
        name: "White w/ Camo",
        hex: "#F4F5F7",
        accentHex: "#0F382A",
        vibe: "Bright white with subtle tonal alpine camo & clean walking silhouette",
        isLight: true,
      },
      {
        id: "black",
        name: "Jet Black",
        hex: "#1A1D21",
        accentHex: "#D4AF37",
        vibe: "Sleek, weather-ready & ultra-versatile",
        isLight: false,
      },
      {
        id: "grey",
        name: "Heather Grey",
        hex: "#7D858E",
        accentHex: "#0F382A",
        vibe: "Relaxed athletic look with subtle texture",
        isLight: false,
      },
      {
        id: "navy",
        name: "Deep Navy",
        hex: "#1C2E4A",
        accentHex: "#F4F5F7",
        vibe: "Crisp coastal look with sharp white trim",
        isLight: false,
      },
    ],
  },
];

export const PRESET_BAG_OPTIONS: PresetBagOption[] = [
  {
    id: "brotheys-pick",
    optionNumber: 1,
    badge: "Brothey's Pick",
    isFeatured: true,
    title: "Vessel Player V — White",
    subtitle: "14-Way Divider • The One I'd Pick",
    modelId: "vessel-player-v",
    modelDisplay: "Vessel Player V Stand Bag (14-Way Divider)",
    colorId: "white",
    colorName: "Crisp White",
    colorHex: "#F6F7F9",
    isLightBag: true,
    divider: "14-Way Divider",
    imagePath: "/bags/vessel-white-custom.jpg",
    gallery: [
      {
        src: "/bags/vessel-white-custom.jpg",
        label: "Full Bag",
      },
      {
        src: "/bags/vessel-white-pocket.png",
        label: "Custom Pocket",
        isCloseUp: true,
      },
      {
        src: "/bags/vessel-white-upright.png",
        label: "Upright",
      },
      {
        src: "/bags/vessel-white-top.jpg",
        label: "14-Way Top",
      },
    ],
    description:
      "If I were ordering this for my own bag right now, this is the exact one I'd pull the trigger on. Crisp tour white synthetic leather with best-in-class pocket engineering.",
    highlights: [
      "Tour-grade synthetic leather",
      "~6.1–6.5 lbs balanced build",
      "Patented Rotator Stand Base",
      "Magnetic velour-lined pockets",
      "Equilibrium 2.0 double strap",
    ],
    weight: "~6.1–6.5 lbs",
    ctaLabel: "Pick Brothey's Choice",
  },
  {
    id: "stealth-black",
    optionNumber: 2,
    badge: "The Stealth Look",
    title: "Vessel Player V — Black",
    subtitle: "14-Way Divider • Classic & Low-Maintenance",
    modelId: "vessel-player-v",
    modelDisplay: "Vessel Player V Stand Bag (14-Way Divider)",
    colorId: "black",
    colorName: "Stealth Black",
    colorHex: "#191C20",
    isLightBag: false,
    divider: "14-Way Divider",
    imagePath: "/bags/vessel-black-custom.jpg",
    gallery: [
      {
        src: "/bags/vessel-black-custom.jpg",
        label: "Full Bag",
      },
      {
        src: "/bags/vessel-black-pocket.png",
        label: "Custom Pocket",
        isCloseUp: true,
      },
      {
        src: "/bags/vessel-black-upright.png",
        label: "Upright",
      },
      {
        src: "/bags/vessel-black-top.jpg",
        label: "14-Way Top",
      },
    ],
    description:
      "Every bit of the premium Player V hardware and tour leather feel, wrapped in matte black that stays spotless through morning dew, cart straps, and range sessions.",
    highlights: [
      "Identical Player V tour specs",
      "Easier to keep clean season after season",
      "Classic, understated stealth finish",
      "Magnetic rangefinder & cooler pockets",
      "Equilibrium 2.0 double strap",
    ],
    weight: "~6.1–6.5 lbs",
    ctaLabel: "Pick Stealth Black",
  },
  {
    id: "lightweight-setup",
    optionNumber: 3,
    badge: "The Lightweight Setup",
    title: "Sun Mountain Eclipse — White w/ Camo",
    subtitle: "E-3.5 / E-4.5 • Built for Walking 18",
    modelId: "sun-mountain-eclipse",
    modelDisplay: "Sun Mountain Eclipse (E-3.5 / E-4.5)",
    colorId: "white",
    colorName: "White w/ Camo",
    colorHex: "#F4F5F7",
    isLightBag: true,
    divider: "14-Way or 4-Way",
    imagePath: "/bags/sun-mountain-white-custom.jpg",
    gallery: [
      {
        src: "/bags/sun-mountain-white-custom.jpg",
        label: "White w/ Camo",
      },
      {
        src: "/bags/sun-mountain-top.png",
        label: "4-Way Top",
      },
      {
        src: "/bags/sun-mountain-usa-example.png",
        label: "USA Colorway",
      },
    ],
    description:
      "Noticeably lighter on the shoulders without sacrificing storage. Designed for golfers who love walking the course with a roomy top and effortless zip-off ball pocket.",
    highlights: [
      "Weight savings (~4.85–5.7 lbs)",
      "Roomy, club-friendly top opening",
      "Zip-off ball pocket convenience",
      "All-day ergonomic walking straps",
      "Available in E-3.5 (4-Way) or E-4.5 (14-Way)",
    ],
    weight: "~4.85–5.7 lbs",
    ctaLabel: "Pick Lightweight Setup",
  },
];

export const LOGO_PATCH_OPTIONS: LogoPatchOption[] = [
  {
    id: "ghost-tree",
    name: "The Ghost Tree",
    subtitle: "Iconic coastal cypress silhouette",
    imagePath: "/logos/ghost-tree.png",
    fallbackMotif: "tree",
  },
  {
    id: "turner-hill",
    name: "Turner Hill",
    subtitle: "Classic heritage clubhouse crest",
    imagePath: "/logos/turner-hill.png",
    fallbackMotif: "crest",
  },
  {
    id: "fox-hopyard",
    name: "Fox Hopyard",
    subtitle: "Signature course emblem",
    imagePath: "/logos/fox-hopyard.png",
    fallbackMotif: "fox",
  },
  {
    id: "penny",
    name: "Penny",
    subtitle: "The Goodest Girl • Certified Tour Caddy",
    badgeText: "VIP Caddy",
    imagePath: "/logos/penny.png",
    fallbackMotif: "paw",
  },
  {
    id: "no-logo",
    name: "No Logo / Clean Look",
    subtitle: "Pure minimalist tour finish",
    imagePath: null,
    fallbackMotif: "none",
  },
];

export const PLACEMENT_OPTIONS: PlacementOption[] = [
  {
    id: "ball-pocket-center",
    label: "Ball Pocket Center",
    description: "Classic centered placement front and center",
  },
  {
    id: "ball-pocket-top",
    label: "Ball Pocket Top Arc",
    description: "Curved cleanly above your logo or patch",
  },
  {
    id: "side-panel",
    label: "Upper Side Panel",
    description: "Subtle tour-style placement along the side",
  },
];

export const FONT_STYLE_OPTIONS: FontStyleOption[] = [
  {
    id: "block",
    label: "Classic Block",
    sample: "M. STEELE",
    description: "Clean, bold collegiate tour embroidery",
  },
  {
    id: "script",
    label: "Clubhouse Script",
    sample: "Mikey",
    description: "Refined cursive monogram feel",
  },
];

export const THREAD_COLORS: ThreadColorOption[] = [
  { id: "pine", name: "Pine Green", hex: "#0F382A" },
  { id: "gold", name: "Champagne Gold", hex: "#C5A059" },
  { id: "black", name: "Jet Black", hex: "#171A1E" },
  { id: "white", name: "Snow White", hex: "#FFFFFF" },
  { id: "crimson", name: "Clubhouse Red", hex: "#9B2226" },
  { id: "navy", name: "Classic Navy", hex: "#1B2E4B" },
];
