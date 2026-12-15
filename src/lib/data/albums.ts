export type SpineFont =
  | "sans"
  | "sans-bold"
  | "serif"
  | "serif-italic"
  | "mono"
  | "hand";

export type Album = {
  id: string;
  title: string;
  artist: string;
  year: number;
  /** Spine background. Runtime data, applied as a CSS custom property. */
  accent: string;
  /** Spine text colour. Runtime data, applied as a CSS custom property. */
  ink: string;
  cover: string;
  spine: { height: number; width: number };
  /** Typography borrowed from each sleeve, printed down the spine. */
  artistFont: SpineFont;
  titleFont: SpineFont;
  /** Spine lettering can keep the sleeve's own casing. */
  spineArtist?: string;
  spineTitle?: string;
  spineSep?: "·" | "";
  label: string;
};

export const albums: Album[] = [
  {
    id: "silver-fairy",
    title: "Silver Fairy",
    artist: "Megumi Acorda",
    year: 2023,
    accent: "#b9b1b6",
    ink: "#2d2229",
    cover: "/albums/silver-fairy.jpg",
    spine: { height: 262, width: 30 },
    artistFont: "sans",
    titleFont: "hand",
    spineArtist: "MEGUMI ACORDA",
    spineTitle: "SILVER FAIRY",
    spineSep: "·",
    label: "ACORDA",
  },
  {
    id: "memory-drawers",
    title: "Memory Drawers",
    artist: "Memory Drawers",
    year: 2024,
    accent: "#4a494b",
    ink: "#ece9e6",
    cover: "/albums/memory-drawers.jpg",
    spine: { height: 244, width: 32 },
    artistFont: "hand",
    titleFont: "hand",
    spineArtist: "Memory Drawers",
    spineTitle: "Memory Drawers",
    spineSep: "·",
    label: "INDEPENDENT",
  },
  {
    id: "french-exit",
    title: "French Exit",
    artist: "TV Girl",
    year: 2014,
    accent: "#5a1e20",
    ink: "#f2d9d7",
    cover: "/albums/french-exit.jpg",
    spine: { height: 252, width: 31 },
    artistFont: "sans-bold",
    titleFont: "sans",
    spineArtist: "TV GIRL",
    spineTitle: "FRENCH EXIT",
    spineSep: "·",
    label: "TVC",
  },
  {
    id: "am",
    title: "AM",
    artist: "Arctic Monkeys",
    year: 2013,
    accent: "#22292b",
    ink: "#f2f2ee",
    cover: "/albums/am.jpg",
    spine: { height: 278, width: 34 },
    artistFont: "sans-bold",
    titleFont: "sans-bold",
    spineArtist: "ARCTIC MONKEYS",
    spineTitle: "AM",
    spineSep: "·",
    label: "DOMINO",
  },
  {
    id: "currents",
    title: "Currents",
    artist: "Tame Impala",
    year: 2015,
    accent: "#46364a",
    ink: "#f5d64b",
    cover: "/albums/currents.jpg",
    spine: { height: 270, width: 33 },
    artistFont: "sans-bold",
    titleFont: "sans-bold",
    spineArtist: "TAME IMPALA",
    spineTitle: "CURRENTS",
    spineSep: "·",
    label: "MODULAR",
  },
  {
    id: "untourable-album",
    title: "Untourable Album",
    artist: "Men I Trust",
    year: 2021,
    accent: "#556a73",
    ink: "#f2f6f8",
    cover: "/albums/untourable-album.jpg",
    spine: { height: 248, width: 29 },
    artistFont: "sans",
    titleFont: "sans",
    spineArtist: "men i trust",
    spineTitle: "untourable album",
    spineSep: "·",
    label: "MEN I TRUST",
  },
  {
    id: "portamento",
    title: "Portamento",
    artist: "The Drums",
    year: 2011,
    accent: "#5b4f43",
    ink: "#f2ebe0",
    cover: "/albums/portamento.jpg",
    spine: { height: 258, width: 30 },
    artistFont: "sans",
    titleFont: "sans-bold",
    spineArtist: "the drums",
    spineTitle: "PORTAMENTO",
    spineSep: "·",
    label: "MEXICAN SUMMER",
  },
  {
    id: "the-new-abnormal",
    title: "The New Abnormal",
    artist: "The Strokes",
    year: 2020,
    accent: "#3c5a53",
    ink: "#f0f4f0",
    cover: "/albums/the-new-abnormal.jpg",
    spine: { height: 282, width: 28 },
    artistFont: "sans-bold",
    titleFont: "sans",
    spineArtist: "THE STROKES",
    spineTitle: "THE NEW ABNORMAL",
    spineSep: "·",
    label: "RCA",
  },
];
