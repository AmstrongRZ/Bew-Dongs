import cardBucephalandra from "../assets/images/card-bucephalandra.jpg";
import cardTillandsia from "../assets/images/card-tillandsia.jpg";
import cardPlatycerium from "../assets/images/card-platycerium.jpg";
import cardAroid from "../assets/images/card-aroid.jpg";
import cardAquascape from "../assets/images/card-aquascape.jpg";
import cardOrchid from "../assets/images/card-orchid.jpg";

// Data sourced from the "Home" layer of the Figma design.
// Swap `image` with your own local assets any time —
// just drop files into src/assets/images using the same filenames.
export const contestClasses = [
  {
    id: "bucephalandra",
    image: cardBucephalandra,
    date: "Thursday, 17th September 2026",
    eyebrow: "FLOII",
    title: "BUCEPHALANDRA",
    subtitle: "CONTEST 2026",
    accent: "#5b2a86",
    categories: [
      { name: "Emersed Bucephalandra", price: "Rp 35.000,-" },
      { name: "Submerged Bucephalandra", price: "Rp 35.000,-" },
    ],
  },
  {
    id: "tillandsia",
    image: cardTillandsia,
    date: "Sunday, 20th September 2026",
    eyebrow: "FLOII",
    title: "TILLANDSIA",
    subtitle: "CONTEST 2026",
    accent: "#3f6b3a",
    categories: [
      { name: "Single", price: "Rp 100.000,-" },
      { name: "Multiplant/Clump", price: "Rp 100.000,-" },
    ],
  },
  {
    id: "platycerium",
    image: cardPlatycerium,
    date: "Saturday, 19th September 2026",
    eyebrow: "FLOII",
    title: "PLATYCERIUM",
    subtitle: "CONTEST 2026",
    accent: "#6b4a1f",
    categories: [
      { name: "Mature", price: "Rp 300.000,-" },
      { name: "Dwarf", price: "Rp 300.000,-" },
    ],
  },
  {
    id: "aroid",
    image: cardAroid,
    date: "Sunday, 20th September 2026",
    eyebrow: "FLOII",
    title: "AROID",
    subtitle: "CONTEST 2026",
    accent: "#c0392b",
    categories: [
      { name: "Anthurium Regular/Non Hot Variegated", price: "Rp 300.000,-" },
      { name: "Anthurium Regular/Hot Variegated", price: "Rp 399.000,-" },
      { name: "Philodendron / Thermal Variegated", price: "Rp 399.000,-" },
    ],
  },
  {
    id: "aquascape",
    image: cardAquascape,
    date: "Friday, 18th September 2026",
    eyebrow: "FLOII",
    title: "AQUASCAPE & TERRARIUM",
    subtitle: "COMPETITION 2026",
    accent: "#1f6b63",
    categories: [
      { name: "Aquascape Beginner (Waterfull)", price: "Rp 250.000,-" },
      { name: "Aquascape All Star (Waterfull)", price: "Rp 250.000,-" },
      { name: "Open Terrarium (Waterfull)", price: "Rp 150.000,-" },
    ],
  },
  {
    id: "orchid",
    image: cardOrchid,
    date: "Saturday, 19th September 2026",
    eyebrow: "FLOII",
    title: "ORCHID",
    subtitle: "CONTEST 2026",
    accent: "#8e3a8e",
    categories: [
      { name: "All Section (Species & Hybrid)", price: "Rp 35.000,-" },
    ],
  },
];
