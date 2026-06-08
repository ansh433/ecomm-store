"use client";

import Image from "next/image";
import Link from "next/link";
import { useBag } from "@/components/providers/BagProvider";
import { EmptyBagPhysics } from "@/components/bag/EmptyBagPhysics";
import { formatPrice } from "@/lib/commerce";

export function BagPageClient() {
  const { hydratedItems, removeItem, subtotal, updateQuantity } = useBag();

  if (hydratedItems.length === 0) {
    return (
      <section className="bag-empty">
        <div className="bag-empty__copy">
          <span>Bag / 000</span>
          <h1>YOUR BAG</h1>
          <p>Nothing in your bag yet. The drop is ready when you are.</p>
        </div>
        <EmptyBagPhysics />
      </section>
    );
  }

  return (
    <section className="bag-filled">
      <div className="bag-hero" aria-label="Your bag">
        <h1>YOUR BAG</h1>
      </div>
      <div className="bag-layout">
        <div className="bag-items">
          {hydratedItems.map((item) => (
            <article className="bag-item" key={`${item.productId}-${item.size}`}>
              <div className="bag-item__details">
                <Link href={`/product/${item.product.slug}`}>{item.product.name}</Link>
                <span>{item.size}</span>
              </div>
              <strong className="bag-item__price">{formatPrice(item.product.price)}</strong>
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                width={item.product.display.imageDimensions.width}
                height={item.product.display.imageDimensions.height}
              />
              <div className="bag-item__quantity" aria-label={`Quantity for ${item.product.name}`}>
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <button
                className="bag-item__remove"
                type="button"
                aria-label={`Remove ${item.product.name}`}
                onClick={() => removeItem(item.productId, item.size)}
              >
                Delete
              </button>
            </article>
          ))}
        </div>
        <aside className="bag-summary">
          <span>Total</span>
          <h2>{formatPrice(subtotal)}</h2>
        </aside>
      </div>
    </section>
  );
}
