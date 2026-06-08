import { ShopGridClient } from "@/components/shop/ShopGridClient";
import { products } from "@/data/products";

export default function ShopPage() {
  return (
    <>
      <section className="page-intro">
        <span>Shop / Current Drop</span>
        <h1>DROP INDEX</h1>
        <p>Browse the full live drop. Every item is available for this pass.</p>
      </section>
      <ShopGridClient products={products} />
    </>
  );
}
