"use client";

import { useMemo, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { useBag } from "@/components/providers/BagProvider";
import { isSizeAvailable } from "@/lib/commerce";
import type { Product, ProductSize } from "@/types/commerce";

type AddToBagPanelProps = {
  product: Product;
};

export function AddToBagPanel({ product }: AddToBagPanelProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useBag();

  const canAdd = useMemo(() => {
    return selectedSize ? isSizeAvailable(product, selectedSize) : false;
  }, [product, selectedSize]);

  const actionLabel = useMemo(() => {
    if (!selectedSize) {
      return "Select Size";
    }

    return "Add To Bag";
  }, [selectedSize]);

  return (
    <div className="add-panel">
      <div className="add-panel__quantity" aria-label="Select quantity">
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={quantity <= 1}
          onClick={() => setQuantity((current) => Math.max(1, current - 1))}
        >
          <Minus size={36} strokeWidth={2.5} />
        </button>
        <span>{quantity}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity((current) => current + 1)}
        >
          <Plus size={36} strokeWidth={2.5} />
        </button>
      </div>
      <div className="add-panel__sizes" aria-label="Select size">
        {product.sizes.map((size) => {
          const available = isSizeAvailable(product, size);
          const active = selectedSize === size;

          return (
            <button
              key={size}
              type="button"
              className={active ? "is-active" : ""}
              disabled={!available}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          );
        })}
      </div>
      <button
        className="add-panel__button"
        type="button"
        disabled={!canAdd}
        onClick={() => {
          if (!selectedSize) {
            return;
          }

          for (let index = 0; index < quantity; index += 1) {
            addItem(product.id, selectedSize);
          }
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1600);
        }}
      >
        {added ? (
          <>
            <Check size={18} strokeWidth={2.8} />
            Secured
          </>
        ) : (
          actionLabel
        )}
      </button>
    </div>
  );
}
