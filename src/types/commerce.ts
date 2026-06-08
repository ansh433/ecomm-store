export type ProductStatus = "live" | "coming-soon" | "sold-out" | "closed";

export type DropStatus = "live" | "upcoming" | "closed" | "sold-out";

export type ProductGridRow = 1 | 2 | 3;

export type ProductFrameDisplay = "portrait" | "square" | "landscape" | "compact";

export type ProductSize = "XS" | "S" | "M" | "L" | "XL" | "OS";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: string;
  dropId: string;
  status: ProductStatus;
  images: string[];
  sizes: ProductSize[];
  stockBySize: Partial<Record<ProductSize, number>>;
  tags: string[];
  specs: {
    material: string;
    fit: string;
    color: string;
    origin: string;
  };
  display: {
    row: ProductGridRow;
    frame: ProductFrameDisplay;
    imageScale: number;
    imagePosition?: string;
    imageDimensions: {
      width: number;
      height: number;
    };
  };
};

export type Drop = {
  id: string;
  title: string;
  status: DropStatus;
  releaseAt: string;
  closeAt: string;
  heroProductId: string;
  summary: string;
};

export type BagItem = {
  productId: string;
  size: ProductSize;
  quantity: number;
};

export type SiteConfig = {
  brandName: string;
  accentColor: string;
  cursorLabel: string;
  navItems: Array<{
    label: string;
    href: string;
  }>;
  footerLinks: Array<{
    label: string;
    href: string;
  }>;
  address: string[];
  socialLinks: Array<{
    label: string;
    href: string;
  }>;
};
