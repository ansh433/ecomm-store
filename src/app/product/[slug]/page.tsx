import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AddToBagPanel } from "@/components/products/AddToBagPanel";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { formatPrice, getProductBySlug } from "@/lib/commerce";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found"
    };
  }

  return {
    title: `${product.name} / ${siteConfig.brandName}`,
    description: `${product.name}. ${product.specs.fit}.`
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const productDescription = `${product.specs.fit}. ${product.specs.material}. ${product.specs.color}.`;

  return (
    <section className="product-detail">
      <div className="product-detail__media">
        <Image
          src={product.images[0]}
          alt={product.name}
          width={product.display.imageDimensions.width}
          height={product.display.imageDimensions.height}
          sizes="(max-width: 1100px) 100vw, 56vw"
          priority
        />
      </div>
      <div className="product-detail__info">
        <Link className="product-detail__return" href="/">
          <ArrowLeft size={26} strokeWidth={2.3} />
          <span>Return to Shop</span>
        </Link>
        <h1>{product.name}</h1>
        <p className="product-detail__price">{formatPrice(product.price)}</p>
        <p className="product-detail__description">{productDescription}</p>
        <AddToBagPanel product={product} />
      </div>
    </section>
  );
}
