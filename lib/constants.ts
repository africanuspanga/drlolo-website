export const COMPANY_NAME = "Dr Lolo Cosmetics";
export const COMPANY_TAGLINE = "Premium Skincare & Natural Beauty";
export const PHONE = "+255 766 776 642";
export const EMAIL = "ritajonathan55@icloud.com";
export const ADDRESS = "Kariakoo, Dar es Salaam, Mafia and Jangwani Street";
export const WHATSAPP_NUMBER = "255766776642";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/drlolo_product",
  threads: "https://threads.net/drlolo_product",
  tiktok: "https://tiktok.com/@drlolo_product",
};

export const STATS = [
  { value: "100%", label: "Natural Ingredients" },
  { value: "Premium", label: "Skincare Quality" },
  { value: "Expert", label: "Beauty Consultation" },
];

export const WHY_CHOOSE = [
  {
    title: "Wide Product Variety",
    description:
      "We offer a broad selection of cosmetics and beauty products, including skincare, body care, oils, creams, serums, soaps, and full sets.",
    icon: "IconPackage",
  },
  {
    title: "Easy WhatsApp Ordering",
    description:
      "Customers can quickly ask questions, check availability, and place orders directly through WhatsApp.",
    icon: "IconMessageCircle",
  },
  {
    title: "Located in Kariakoo",
    description:
      "Visit our shop in Dar es Salaam at Kariakoo, Mafia and Jangwani Street.",
    icon: "IconMapPin",
  },
  {
    title: "Trusted Beauty Brand",
    description:
      "Dr Lolo Cosmetics continues to grow through customer trust, social media presence, and accessible beauty products.",
    icon: "IconShieldCheck",
  },
  {
    title: "Founder-Led Brand",
    description:
      "Founded by Ritha, the brand is built with a personal touch and direct customer care.",
    icon: "IconHeart",
  },
  {
    title: "Social Media Active",
    description:
      "Follow Dr Lolo Cosmetics on Instagram, Threads, and TikTok via @drlolo_product.",
    icon: "IconShare",
  },
];

// Main product collections — used on the Products page
export const PRODUCT_COLLECTIONS = [
  {
    id: "rapid-glow",
    items: [
      "Rapid Glow Serum",
      "Rapid Glow Body Lotion",
      "Rapid Glow Face Cream",
      "Rapid Glow Oil / Whitening Oil",
      "Rapid Glow Soap",
      "Rapid Glow Full Set",
    ],
    title: "Rapid Glow Collection",
    description:
      "Rapid Glow Serum, Rapid Glow Body Lotion, Rapid Glow Face Cream, Rapid Glow Oil / Whitening Oil, Rapid Glow Soap, and Rapid Glow Full Set.",
    cta: "Shop Rapid Glow",
    image: "/rapid-glow.webp",
  },
  {
    id: "telesa-pink-glow",
    items: [
      "Telesa Pink Glow Serum",
      "Telesa Pink Glow Whitening Face Cream",
      "Telesa Pink Glow Body Cream",
      "Telesa Pink Glow Full Set",
    ],
    title: "Telesa Pink Glow Collection",
    description:
      "Telesa Pink Glow Serum, Telesa Pink Glow Whitening Face Cream, Telesa Pink Glow Body Cream, and Telesa Pink Glow Full Set.",
    cta: "Shop Pink Glow",
    image: "/telesa-set.webp",
  },
  {
    id: "miranda-glow",
    items: [
      "Miranda Glow Lotion",
      "Miranda Glow Advance Serum",
      "Mirandy Glow Whitening Face Cream",
      "Mirandy Glow Glutathione Drip / Super Whitening",
      "Miranda Glow Full Set",
    ],
    title: "Miranda / Mirandy Glow Collection",
    description:
      "Miranda Glow Lotion, Miranda Glow Advance Serum, Mirandy Glow Whitening Face Cream, Mirandy Glow Glutathione Drip / Super Whitening Product, and Miranda Glow Full Set.",
    cta: "Shop Miranda Glow",
    image: "/miranda-glow-set.webp",
  },
  {
    id: "marina-glow-gold",
    items: [
      "Marina Glow Gold 24K Shower Gel",
      "Marina Glow Serum",
      "Marina Glow Whitening Face Cream",
      "Marina Glow Gold Full Set",
    ],
    title: "Marina Glow Gold Collection",
    description:
      "Marina Glow Gold 24K Shower Gel, Marina Glow Serum, Marina Glow Whitening Face Cream, and Marina Glow Gold Full Set.",
    cta: "Shop Marina Gold",
    image: "/marina-glow-set.webp",
  },
  {
    id: "evert-glow",
    items: [
      "Evert Glow Super Whiten",
      "Evert Glow Soap / Cream",
      "Evert Glow Skin Care Box",
    ],
    title: "Evert Glow Collection",
    description:
      "Evert Glow Super Whiten, Evert Glow Soap / Cream Product, and Evert Glow Skin Care Box Product.",
    cta: "Shop Evert Glow",
    image: "/evert-glow.webp",
  },
  {
    id: "rana-slim",
    items: [
      "Rana Slim Fruit Vegetable Fiber Enzyme Powder",
      "Rana Slimming Powder",
      "Rana Slim Supplement",
    ],
    title: "Rana Slim / Rana Slimming",
    description:
      "Rana Slim Fruit Vegetable Fiber Enzyme Powder, Rana Slimming Powder, and Rana Slim Supplement Product.",
    cta: "Shop Rana Slim",
    image: "/rana-slimming.webp",
  },
];

