import type { Product } from "@/types/commerce";

export const products: Product[] = [
  {
    id: "shell-jacket",
    slug: "cobalt-shell-jacket",
    name: "Cobalt Shell Jacket",
    price: 248,
    category: "Outerwear",
    dropId: "drop-04",
    status: "live",
    images: ["/products/shell-jacket.png", "/products/shell-jacket-worn.png"],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 2, M: 4, L: 3, XL: 1 },
    tags: ["LIMITED", "WATER RESISTANT"],
    specs: {
      material: "3-layer nylon ripstop",
      fit: "Boxy technical shell",
      color: "Black / cobalt",
      origin: "Cut and finished in Portugal"
    },
    display: {
      row: 1,
      frame: "portrait",
      imageScale: 0.76,
      imageDimensions: { width: 1024, height: 1536 }
    }
  },
  {
    id: "oversized-hoodie",
    slug: "oversized-cold-hoodie",
    name: "Oversized Cold Hoodie",
    price: 156,
    category: "Fleece",
    dropId: "drop-04",
    status: "live",
    images: ["/products/oversized-hoodie.png", "/products/oversized-hoodie-worn.png"],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 2, M: 3, L: 2, XL: 1 },
    tags: ["AVAILABLE", "HEAVYWEIGHT"],
    specs: {
      material: "520gsm brushed cotton fleece",
      fit: "Oversized with dropped shoulder",
      color: "Washed black / cobalt",
      origin: "Made in Portugal"
    },
    display: {
      row: 1,
      frame: "portrait",
      imageScale: 0.88,
      imageDimensions: { width: 1024, height: 1536 }
    }
  },
  {
    id: "cargo-trousers",
    slug: "nylon-cargo-trousers",
    name: "Nylon Cargo Trousers",
    price: 188,
    category: "Pants",
    dropId: "drop-04",
    status: "live",
    images: ["/products/cargo-trousers.png", "/products/cargo-trousers-worn.png"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stockBySize: { XS: 1, S: 2, M: 2, L: 2, XL: 1 },
    tags: ["ARTICULATED", "AVAILABLE"],
    specs: {
      material: "Nylon twill with matte hardware",
      fit: "Relaxed cargo with adjustable hem",
      color: "Black / cobalt hardware",
      origin: "Made in Turkey"
    },
    display: {
      row: 1,
      frame: "portrait",
      imageScale: 0.76,
      imagePosition: "center top",
      imageDimensions: { width: 1024, height: 1536 }
    }
  },
  {
    id: "boxy-tee",
    slug: "boxy-weight-tee",
    name: "Boxy Weight Tee",
    price: 72,
    category: "Jersey",
    dropId: "drop-04",
    status: "live",
    images: ["/products/boxy-tee.png", "/products/boxy-tee-worn.png"],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 4, M: 5, L: 4, XL: 3 },
    tags: ["AVAILABLE"],
    specs: {
      material: "280gsm compact cotton jersey",
      fit: "Cropped box fit",
      color: "Black / cobalt neck tape",
      origin: "Made in Portugal"
    },
    display: {
      row: 1,
      frame: "compact",
      imageScale: 0.72,
      imageDimensions: { width: 1254, height: 1254 }
    }
  },
  {
    id: "sling-bag",
    slug: "technical-sling-bag",
    name: "Technical Sling Bag",
    price: 112,
    category: "Accessories",
    dropId: "drop-04",
    status: "live",
    images: ["/products/sling-bag.png", "/products/sling-bag-worn.png"],
    sizes: ["OS"],
    stockBySize: { OS: 8 },
    tags: ["AVAILABLE", "ACCESSORY"],
    specs: {
      material: "Ballistic nylon with matte zip hardware",
      fit: "One size, adjustable strap",
      color: "Black / cobalt pulls",
      origin: "Made in Vietnam"
    },
    display: {
      row: 3,
      frame: "landscape",
      imageScale: 0.68,
      imageDimensions: { width: 1536, height: 1024 }
    }
  },
  {
    id: "panel-cap",
    slug: "technical-panel-cap",
    name: "Technical Panel Cap",
    price: 58,
    category: "Headwear",
    dropId: "drop-04",
    status: "live",
    images: ["/products/panel-cap.png", "/products/panel-cap-worn.png"],
    sizes: ["OS"],
    stockBySize: { OS: 6 },
    tags: ["AVAILABLE"],
    specs: {
      material: "Structured nylon canvas",
      fit: "Five-panel adjustable",
      color: "Black / cobalt underbrim",
      origin: "Made in Japan"
    },
    display: {
      row: 2,
      frame: "square",
      imageScale: 0.72,
      imageDimensions: { width: 1254, height: 1254 }
    }
  },
  {
    id: "insulated-tech-vest",
    slug: "insulated-tech-vest",
    name: "Insulated Tech Vest",
    price: 132,
    category: "Layering",
    dropId: "drop-04",
    status: "live",
    images: ["/products/insulated-tech-vest.png", "/products/insulated-tech-vest-worn.png"],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 3, M: 4, L: 3, XL: 2 },
    tags: ["AVAILABLE", "INSULATED"],
    specs: {
      material: "Recycled nylon mini-ripstop with light synthetic fill",
      fit: "Boxy sleeveless layering vest",
      color: "Black / cobalt lining",
      origin: "Made in Portugal"
    },
    display: {
      row: 2,
      frame: "square",
      imageScale: 0.68,
      imageDimensions: { width: 1024, height: 1536 }
    }
  },
  {
    id: "grid-thermal-longsleeve",
    slug: "grid-thermal-longsleeve",
    name: "Grid Thermal Longsleeve",
    price: 98,
    category: "Base Layer",
    dropId: "drop-04",
    status: "live",
    images: ["/products/grid-thermal-longsleeve.png", "/products/grid-thermal-longsleeve-worn.png"],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 4, M: 5, L: 4, XL: 2 },
    tags: ["AVAILABLE", "WAFFLE KNIT"],
    specs: {
      material: "Cotton thermal waffle knit",
      fit: "Relaxed base layer with extended cuffs",
      color: "Black / cobalt coverstitch",
      origin: "Made in Portugal"
    },
    display: {
      row: 2,
      frame: "square",
      imageScale: 0.66,
      imageDimensions: { width: 1024, height: 1536 }
    }
  },
  {
    id: "storm-cargo-shorts",
    slug: "storm-cargo-shorts",
    name: "Storm Cargo Shorts",
    price: 128,
    category: "Shorts",
    dropId: "drop-04",
    status: "live",
    images: ["/products/storm-cargo-shorts.png", "/products/storm-cargo-shorts-worn.png"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stockBySize: { XS: 2, S: 3, M: 4, L: 3, XL: 1 },
    tags: ["AVAILABLE", "UTILITY"],
    specs: {
      material: "Water-resistant nylon twill",
      fit: "Relaxed knee-length cargo short",
      color: "Black / cobalt hardware",
      origin: "Made in Turkey"
    },
    display: {
      row: 3,
      frame: "compact",
      imageScale: 0.7,
      imageDimensions: { width: 1254, height: 1254 }
    }
  },
  {
    id: "cobalt-knit-beanie",
    slug: "cobalt-knit-beanie",
    name: "Cobalt Knit Beanie",
    price: 46,
    category: "Headwear",
    dropId: "drop-04",
    status: "live",
    images: ["/products/cobalt-knit-beanie.png", "/products/cobalt-knit-beanie-worn.png"],
    sizes: ["OS"],
    stockBySize: { OS: 12 },
    tags: ["AVAILABLE", "RIB KNIT"],
    specs: {
      material: "Merino acrylic rib knit",
      fit: "Fold-over watch cap",
      color: "Black / cobalt tab",
      origin: "Made in Italy"
    },
    display: {
      row: 3,
      frame: "square",
      imageScale: 0.72,
      imageDimensions: { width: 1254, height: 1254 }
    }
  }
];
