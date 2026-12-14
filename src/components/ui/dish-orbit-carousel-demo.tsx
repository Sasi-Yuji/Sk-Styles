import { DishOrbitCarousel, type Dish } from "@/components/ui/dish-orbit-carousel"

export const SK_ORBIT_ITEMS: Dish[] = [
  {
    eyebrow: "#1 Most Loved Drop",
    title: "Kestrel",
    subtitle: "Onyx Pace",
    label: "Kestrel Onyx Pace",
    image: "/onyx.png",
    rating: 4.9,
    chef: "Atelier Footwear",
    kitchen: "Carbon Kinetic Plate • ₹5,499",
    description:
      "Dual-density responsive foam paired with a sculpted carbon propulsion plate and breathable engineered mesh.",
    likes: 184,
    ingredients: ["Carbon Plate", "Kinetic Foam", "Ripstop Mesh", "UK/IN 8–11"],
    accent: "#fb7185",
    price: 5499,
    productId: 13,
    category: "Shoes",
    size: "9",
  },
  {
    eyebrow: "#2 Signature Silhouette",
    title: "Heavyweight",
    subtitle: "Fleece Hood",
    label: "Urban Fleece Hood",
    image: "/hood.png",
    rating: 4.8,
    chef: "Streetwear Lab",
    kitchen: "420 GSM French Terry • ₹1,999",
    description:
      "Boxy dropped-shoulder silhouette milled from organic 420 GSM loopback cotton with double-lined hood structure.",
    likes: 142,
    ingredients: ["420 GSM Terry", "100% Organic Cotton", "Pre-Shrunk", "S–XL"],
    accent: "#fbbf24",
    price: 1999,
    productId: 8,
    category: "Hoodie",
    size: "L",
  },
  {
    eyebrow: "#3 Archive Outerwear",
    title: "Raw Black",
    subtitle: "Denim Jacket",
    label: "Black Denim Jacket",
    image: "/jack.png",
    rating: 4.7,
    chef: "Heritage Denim",
    kitchen: "14oz Selvedge Twill • ₹2,499",
    description:
      "Stone-washed charcoal black denim finished with brushed gunmetal tack buttons and articulated utility seams.",
    likes: 119,
    ingredients: ["14oz Raw Denim", "Brass Hardware", "Chest Flap Pockets", "S–XL"],
    accent: "#a5b4fc",
    price: 2499,
    productId: 4,
    category: "Jacket",
    size: "L",
  },
  {
    eyebrow: "#4 Runner Edition",
    title: "Cobalt",
    subtitle: "Vapor 3",
    label: "Cobalt Vapor 3",
    image: "/cobalt.webp",
    rating: 4.8,
    chef: "Performance Unit",
    kitchen: "Electric Road Runner • ₹5,499",
    description:
      "High-contrast electric cobalt upper with locked-in heel geometry and wet-grip continental rubber outsole.",
    likes: 96,
    ingredients: ["High-Grip Sole", "OrthoLite Insole", "Reflective Trim", "UK/IN 8–11"],
    accent: "#60a5fa",
    price: 5499,
    productId: 14,
    category: "Shoes",
    size: "9",
  },
  {
    eyebrow: "#5 Clean Essential",
    title: "Cloud",
    subtitle: "White Runner",
    label: "Cloud Runner",
    image: "/cloud.webp",
    rating: 4.9,
    chef: "Minimal Studio",
    kitchen: "Monochrome Cloud • ₹5,499",
    description:
      "Featherweight daily sneaker engineered for clean monochrome styling from morning commute to late evening.",
    likes: 163,
    ingredients: ["245g Ultralight", "Airflow Knit", "Stain Shield", "UK/IN 8–11"],
    accent: "#a7f3d0",
    price: 5499,
    productId: 15,
    category: "Shoes",
    size: "9",
  },
]

export function DishOrbitCarouselDemo() {
  return (
    <DishOrbitCarousel
      dishes={SK_ORBIT_ITEMS}
      height="clamp(570px, 78svh, 660px)"
      tabLabels={{ overview: "Overview", ingredients: "Specs" }}
      actionLabels={{ play: "View Fit", order: "Add to Bag" }}
    />
  )
}

export default DishOrbitCarouselDemo
