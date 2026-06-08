import { currentDrop, drops } from "@/data/drops";
import { products } from "@/data/products";
import type { Product, ProductSize } from "@/types/commerce";

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByDrop(dropId: string) {
  return products.filter((product) => product.dropId === dropId);
}

export function getCurrentDropProducts() {
  return getProductsByDrop(currentDrop.id);
}

export function getHeroProduct() {
  return getProductById(currentDrop.heroProductId) ?? products[0];
}

export function getDropById(id: string) {
  return drops.find((drop) => drop.id === id);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(price);
}

export function getTotalStock(product: Product) {
  return Object.values(product.stockBySize).reduce((total, count) => total + (count ?? 0), 0);
}

export function isSizeAvailable(product: Product, size: ProductSize) {
  return (product.stockBySize[size] ?? 0) > 0 && product.status === "live";
}

export function getDropProgress(dropId: string) {
  const dropProducts = getProductsByDrop(dropId);
  const totalItems = dropProducts.reduce((total, product) => {
    return total + Object.values(product.stockBySize).reduce((sum, count) => sum + (count ?? 0), 0);
  }, 0);
  const soldOutCount = dropProducts.filter((product) => getTotalStock(product) === 0).length;

  return {
    totalItems,
    soldOutCount,
    itemCount: dropProducts.length
  };
}
