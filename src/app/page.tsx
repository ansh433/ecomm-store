import { DropHero } from "@/components/drop/DropHero";
import { HomeEntrance } from "@/components/drop/HomeEntrance";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getCurrentDropProducts } from "@/lib/commerce";

export default function HomePage() {
  const dropProducts = getCurrentDropProducts();

  return (
    <HomeEntrance>
      <DropHero />
      <ProductGrid products={dropProducts} />
    </HomeEntrance>
  );
}
