export type MenuItem = {
  title: string
  description: string
  priceMmk: number
  image: {
    src: string
    alt: string
  }
}

const q = "w=800&q=80"

export const menuItems: MenuItem[] = [
  {
    title: "Classic Shoyu Ramen",
    description:
      "Clear chicken–soy broth, wheat noodles, soft egg, and scallions. Light, balanced, and easy to slurp at midnight.",
    priceMmk: 12500,
    image: {
      src: `https://images.unsplash.com/photo-1734313276354-75c96b3c0c36?${q}`,
      alt: "Bowl of shoyu-style ramen on a table",
    },
  },
  {
    title: "Signature Tonkotsu",
    description:
      "Long-simmered pork bone broth, silky noodles, chashu, wood-ear mushroom, and a touch of sesame. Our house comfort bowl.",
    priceMmk: 16000,
    image: {
      src: `https://images.unsplash.com/photo-1749361219820-02ea3a3376d8?${q}`,
      alt: "Rich tonkotsu-style ramen in a black bowl",
    },
  },
  {
    title: "Spicy Miso",
    description:
      "Aromatic miso tare, chili oil, minced garlic, and bean sprouts. Warm, bold, and perfect when you want a little fire.",
    priceMmk: 15000,
    image: {
      src: `https://images.unsplash.com/photo-1526318896980-cf78c088247c?${q}`,
      alt: "Spicy noodles in a deep bowl",
    },
  },
  {
    title: "Shio Sea Salt",
    description:
      "Gentle salt-seasoned broth, thin noodles, yuzu zest, and greens. Crisp, clean, and made for a quiet corner seat.",
    priceMmk: 12000,
    image: {
      src: `https://images.unsplash.com/photo-1574520484869-d89fa6a467e9?${q}`,
      alt: "Light shio-style ramen in a simple bowl",
    },
  },
  {
    title: "Tan Tan Men",
    description:
      "Creamy sesame, pork mince, bok choy, and a slow-building heat. Stir well and enjoy the nutty, spicy finish.",
    priceMmk: 16500,
    image: {
      src: `https://images.unsplash.com/photo-1555126634-323283e090fa?${q}`,
      alt: "Creamy spicy noodle bowl with toppings",
    },
  },
  {
    title: "Dipping Noodles (Tsukemen)",
    description:
      "Thick cold noodles, concentrated dipping broth, soft egg, and chashu. A late-night favorite for the hungry.",
    priceMmk: 17500,
    image: {
      src: `https://images.unsplash.com/photo-1694934588452-a1a02b2ec718?${q}`,
      alt: "Ramen and dipping setup on a wooden table",
    },
  },
  {
    title: "Pork Chashu Don",
    description:
      "Braised chashu over Koshihikari-style rice, house pickles, and a drizzle of tare. Small plate, full flavor.",
    priceMmk: 11000,
    image: {
      src: `https://images.unsplash.com/photo-1583403608431-dd0e30a78961?${q}`,
      alt: "Braised meat over rice in a donburi bowl",
    },
  },
  {
    title: "House Gyoza (6 pieces)",
    description:
      "Pan-fried on one side, soft on the other, with rice vinegar and chili oil. Made to order while you wait.",
    priceMmk: 8000,
    image: {
      src: `https://images.unsplash.com/photo-1496116218417-1a781b1c416c?${q}`,
      alt: "Pan-fried dumplings on a dark plate",
    },
  },
]

export function formatMmk(value: number): string {
  return `MMK ${value.toLocaleString("en-GB")}`
}
