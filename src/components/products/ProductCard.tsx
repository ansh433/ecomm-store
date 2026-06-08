import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, getTotalStock } from "@/lib/commerce";
import type { Product } from "@/types/commerce";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

function getCursorLabel(product: Product) {
  if (product.status === "live" && getTotalStock(product) > 0) {
    return "VIEW MORE";
  }

  if (product.status === "coming-soon") {
    return "WAIT";
  }

  return "GONE";
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const hoverImage = product.images[1] ?? product.images[0];
  const { height, width } = product.display.imageDimensions;
  const mediaStyle = {
    "--product-image-scale": product.display.imageScale,
    "--product-image-position": product.display.imagePosition ?? "center"
  } as CSSProperties;

  return (
    <article className={`product-card product-card--frame-${product.display.frame}`}>
      <Link href={`/product/${product.slug}`} data-cursor={getCursorLabel(product)}>
        <div className="product-card__media" style={mediaStyle}>
          <Image
            className="product-card__image product-card__image--base"
            src={product.images[0]}
            alt={product.name}
            width={width}
            height={height}
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />
          <div className="product-card__hover-media" aria-hidden="true">
            <Image
              className="product-card__image product-card__image--hover"
              src={hoverImage}
              alt=""
              width={width}
              height={height}
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"
              fetchPriority="low"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="product-card__meta">
          <div>
            <h3>{product.name}</h3>
            <span className="product-card__category">
              <span className="product-card__category-dot" aria-hidden="true" />
              {product.category}
            </span>
          </div>
          <div className="product-card__price">
            <strong>{formatPrice(product.price)}</strong>
          </div>
        </div>
      </Link>
    </article>
  );
}
