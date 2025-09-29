import { Product } from "@/lib/types";

export const products: Product[] = [
  // Electronics - Best Sellers
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.",
    price: 299.99,
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e436bf30b0?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    description:
      "Advanced fitness tracker with heart rate monitoring, sleep tracking, and GPS. Water-resistant design for all activities.",
    price: 199.99,
    category: "Wearables",
    images: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-02T00:00:00Z",
  },
  {
    id: "3",
    name: "Ultra-Slim Laptop",
    description:
      "Powerful and portable laptop with all-day battery life. Perfect for professionals on the go.",
    price: 1299.99,
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-03T00:00:00Z",
  },

  // Gaming Products
  {
    id: "4",
    name: "Wireless Gaming Mouse",
    description:
      "High-precision gaming mouse with customizable RGB lighting and ergonomic design.",
    price: 79.99,
    category: "Gaming",
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-04T00:00:00Z",
  },
  {
    id: "5",
    name: "4K Gaming Monitor",
    description:
      "Ultra-wide 4K monitor with high refresh rate for immersive gaming experience.",
    price: 699.99,
    category: "Gaming",
    images: [
      "https://images.unsplash.com/photo-1616763355603-9755a640a287?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-05T00:00:00Z",
  },

  // Audio Products
  {
    id: "6",
    name: "Noise-Cancelling Earbuds",
    description:
      "True wireless earbuds with active noise cancellation and transparency mode.",
    price: 159.99,
    category: "Audio",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-06T00:00:00Z",
  },

  // Smart Home Products
  {
    id: "7",
    name: "Smart Home Security Camera",
    description:
      "1080p wireless security camera with night vision and two-way audio.",
    price: 129.99,
    category: "Smart Home",
    images: [
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-07T00:00:00Z",
  },

  // Photography
  {
    id: "8",
    name: "Professional DSLR Camera",
    description:
      "High-end DSLR camera with 45MP sensor and 4K video capabilities.",
    price: 2499.99,
    category: "Photography",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-08T00:00:00Z",
  },
  {
    id: "9",
    name: "Camera Lens Kit",
    description: "Professional lens kit including 24-70mm and 70-200mm lenses.",
    price: 1899.99,
    category: "Photography",
    images: [
      "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-09T00:00:00Z",
  },

  // Mobile Accessories
  {
    id: "10",
    name: "Premium Phone Case",
    description:
      "Military-grade protection with sleek design for latest smartphones.",
    price: 49.99,
    category: "Mobile Accessories",
    images: [
      "https://images.unsplash.com/photo-1541877590-a229a13a2c7b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586105449897-20b5efeb3233?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-10T00:00:00Z",
  },
  {
    id: "11",
    name: "Fast Wireless Charger",
    description: "15W wireless charging pad with cooling system.",
    price: 39.99,
    category: "Mobile Accessories",
    images: [
      "https://images.unsplash.com/photo-1585338669006-5831a9c4a4f2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587749091230-fb8a034d695c?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-11T00:00:00Z",
  },

  // Storage Solutions
  {
    id: "12",
    name: "Portable SSD 1TB",
    description: "Ultra-fast portable SSD with USB-C connectivity.",
    price: 159.99,
    category: "Storage",
    images: [
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563826904577-6b72c5d75e53?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-12T00:00:00Z",
  },
  {
    id: "13",
    name: "NAS Storage System",
    description: "4-bay NAS system for home and small business.",
    price: 499.99,
    category: "Storage",
    images: [
      "https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591488320449-011012a0512b?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-13T00:00:00Z",
  },

  // Streaming Equipment
  {
    id: "14",
    name: "Streaming Microphone Kit",
    description: "Professional USB microphone with boom arm and shock mount.",
    price: 199.99,
    category: "Streaming",
    images: [
      "https://images.unsplash.com/photo-1598001673015-c0532c3b0d1c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590154651961-d383c3c8e844?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-14T00:00:00Z",
  },
  {
    id: "15",
    name: "Capture Card",
    description: "4K60 capture card for streaming and recording.",
    price: 159.99,
    category: "Streaming",
    images: [
      "https://images.unsplash.com/photo-1561883088-039e53c2a5dd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-15T00:00:00Z",
  },

  // Networking
  {
    id: "16",
    name: "Mesh WiFi System",
    description: "Tri-band mesh WiFi system for whole-home coverage.",
    price: 299.99,
    category: "Networking",
    images: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-16T00:00:00Z",
  },
  {
    id: "17",
    name: "Network Switch",
    description: "24-port managed network switch with PoE+.",
    price: 249.99,
    category: "Networking",
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-17T00:00:00Z",
  },

  // Gaming Accessories
  {
    id: "18",
    name: "Gaming Chair",
    description: "Ergonomic gaming chair with lumbar support and 4D armrests.",
    price: 299.99,
    category: "Gaming",
    images: [
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1622286346003-c5c7e63b1088?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-18T00:00:00Z",
  },
  {
    id: "19",
    name: "Gaming Desk",
    description: "Large gaming desk with cable management and LED lighting.",
    price: 199.99,
    category: "Gaming",
    images: [
      "https://images.unsplash.com/photo-1527443195645-1133f7f28990?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-19T00:00:00Z",
  },

  // Smart Wearables
  {
    id: "20",
    name: "Smart Ring",
    description: "Health tracking smart ring with sleep monitoring.",
    price: 299.99,
    category: "Wearables",
    images: [
      "https://images.unsplash.com/photo-1535012794658-cca9ecd30b2f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-20T00:00:00Z",
  },

  // Smart Home Expansion
  {
    id: "21",
    name: "Smart Thermostat",
    description: "AI-powered smart thermostat with energy saving features.",
    price: 249.99,
    category: "Smart Home",
    images: [
      "https://images.unsplash.com/photo-1567393528677-d6adae7d4a0a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-21T00:00:00Z",
  },
  {
    id: "22",
    name: "Smart Door Lock",
    description: "WiFi-enabled smart lock with fingerprint and code access.",
    price: 199.99,
    category: "Smart Home",
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-22T00:00:00Z",
  },

  // Audio Expansion
  {
    id: "23",
    name: "Bookshelf Speakers",
    description: "Powered bookshelf speakers with Bluetooth and optical input.",
    price: 399.99,
    category: "Audio",
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-23T00:00:00Z",
  },
  {
    id: "24",
    name: "DAC/Amp Combo",
    description: "High-end DAC and headphone amplifier for audiophiles.",
    price: 499.99,
    category: "Audio",
    images: [
      "https://images.unsplash.com/photo-1558478551-1a378f63328e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: false,
    createdAt: "2025-09-24T00:00:00Z",
  },

  // Photography Accessories
  {
    id: "25",
    name: "Camera Gimbal",
    description: "3-axis gimbal stabilizer for cameras and smartphones.",
    price: 349.99,
    category: "Photography",
    images: [
      "https://images.unsplash.com/photo-1585338669006-5831a9c4a4f2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=800&q=80",
    ],
    isBestSeller: true,
    createdAt: "2025-09-25T00:00:00Z",
  },
];
