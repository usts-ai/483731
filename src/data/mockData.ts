export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
  rating: number;
}

export interface Category {
  id: string;
  label: string;
  image: string;
}

export const BRAND = "DropFlow";

export const categories: Category[] = [
  {
    id: "mode",
    label: "Mode",
    image:
      "https://images.unsplash.com/photo-1483985988350-763728e3685b?w=600&q=80",
  },
  {
    id: "tech",
    label: "Tech",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80",
  },
  {
    id: "maison",
    label: "Maison",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  },
  {
    id: "beaute",
    label: "Beaute",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Montre Minimal Pro",
    category: "tech",
    price: 89.9,
    oldPrice: 149.9,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    badge: "Best-seller",
    rating: 4.9,
  },
  {
    id: "2",
    name: "Casque Studio Air",
    category: "tech",
    price: 64.5,
    oldPrice: 99.0,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    badge: "Nouveau",
    rating: 4.8,
  },
  {
    id: "3",
    name: "Lunettes Urban Shade",
    category: "mode",
    price: 39.9,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b320f86775?w=600&q=80",
    rating: 4.7,
  },
  {
    id: "4",
    name: "Diffuseur Zen Home",
    category: "maison",
    price: 45.0,
    oldPrice: 72.0,
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80",
    badge: "-38%",
    rating: 4.6,
  },
  {
    id: "5",
    name: "Baskets Street Flex",
    category: "mode",
    price: 79.0,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    rating: 4.9,
  },
  {
    id: "6",
    name: "Kit Soin Glow",
    category: "beaute",
    price: 34.9,
    oldPrice: 54.9,
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",
    badge: "Tendance",
    rating: 4.8,
  },
  {
    id: "7",
    name: "Sac Urban Carry",
    category: "mode",
    price: 55.0,
    image:
      "https://images.unsplash.com/photo-1548033500-b50319335a06?w=600&q=80",
    rating: 4.5,
  },
  {
    id: "8",
    name: "Enceinte Pulse Mini",
    category: "tech",
    price: 49.9,
    oldPrice: 79.9,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    rating: 4.7,
  },
];

export const testimonials = [
  {
    name: "Camille R.",
    text: "Livraison ultra rapide et produits de qualite. Mon site dropshipping a decolle grace a DropFlow.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "Thomas M.",
    text: "Interface fluide, catalogue immense. Les clients adorent le parcours d achat.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Sarah L.",
    text: "Design premium et stocks synchronises. Exactement ce dont j avais besoin.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

export const stats = [
  { value: "12K+", label: "Produits actifs" },
  { value: "48h", label: "Livraison express" },
  { value: "98%", label: "Clients satisfaits" },
  { value: "24/7", label: "Support dedie" },
];
