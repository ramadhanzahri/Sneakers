export interface Product {
  id: string;
  brand: string;
  name: string;
  price: number;
  image: string;
  isLimited?: boolean;
  category: string;
  sizes: number[];
  description: string;
  details: string[];
}

export const products: Product[] = [
  {
    id: "1",
    brand: "Nike",
    name: "Air Max 270",
    price: 150.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    category: "Running",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    description: "Experience the ultimate in comfort and style with the Nike Air Max 270. Featuring Nike's largest Air heel unit yet, this shoe delivers an incredible ride from the streets to the track. The sleek design pairs breathable mesh with no-sew overlays for a modern look.",
    details: ["Mesh upper with no-sew overlays", "Foam midsole with Max Air 270 unit", "Durable rubber outsole", "Pull tab on heel for easy on/off"]
  },
  {
    id: "2",
    brand: "Adidas",
    name: "Ultraboost 1.0",
    price: 190.00,
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80",
    category: "Running",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    description: "The Adidas Ultraboost 1.0 revolutionized running with its energy-returning Boost midsole. Primeknit upper wraps your foot in adaptive support, while the Stretchweb outsole flexes naturally for an energized ride.",
    details: ["Primeknit textile upper", "Boost midsole for energy return", "Stretchweb rubber outsole", "Fitcounter molded heel counter"]
  },
  {
    id: "3",
    brand: "Jordan",
    name: "1 Retro High",
    price: 250.00,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80",
    isLimited: true,
    category: "Basketball",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 11],
    description: "The Air Jordan 1 Retro High is a timeless icon of basketball culture. First worn by Michael Jordan in 1985, this legendary silhouette continues to define street style. Premium leather construction and classic colorways make this a must-have for collectors.",
    details: ["Full-grain leather upper", "Air-Sole unit in heel", "Solid rubber outsole", "Classic Jordan Wings logo"]
  },
  {
    id: "4",
    brand: "Yeezy",
    name: "Boost 350 V2",
    price: 230.00,
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80",
    category: "Casual",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    description: "The Yeezy Boost 350 V2 pushes the boundaries of sneaker design. Its Primeknit upper features a translucent monofilament stripe, while the full-length Boost midsole delivers unmatched comfort and responsiveness.",
    details: ["Primeknit upper with monofilament stripe", "Full-length Boost midsole", "Translucent rubber outsole", "Pull tab"]
  },
  {
    id: "5",
    brand: "Nike",
    name: "Dunk Low Retro",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&q=80",
    category: "Casual",
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    description: "The Nike Dunk Low Retro brings '80s basketball style to the streets. Originally designed for the hardwood, this icon features premium leather overlays, classic color blocking, and a padded low-cut collar for everyday comfort.",
    details: ["Leather and synthetic upper", "Foam midsole", "Rubber outsole with pivot circle", "Low-cut padded collar"]
  },
  {
    id: "6",
    brand: "New Balance",
    name: "574 Classic",
    price: 85.00,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80",
    category: "Casual",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    description: "The New Balance 574 Classic is an everyday icon that balances style and comfort. ENCAP midsole technology combines soft foam with a durable polyurethane rim for all-day support. A heritage design that never goes out of style.",
    details: ["Suede and mesh upper", "ENCAP midsole technology", "Rubber outsole", "EVA foam cushioning"]
  },
  {
    id: "7",
    brand: "Adidas",
    name: "Forum Low",
    price: 110.00,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
    category: "Basketball",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    description: "Originally released in 1984, the Adidas Forum Low dominated the basketball courts. Today it returns with the same iconic X-strap, premium leather construction, and bold design that made it a legend.",
    details: ["Coated leather upper", "Adjustable X-strap closure", "Rubber outsole", "OrthoLite sockliner"]
  },
  {
    id: "8",
    brand: "Puma",
    name: "RS-X3",
    price: 140.00,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80",
    category: "Running",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    description: "The Puma RS-X3 celebrates reinvention with bold proportions and futuristic design. RS (Running System) technology provides superior cushioning, while the chunky silhouette makes a statement on every street.",
    details: ["Mesh and textile upper", "RS cushioning technology", "Rubber outsole", "Padded tongue and collar"]
  },
  {
    id: "9",
    brand: "Nike",
    name: "Air Force 1 '07",
    price: 115.00,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80",
    category: "Casual",
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    description: "The Nike Air Force 1 '07 is a legend that lives on. Originally released in 1982 as a basketball shoe, it became a streetwear staple. Premium leather, iconic perforations, and Air cushioning make it a timeless essential.",
    details: ["Leather upper", "Nike Air cushioning", "Non-marking rubber outsole", "Perforations for ventilation"]
  },
  {
    id: "10",
    brand: "Jordan",
    name: "4 Retro",
    price: 220.00,
    image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=600&q=80",
    isLimited: true,
    category: "Basketball",
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    description: "The Air Jordan 4 Retro is one of the most coveted silhouettes in sneaker history. Designed by Tinker Hatfield and worn by MJ during his iconic 1989 playoff shot, this shoe features visible Air, mesh panels, and unforgettable style.",
    details: ["Leather and synthetic upper", "Visible Air-Sole unit", "Plastic wing eyelets", "Rubber outsole with herringbone pattern"]
  },
  {
    id: "11",
    brand: "Converse",
    name: "Chuck 70",
    price: 90.00,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80",
    category: "Casual",
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    description: "The Converse Chuck 70 is the premium expression of an icon. Built with heavier canvas, higher rubber foxing, and extra cushioning, it takes the classic Chuck Taylor to the next level of comfort and durability.",
    details: ["12 oz premium canvas upper", "Higher rubber foxing", "Ortholite insole", "Vulcanized rubber outsole"]
  },
  {
    id: "12",
    brand: "Nike",
    name: "Zoom Fly 5",
    price: 170.00,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80",
    category: "Running",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    description: "The Nike Zoom Fly 5 is built for speed. A carbon fiber plate and ZoomX foam create a propulsive feel that helps you chase your personal best. The lightweight mesh upper keeps you cool during intense training sessions.",
    details: ["Mesh upper", "Carbon fiber plate", "ZoomX foam midsole", "Rubber outsole with traction pattern"]
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getRelatedProducts = (id: string, limit: number = 4): Product[] => {
  const product = getProductById(id);
  if (!product) return [];
  return products
    .filter(p => p.id !== id && (p.brand === product.brand || p.category === product.category))
    .slice(0, limit);
};

export const getBrands = (): string[] => {
  return [...new Set(products.map(p => p.brand))].sort();
};

export const getCategories = (): string[] => {
  return [...new Set(products.map(p => p.category))].sort();
};