// Clean website categories — used on the homepage ServicesSection
export const PRODUCT_CATEGORIES = [
  {
    id: "glow-collections",
    title: "Glow Collections",
    description:
      "Rapid Glow, Pink Glow, Marina Gold, Miranda Glow, and Evert Glow — our signature glow-focused skincare ranges.",
    cta: "View Glow Collections",
    image: "/rapid-glow.webp",
  },
  {
    id: "face-care",
    title: "Face Care",
    description:
      "Face creams, serums, soaps, and acne/dark spot products designed for a radiant complexion.",
    cta: "Shop Face Care",
    image: "/telesa-set.webp",
  },
  {
    id: "body-care",
    title: "Body Care",
    description:
      "Body lotions, shower gels, body creams, and oils for your daily self-care and beauty routine.",
    cta: "Shop Body Care",
    image: "/miranda-glow-set.webp",
  },
  {
    id: "beauty-sets",
    title: "Beauty Sets",
    description:
      "Full skincare and glow sets curated for customers who want a complete routine in one package.",
    cta: "View Beauty Sets",
    image: "/marina-glow-set.webp",
  },
  {
    id: "specialty",
    title: "Specialty Products",
    description:
      "Rana Slim, slimming powder, and selected wellness and beauty products.",
    cta: "Check Availability",
    image: "/rana-slimming.webp",
  },
];

export const FEATURED_PRODUCTS = [
  {
    name: "Rapid Glow Serum",
    description:
      "A signature serum from the Dr Lolo Rapid Glow collection, designed for customers who love a radiant skincare look.",
    cta: "Order on WhatsApp",
    image: "/rapid-glow.webp",
  },
  {
    name: "Telesa Pink Glow Serum",
    description:
      "A brightening serum from the Telesa Pink Glow collection for a soft, feminine glow.",
    cta: "Order on WhatsApp",
    image: "/telesa-set.webp",
  },
  {
    name: "Miranda Glow Advance Serum",
    description:
      "An advanced serum from the Miranda Glow collection for enhanced skincare results.",
    cta: "Order on WhatsApp",
    image: "/miranda-glow-set.webp",
  },
  {
    name: "Marina Glow Gold 24K Shower Gel",
    description:
      "A premium shower gel from the Marina Glow Gold collection for a luxurious body care experience.",
    cta: "Order on WhatsApp",
    image: "/marina-glow-set.webp",
  },
  {
    name: "Evert Glow Super Whiten",
    description:
      "A powerful whitening product from the Evert Glow collection for an even-toned radiant look.",
    cta: "Order on WhatsApp",
    image: "/evert-glow.webp",
  },
  {
    name: "Rana Slim Fruit Vegetable Fiber Enzyme Powder",
    description:
      "A specialty wellness product from the Rana Slim range. Contact us for availability and guidance.",
    cta: "Ask on WhatsApp",
    image: "/rana-slimming.webp",
  },
];

export const VALUES = [
  {
    title: "Confidence",
    description:
      "We believe beauty products should help customers feel comfortable, confident, and expressive.",
    icon: "IconSparkles",
  },
  {
    title: "Accessibility",
    description:
      "We make it easy for customers to discover and order products through our shop, WhatsApp, and social media.",
    icon: "IconAccessible",
  },
  {
    title: "Care",
    description:
      "We value customer support, guidance, and clear communication before purchase.",
    icon: "IconHeart",
  },
  {
    title: "Style",
    description:
      "Our brand celebrates clean presentation, beautiful packaging, and a premium cosmetics experience.",
    icon: "IconPalette",
  },
  {
    title: "Growth",
    description:
      "We continue to expand our product range to serve different beauty and self-care needs.",
    icon: "IconTrendingUp",
  },
];

export const WHATSAPP_CONFIG = {
  number: WHATSAPP_NUMBER,
  defaultMessage:
    "Hello Dr Lolo Cosmetics, I would like to inquire about your skincare services and products.",
};
